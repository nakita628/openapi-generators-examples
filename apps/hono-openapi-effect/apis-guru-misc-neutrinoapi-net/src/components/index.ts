import { Schema } from 'effect'

export const APIErrorSchema = Schema.Struct({
  apiError: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'API error code. If set and > 0 then an API error has occurred your request could not be completed',
  }),
  apiErrorMsg: Schema.String.annotate({ description: 'API error message' }),
}).annotate({ identifier: 'APIError' })

export type APIError = Schema.Schema.Type<typeof APIErrorSchema>

export const BINLookupResponseSchema = Schema.Struct({
  'bin-number': Schema.String.annotate({ description: 'The BIN or IIN number' }),
  'card-brand': Schema.String.annotate({ description: 'The card brand (e.g. Visa or Mastercard)' }),
  'card-category': Schema.String.annotate({
    description:
      'The card category. There are many different card categories the most common card categories are: CLASSIC, BUSINESS, CORPORATE, PLATINUM, PREPAID',
  }),
  'card-type': Schema.String.annotate({
    description: 'The card type, will always be one of: DEBIT, CREDIT, CHARGE CARD',
  }),
  country: Schema.String.annotate({ description: 'The full country name of the issuer' }),
  'country-code': Schema.String.annotate({
    description: 'The ISO 2-letter country code of the issuer',
  }),
  'country-code3': Schema.String.annotate({
    description: 'The ISO 3-letter country code of the issuer',
  }),
  'currency-code': Schema.String.annotate({
    description: 'ISO 4217 currency code associated with the country of the issuer',
  }),
  'ip-blocklisted': Schema.Boolean.annotate({
    description:
      'True if the customers IP is listed on one of our blocklists, see the <a href="http://www.neutrinoapi.com/api/ip-blocklist/">IP Blocklist API</a>',
  }),
  'ip-blocklists': Schema.Array(Schema.String).annotate({
    description: 'An array of strings indicating which blocklists this IP is listed on',
  }),
  'ip-city': Schema.String.annotate({
    description: 'The city of the customers IP (if detectable)',
  }),
  'ip-country': Schema.String.annotate({ description: 'The country of the customers IP' }),
  'ip-country-code': Schema.String.annotate({
    description: 'The ISO 2-letter country code of the customers IP',
  }),
  'ip-country-code3': Schema.String.annotate({
    description: 'The ISO 3-letter country code of the customers IP',
  }),
  'ip-matches-bin': Schema.Boolean.annotate({
    description: 'True if the customers IP country matches the BIN country',
  }),
  'ip-region': Schema.String.annotate({
    description: 'The region of the customers IP (if detectable)',
  }),
  'is-commercial': Schema.Boolean.annotate({
    description: 'Is this a commercial/business use card',
  }),
  'is-prepaid': Schema.Boolean.annotate({
    description: 'Is this a prepaid or prepaid reloadable card',
  }),
  issuer: Schema.String.annotate({ description: 'The card issuer' }),
  'issuer-phone': Schema.String.annotate({ description: 'The card issuers phone number' }),
  'issuer-website': Schema.String.annotate({ description: 'The card issuers website' }),
  valid: Schema.Boolean.annotate({ description: 'Is this a valid BIN or IIN number' }),
}).annotate({ identifier: 'BINLookupResponse' })

export type BINLookupResponse = Schema.Schema.Type<typeof BINLookupResponseSchema>

export const BadWordFilterResponseSchema = Schema.Struct({
  'bad-words-list': Schema.Array(Schema.String).annotate({
    description: 'An array of the bad words found',
  }),
  'bad-words-total': Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of bad words detected',
  }),
  'censored-content': Schema.String.annotate({
    description: 'The censored content (only set if censor-character has been set)',
  }),
  'is-bad': Schema.Boolean.annotate({ description: 'Does the text contain bad words' }),
}).annotate({ identifier: 'BadWordFilterResponse' })

export type BadWordFilterResponse = Schema.Schema.Type<typeof BadWordFilterResponseSchema>

export const BlacklistSchema = Schema.Struct({
  'is-listed': Schema.Boolean.annotate({
    description: 'True if the host is currently black-listed',
  }),
  'list-host': Schema.String.annotate({ description: 'The hostname of the DNSBL' }),
  'list-name': Schema.String.annotate({ description: 'The name of the DNSBL' }),
  'list-rating': Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The list rating [1-3] with 1 being the best rating and 3 the lowest rating',
  }),
  'response-time': Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The DNSBL server response time in milliseconds',
  }),
  'return-code': Schema.String.annotate({
    description: 'The specific return code for this listing (only set if listed)',
  }),
  'txt-record': Schema.String.annotate({
    description: 'The TXT record returned for this listing (only set if listed)',
  }),
}).annotate({ identifier: 'Blacklist' })

export type Blacklist = Schema.Schema.Type<typeof BlacklistSchema>

export const BlocklistSensorSchema = Schema.Struct({
  blocklist: Schema.String.annotate({
    description: 'The primary blocklist category this sensor belongs to',
  }),
  description: Schema.String.annotate({
    description:
      'Contains details about the sensor source and what type of malicious activity was detected',
  }),
  id: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The sensor ID. This is a permanent and unique ID for each sensor',
  }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'BlocklistSensor' })

export type BlocklistSensor = Schema.Schema.Type<typeof BlocklistSensorSchema>

