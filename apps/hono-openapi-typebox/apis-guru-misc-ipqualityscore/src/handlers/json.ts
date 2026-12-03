import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const jsonHandler = new Hono()
  .get(
    '/json/email/:YOUR_API_KEY_HERE/:USER_EMAIL_HERE',
    describeRoute({
      description: 'Email Validation',
      operationId: 'emailValidation',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    associated_names: {
                      names: ['names', 'names'],
                      status: 'Enterprise Plus or higher required.',
                    },
                    associated_phone_numbers: {
                      phone_numbers: ['phone_numbers', 'phone_numbers'],
                      status: 'Enterprise Plus or higher required.',
                    },
                    catch_all: true,
                    common: false,
                    deliverability: 'high.',
                    disposable: false,
                    dns_valid: true,
                    domain_age: {
                      human: '9 years ago',
                      iso: '2013-09-10T14:18:53-04:00',
                      timestamp: 1378837133,
                    },
                    domain_velocity: 'none',
                    first_name: 'Success.',
                    first_seen: {
                      human: '9 years ago',
                      iso: '2013-09-10T14:18:53-04:00',
                      timestamp: 1378837133,
                    },
                    fraud_score: 1,
                    frequent_complainer: false,
                    generic: false,
                    honeypot: false,
                    leaked: false,
                    message: 'Success.',
                    overall_score: 2,
                    recent_abuse: false,
                    request_id: '8cib1Ircsadw3gB',
                    sanitized_email: 'example@example.com',
                    smtp_score: 5,
                    spam_trap_score: 'none.',
                    success: true,
                    suggested_domain: 'N/A',
                    suspect: false,
                    timed_out: true,
                    user_activity: 'Enterprise L4+ required.',
                    valid: true,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    associated_names: Type.Optional(
                      Type.Object({
                        names: Type.Optional(
                          Type.Array(Type.String({ examples: ['names'] }), {
                            examples: [['names', 'names']],
                          }),
                        ),
                        status: Type.Optional(
                          Type.String({ examples: ['Enterprise Plus or higher required.'] }),
                        ),
                      }),
                    ),
                    associated_phone_numbers: Type.Optional(
                      Type.Object({
                        phone_numbers: Type.Optional(
                          Type.Array(Type.String({ examples: ['phone_numbers'] }), {
                            examples: [['phone_numbers', 'phone_numbers']],
                          }),
                        ),
                        status: Type.Optional(
                          Type.String({ examples: ['Enterprise Plus or higher required.'] }),
                        ),
                      }),
                    ),
                    catch_all: Type.Optional(Type.Boolean({ examples: [true] })),
                    common: Type.Optional(Type.Boolean({ examples: [false] })),
                    deliverability: Type.Optional(Type.String({ examples: ['high.'] })),
                    disposable: Type.Optional(Type.Boolean({ examples: [false] })),
                    dns_valid: Type.Optional(Type.Boolean({ examples: [true] })),
                    domain_age: Type.Optional(
                      Type.Object({
                        human: Type.Optional(Type.String({ examples: ['9 years ago'] })),
                        iso: Type.Optional(
                          Type.String({ examples: ['2013-09-10T14:18:53-04:00'] }),
                        ),
                        timestamp: Type.Optional(Type.Number({ examples: [1378837133] })),
                      }),
                    ),
                    domain_velocity: Type.Optional(Type.String({ examples: ['none'] })),
                    first_name: Type.Optional(Type.String({ examples: ['Success.'] })),
                    first_seen: Type.Optional(
                      Type.Object({
                        human: Type.Optional(Type.String({ examples: ['9 years ago'] })),
                        iso: Type.Optional(
                          Type.String({ examples: ['2013-09-10T14:18:53-04:00'] }),
                        ),
                        timestamp: Type.Optional(Type.Number({ examples: [1378837133] })),
                      }),
                    ),
                    fraud_score: Type.Optional(Type.Number({ examples: [1] })),
                    frequent_complainer: Type.Optional(Type.Boolean({ examples: [false] })),
                    generic: Type.Optional(Type.Boolean({ examples: [false] })),
                    honeypot: Type.Optional(Type.Boolean({ examples: [false] })),
                    leaked: Type.Optional(Type.Boolean({ examples: [false] })),
                    message: Type.Optional(Type.String({ examples: ['Success.'] })),
                    overall_score: Type.Optional(Type.Number({ examples: [2] })),
                    recent_abuse: Type.Optional(Type.Boolean({ examples: [false] })),
                    request_id: Type.Optional(Type.String({ examples: ['8cib1Ircsadw3gB'] })),
                    sanitized_email: Type.Optional(
                      Type.String({ examples: ['example@example.com'] }),
                    ),
                    smtp_score: Type.Optional(Type.Number({ examples: [5] })),
                    spam_trap_score: Type.Optional(Type.String({ examples: ['none.'] })),
                    success: Type.Optional(Type.Boolean({ examples: [true] })),
                    suggested_domain: Type.Optional(Type.String({ examples: ['N/A'] })),
                    suspect: Type.Optional(Type.Boolean({ examples: [false] })),
                    timed_out: Type.Optional(Type.Boolean({ examples: [true] })),
                    user_activity: Type.Optional(
                      Type.String({ examples: ['Enterprise L4+ required.'] }),
                    ),
                    valid: Type.Optional(Type.Boolean({ examples: [true] })),
                  }),
                ),
              ),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'Bad Request': {
                  value: {
                    message:
                      'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                    request_id: '4OTORR352FU0p',
                    success: false,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(
                      Type.String({
                        examples: [
                          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                        ],
                      }),
                    ),
                    request_id: Type.Optional(Type.String({ examples: ['4OTORR352FU0p'] })),
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                  }),
                ),
              ),
            },
          },
          description: 'Bad Request',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                'Unexpected error': {
                  value: {
                    message:
                      'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                    request_id: '4OTORR352FU0p',
                    success: false,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(
                      Type.String({
                        examples: [
                          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                        ],
                      }),
                    ),
                    request_id: Type.Optional(Type.String({ examples: ['4OTORR352FU0p'] })),
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                  }),
                ),
              ),
            },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Email Validation',
      tags: ['email_validation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          YOUR_API_KEY_HERE: Type.String({ examples: ['asd24#sdfs322#'] }),
          USER_EMAIL_HERE: Type.String({ examples: ['example@example.com'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/json/phone/:YOUR_API_KEY_HERE/:USER_PHONE_HERE',
    describeRoute({
      description: 'Phone Validation',
      operationId: 'phoneValidation',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    VOIP: true,
                    active: true,
                    active_status: 'N/A',
                    associated_email_addresses: {
                      emails: ['names', 'names'],
                      status: 'No associated emails found.',
                    },
                    carrier: 'ONVOY, LLC',
                    city: 'SEATTLE',
                    country: 'US',
                    dialing_code: 1,
                    do_not_call: false,
                    formatted: '+3234232342',
                    fraud_score: 100,
                    leaked: false,
                    line_type: 'VOIP',
                    local_format: '(206) 456-3059',
                    mcc: 'N/A',
                    message: 'Success.',
                    mnc: 'N/A',
                    name: 'N/A',
                    prepaid: 'tempor ea proident quis',
                    recent_abuse: true,
                    region: 'WA',
                    request_id: '8ctDi1gwuP',
                    risky: true,
                    sms_domain: 'N/A',
                    sms_email: 'N/A',
                    spammer: false,
                    success: true,
                    timezone: 'America/Los_Angeles',
                    user_activity: 'Enterprise L4+ required.',
                    valid: true,
                    zip_code: '98104',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    VOIP: Type.Optional(Type.Boolean({ examples: [true] })),
                    active: Type.Optional(Type.Boolean({ examples: [true] })),
                    active_status: Type.Optional(Type.String({ examples: ['N/A'] })),
                    associated_email_addresses: Type.Optional(
                      Type.Object({
                        emails: Type.Optional(
                          Type.Array(Type.String({ examples: ['names'] }), {
                            examples: [['names', 'names']],
                          }),
                        ),
                        status: Type.Optional(
                          Type.String({ examples: ['No associated emails found.'] }),
                        ),
                      }),
                    ),
                    carrier: Type.Optional(Type.String({ examples: ['ONVOY, LLC'] })),
                    city: Type.Optional(Type.String({ examples: ['SEATTLE'] })),
                    country: Type.Optional(Type.String({ examples: ['US'] })),
                    dialing_code: Type.Optional(Type.Number({ examples: [1] })),
                    do_not_call: Type.Optional(Type.Boolean({ examples: [false] })),
                    formatted: Type.Optional(Type.String({ examples: ['+3234232342'] })),
                    fraud_score: Type.Optional(Type.Number({ examples: [100] })),
                    leaked: Type.Optional(Type.Boolean({ examples: [false] })),
                    line_type: Type.Optional(Type.String({ examples: ['VOIP'] })),
                    local_format: Type.Optional(Type.String({ examples: ['(206) 456-3059'] })),
                    mcc: Type.Optional(Type.String({ examples: ['N/A'] })),
                    message: Type.Optional(Type.String({ examples: ['Success.'] })),
                    mnc: Type.Optional(Type.String({ examples: ['N/A'] })),
                    name: Type.Optional(Type.String({ examples: ['N/A'] })),
                    prepaid: Type.Optional(Type.String({ examples: ['tempor ea proident quis'] })),
                    recent_abuse: Type.Optional(Type.Boolean({ examples: [true] })),
                    region: Type.Optional(Type.String({ examples: ['WA'] })),
                    request_id: Type.Optional(Type.String({ examples: ['8ctDi1gwuP'] })),
                    risky: Type.Optional(Type.Boolean({ examples: [true] })),
                    sms_domain: Type.Optional(Type.String({ examples: ['N/A'] })),
                    sms_email: Type.Optional(Type.String({ examples: ['N/A'] })),
                    spammer: Type.Optional(Type.Boolean({ examples: [false] })),
                    success: Type.Optional(Type.Boolean({ examples: [true] })),
                    timezone: Type.Optional(Type.String({ examples: ['America/Los_Angeles'] })),
                    user_activity: Type.Optional(
                      Type.String({ examples: ['Enterprise L4+ required.'] }),
                    ),
                    valid: Type.Optional(Type.Boolean({ examples: [true] })),
                    zip_code: Type.Optional(Type.String({ examples: ['98104'] })),
                  }),
                ),
              ),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'Bad Request': {
                  value: {
                    message:
                      'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                    request_id: '4OTORR352FU0p',
                    success: false,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(
                      Type.String({
                        examples: [
                          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                        ],
                      }),
                    ),
                    request_id: Type.Optional(Type.String({ examples: ['4OTORR352FU0p'] })),
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                  }),
                ),
              ),
            },
          },
          description: 'Bad Request',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                'Unexpected error': {
                  value: {
                    message:
                      'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                    request_id: '4OTORR352FU0p',
                    success: false,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(
                      Type.String({
                        examples: [
                          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                        ],
                      }),
                    ),
                    request_id: Type.Optional(Type.String({ examples: ['4OTORR352FU0p'] })),
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                  }),
                ),
              ),
            },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Phone Validation',
      tags: ['phone_validation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          YOUR_API_KEY_HERE: Type.String({ examples: ['asd24#sdfs322#'] }),
          USER_PHONE_HERE: Type.String({ examples: ['18007132618'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ country: Type.Optional(Type.String({ examples: ['UK'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/json/url/:YOUR_API_KEY_HERE/:URL_HERE',
    describeRoute({
      description: 'Malicious URL Scanner',
      operationId: 'maliciousUrlScanner',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    adult: false,
                    category: 'Search Engine',
                    content_type: 'text/html; charset=UTF-8',
                    dns_valid: true,
                    domain: 'google.com',
                    domain_age: {
                      human: '3 months ago',
                      iso: '2019-09-09T16:40:34-04:00',
                      timestamp: 1568061634,
                    },
                    domain_rank: 1,
                    ip_address: '172.217.7.206',
                    malware: false,
                    message: 'Success.',
                    page_size: 68553,
                    parking: false,
                    phishing: false,
                    request_id: '4ZGSfWu9RDf3oH',
                    risk_score: 0,
                    server: 'nginx',
                    spamming: false,
                    status_code: 200,
                    success: true,
                    suspicious: false,
                    unsafe: true,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    adult: Type.Optional(Type.Boolean({ examples: [false] })),
                    category: Type.Optional(Type.String({ examples: ['Search Engine'] })),
                    content_type: Type.Optional(
                      Type.String({ examples: ['text/html; charset=UTF-8'] }),
                    ),
                    dns_valid: Type.Optional(Type.Boolean({ examples: [true] })),
                    domain: Type.Optional(Type.String({ examples: ['google.com'] })),
                    domain_age: Type.Optional(
                      Type.Object({
                        human: Type.Optional(Type.String({ examples: ['3 months ago'] })),
                        iso: Type.Optional(
                          Type.String({ examples: ['2019-09-09T16:40:34-04:00'] }),
                        ),
                        timestamp: Type.Optional(Type.Number({ examples: [1568061634] })),
                      }),
                    ),
                    domain_rank: Type.Optional(Type.Number({ examples: [1] })),
                    ip_address: Type.Optional(Type.String({ examples: ['172.217.7.206'] })),
                    malware: Type.Optional(Type.Boolean({ examples: [false] })),
                    message: Type.Optional(Type.String({ examples: ['Success.'] })),
                    page_size: Type.Optional(Type.Number({ examples: [68553] })),
                    parking: Type.Optional(Type.Boolean({ examples: [false] })),
                    phishing: Type.Optional(Type.Boolean({ examples: [false] })),
                    request_id: Type.Optional(Type.String({ examples: ['4ZGSfWu9RDf3oH'] })),
                    risk_score: Type.Optional(Type.Number({ examples: [0] })),
                    server: Type.Optional(Type.String({ examples: ['nginx'] })),
                    spamming: Type.Optional(Type.Boolean({ examples: [false] })),
                    status_code: Type.Optional(Type.Number({ examples: [200] })),
                    success: Type.Optional(Type.Boolean({ examples: [true] })),
                    suspicious: Type.Optional(Type.Boolean({ examples: [false] })),
                    unsafe: Type.Optional(Type.Boolean({ examples: [true] })),
                  }),
                ),
              ),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                'Bad Request': {
                  value: {
                    message:
                      'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                    request_id: '4OTORR352FU0p',
                    success: false,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(
                      Type.String({
                        examples: [
                          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                        ],
                      }),
                    ),
                    request_id: Type.Optional(Type.String({ examples: ['4OTORR352FU0p'] })),
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                  }),
                ),
              ),
            },
          },
          description: 'Bad Request',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                'Unexpected error': {
                  value: {
                    message:
                      'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                    request_id: '4OTORR352FU0p',
                    success: false,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(
                      Type.String({
                        examples: [
                          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                        ],
                      }),
                    ),
                    request_id: Type.Optional(Type.String({ examples: ['4OTORR352FU0p'] })),
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                  }),
                ),
              ),
            },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Malicious URL Scanner',
      tags: ['malicious_url_scanner'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          YOUR_API_KEY_HERE: Type.String({ examples: ['asd24#sdfs322#'] }),
          URL_HERE: Type.String({ examples: ['https%3A%2F%2Fgoogle.com'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
