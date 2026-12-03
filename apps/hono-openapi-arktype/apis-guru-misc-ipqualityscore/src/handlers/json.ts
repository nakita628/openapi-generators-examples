import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  'associated_names?': type({ 'names?': 'string[]', 'status?': 'string' }),
                  'associated_phone_numbers?': type({
                    'phone_numbers?': 'string[]',
                    'status?': 'string',
                  }),
                  'catch_all?': 'boolean',
                  'common?': 'boolean',
                  'deliverability?': 'string',
                  'disposable?': 'boolean',
                  'dns_valid?': 'boolean',
                  'domain_age?': type({
                    'human?': 'string',
                    'iso?': 'string',
                    'timestamp?': 'number',
                  }),
                  'domain_velocity?': 'string',
                  'first_name?': 'string',
                  'first_seen?': type({
                    'human?': 'string',
                    'iso?': 'string',
                    'timestamp?': 'number',
                  }),
                  'fraud_score?': 'number',
                  'frequent_complainer?': 'boolean',
                  'generic?': 'boolean',
                  'honeypot?': 'boolean',
                  'leaked?': 'boolean',
                  'message?': 'string',
                  'overall_score?': 'number',
                  'recent_abuse?': 'boolean',
                  'request_id?': 'string',
                  'sanitized_email?': 'string',
                  'smtp_score?': 'number',
                  'spam_trap_score?': 'string',
                  'success?': 'boolean',
                  'suggested_domain?': 'string',
                  'suspect?': 'boolean',
                  'timed_out?': 'boolean',
                  'user_activity?': 'string',
                  'valid?': 'boolean',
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
                type({ 'message?': 'string', 'request_id?': 'string', 'success?': 'boolean' }),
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
                type({ 'message?': 'string', 'request_id?': 'string', 'success?': 'boolean' }),
              ),
            },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Email Validation',
      tags: ['email_validation'],
    }),
    validator('param', type({ YOUR_API_KEY_HERE: 'string', USER_EMAIL_HERE: 'string' })),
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
                type({
                  'VOIP?': 'boolean',
                  'active?': 'boolean',
                  'active_status?': 'string',
                  'associated_email_addresses?': type({
                    'emails?': 'string[]',
                    'status?': 'string',
                  }),
                  'carrier?': 'string',
                  'city?': 'string',
                  'country?': 'string',
                  'dialing_code?': 'number',
                  'do_not_call?': 'boolean',
                  'formatted?': 'string',
                  'fraud_score?': 'number',
                  'leaked?': 'boolean',
                  'line_type?': 'string',
                  'local_format?': 'string',
                  'mcc?': 'string',
                  'message?': 'string',
                  'mnc?': 'string',
                  'name?': 'string',
                  'prepaid?': 'string',
                  'recent_abuse?': 'boolean',
                  'region?': 'string',
                  'request_id?': 'string',
                  'risky?': 'boolean',
                  'sms_domain?': 'string',
                  'sms_email?': 'string',
                  'spammer?': 'boolean',
                  'success?': 'boolean',
                  'timezone?': 'string',
                  'user_activity?': 'string',
                  'valid?': 'boolean',
                  'zip_code?': 'string',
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
                type({ 'message?': 'string', 'request_id?': 'string', 'success?': 'boolean' }),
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
                type({ 'message?': 'string', 'request_id?': 'string', 'success?': 'boolean' }),
              ),
            },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Phone Validation',
      tags: ['phone_validation'],
    }),
    validator('param', type({ YOUR_API_KEY_HERE: 'string', USER_PHONE_HERE: 'string' })),
    validator('query', type({ 'country?': 'string' })),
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
                type({
                  'adult?': 'boolean',
                  'category?': 'string',
                  'content_type?': 'string',
                  'dns_valid?': 'boolean',
                  'domain?': 'string',
                  'domain_age?': type({
                    'human?': 'string',
                    'iso?': 'string',
                    'timestamp?': 'number',
                  }),
                  'domain_rank?': 'number',
                  'ip_address?': 'string',
                  'malware?': 'boolean',
                  'message?': 'string',
                  'page_size?': 'number',
                  'parking?': 'boolean',
                  'phishing?': 'boolean',
                  'request_id?': 'string',
                  'risk_score?': 'number',
                  'server?': 'string',
                  'spamming?': 'boolean',
                  'status_code?': 'number',
                  'success?': 'boolean',
                  'suspicious?': 'boolean',
                  'unsafe?': 'boolean',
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
                type({ 'message?': 'string', 'request_id?': 'string', 'success?': 'boolean' }),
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
                type({ 'message?': 'string', 'request_id?': 'string', 'success?': 'boolean' }),
              ),
            },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Malicious URL Scanner',
      tags: ['malicious_url_scanner'],
    }),
    validator('param', type({ YOUR_API_KEY_HERE: 'string', URL_HERE: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