export const BrowserBotResponseSchema = Schema.Struct({
  content: Schema.String.annotate({
    description:
      'The complete raw, decompressed and decoded page content. Usually will be either HTML, JSON or XML',
  }),
  elements: Schema.Array(Schema.String).annotate({
    description:
      'Array containing all the elements matching the supplied selector. <br>Each element object will contain the text content, HTML content and all current element attributes',
  }),
  'error-message': Schema.String.annotate({
    description: "Contains the error message if an error has occurred ('is-error' will be true)",
  }),
  'exec-results': Schema.Array(Schema.String).annotate({
    description: 'If you executed any JavaScript this array holds the results as objects',
  }),
  'http-redirect-url': Schema.String.annotate({
    description: 'The redirected URL if the URL responded with an HTTP redirect',
  }),
  'http-status-code': Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The HTTP status code the URL returned',
  }),
  'http-status-message': Schema.String.annotate({
    description: 'The HTTP status message the URL returned',
  }),
  'is-error': Schema.Boolean.annotate({
    description:
      "True if an error has occurred loading the page. Check the 'error-message' field for details",
  }),
  'is-http-ok': Schema.Boolean.annotate({ description: 'True if the HTTP status is OK (200)' }),
  'is-http-redirect': Schema.Boolean.annotate({
    description: 'True if the URL responded with an HTTP redirect',
  }),
  'is-secure': Schema.Boolean.annotate({
    description: 'True if the page is secured using TLS/SSL',
  }),
  'is-timeout': Schema.Boolean.annotate({
    description:
      "True if a timeout occurred while loading the page. You can set the timeout with the request parameter 'timeout'",
  }),
  'language-code': Schema.String.annotate({
    description:
      'The ISO 2-letter language code of the page. Extracted from either the HTML document or via HTTP headers',
  }),
  'load-time': Schema.Number.annotate({
    description:
      'The number of seconds taken to load the page (from initial request until DOM ready)',
  }),
  'mime-type': Schema.String.annotate({ description: 'The document MIME type' }),
  'response-headers': Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Map containing all the HTTP response headers the URL responded with',
  }),
  'security-details': Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Map containing details of the TLS/SSL setup',
  }),
  'server-ip': Schema.String.annotate({ description: 'The HTTP servers IP address' }),
  title: Schema.String.annotate({ description: 'The document title' }),
  url: Schema.String.annotate({ description: 'The page URL' }),
}).annotate({ identifier: 'BrowserBotResponse' })

export type BrowserBotResponse = Schema.Schema.Type<typeof BrowserBotResponseSchema>

export const ConvertResponseSchema = Schema.Struct({
  'from-type': Schema.String.annotate({
    description: 'The type of the value being converted from',
  }),
  'from-value': Schema.String.annotate({ description: 'The value being converted from' }),
  result: Schema.String.annotate({ description: 'The result of the conversion in string format' }),
  'result-float': Schema.Number.annotate({
    description: 'The result of the conversion as a floating-point number',
  }),
  'to-type': Schema.String.annotate({ description: 'The type being converted to' }),
  valid: Schema.Boolean.annotate({
    description: 'True if the conversion was successful and produced a valid result',
  }),
}).annotate({ identifier: 'ConvertResponse' })

export type ConvertResponse = Schema.Schema.Type<typeof ConvertResponseSchema>

export const EmailValidateResponseSchema = Schema.Struct({
  domain: Schema.String.annotate({ description: 'The email domain' }),
  'domain-error': Schema.Boolean.annotate({
    description: 'True if this address has a domain error (e.g. no valid mail server records)',
  }),
  email: Schema.String.annotate({
    description:
      'The email address. If you have used the fix-typos option then this will be the fixed address',
  }),
  'is-disposable': Schema.Boolean.annotate({
    description: 'True if this address is a disposable, temporary or darknet related email address',
  }),
  'is-freemail': Schema.Boolean.annotate({
    description: 'True if this address is a free-mail address',
  }),
  'is-personal': Schema.Boolean.annotate({
    description:
      'True if this address belongs to a person. False if this is a role based address, e.g. admin@, help@, office@, etc.',
  }),
  provider: Schema.String.annotate({ description: 'The email service provider domain' }),
  'syntax-error': Schema.Boolean.annotate({
    description: 'True if this address has a syntax error',
  }),
  'typos-fixed': Schema.Boolean.annotate({ description: 'True if typos have been fixed' }),
  valid: Schema.Boolean.annotate({ description: 'Is this a valid email' }),
}).annotate({ identifier: 'EmailValidateResponse' })

export type EmailValidateResponse = Schema.Schema.Type<typeof EmailValidateResponseSchema>

