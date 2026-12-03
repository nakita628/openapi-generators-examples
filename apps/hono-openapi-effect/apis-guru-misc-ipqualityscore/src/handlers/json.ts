import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    associated_names: Schema.optionalKey(
                      Schema.Struct({
                        names: Schema.optionalKey(
                          Schema.Array(
                            Schema.String.annotate({ jsonSchemaExamples: ['names'] }),
                          ).annotate({ jsonSchemaExamples: [['names', 'names']] }),
                        ),
                        status: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['Enterprise Plus or higher required.'],
                          }),
                        ),
                      }),
                    ),
                    associated_phone_numbers: Schema.optionalKey(
                      Schema.Struct({
                        phone_numbers: Schema.optionalKey(
                          Schema.Array(
                            Schema.String.annotate({ jsonSchemaExamples: ['phone_numbers'] }),
                          ).annotate({ jsonSchemaExamples: [['phone_numbers', 'phone_numbers']] }),
                        ),
                        status: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['Enterprise Plus or higher required.'],
                          }),
                        ),
                      }),
                    ),
                    catch_all: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    common: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    deliverability: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['high.'] }),
                    ),
                    disposable: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    dns_valid: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    domain_age: Schema.optionalKey(
                      Schema.Struct({
                        human: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['9 years ago'] }),
                        ),
                        iso: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2013-09-10T14:18:53-04:00'],
                          }),
                        ),
                        timestamp: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [1378837133] }),
                        ),
                      }),
                    ),
                    domain_velocity: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['none'] }),
                    ),
                    first_name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Success.'] }),
                    ),
                    first_seen: Schema.optionalKey(
                      Schema.Struct({
                        human: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['9 years ago'] }),
                        ),
                        iso: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2013-09-10T14:18:53-04:00'],
                          }),
                        ),
                        timestamp: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [1378837133] }),
                        ),
                      }),
                    ),
                    fraud_score: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                    ),
                    frequent_complainer: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    generic: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    honeypot: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    leaked: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Success.'] }),
                    ),
                    overall_score: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [2] }),
                    ),
                    recent_abuse: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['8cib1Ircsadw3gB'] }),
                    ),
                    sanitized_email: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['example@example.com'] }),
                    ),
                    smtp_score: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [5] }),
                    ),
                    spam_trap_score: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['none.'] }),
                    ),
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    suggested_domain: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['N/A'] }),
                    ),
                    suspect: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    timed_out: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    user_activity: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Enterprise L4+ required.'] }),
                    ),
                    valid: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                        ],
                      }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['4OTORR352FU0p'] }),
                    ),
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                        ],
                      }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['4OTORR352FU0p'] }),
                    ),
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          YOUR_API_KEY_HERE: Schema.String.annotate({ jsonSchemaExamples: ['asd24#sdfs322#'] }),
          USER_EMAIL_HERE: Schema.String.annotate({ jsonSchemaExamples: ['example@example.com'] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    VOIP: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    active: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    active_status: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['N/A'] }),
                    ),
                    associated_email_addresses: Schema.optionalKey(
                      Schema.Struct({
                        emails: Schema.optionalKey(
                          Schema.Array(
                            Schema.String.annotate({ jsonSchemaExamples: ['names'] }),
                          ).annotate({ jsonSchemaExamples: [['names', 'names']] }),
                        ),
                        status: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['No associated emails found.'],
                          }),
                        ),
                      }),
                    ),
                    carrier: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['ONVOY, LLC'] }),
                    ),
                    city: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['SEATTLE'] }),
                    ),
                    country: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['US'] }),
                    ),
                    dialing_code: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                    ),
                    do_not_call: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    formatted: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['+3234232342'] }),
                    ),
                    fraud_score: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [100] }),
                    ),
                    leaked: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    line_type: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['VOIP'] }),
                    ),
                    local_format: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['(206) 456-3059'] }),
                    ),
                    mcc: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['N/A'] }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Success.'] }),
                    ),
                    mnc: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['N/A'] }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['N/A'] }),
                    ),
                    prepaid: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['tempor ea proident quis'] }),
                    ),
                    recent_abuse: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    region: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['WA'] }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['8ctDi1gwuP'] }),
                    ),
                    risky: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    sms_domain: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['N/A'] }),
                    ),
                    sms_email: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['N/A'] }),
                    ),
                    spammer: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    timezone: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['America/Los_Angeles'] }),
                    ),
                    user_activity: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Enterprise L4+ required.'] }),
                    ),
                    valid: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    zip_code: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['98104'] }),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                        ],
                      }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['4OTORR352FU0p'] }),
                    ),
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                        ],
                      }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['4OTORR352FU0p'] }),
                    ),
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          YOUR_API_KEY_HERE: Schema.String.annotate({ jsonSchemaExamples: ['asd24#sdfs322#'] }),
          USER_PHONE_HERE: Schema.String.annotate({ jsonSchemaExamples: ['18007132618'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['UK'] })),
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    adult: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    category: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Search Engine'] }),
                    ),
                    content_type: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['text/html; charset=UTF-8'] }),
                    ),
                    dns_valid: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    domain: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['google.com'] }),
                    ),
                    domain_age: Schema.optionalKey(
                      Schema.Struct({
                        human: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['3 months ago'] }),
                        ),
                        iso: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2019-09-09T16:40:34-04:00'],
                          }),
                        ),
                        timestamp: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [1568061634] }),
                        ),
                      }),
                    ),
                    domain_rank: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                    ),
                    ip_address: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['172.217.7.206'] }),
                    ),
                    malware: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Success.'] }),
                    ),
                    page_size: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [68553] }),
                    ),
                    parking: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    phishing: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['4ZGSfWu9RDf3oH'] }),
                    ),
                    risk_score: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                    ),
                    server: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['nginx'] }),
                    ),
                    spamming: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    status_code: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [200] }),
                    ),
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    suspicious: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    unsafe: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                        ],
                      }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['4OTORR352FU0p'] }),
                    ),
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                        ],
                      }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['4OTORR352FU0p'] }),
                    ),
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          YOUR_API_KEY_HERE: Schema.String.annotate({ jsonSchemaExamples: ['asd24#sdfs322#'] }),
          URL_HERE: Schema.String.annotate({ jsonSchemaExamples: ['https%3A%2F%2Fgoogle.com'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
