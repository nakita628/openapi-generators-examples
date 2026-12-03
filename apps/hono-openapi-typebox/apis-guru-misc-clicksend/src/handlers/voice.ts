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

export const voiceHandler = new Hono()
  .put(
    '/voice/cancel-all',
    describeRoute({
      description: '',
      operationId: 'Cancel all Voice Calls',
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
                    response_msg: '5 messages have been cancelled.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Cancel all Voice Calls',
      tags: ['Voice'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice/history/export?filename=:filename',
    describeRoute({
      description: '',
      operationId: 'Export Voice History',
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
      summary: 'Export Voice History',
      tags: ['Voice'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ filename: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice/history?date_from=:date_from&date_to=:date_to',
    describeRoute({
      description: '',
      operationId: 'Get Voice History',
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
                          body: 'this is a test.',
                          carrier: '',
                          country: 'US',
                          custom_string: 'mystring',
                          date_added: 1443501617,
                          digits: null,
                          from: '+19403944918',
                          lang: 'en-us',
                          list_id: null,
                          machine_detected: 0,
                          message_id: 'D6456F8A-9DF9-46EC-8014-BFE87860F65C',
                          message_parts: '1.00',
                          message_price: '0.17',
                          require_input: 0,
                          schedule: '1538672470',
                          status: 'WaitApproval',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          to: '+15184811537',
                          to_type: 'mobile',
                          user_id: 1,
                          voice: 'female',
                        },
                        {
                          body: 'this is a test.',
                          carrier: '',
                          country: 'US',
                          custom_string: 'mystring',
                          date_added: 1443501727,
                          digits: null,
                          from: '+19403944918',
                          lang: 'en-us',
                          list_id: null,
                          machine_detected: 0,
                          message_id: '25304958-15F2-41D9-8716-CF1F28EF506B',
                          message_parts: '1.00',
                          message_price: '0.17',
                          require_input: 0,
                          schedule: '1538672470',
                          status: 'WaitApproval',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          to: '+15184811537',
                          to_type: 'mobile',
                          user_id: 1,
                          voice: 'female',
                        },
                        {
                          body: 'this is a test.',
                          carrier: '',
                          country: 'US',
                          custom_string: 'mystring',
                          date_added: 1443501727,
                          digits: null,
                          from: '+19403944918',
                          lang: 'en-us',
                          list_id: null,
                          machine_detected: 0,
                          message_id: '0B474459-B75F-4180-9567-7ECA3FC56BD7',
                          message_parts: '1.00',
                          message_price: '0.17',
                          require_input: 0,
                          schedule: '1538672470',
                          status: 'WaitApproval',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          to: '+15184811538',
                          to_type: 'mobile',
                          user_id: 1,
                          voice: 'female',
                        },
                        {
                          body: 'this is a test.',
                          carrier: '',
                          country: 'US',
                          custom_string: 'mystring',
                          date_added: 1443501727,
                          digits: null,
                          from: '+19403944918',
                          lang: 'en-us',
                          list_id: null,
                          machine_detected: 0,
                          message_id: 'A991556C-D4A5-47D5-A5E5-C9D251C8743A',
                          message_parts: '1.00',
                          message_price: '0.17',
                          require_input: 0,
                          schedule: '1538672470',
                          status: 'WaitApproval',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          to: '+15184811539',
                          to_type: 'mobile',
                          user_id: 1,
                          voice: 'female',
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url: null,
                      per_page: 15,
                      prev_page_url: null,
                      to: 4,
                      total: 4,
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
      summary: 'Get Voice History',
      tags: ['Voice'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ date_from: Type.String(), date_to: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice/lang',
    describeRoute({
      description: '',
      operationId: 'Voice Languages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      { code: 'en-us', country: 'English, US', gender: ['female', 'male'] },
                      { code: 'en-au', country: 'English, Australia', gender: ['female', 'male'] },
                      { code: 'en-gb', country: 'English, UK', gender: ['female', 'male'] },
                      { code: 'en-in', country: 'English, India', gender: 'female' },
                      { code: 'de-de', country: 'German, Germany', gender: ['female', 'male'] },
                      { code: 'es-es', country: 'Spanish, Spain', gender: ['female', 'male'] },
                      { code: 'es-us', country: 'Spanish, US', gender: ['female', 'male'] },
                      { code: 'fr-ca', country: 'French, Canada', gender: 'female' },
                      { code: 'fr-fr', country: 'French, France', gender: ['female', 'male'] },
                      { code: 'is-is', country: 'Icelandic, Iceland', gender: ['female', 'male'] },
                      { code: 'it-it', country: 'Italian, Italy', gender: ['female', 'male'] },
                      { code: 'nl-nl', country: 'Dutch, Netherlands', gender: ['female', 'male'] },
                      { code: 'pl-pl', country: 'Polish-Poland', gender: ['female', 'male'] },
                      { code: 'pt-pt', country: 'Portuguese, Portugal', gender: 'male' },
                      { code: 'pt-br', country: 'Portuguese, Brazil', gender: ['female', 'male'] },
                      { code: 'ro-ro', country: 'Romanian, Romania', gender: 'female' },
                      { code: 'ru-ru', country: 'Russian, Russia', gender: ['female', 'male'] },
                      { code: 'sv-se', country: 'Swedish, Sweden', gender: 'female' },
                      { code: 'tr-tr', country: 'Turkish, Turkey', gender: 'female' },
                      { code: 'en-gb-wls', country: 'English, Wales', gender: ['female', 'male'] },
                      { code: 'cy-gb-wls', country: 'Celtic, Wales', gender: ['female', 'male'] },
                      { code: 'nb-no', country: 'Norwegian, Norway', gender: 'female' },
                      { code: 'da-dk', country: 'Danish, Denmark', gender: ['female', 'male'] },
                    ],
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here are the possible languages.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Voice Languages',
      tags: ['Voice'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice/price',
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
                          date: 1436871253,
                          from: null,
                          lang: 'en-au',
                          machine_detection: 0,
                          message_id: 'BF7AD270-0DE2-418B-B606-71D527D9C1AE',
                          message_parts: 1,
                          message_price: 0.07,
                          require_input: 0,
                          schedule: 1436874701,
                          status: 'SUCCESS',
                          subaccount_id: 1,
                          to: '+61411111111',
                          to_type: 'mobile',
                          user_id: 1,
                          voice: 'female',
                        },
                        {
                          body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                          country: 'AU',
                          custom_string: 'this is a test',
                          date: 1436871253,
                          from: null,
                          lang: 'en-au',
                          machine_detection: 0,
                          message_id: 'D0C273EE-816D-4DF2-8E9D-9D9C65F168F3',
                          message_parts: 1,
                          message_price: 0.07,
                          require_input: 1,
                          schedule: 1436876011,
                          status: 'SUCCESS',
                          subaccount_id: 1,
                          to: '+61411111111',
                          to_type: 'mobile',
                          user_id: 1,
                          voice: 'female',
                        },
                        {
                          body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                          country: 'US',
                          custom_string: 'this is a test',
                          date: 1436871253,
                          from: null,
                          lang: 'en-au',
                          machine_detection: 0,
                          message_id: 'A1845B61-C404-4793-8661-97890C19C8A2',
                          message_parts: 1,
                          message_price: 0.07,
                          require_input: 1,
                          schedule: 1436876011,
                          status: 'SUCCESS',
                          subaccount_id: 1,
                          to: '+16783270696',
                          to_type: 'mobile',
                          user_id: 1,
                          voice: 'female',
                        },
                        {
                          body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                          country: 'US',
                          custom_string: 'this is a test',
                          date: 1436871253,
                          from: null,
                          lang: 'en-au',
                          machine_detection: 0,
                          message_id: 'DB545FAA-7325-465F-A696-8BDBFA8C1E49',
                          message_parts: 1,
                          message_price: 0.07,
                          require_input: 1,
                          schedule: 1436876011,
                          status: 'SUCCESS',
                          subaccount_id: 1,
                          to: '+16783275492',
                          to_type: 'mobile',
                          user_id: 1,
                          voice: 'female',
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
      summary: 'Calculate Price',
      tags: ['Voice'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            body: Type.String({ description: 'Your message.' }),
            country: Type.Optional(Type.String({ description: 'The country of the recipient.' })),
            custom_string: Type.Optional(
              Type.String({
                description:
                  'Your reference. Will be passed back with all replies and delivery reports.',
              }),
            ),
            lang: Type.Optional(
              Type.String({
                description: 'au (string, required) - See section on available languages.',
              }),
            ),
            list_id: Type.Optional(
              Type.Number({
                description:
                  "Your list ID if sending to a whole list. Can be used instead of 'to'.",
              }),
            ),
            require_input: Type.Optional(
              Type.Number({
                description:
                  'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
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
            voice: Type.String({ description: "Either 'female' or 'male'." }),
          },
          {
            examples: [
              {
                messages: [
                  {
                    body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
                    custom_string: 'this is a test',
                    lang: 'en-au',
                    schedule: 1436874701,
                    source: 'php',
                    to: '+61411111111',
                    voice: 'female',
                  },
                  {
                    body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                    custom_string: 'this is a test',
                    lang: 'en-au',
                    list_id: 428,
                    require_input: 1,
                    schedule: 1436876011,
                    source: 'php',
                    voice: 'female',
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
    '/voice/receipts',
    describeRoute({
      description: '',
      operationId: 'Get Voice receipts',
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
                          custom_string: null,
                          digits: '2',
                          error_code: null,
                          error_text: null,
                          message_id: '31BC271B-1E0C-45F6-9E7E-97186C46BB82',
                          message_type: 'voice',
                          status_code: '201',
                          status_text: 'Success: Message received on handset.',
                          timestamp: '1442381791',
                          timestamp_send: '1442381791',
                        },
                        {
                          custom_string: null,
                          digits: '5',
                          error_code: null,
                          error_text: null,
                          message_id: '23C8ADA3-FD8B-420B-801A-F829BB87AC6F',
                          message_type: 'voice',
                          status_code: '201',
                          status_text: 'Success: Message received on handset.',
                          timestamp: '1442381829',
                          timestamp_send: '1442381829',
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
      summary: 'Get Voice receipts',
      tags: ['Voice'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice/receipts',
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
                      digits: '2',
                      error_code: null,
                      error_text: null,
                      message_id: 'CEA5E06A-F4BF-4EC6-8315-B25087352DFA',
                      message_type: 'voice',
                      status_code: '201',
                      status_text: 'Success: Message received on handset.',
                      subaccount_id: 1746,
                      timestamp: '1489730505',
                      timestamp_send: '1489730505',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Test receipt has been added.',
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
      tags: ['Voice'],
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
    '/voice/receipts-read?date_before=:date_before',
    describeRoute({
      description: '',
      operationId: 'Marked Voice Receipts as Read',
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
                    response_msg: 'Receipts have been marked as read.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Marked Voice Receipts as Read',
      tags: ['Voice'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          date_before: Codec(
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
    '/voice/receipts/:message_id',
    describeRoute({
      description: '',
      operationId: 'Get Specific Voice Receipt',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      custom_string: 'custom string test',
                      digits: '6',
                      error_code: '',
                      error_text: '',
                      message_id: '1FCFEBBF-90F5-4198-AEBD-5DAEDBA3D7B1',
                      message_type: 'voice',
                      status_code: 'Sent',
                      status_text: 'Sent',
                      subaccount_id: 1039,
                      timestamp: '1461658202',
                      timestamp_send: '1461658202',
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
      summary: 'Get Specific Voice Receipt',
      tags: ['Voice'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ message_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice/send',
    describeRoute({
      description:
        'You can post **up to 1000 messages** with each API call.\n\nWe support some SSML tags allowing custom breaks or pauses to be entered, and the readout rate to be altered. [More info](https://help.clicksend.com/voice/how-to-adjust-tts-voice-calls).',
      operationId: 'Send a Voice Call',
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
                          from: null,
                          lang: 'en-au',
                          machine_detection: 0,
                          message_id: 'BF7AD270-0DE2-418B-B606-71D527D9C1AE',
                          message_parts: 1,
                          message_price: 0.07,
                          require_input: 1,
                          schedule: 1436874701,
                          status: 'SUCCESS',
                          subaccount_id: 1,
                          to: '+61411111111',
                          to_type: 'mobile',
                          user_id: 1,
                          voice: 'female',
                        },
                        {
                          body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                          carrier: 'Telstra',
                          country: 'AU',
                          custom_string: 'this is a test',
                          date: 1436871253,
                          from: null,
                          lang: 'en-au',
                          machine_detection: 0,
                          message_id: 'D0C273EE-816D-4DF2-8E9D-9D9C65F168F3',
                          message_parts: 1,
                          message_price: 0.07,
                          require_input: 0,
                          schedule: 1436876011,
                          status: 'SUCCESS',
                          subaccount_id: 1,
                          to: '+61411111111',
                          to_type: 'mobile',
                          user_id: 1,
                          voice: 'female',
                        },
                        {
                          body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                          carrier: '',
                          country: 'US',
                          custom_string: 'this is a test',
                          date: 1436871253,
                          from: null,
                          lang: 'en-au',
                          machine_detection: 0,
                          message_id: 'A1845B61-C404-4793-8661-97890C19C8A2',
                          message_parts: 1,
                          message_price: 0.07,
                          require_input: 0,
                          schedule: 1436876011,
                          status: 'SUCCESS',
                          subaccount_id: 1,
                          to: '+16783270696',
                          to_type: 'mobile',
                          user_id: 1,
                          voice: 'female',
                        },
                        {
                          body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                          carrier: '',
                          country: 'US',
                          custom_string: 'this is a test',
                          date: 1436871253,
                          from: null,
                          lang: 'en-au',
                          machine_detection: 0,
                          message_id: 'DB545FAA-7325-465F-A696-8BDBFA8C1E49',
                          message_parts: 1,
                          message_price: 0.07,
                          require_input: 0,
                          schedule: 1436876011,
                          status: 'SUCCESS',
                          subaccount_id: 1,
                          to: '+16783275492',
                          to_type: 'mobile',
                          user_id: 1,
                          voice: 'female',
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
      summary: 'Send a Voice Call',
      tags: ['Voice'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            body: Type.String({ description: 'Your message.' }),
            country: Type.Optional(Type.String({ description: 'The country of the recipient.' })),
            custom_string: Type.Optional(
              Type.String({
                description:
                  'Your reference. Will be passed back with all replies and delivery reports.',
              }),
            ),
            lang: Type.Optional(
              Type.String({
                description: 'au (string, required) - See section on available languages.',
              }),
            ),
            list_id: Type.Optional(
              Type.Number({
                description:
                  "Your list ID if sending to a whole list. Can be used instead of 'to'. Will override 'to' if both are used.",
              }),
            ),
            machine_detection: Type.Optional(
              Type.Number({
                description:
                  'Whether to attempt to detect an answering machine or voicemail service and leave a message (1 for on, 0 [default] for off)',
              }),
            ),
            require_input: Type.Optional(
              Type.Number({
                description:
                  'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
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
            voice: Type.String({ description: "Either 'female' or 'male'." }),
          },
          {
            examples: [
              {
                messages: [
                  {
                    body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
                    custom_string: 'this is a test',
                    lang: 'en-au',
                    machine_detection: 1,
                    require_input: 1,
                    schedule: 1436874701,
                    source: 'php',
                    to: '+61411111111',
                    voice: 'female',
                  },
                  {
                    body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                    custom_string: 'this is a test',
                    lang: 'en-au',
                    list_id: 428,
                    schedule: 1436876011,
                    source: 'php',
                    voice: 'female',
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
  .put(
    '/voice/:message_id/cancel',
    describeRoute({
      description: '',
      operationId: 'Cancel a Specific Voice Call',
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
                    response_msg: 'Voice have been cancelled.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Cancel a Specific Voice Call',
      tags: ['Voice'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ message_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