export const EmailVerifyResponseSchema = Schema.Struct({
  domain: Schema.String.annotate({ description: 'The email domain' }),
  'domain-error': Schema.Boolean.annotate({
    description: 'True if this address has a domain error (e.g. no valid mail server records)',
  }),
  email: Schema.String.annotate({
    description:
      'The email address. If you have used the fix-typos option then this will be the fixed address',
  }),
  'is-catch-all': Schema.Boolean.annotate({
    description:
      'True if this email domain has a catch-all policy (it will accept mail for any username)',
  }),
  'is-deferred': Schema.Boolean.annotate({
    description:
      'True if the mail server responded with a temporary failure (either a 4xx response code or unresponsive server). You can retry this address later, we recommend waiting at least 15 minutes before retrying',
  }),
  'is-disposable': Schema.Boolean.annotate({
    description: 'True if this address is a disposable, temporary or darknet related email address',
  }),
  'is-freemail': Schema.Boolean.annotate({
    description: 'True if this address is a free-mail address',
  }),
  'is-personal': Schema.Boolean.annotate({
    description:
      'True if this address is for a person. False if this is a role based address, e.g. admin@, help@, office@, etc.',
  }),
  provider: Schema.String.annotate({ description: 'The email service provider domain' }),
  'smtp-response': Schema.String.annotate({
    description: 'The raw SMTP response message received during verification',
  }),
  'smtp-status': Schema.String.annotate({
    description:
      'The SMTP verification status for the address: <br> <ul> <li>ok - SMTP verification was successful, this is a real address that can receive mail</li> <li>invalid - this is not a valid email address (has either a domain or syntax error)</li> <li>absent - this address is not registered with the email service provider</li> <li>unresponsive - the mail server(s) for this address timed-out or refused to open an SMTP connection</li> <li>unknown - sorry, we could not reliably determine the real status of this address (this address may or may not exist)</li> </ul>',
  }),
  'syntax-error': Schema.Boolean.annotate({
    description: 'True if this address has a syntax error',
  }),
  'typos-fixed': Schema.Boolean.annotate({ description: 'True if typos have been fixed' }),
  valid: Schema.Boolean.annotate({
    description: 'Is this a valid email address (syntax and domain is valid)',
  }),
  verified: Schema.Boolean.annotate({
    description:
      'True if this address has passed SMTP verification. Check the smtp-status and smtp-response fields for specific verification details',
  }),
}).annotate({ identifier: 'EmailVerifyResponse' })

export type EmailVerifyResponse = Schema.Schema.Type<typeof EmailVerifyResponseSchema>

export const TimezoneSchema = Schema.Struct({
  abbr: Schema.String.annotate({
    description: 'The time zone abbreviation',
    jsonSchemaExamples: ['EDT'],
  }),
  date: Schema.String.annotate({
    description: "The current date at the time zone (ISO 8601 format 'YYYY-MM-DD')",
    jsonSchemaExamples: ['2021-01-01'],
  }),
  id: Schema.String.annotate({
    description: 'The time zone ID as per the IANA time zone database (tzdata)',
    jsonSchemaExamples: ['America/New_York'],
  }),
  name: Schema.String.annotate({
    description: 'The full time zone name',
    jsonSchemaExamples: ['Eastern Daylight Time'],
  }),
  offset: Schema.String.annotate({
    description: "The UTC offset for the time zone (ISO 8601 format '±hh:mm')",
  }),
  time: Schema.String.annotate({
    description: "The current time at the time zone (ISO 8601 format 'hh:mm:ss.sss')",
    jsonSchemaExamples: ['12:30:00.00'],
  }),
})
  .annotate({ description: 'Map containing timezone details' })
  .annotate({ identifier: 'Timezone' })

export type Timezone = Schema.Schema.Type<typeof TimezoneSchema>

export const LocationSchema = Schema.Struct({
  address: Schema.String.annotate({
    description: 'The complete address using comma-separated values',
  }),
  'address-components': Schema.Record(Schema.String, Schema.String).annotate({
    description: 'The components which make up the address such as road, city, state, etc',
  }),
  city: Schema.String.annotate({ description: 'The city of the location' }),
  country: Schema.String.annotate({ description: 'The country of the location' }),
  'country-code': Schema.String.annotate({
    description: 'The ISO 2-letter country code of the location',
  }),
  'country-code3': Schema.String.annotate({
    description: 'The ISO 3-letter country code of the location',
  }),
  'currency-code': Schema.String.annotate({
    description: 'ISO 4217 currency code associated with the country',
  }),
  latitude: Schema.Number.annotate({ description: 'The location latitude' }),
  'location-tags': Schema.Array(Schema.String).annotate({
    description:
      'Array of strings containing any location tags associated with the address. Tags are additional pieces of metadata about a specific location, there are thousands of different tags. Some examples of tags: shop, office, cafe, bank, pub',
  }),
  'location-type': Schema.String.annotate({
    description:
      'The detected location type ordered roughly from most to least precise, possible values are: <br> <ul> <li>address - indicates a precise street address</li> <li>street - accurate to the street level but may not point to the exact location of the house/building number</li> <li>city - accurate to the city level, this includes villages, towns, suburbs, etc</li> <li>postal-code - indicates a postal code area (no house or street information present)</li> <li>railway - location is part of a rail network such as a station or railway track</li> <li>natural - indicates a natural feature, for example a mountain peak or a waterway</li> <li>island - location is an island or archipelago</li> <li>administrative - indicates an administrative boundary such as a country, state or province</li> </ul>',
  }),
  longitude: Schema.Number.annotate({ description: 'The location longitude' }),
  'postal-address': Schema.String.annotate({
    description: 'The formatted address using local standards suitable for printing on an envelope',
  }),
  'postal-code': Schema.String.annotate({ description: 'The postal code for the location' }),
  'region-code': Schema.String.annotate({
    description: 'The ISO 3166-2 region code for the location',
  }),
  state: Schema.String.annotate({ description: 'The state of the location' }),
  timezone: Schema.Record(Schema.String, TimezoneSchema).annotate({
    description: 'Map containing timezone details for the location',
  }),
}).annotate({ identifier: 'Location' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const GeocodeAddressResponseSchema = Schema.Struct({
  found: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of possible matching locations found',
  }),
  locations: Schema.Array(LocationSchema).annotate({
    description: 'Array of matching location objects',
  }),
}).annotate({ identifier: 'GeocodeAddressResponse' })

