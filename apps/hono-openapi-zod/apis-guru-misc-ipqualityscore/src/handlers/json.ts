import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  associated_names: z
                    .object({
                      names: z
                        .array(z.string().meta({ examples: ['names'] }))
                        .meta({ examples: [['names', 'names']] })
                        .exactOptional(),
                      status: z
                        .string()
                        .meta({ examples: ['Enterprise Plus or higher required.'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  associated_phone_numbers: z
                    .object({
                      phone_numbers: z
                        .array(z.string().meta({ examples: ['phone_numbers'] }))
                        .meta({ examples: [['phone_numbers', 'phone_numbers']] })
                        .exactOptional(),
                      status: z
                        .string()
                        .meta({ examples: ['Enterprise Plus or higher required.'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  catch_all: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  common: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  deliverability: z
                    .string()
                    .meta({ examples: ['high.'] })
                    .exactOptional(),
                  disposable: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  dns_valid: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  domain_age: z
                    .object({
                      human: z
                        .string()
                        .meta({ examples: ['9 years ago'] })
                        .exactOptional(),
                      iso: z
                        .string()
                        .meta({ examples: ['2013-09-10T14:18:53-04:00'] })
                        .exactOptional(),
                      timestamp: z
                        .number()
                        .meta({ examples: [1378837133] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  domain_velocity: z
                    .string()
                    .meta({ examples: ['none'] })
                    .exactOptional(),
                  first_name: z
                    .string()
                    .meta({ examples: ['Success.'] })
                    .exactOptional(),
                  first_seen: z
                    .object({
                      human: z
                        .string()
                        .meta({ examples: ['9 years ago'] })
                        .exactOptional(),
                      iso: z
                        .string()
                        .meta({ examples: ['2013-09-10T14:18:53-04:00'] })
                        .exactOptional(),
                      timestamp: z
                        .number()
                        .meta({ examples: [1378837133] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  fraud_score: z
                    .number()
                    .meta({ examples: [1] })
                    .exactOptional(),
                  frequent_complainer: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  generic: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  honeypot: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  leaked: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({ examples: ['Success.'] })
                    .exactOptional(),
                  overall_score: z
                    .number()
                    .meta({ examples: [2] })
                    .exactOptional(),
                  recent_abuse: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  request_id: z
                    .string()
                    .meta({ examples: ['8cib1Ircsadw3gB'] })
                    .exactOptional(),
                  sanitized_email: z
                    .string()
                    .meta({ examples: ['example@example.com'] })
                    .exactOptional(),
                  smtp_score: z
                    .number()
                    .meta({ examples: [5] })
                    .exactOptional(),
                  spam_trap_score: z
                    .string()
                    .meta({ examples: ['none.'] })
                    .exactOptional(),
                  success: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  suggested_domain: z
                    .string()
                    .meta({ examples: ['N/A'] })
                    .exactOptional(),
                  suspect: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  timed_out: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  user_activity: z
                    .string()
                    .meta({ examples: ['Enterprise L4+ required.'] })
                    .exactOptional(),
                  valid: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                }),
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
                z.object({
                  message: z
                    .string()
                    .meta({
                      examples: [
                        'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                      ],
                    })
                    .exactOptional(),
                  request_id: z
                    .string()
                    .meta({ examples: ['4OTORR352FU0p'] })
                    .exactOptional(),
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                }),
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
                z.object({
                  message: z
                    .string()
                    .meta({
                      examples: [
                        'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                      ],
                    })
                    .exactOptional(),
                  request_id: z
                    .string()
                    .meta({ examples: ['4OTORR352FU0p'] })
                    .exactOptional(),
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                }),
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
      z.object({
        YOUR_API_KEY_HERE: z.string().meta({ examples: ['asd24#sdfs322#'] }),
        USER_EMAIL_HERE: z.string().meta({ examples: ['example@example.com'] }),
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
                z.object({
                  VOIP: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  active: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  active_status: z
                    .string()
                    .meta({ examples: ['N/A'] })
                    .exactOptional(),
                  associated_email_addresses: z
                    .object({
                      emails: z
                        .array(z.string().meta({ examples: ['names'] }))
                        .meta({ examples: [['names', 'names']] })
                        .exactOptional(),
                      status: z
                        .string()
                        .meta({ examples: ['No associated emails found.'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  carrier: z
                    .string()
                    .meta({ examples: ['ONVOY, LLC'] })
                    .exactOptional(),
                  city: z
                    .string()
                    .meta({ examples: ['SEATTLE'] })
                    .exactOptional(),
                  country: z
                    .string()
                    .meta({ examples: ['US'] })
                    .exactOptional(),
                  dialing_code: z
                    .number()
                    .meta({ examples: [1] })
                    .exactOptional(),
                  do_not_call: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  formatted: z
                    .string()
                    .meta({ examples: ['+3234232342'] })
                    .exactOptional(),
                  fraud_score: z
                    .number()
                    .meta({ examples: [100] })
                    .exactOptional(),
                  leaked: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  line_type: z
                    .string()
                    .meta({ examples: ['VOIP'] })
                    .exactOptional(),
                  local_format: z
                    .string()
                    .meta({ examples: ['(206) 456-3059'] })
                    .exactOptional(),
                  mcc: z
                    .string()
                    .meta({ examples: ['N/A'] })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({ examples: ['Success.'] })
                    .exactOptional(),
                  mnc: z
                    .string()
                    .meta({ examples: ['N/A'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['N/A'] })
                    .exactOptional(),
                  prepaid: z
                    .string()
                    .meta({ examples: ['tempor ea proident quis'] })
                    .exactOptional(),
                  recent_abuse: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  region: z
                    .string()
                    .meta({ examples: ['WA'] })
                    .exactOptional(),
                  request_id: z
                    .string()
                    .meta({ examples: ['8ctDi1gwuP'] })
                    .exactOptional(),
                  risky: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  sms_domain: z
                    .string()
                    .meta({ examples: ['N/A'] })
                    .exactOptional(),
                  sms_email: z
                    .string()
                    .meta({ examples: ['N/A'] })
                    .exactOptional(),
                  spammer: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  success: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  timezone: z
                    .string()
                    .meta({ examples: ['America/Los_Angeles'] })
                    .exactOptional(),
                  user_activity: z
                    .string()
                    .meta({ examples: ['Enterprise L4+ required.'] })
                    .exactOptional(),
                  valid: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  zip_code: z
                    .string()
                    .meta({ examples: ['98104'] })
                    .exactOptional(),
                }),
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
                z.object({
                  message: z
                    .string()
                    .meta({
                      examples: [
                        'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                      ],
                    })
                    .exactOptional(),
                  request_id: z
                    .string()
                    .meta({ examples: ['4OTORR352FU0p'] })
                    .exactOptional(),
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                }),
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
                z.object({
                  message: z
                    .string()
                    .meta({
                      examples: [
                        'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                      ],
                    })
                    .exactOptional(),
                  request_id: z
                    .string()
                    .meta({ examples: ['4OTORR352FU0p'] })
                    .exactOptional(),
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                }),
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
      z.object({
        YOUR_API_KEY_HERE: z.string().meta({ examples: ['asd24#sdfs322#'] }),
        USER_PHONE_HERE: z.string().meta({ examples: ['18007132618'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        country: z
          .string()
          .meta({ examples: ['UK'] })
          .exactOptional(),
      }),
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
                z.object({
                  adult: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  category: z
                    .string()
                    .meta({ examples: ['Search Engine'] })
                    .exactOptional(),
                  content_type: z
                    .string()
                    .meta({ examples: ['text/html; charset=UTF-8'] })
                    .exactOptional(),
                  dns_valid: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  domain: z
                    .string()
                    .meta({ examples: ['google.com'] })
                    .exactOptional(),
                  domain_age: z
                    .object({
                      human: z
                        .string()
                        .meta({ examples: ['3 months ago'] })
                        .exactOptional(),
                      iso: z
                        .string()
                        .meta({ examples: ['2019-09-09T16:40:34-04:00'] })
                        .exactOptional(),
                      timestamp: z
                        .number()
                        .meta({ examples: [1568061634] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  domain_rank: z
                    .number()
                    .meta({ examples: [1] })
                    .exactOptional(),
                  ip_address: z
                    .string()
                    .meta({ examples: ['172.217.7.206'] })
                    .exactOptional(),
                  malware: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({ examples: ['Success.'] })
                    .exactOptional(),
                  page_size: z
                    .number()
                    .meta({ examples: [68553] })
                    .exactOptional(),
                  parking: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  phishing: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  request_id: z
                    .string()
                    .meta({ examples: ['4ZGSfWu9RDf3oH'] })
                    .exactOptional(),
                  risk_score: z
                    .number()
                    .meta({ examples: [0] })
                    .exactOptional(),
                  server: z
                    .string()
                    .meta({ examples: ['nginx'] })
                    .exactOptional(),
                  spamming: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  status_code: z
                    .number()
                    .meta({ examples: [200] })
                    .exactOptional(),
                  success: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  suspicious: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  unsafe: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                }),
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
                z.object({
                  message: z
                    .string()
                    .meta({
                      examples: [
                        'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                      ],
                    })
                    .exactOptional(),
                  request_id: z
                    .string()
                    .meta({ examples: ['4OTORR352FU0p'] })
                    .exactOptional(),
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                }),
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
                z.object({
                  message: z
                    .string()
                    .meta({
                      examples: [
                        'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
                      ],
                    })
                    .exactOptional(),
                  request_id: z
                    .string()
                    .meta({ examples: ['4OTORR352FU0p'] })
                    .exactOptional(),
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                }),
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
      z.object({
        YOUR_API_KEY_HERE: z.string().meta({ examples: ['asd24#sdfs322#'] }),
        URL_HERE: z.string().meta({ examples: ['https%3A%2F%2Fgoogle.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
