import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    associated_names: v.partial(
                      v.object({
                        names: v.pipe(
                          v.array(v.pipe(v.string(), v.metadata({ examples: ['names'] }))),
                          v.metadata({ examples: [['names', 'names']] }),
                        ),
                        status: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['Enterprise Plus or higher required.'] }),
                        ),
                      }),
                    ),
                    associated_phone_numbers: v.partial(
                      v.object({
                        phone_numbers: v.pipe(
                          v.array(v.pipe(v.string(), v.metadata({ examples: ['phone_numbers'] }))),
                          v.metadata({ examples: [['phone_numbers', 'phone_numbers']] }),
                        ),
                        status: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['Enterprise Plus or higher required.'] }),
                        ),
                      }),
                    ),
                    catch_all: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    common: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    deliverability: v.pipe(v.string(), v.metadata({ examples: ['high.'] })),
                    disposable: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    dns_valid: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    domain_age: v.partial(
                      v.object({
                        human: v.pipe(v.string(), v.metadata({ examples: ['9 years ago'] })),
                        iso: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['2013-09-10T14:18:53-04:00'] }),
                        ),
                        timestamp: v.pipe(v.number(), v.metadata({ examples: [1378837133] })),
                      }),
                    ),
                    domain_velocity: v.pipe(v.string(), v.metadata({ examples: ['none'] })),
                    first_name: v.pipe(v.string(), v.metadata({ examples: ['Success.'] })),
                    first_seen: v.partial(
                      v.object({
                        human: v.pipe(v.string(), v.metadata({ examples: ['9 years ago'] })),
                        iso: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['2013-09-10T14:18:53-04:00'] }),
                        ),
                        timestamp: v.pipe(v.number(), v.metadata({ examples: [1378837133] })),
                      }),
                    ),
                    fraud_score: v.pipe(v.number(), v.metadata({ examples: [1] })),
                    frequent_complainer: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    generic: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    honeypot: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    leaked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    message: v.pipe(v.string(), v.metadata({ examples: ['Success.'] })),
                    overall_score: v.pipe(v.number(), v.metadata({ examples: [2] })),
                    recent_abuse: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    request_id: v.pipe(v.string(), v.metadata({ examples: ['8cib1Ircsadw3gB'] })),
                    sanitized_email: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['example@example.com'] }),
                    ),
                    smtp_score: v.pipe(v.number(), v.metadata({ examples: [5] })),
                    spam_trap_score: v.pipe(v.string(), v.metadata({ examples: ['none.'] })),
                    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    suggested_domain: v.pipe(v.string(), v.metadata({ examples: ['N/A'] })),
                    suspect: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    timed_out: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    user_activity: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Enterprise L4+ required.'] }),
                    ),
                    valid: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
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
                v.partial(
                  v.object({
                    message: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                        ],
                      }),
                    ),
                    request_id: v.pipe(v.string(), v.metadata({ examples: ['4OTORR352FU0p'] })),
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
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
                v.partial(
                  v.object({
                    message: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                        ],
                      }),
                    ),
                    request_id: v.pipe(v.string(), v.metadata({ examples: ['4OTORR352FU0p'] })),
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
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
      v.object({
        YOUR_API_KEY_HERE: v.pipe(v.string(), v.metadata({ examples: ['asd24#sdfs322#'] })),
        USER_EMAIL_HERE: v.pipe(v.string(), v.metadata({ examples: ['example@example.com'] })),
      }),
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
                v.partial(
                  v.object({
                    VOIP: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    active: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    active_status: v.pipe(v.string(), v.metadata({ examples: ['N/A'] })),
                    associated_email_addresses: v.partial(
                      v.object({
                        emails: v.pipe(
                          v.array(v.pipe(v.string(), v.metadata({ examples: ['names'] }))),
                          v.metadata({ examples: [['names', 'names']] }),
                        ),
                        status: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['No associated emails found.'] }),
                        ),
                      }),
                    ),
                    carrier: v.pipe(v.string(), v.metadata({ examples: ['ONVOY, LLC'] })),
                    city: v.pipe(v.string(), v.metadata({ examples: ['SEATTLE'] })),
                    country: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
                    dialing_code: v.pipe(v.number(), v.metadata({ examples: [1] })),
                    do_not_call: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    formatted: v.pipe(v.string(), v.metadata({ examples: ['+3234232342'] })),
                    fraud_score: v.pipe(v.number(), v.metadata({ examples: [100] })),
                    leaked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    line_type: v.pipe(v.string(), v.metadata({ examples: ['VOIP'] })),
                    local_format: v.pipe(v.string(), v.metadata({ examples: ['(206) 456-3059'] })),
                    mcc: v.pipe(v.string(), v.metadata({ examples: ['N/A'] })),
                    message: v.pipe(v.string(), v.metadata({ examples: ['Success.'] })),
                    mnc: v.pipe(v.string(), v.metadata({ examples: ['N/A'] })),
                    name: v.pipe(v.string(), v.metadata({ examples: ['N/A'] })),
                    prepaid: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['tempor ea proident quis'] }),
                    ),
                    recent_abuse: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    region: v.pipe(v.string(), v.metadata({ examples: ['WA'] })),
                    request_id: v.pipe(v.string(), v.metadata({ examples: ['8ctDi1gwuP'] })),
                    risky: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    sms_domain: v.pipe(v.string(), v.metadata({ examples: ['N/A'] })),
                    sms_email: v.pipe(v.string(), v.metadata({ examples: ['N/A'] })),
                    spammer: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    timezone: v.pipe(v.string(), v.metadata({ examples: ['America/Los_Angeles'] })),
                    user_activity: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Enterprise L4+ required.'] }),
                    ),
                    valid: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    zip_code: v.pipe(v.string(), v.metadata({ examples: ['98104'] })),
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
                v.partial(
                  v.object({
                    message: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                        ],
                      }),
                    ),
                    request_id: v.pipe(v.string(), v.metadata({ examples: ['4OTORR352FU0p'] })),
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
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
                v.partial(
                  v.object({
                    message: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                        ],
                      }),
                    ),
                    request_id: v.pipe(v.string(), v.metadata({ examples: ['4OTORR352FU0p'] })),
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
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
      v.object({
        YOUR_API_KEY_HERE: v.pipe(v.string(), v.metadata({ examples: ['asd24#sdfs322#'] })),
        USER_PHONE_HERE: v.pipe(v.string(), v.metadata({ examples: ['18007132618'] })),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ country: v.pipe(v.string(), v.metadata({ examples: ['UK'] })) })),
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
                v.partial(
                  v.object({
                    adult: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    category: v.pipe(v.string(), v.metadata({ examples: ['Search Engine'] })),
                    content_type: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['text/html; charset=UTF-8'] }),
                    ),
                    dns_valid: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    domain: v.pipe(v.string(), v.metadata({ examples: ['google.com'] })),
                    domain_age: v.partial(
                      v.object({
                        human: v.pipe(v.string(), v.metadata({ examples: ['3 months ago'] })),
                        iso: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['2019-09-09T16:40:34-04:00'] }),
                        ),
                        timestamp: v.pipe(v.number(), v.metadata({ examples: [1568061634] })),
                      }),
                    ),
                    domain_rank: v.pipe(v.number(), v.metadata({ examples: [1] })),
                    ip_address: v.pipe(v.string(), v.metadata({ examples: ['172.217.7.206'] })),
                    malware: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    message: v.pipe(v.string(), v.metadata({ examples: ['Success.'] })),
                    page_size: v.pipe(v.number(), v.metadata({ examples: [68553] })),
                    parking: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    phishing: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    request_id: v.pipe(v.string(), v.metadata({ examples: ['4ZGSfWu9RDf3oH'] })),
                    risk_score: v.pipe(v.number(), v.metadata({ examples: [0] })),
                    server: v.pipe(v.string(), v.metadata({ examples: ['nginx'] })),
                    spamming: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    status_code: v.pipe(v.number(), v.metadata({ examples: [200] })),
                    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    suspicious: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    unsafe: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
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
                v.partial(
                  v.object({
                    message: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                        ],
                      }),
                    ),
                    request_id: v.pipe(v.string(), v.metadata({ examples: ['4OTORR352FU0p'] })),
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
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
                v.partial(
                  v.object({
                    message: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                        ],
                      }),
                    ),
                    request_id: v.pipe(v.string(), v.metadata({ examples: ['4OTORR352FU0p'] })),
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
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
      v.object({
        YOUR_API_KEY_HERE: v.pipe(v.string(), v.metadata({ examples: ['asd24#sdfs322#'] })),
        URL_HERE: v.pipe(v.string(), v.metadata({ examples: ['https%3A%2F%2Fgoogle.com'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