export type GeocodeAddressResponse = Schema.Schema.Type<typeof GeocodeAddressResponseSchema>

export const GeocodeReverseResponseSchema = Schema.Struct({
  address: Schema.String.annotate({
    description: 'The complete address using comma-separated values',
  }),
  'address-components': Schema.Record(Schema.String, Schema.String).annotate({
    description: 'The components which make up the address such as road, city, state, etc',
  }),
  city: Schema.String.annotate({ description: 'The city of the location' }),
  country: Schema.String.annotate({ description: 'The country of the location' }),
  'country-code': Schema.String.annotate({
    description: 'The ISO 2-letter country code of the location',
  }),
  'country-code3': Schema.String.annotate({
    description: 'The ISO 3-letter country code of the location',
  }),
  'currency-code': Schema.String.annotate({
    description: 'ISO 4217 currency code associated with the country',
  }),
  found: Schema.Boolean.annotate({
    description: 'True if these coordinates map to a real location',
  }),
  latitude: Schema.Number.annotate({ description: 'The location latitude' }),
  'location-tags': Schema.Array(Schema.String).annotate({
    description:
      'Array of strings containing any location tags associated with the address. Tags are additional pieces of metadata about a specific location, there are thousands of different tags. Some examples of tags: shop, office, cafe, bank, pub',
  }),
  'location-type': Schema.String.annotate({
    description:
      'The detected location type ordered roughly from most to least precise, possible values are: <br> <ul> <li>address - indicates a precise street address</li> <li>street - accurate to the street level but may not point to the exact location of the house/building number</li> <li>city - accurate to the city level, this includes villages, towns, suburbs, etc</li> <li>postal-code - indicates a postal code area (no house or street information present)</li> <li>railway - location is part of a rail network such as a station or railway track</li> <li>natural - indicates a natural feature, for example a mountain peak or a waterway</li> <li>island - location is an island or archipelago</li> <li>administrative - indicates an administrative boundary such as a country, state or province</li> </ul>',
  }),
  longitude: Schema.Number.annotate({ description: 'The location longitude' }),
  'postal-address': Schema.String.annotate({
    description: 'The formatted address using local standards suitable for printing on an envelope',
  }),
  'postal-code': Schema.String.annotate({ description: 'The postal code for the location' }),
  'region-code': Schema.String.annotate({
    description: 'The ISO 3166-2 region code for the location',
  }),
  state: Schema.String.annotate({ description: 'The state of the location' }),
  timezone: Schema.Record(Schema.String, TimezoneSchema).annotate({
    description: 'Map containing timezone details for the location',
  }),
}).annotate({ identifier: 'GeocodeReverseResponse' })

export type GeocodeReverseResponse = Schema.Schema.Type<typeof GeocodeReverseResponseSchema>

export const HLRLookupResponseSchema = Schema.Struct({
  country: Schema.String.annotate({ description: 'The phone number country' }),
  'country-code': Schema.String.annotate({
    description: 'The number location as an ISO 2-letter country code',
  }),
  'country-code3': Schema.String.annotate({
    description: 'The number location as an ISO 3-letter country code',
  }),
  'currency-code': Schema.String.annotate({
    description: 'ISO 4217 currency code associated with the country',
  }),
  'current-network': Schema.String.annotate({
    description: 'The currently used network/carrier name',
  }),
  'hlr-status': Schema.String.annotate({
    description:
      'The HLR lookup status, possible values are: <br> <ul> <li>ok - the HLR lookup was successful and the device is connected</li> <li>absent - the number was once registered but the device has been switched off or out of network range for some time</li> <li>unknown - the number is not known by the mobile network</li> <li>invalid - the number is not a valid mobile MSISDN number</li> <li>fixed-line - the number is a registered fixed-line not mobile</li> <li>voip - the number has been detected as a VOIP line</li> <li>failed - the HLR lookup has failed, we could not determine the real status of this number</li> </ul>',
  }),
  'hlr-valid': Schema.Boolean.annotate({
    description:
      'Was the HLR lookup successful. If true then this is a working and registered cell-phone or mobile device (SMS and phone calls will be delivered)',
  }),
  imsi: Schema.String.annotate({
    description: 'The mobile IMSI number (International Mobile Subscriber Identity)',
  }),
  'international-calling-code': Schema.String.annotate({
    description: 'The international calling code',
  }),
  'international-number': Schema.String.annotate({
    description: 'The number represented in full international format',
  }),
  'is-mobile': Schema.Boolean.annotate({
    description:
      'True if this is a mobile number (only true with 100% certainty, if the number type is unknown this value will be false)',
  }),
  'is-ported': Schema.Boolean.annotate({
    description: 'Has this number been ported to another network',
  }),
  'is-roaming': Schema.Boolean.annotate({
    description: 'Is this number currently roaming from its origin country',
  }),
  'local-number': Schema.String.annotate({
    description: 'The number represented in local dialing format',
  }),
  location: Schema.String.annotate({
    description:
      'The number location. Could be a city, region or country depending on the type of number',
  }),
  mcc: Schema.String.annotate({ description: 'The mobile MCC number (Mobile Country Code)' }),
  mnc: Schema.String.annotate({ description: 'The mobile MNC number (Mobile Network Code)' }),
  msc: Schema.String.annotate({ description: 'The mobile MSC number (Mobile Switching Center)' }),
  msin: Schema.String.annotate({
    description: 'The mobile MSIN number (Mobile Subscription Identification Number)',
  }),
  'number-type': Schema.String.annotate({
    description:
      'The number type, possible values are: <br> <ul> <li>mobile</li> <li>fixed-line</li> <li>premium-rate</li> <li>toll-free</li> <li>voip</li> <li>unknown</li> </ul>',
  }),
  'number-valid': Schema.Boolean.annotate({ description: 'True if this a valid phone number' }),
  'origin-network': Schema.String.annotate({ description: 'The origin network/carrier name' }),
  'ported-network': Schema.String.annotate({
    description: 'The ported to network/carrier name (only set if the number has been ported)',
  }),
  'roaming-country-code': Schema.String.annotate({
    description:
      'If the number is currently roaming, the ISO 2-letter country code of the roaming in country',
  }),
}).annotate({ identifier: 'HLRLookupResponse' })

