import { t, type UnwrapSchema } from 'elysia'

export const JsonModel = {
  emailValidationParams: t.Object({
    YOUR_API_KEY_HERE: t.String({ example: 'asd24#sdfs322#' }),
    USER_EMAIL_HERE: t.String({ example: 'example@example.com' }),
  }),
  emailValidationResponse200: t.Object({
    associated_names: t.Optional(
      t.Object({
        names: t.Optional(t.Array(t.String({ example: 'names' }), { example: ['names', 'names'] })),
        status: t.Optional(t.String({ example: 'Enterprise Plus or higher required.' })),
      }),
    ),
    associated_phone_numbers: t.Optional(
      t.Object({
        phone_numbers: t.Optional(
          t.Array(t.String({ example: 'phone_numbers' }), {
            example: ['phone_numbers', 'phone_numbers'],
          }),
        ),
        status: t.Optional(t.String({ example: 'Enterprise Plus or higher required.' })),
      }),
    ),
    catch_all: t.Optional(t.Boolean({ example: true })),
    common: t.Optional(t.Boolean({ example: false })),
    deliverability: t.Optional(t.String({ example: 'high.' })),
    disposable: t.Optional(t.Boolean({ example: false })),
    dns_valid: t.Optional(t.Boolean({ example: true })),
    domain_age: t.Optional(
      t.Object({
        human: t.Optional(t.String({ example: '9 years ago' })),
        iso: t.Optional(t.String({ example: '2013-09-10T14:18:53-04:00' })),
        timestamp: t.Optional(t.Number({ example: 1378837133 })),
      }),
    ),
    domain_velocity: t.Optional(t.String({ example: 'none' })),
    first_name: t.Optional(t.String({ example: 'Success.' })),
    first_seen: t.Optional(
      t.Object({
        human: t.Optional(t.String({ example: '9 years ago' })),
        iso: t.Optional(t.String({ example: '2013-09-10T14:18:53-04:00' })),
        timestamp: t.Optional(t.Number({ example: 1378837133 })),
      }),
    ),
    fraud_score: t.Optional(t.Number({ example: 1 })),
    frequent_complainer: t.Optional(t.Boolean({ example: false })),
    generic: t.Optional(t.Boolean({ example: false })),
    honeypot: t.Optional(t.Boolean({ example: false })),
    leaked: t.Optional(t.Boolean({ example: false })),
    message: t.Optional(t.String({ example: 'Success.' })),
    overall_score: t.Optional(t.Number({ example: 2 })),
    recent_abuse: t.Optional(t.Boolean({ example: false })),
    request_id: t.Optional(t.String({ example: '8cib1Ircsadw3gB' })),
    sanitized_email: t.Optional(t.String({ example: 'example@example.com' })),
    smtp_score: t.Optional(t.Number({ example: 5 })),
    spam_trap_score: t.Optional(t.String({ example: 'none.' })),
    success: t.Optional(t.Boolean({ example: true })),
    suggested_domain: t.Optional(t.String({ example: 'N/A' })),
    suspect: t.Optional(t.Boolean({ example: false })),
    timed_out: t.Optional(t.Boolean({ example: true })),
    user_activity: t.Optional(t.String({ example: 'Enterprise L4+ required.' })),
    valid: t.Optional(t.Boolean({ example: true })),
  }),
  emailValidationResponse400: t.Object({
    message: t.Optional(
      t.String({
        example:
          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
      }),
    ),
    request_id: t.Optional(t.String({ example: '4OTORR352FU0p' })),
    success: t.Optional(t.Boolean({ example: false })),
  }),
  emailValidationResponse500: t.Object({
    message: t.Optional(
      t.String({
        example:
          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
      }),
    ),
    request_id: t.Optional(t.String({ example: '4OTORR352FU0p' })),
    success: t.Optional(t.Boolean({ example: false })),
  }),
  phoneValidationParams: t.Object({
    YOUR_API_KEY_HERE: t.String({ example: 'asd24#sdfs322#' }),
    USER_PHONE_HERE: t.String({ example: '18007132618' }),
  }),
  phoneValidationQuery: t.Object({ country: t.Optional(t.String({ example: 'UK' })) }),
  phoneValidationResponse200: t.Object({
    VOIP: t.Optional(t.Boolean({ example: true })),
    active: t.Optional(t.Boolean({ example: true })),
    active_status: t.Optional(t.String({ example: 'N/A' })),
    associated_email_addresses: t.Optional(
      t.Object({
        emails: t.Optional(
          t.Array(t.String({ example: 'names' }), { example: ['names', 'names'] }),
        ),
        status: t.Optional(t.String({ example: 'No associated emails found.' })),
      }),
    ),
    carrier: t.Optional(t.String({ example: 'ONVOY, LLC' })),
    city: t.Optional(t.String({ example: 'SEATTLE' })),
    country: t.Optional(t.String({ example: 'US' })),
    dialing_code: t.Optional(t.Number({ example: 1 })),
    do_not_call: t.Optional(t.Boolean({ example: false })),
    formatted: t.Optional(t.String({ example: '+3234232342' })),
    fraud_score: t.Optional(t.Number({ example: 100 })),
    leaked: t.Optional(t.Boolean({ example: false })),
    line_type: t.Optional(t.String({ example: 'VOIP' })),
    local_format: t.Optional(t.String({ example: '(206) 456-3059' })),
    mcc: t.Optional(t.String({ example: 'N/A' })),
    message: t.Optional(t.String({ example: 'Success.' })),
    mnc: t.Optional(t.String({ example: 'N/A' })),
    name: t.Optional(t.String({ example: 'N/A' })),
    prepaid: t.Optional(t.String({ example: 'tempor ea proident quis' })),
    recent_abuse: t.Optional(t.Boolean({ example: true })),
    region: t.Optional(t.String({ example: 'WA' })),
    request_id: t.Optional(t.String({ example: '8ctDi1gwuP' })),
    risky: t.Optional(t.Boolean({ example: true })),
    sms_domain: t.Optional(t.String({ example: 'N/A' })),
    sms_email: t.Optional(t.String({ example: 'N/A' })),
    spammer: t.Optional(t.Boolean({ example: false })),
    success: t.Optional(t.Boolean({ example: true })),
    timezone: t.Optional(t.String({ example: 'America/Los_Angeles' })),
    user_activity: t.Optional(t.String({ example: 'Enterprise L4+ required.' })),
    valid: t.Optional(t.Boolean({ example: true })),
    zip_code: t.Optional(t.String({ example: '98104' })),
  }),
  phoneValidationResponse400: t.Object({
    message: t.Optional(
      t.String({
        example:
          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
      }),
    ),
    request_id: t.Optional(t.String({ example: '4OTORR352FU0p' })),
    success: t.Optional(t.Boolean({ example: false })),
  }),
  phoneValidationResponse500: t.Object({
    message: t.Optional(
      t.String({
        example:
          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
      }),
    ),
    request_id: t.Optional(t.String({ example: '4OTORR352FU0p' })),
    success: t.Optional(t.Boolean({ example: false })),
  }),
  maliciousUrlScannerParams: t.Object({
    YOUR_API_KEY_HERE: t.String({ example: 'asd24#sdfs322#' }),
    URL_HERE: t.String({ example: 'https%3A%2F%2Fgoogle.com' }),
  }),
  maliciousUrlScannerResponse200: t.Object({
    adult: t.Optional(t.Boolean({ example: false })),
    category: t.Optional(t.String({ example: 'Search Engine' })),
    content_type: t.Optional(t.String({ example: 'text/html; charset=UTF-8' })),
    dns_valid: t.Optional(t.Boolean({ example: true })),
    domain: t.Optional(t.String({ example: 'google.com' })),
    domain_age: t.Optional(
      t.Object({
        human: t.Optional(t.String({ example: '3 months ago' })),
        iso: t.Optional(t.String({ example: '2019-09-09T16:40:34-04:00' })),
        timestamp: t.Optional(t.Number({ example: 1568061634 })),
      }),
    ),
    domain_rank: t.Optional(t.Number({ example: 1 })),
    ip_address: t.Optional(t.String({ example: '172.217.7.206' })),
    malware: t.Optional(t.Boolean({ example: false })),
    message: t.Optional(t.String({ example: 'Success.' })),
    page_size: t.Optional(t.Number({ example: 68553 })),
    parking: t.Optional(t.Boolean({ example: false })),
    phishing: t.Optional(t.Boolean({ example: false })),
    request_id: t.Optional(t.String({ example: '4ZGSfWu9RDf3oH' })),
    risk_score: t.Optional(t.Number({ example: 0 })),
    server: t.Optional(t.String({ example: 'nginx' })),
    spamming: t.Optional(t.Boolean({ example: false })),
    status_code: t.Optional(t.Number({ example: 200 })),
    success: t.Optional(t.Boolean({ example: true })),
    suspicious: t.Optional(t.Boolean({ example: false })),
    unsafe: t.Optional(t.Boolean({ example: true })),
  }),
  maliciousUrlScannerResponse400: t.Object({
    message: t.Optional(
      t.String({
        example:
          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
      }),
    ),
    request_id: t.Optional(t.String({ example: '4OTORR352FU0p' })),
    success: t.Optional(t.Boolean({ example: false })),
  }),
  maliciousUrlScannerResponse500: t.Object({
    message: t.Optional(
      t.String({
        example:
          'You have insufficient credits to make this query. Please contact IPQualityScore support if this error persists.',
      }),
    ),
    request_id: t.Optional(t.String({ example: '4OTORR352FU0p' })),
    success: t.Optional(t.Boolean({ example: false })),
  }),
} as const

export type JsonModel = { [k in keyof typeof JsonModel]: UnwrapSchema<(typeof JsonModel)[k]> }