export type HLRLookupResponse = Schema.Schema.Type<typeof HLRLookupResponseSchema>

export const HostReputationResponseSchema = Schema.Struct({
  host: Schema.String.annotate({ description: 'The IP address or host name' }),
  'is-listed': Schema.Boolean.annotate({ description: 'Is this host blacklisted' }),
  'list-count': Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of DNSBLs the host is listed on',
  }),
  lists: Schema.Array(BlacklistSchema).annotate({
    description: 'Array of objects for each DNSBL checked',
  }),
}).annotate({ identifier: 'HostReputationResponse' })

export type HostReputationResponse = Schema.Schema.Type<typeof HostReputationResponseSchema>

export const IPBlocklistResponseSchema = Schema.Struct({
  blocklists: Schema.Array(Schema.String).annotate({
    description: 'An array of strings indicating which blocklist categories this IP is listed on',
  }),
  cidr: Schema.String.annotate({
    description: 'The CIDR address for this listing (only set if the IP is listed)',
  }),
  ip: Schema.String.annotate({ description: 'The IP address' }),
  'is-bot': Schema.Boolean.annotate({
    description:
      'IP is hosting a malicious bot or is part of a botnet. This is a broad category which includes brute-force crackers',
  }),
  'is-dshield': Schema.Boolean.annotate({
    description: 'IP has been flagged as a significant attack source by DShield (dshield.org)',
  }),
  'is-exploit-bot': Schema.Boolean.annotate({
    description: 'IP is hosting an exploit finding bot or is running exploit scanning software',
  }),
  'is-hijacked': Schema.Boolean.annotate({
    description:
      'IP is part of a hijacked netblock or a netblock controlled by a criminal organization',
  }),
  'is-listed': Schema.Boolean.annotate({ description: 'Is this IP on a blocklist' }),
  'is-malware': Schema.Boolean.annotate({
    description: 'IP is involved in distributing or is running malware',
  }),
  'is-proxy': Schema.Boolean.annotate({
    description: 'IP has been detected as an anonymous web proxy or anonymous HTTP proxy',
  }),
  'is-spam-bot': Schema.Boolean.annotate({
    description:
      'IP address is hosting a spam bot, comment spamming or any other spamming type software',
  }),
  'is-spider': Schema.Boolean.annotate({
    description: 'IP is running a hostile web spider / web crawler',
  }),
  'is-spyware': Schema.Boolean.annotate({
    description: 'IP is involved in distributing or is running spyware',
  }),
  'is-tor': Schema.Boolean.annotate({
    description: 'IP is a Tor node or running a Tor related service',
  }),
  'is-vpn': Schema.Boolean.annotate({
    description:
      "IP belongs to a public VPN provider (only set if the 'vpn-lookup' option is enabled)",
  }),
  'last-seen': Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The unix time when this IP was last seen on any blocklist. IPs are automatically removed after 7 days therefor this value will never be older than 7 days',
  }),
  'list-count': Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of blocklists the IP is listed on',
  }),
  sensors: Schema.Array(BlocklistSensorSchema).annotate({
    description: 'An array of objects containing details on which specific sensors detected the IP',
  }),
}).annotate({ identifier: 'IPBlocklistResponse' })

export type IPBlocklistResponse = Schema.Schema.Type<typeof IPBlocklistResponseSchema>

export const IPInfoResponseSchema = Schema.Struct({
  city: Schema.String.annotate({ description: 'Name of the city (if detectable)' }),
  'continent-code': Schema.String.annotate({ description: 'ISO 2-letter continent code' }),
  country: Schema.String.annotate({ description: 'Full country name' }),
  'country-code': Schema.String.annotate({ description: 'ISO 2-letter country code' }),
  'country-code3': Schema.String.annotate({ description: 'ISO 3-letter country code' }),
  'currency-code': Schema.String.annotate({
    description: 'ISO 4217 currency code associated with the country',
  }),
  'host-domain': Schema.String.annotate({
    description: 'The IPs host domain (only set if reverse-lookup has been used)',
  }),
  hostname: Schema.String.annotate({
    description: 'The IPs full hostname (only set if reverse-lookup has been used)',
  }),
  ip: Schema.String.annotate({ description: 'The IP address' }),
  'is-bogon': Schema.Boolean.annotate({
    description:
      'True if this is a bogon IP address such as a private network, local network or reserved address',
  }),
  'is-v4-mapped': Schema.Boolean.annotate({
    description:
      'True if this is a <a href="https://en.wikipedia.org/wiki/IPv6#IPv4-mapped_IPv6_addresses">IPv4 mapped IPv6 address</a>',
  }),
  'is-v6': Schema.Boolean.annotate({
    description: 'True if this is a IPv6 address. False if IPv4',
  }),
  latitude: Schema.Number.annotate({ description: 'Location latitude' }),
  longitude: Schema.Number.annotate({ description: 'Location longitude' }),
  region: Schema.String.annotate({ description: 'Name of the region (if detectable)' }),
  'region-code': Schema.String.annotate({ description: 'ISO 3166-2 region code (if detectable)' }),
  timezone: Schema.Record(Schema.String, TimezoneSchema).annotate({
    description: 'Map containing timezone details for the location',
  }),
  valid: Schema.Boolean.annotate({ description: 'True if this is a valid IPv4 or IPv6 address' }),
}).annotate({ identifier: 'IPInfoResponse' })

export type IPInfoResponse = Schema.Schema.Type<typeof IPInfoResponseSchema>

export const IPProbeResponseSchema = Schema.Struct({
  'as-age': Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The age of the autonomous system (AS) in number of years since registration',
  }),
  'as-cidr': Schema.String.annotate({ description: 'The autonomous system (AS) CIDR range' }),
  'as-country-code': Schema.String.annotate({
    description: 'The autonomous system (AS) ISO 2-letter country code',
  }),
  'as-country-code3': Schema.String.annotate({
    description: 'The autonomous system (AS) ISO 3-letter country code',
  }),
  'as-description': Schema.String.annotate({
    description: 'The autonomous system (AS) description / company name',
  }),
  'as-domains': Schema.Array(Schema.String).annotate({
    description: 'Array of all the domains associated with the autonomous system (AS)',
  }),
  asn: Schema.String.annotate({ description: 'The autonomous system (AS) number' }),
  city: Schema.String.annotate({ description: 'Full city name (if detectable)' }),
  'continent-code': Schema.String.annotate({ description: 'ISO 2-letter continent code' }),
  country: Schema.String.annotate({ description: 'Full country name' }),
  'country-code': Schema.String.annotate({ description: 'ISO 2-letter country code' }),
  'country-code3': Schema.String.annotate({ description: 'ISO 3-letter country code' }),
  'currency-code': Schema.String.annotate({
    description: 'ISO 4217 currency code associated with the country',
  }),
  'host-domain': Schema.String.annotate({ description: 'The IPs host domain' }),
  hostname: Schema.String.annotate({ description: 'The IPs full hostname (PTR)' }),
  ip: Schema.String.annotate({ description: 'The IP address' }),
  'is-bogon': Schema.Boolean.annotate({
    description:
      'True if this is a bogon IP address such as a private network, local network or reserved address',
  }),
  'is-hosting': Schema.Boolean.annotate({
    description:
      'True if this IP belongs to a hosting company. Note that this can still be true even if the provider type is VPN/proxy, this occurs in the case that the IP is detected as both types',
  }),
  'is-isp': Schema.Boolean.annotate({
    description:
      'True if this IP belongs to an internet service provider. Note that this can still be true even if the provider type is VPN/proxy, this occurs in the case that the IP is detected as both types',
  }),
  'is-proxy': Schema.Boolean.annotate({ description: 'True if this IP ia a proxy' }),
  'is-v4-mapped': Schema.Boolean.annotate({
    description:
      'True if this is a <a href="https://en.wikipedia.org/wiki/IPv6#IPv4-mapped_IPv6_addresses">IPv4 mapped IPv6 address</a>',
  }),
  'is-v6': Schema.Boolean.annotate({
    description: 'True if this is a IPv6 address. False if IPv4',
  }),
  'is-vpn': Schema.Boolean.annotate({ description: 'True if this IP ia a VPN' }),
  'provider-description': Schema.String.annotate({
    description: 'A description of the provider (usually extracted from the providers website)',
  }),
  'provider-domain': Schema.String.annotate({ description: 'The domain name of the provider' }),
  'provider-type': Schema.String.annotate({
    description:
      'The detected provider type, possible values are: <br> <ul> <li>isp - IP belongs to an internet service provider. This includes both mobile, home and business internet providers</li> <li>hosting - IP belongs to a hosting company. This includes website hosting, cloud computing platforms and colocation facilities</li> <li>vpn - IP belongs to a VPN provider</li> <li>proxy - IP belongs to a proxy service. This includes HTTP/SOCKS proxies and browser based proxies</li> <li>university - IP belongs to a university/college/campus</li> <li>government - IP belongs to a government department. This includes military facilities</li> <li>commercial - IP belongs to a commercial entity such as a corporate headquarters or company office</li> <li>unknown - could not identify the provider type</li> </ul>',
  }),
  'provider-website': Schema.String.annotate({ description: 'The website URL for the provider' }),
  region: Schema.String.annotate({ description: 'Full region name (if detectable)' }),
  'region-code': Schema.String.annotate({ description: 'ISO 3166-2 region code (if detectable)' }),
  valid: Schema.Boolean.annotate({ description: 'True if this is a valid IPv4 or IPv6 address' }),
  'vpn-domain': Schema.String.annotate({
    description:
      'The domain of the VPN provider (may be empty if the VPN domain is not detectable)',
  }),
}).annotate({ identifier: 'IPProbeResponse' })

export type IPProbeResponse = Schema.Schema.Type<typeof IPProbeResponseSchema>

export const PhonePlaybackResponseSchema = Schema.Struct({
  calling: Schema.Boolean.annotate({ description: 'True if the call is being made now' }),
  'number-valid': Schema.Boolean.annotate({ description: 'True if this a valid phone number' }),
}).annotate({ identifier: 'PhonePlaybackResponse' })

export type PhonePlaybackResponse = Schema.Schema.Type<typeof PhonePlaybackResponseSchema>

export const PhoneValidateResponseSchema = Schema.Struct({
  country: Schema.String.annotate({ description: 'The phone number country' }),
  'country-code': Schema.String.annotate({
    description: 'The phone number country as an ISO 2-letter country code',
  }),
  'country-code3': Schema.String.annotate({
    description: 'The phone number country as an ISO 3-letter country code',
  }),
  'currency-code': Schema.String.annotate({
    description: 'ISO 4217 currency code associated with the country',
  }),
  'international-calling-code': Schema.String.annotate({
    description: 'The international calling code',
  }),
  'international-number': Schema.String.annotate({
    description: 'The number represented in full international format (E.164)',
  }),
  'is-mobile': Schema.Boolean.annotate({
    description:
      'True if this is a mobile number. If the number type is unknown this value will be false',
  }),
  'local-number': Schema.String.annotate({
    description: 'The number represented in local dialing format',
  }),
  location: Schema.String.annotate({
    description:
      'The phone number location. Could be the city, region or country depending on the type of number',
  }),
  'prefix-network': Schema.String.annotate({
    description:
      'The network/carrier who owns the prefix (this only works for some countries, use HLR lookup for global network detection)',
  }),
  type: Schema.String.annotate({
    description:
      'The number type based on the number prefix. <br>Possible values are: <br> <ul> <li>mobile</li> <li>fixed-line</li> <li>premium-rate</li> <li>toll-free</li> <li>voip</li> <li>unknown (use HLR lookup)</li> </ul>',
  }),
  valid: Schema.Boolean.annotate({ description: 'Is this a valid phone number' }),
}).annotate({ identifier: 'PhoneValidateResponse' })

export type PhoneValidateResponse = Schema.Schema.Type<typeof PhoneValidateResponseSchema>

export const PhoneVerifyResponseSchema = Schema.Struct({
  calling: Schema.Boolean.annotate({ description: 'True if the call is being made now' }),
  'number-valid': Schema.Boolean.annotate({ description: 'True if this a valid phone number' }),
  'security-code': Schema.String.annotate({
    description:
      'The security code generated, you can save this code to perform your own verification or you can use the <a href="https://www.neutrinoapi.com/api/verify-security-code/">Verify Security Code API</a>',
  }),
}).annotate({ identifier: 'PhoneVerifyResponse' })

export type PhoneVerifyResponse = Schema.Schema.Type<typeof PhoneVerifyResponseSchema>

export const SMSVerifyResponseSchema = Schema.Struct({
  'number-valid': Schema.Boolean.annotate({ description: 'True if this a valid phone number' }),
  'security-code': Schema.String.annotate({
    description:
      'The security code generated, you can save this code to perform your own verification or you can use the <a href="https://www.neutrinoapi.com/api/verify-security-code/">Verify Security Code API</a>',
  }),
  sent: Schema.Boolean.annotate({ description: 'True if the SMS has been sent' }),
}).annotate({ identifier: 'SMSVerifyResponse' })

export type SMSVerifyResponse = Schema.Schema.Type<typeof SMSVerifyResponseSchema>

export const UALookupResponseSchema = Schema.Struct({
  'browser-engine': Schema.String.annotate({
    description: 'If the client is a web browser which underlying browser engine does it use',
  }),
  'browser-release': Schema.String.annotate({
    description: 'If the client is a web browser which year was this browser version released',
  }),
  'device-brand': Schema.String.annotate({ description: 'The device brand / manufacturer' }),
  'device-height-px': Schema.Number.annotate({
    description: "The device display height in CSS 'px'",
  }),
  'device-model': Schema.String.annotate({ description: 'The device model' }),
  'device-model-code': Schema.String.annotate({ description: 'The device model code' }),
  'device-pixel-ratio': Schema.Number.annotate({
    description:
      'The device display pixel ratio (the ratio of the resolution in physical pixels to the resolution in CSS pixels)',
  }),
  'device-ppi': Schema.Number.annotate({ description: 'The device display PPI (pixels per inch)' }),
  'device-price': Schema.Number.annotate({
    description: 'The average device price on release in USD',
  }),
  'device-release': Schema.String.annotate({
    description: 'The year when this device model was released',
  }),
  'device-resolution': Schema.String.annotate({
    description: 'The device display resolution in physical pixels (e.g. 720x1280)',
  }),
  'device-width-px': Schema.Number.annotate({
    description: "The device display width in CSS 'px'",
  }),
  'is-mobile': Schema.Boolean.annotate({
    description: 'Is this a mobile device (e.g. a phone or tablet)',
  }),
  'is-webview': Schema.Boolean.annotate({
    description: 'Is this a WebView / embedded software client',
  }),
  name: Schema.String.annotate({ description: 'The client software name' }),
  os: Schema.String.annotate({ description: 'The full operating system name' }),
  'os-family': Schema.String.annotate({
    description:
      'The operating system family. The major OS families are: Android, Windows, macOS, iOS, Linux',
  }),
  'os-version': Schema.String.annotate({ description: 'The operating system full version' }),
  'os-version-major': Schema.String.annotate({ description: 'The operating system major version' }),
  type: Schema.String.annotate({
    description:
      'The user agent type, possible values are: <br> <ul> <li>desktop</li> <li>phone</li> <li>tablet</li> <li>wearable</li> <li>tv</li> <li>console</li> <li>email</li> <li>library</li> <li>robot</li> <li>unknown</li> </ul>',
  }),
  ua: Schema.String.annotate({ description: 'The user agent string' }),
  version: Schema.String.annotate({ description: 'The client software full version' }),
  'version-major': Schema.String.annotate({ description: 'The client software major version' }),
}).annotate({ identifier: 'UALookupResponse' })

export type UALookupResponse = Schema.Schema.Type<typeof UALookupResponseSchema>

export const URLInfoResponseSchema = Schema.Struct({
  content: Schema.String.annotate({
    description:
      "The actual content this URL responded with. Only set if the 'fetch-content' option was used",
  }),
  'content-encoding': Schema.String.annotate({ description: 'The encoding format the URL uses' }),
  'content-size': Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The size of the URL content in bytes',
  }),
  'content-type': Schema.String.annotate({ description: 'The content-type this URL serves' }),
  'http-ok': Schema.Boolean.annotate({
    description: 'True if this URL responded with an HTTP OK (200) status',
  }),
  'http-redirect': Schema.Boolean.annotate({
    description: 'True if this URL responded with an HTTP redirect',
  }),
  'http-status': Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The HTTP status code this URL responded with. An HTTP status of 0 indicates a network level issue',
  }),
  'http-status-message': Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The HTTP status message assoicated with the status code',
  }),
  'is-error': Schema.Boolean.annotate({
    description:
      'True if an error occurred while loading the URL. This includes network errors, TLS errors and timeouts',
  }),
  'is-timeout': Schema.Boolean.annotate({
    description:
      "True if a timeout occurred while loading the URL. You can set the timeout with the request parameter 'timeout'",
  }),
  'language-code': Schema.String.annotate({
    description:
      'The ISO 2-letter language code of the page. Extracted from either the HTML document or via HTTP headers',
  }),
  'load-time': Schema.Number.annotate({
    description: 'The time taken to load the URL content in seconds',
  }),
  query: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'A key-value map of the URL query paramaters',
  }),
  real: Schema.Boolean.annotate({ description: 'Is this URL actually serving real content' }),
  'server-city': Schema.String.annotate({
    description: 'The servers IP geo-location: full city name (if detectable)',
  }),
  'server-country': Schema.String.annotate({
    description: 'The servers IP geo-location: full country name',
  }),
  'server-country-code': Schema.String.annotate({
    description: 'The servers IP geo-location: ISO 2-letter country code',
  }),
  'server-hostname': Schema.String.annotate({ description: 'The servers hostname (PTR record)' }),
  'server-ip': Schema.String.annotate({
    description: 'The IP address of the server hosting this URL',
  }),
  'server-name': Schema.String.annotate({
    description: 'The name of the server software hosting this URL',
  }),
  'server-region': Schema.String.annotate({
    description: 'The servers IP geo-location: full region name (if detectable)',
  }),
  title: Schema.String.annotate({ description: 'The document title' }),
  url: Schema.String.annotate({
    description:
      'The fully qualified URL. This may be different to the URL requested if http-redirect is true',
  }),
  'url-path': Schema.String.annotate({ description: 'The URL path' }),
  'url-port': Schema.Number.check(Schema.isInt32()).annotate({ description: 'The URL port' }),
  'url-protocol': Schema.String.annotate({
    description: 'The URL protocol, usually http or https',
  }),
  valid: Schema.Boolean.annotate({ description: 'Is this a valid well-formed URL' }),
}).annotate({ identifier: 'URLInfoResponse' })

export type URLInfoResponse = Schema.Schema.Type<typeof URLInfoResponseSchema>

export const VerifySecurityCodeResponseSchema = Schema.Struct({
  verified: Schema.Boolean.annotate({ description: 'True if the code is valid' }),
}).annotate({ identifier: 'VerifySecurityCodeResponse' })

export type VerifySecurityCodeResponse = Schema.Schema.Type<typeof VerifySecurityCodeResponseSchema>

export const ApiKeySecurityScheme = {
  description: 'One of your API keys',
  in: 'header',
  name: 'api-key',
  type: 'apiKey',
}
export const UserIdSecurityScheme = {
  description: 'Your user ID',
  in: 'header',
  name: 'user-id',
  type: 'apiKey',
}
