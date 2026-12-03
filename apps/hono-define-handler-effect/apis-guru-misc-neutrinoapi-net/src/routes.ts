import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const APIErrorSchema = Schema.Struct({
  apiError: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'API error code. If set and > 0 then an API error has occurred your request could not be completed',
  }),
  apiErrorMsg: Schema.String.annotate({ description: 'API error message' }),
})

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
})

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
})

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
})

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
}).annotate({ description: '' })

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
})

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
})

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
})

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
})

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
}).annotate({ description: 'Map containing timezone details' })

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
})

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const GeocodeAddressResponseSchema = Schema.Struct({
  found: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of possible matching locations found',
  }),
  locations: Schema.Array(LocationSchema).annotate({
    description: 'Array of matching location objects',
  }),
})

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
})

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
})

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
})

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
})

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
})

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
})

export type IPProbeResponse = Schema.Schema.Type<typeof IPProbeResponseSchema>

export const PhonePlaybackResponseSchema = Schema.Struct({
  calling: Schema.Boolean.annotate({ description: 'True if the call is being made now' }),
  'number-valid': Schema.Boolean.annotate({ description: 'True if this a valid phone number' }),
})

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
})

export type PhoneValidateResponse = Schema.Schema.Type<typeof PhoneValidateResponseSchema>

export const PhoneVerifyResponseSchema = Schema.Struct({
  calling: Schema.Boolean.annotate({ description: 'True if the call is being made now' }),
  'number-valid': Schema.Boolean.annotate({ description: 'True if this a valid phone number' }),
  'security-code': Schema.String.annotate({
    description:
      'The security code generated, you can save this code to perform your own verification or you can use the <a href="https://www.neutrinoapi.com/api/verify-security-code/">Verify Security Code API</a>',
  }),
})

export type PhoneVerifyResponse = Schema.Schema.Type<typeof PhoneVerifyResponseSchema>

export const SMSVerifyResponseSchema = Schema.Struct({
  'number-valid': Schema.Boolean.annotate({ description: 'True if this a valid phone number' }),
  'security-code': Schema.String.annotate({
    description:
      'The security code generated, you can save this code to perform your own verification or you can use the <a href="https://www.neutrinoapi.com/api/verify-security-code/">Verify Security Code API</a>',
  }),
  sent: Schema.Boolean.annotate({ description: 'True if the SMS has been sent' }),
})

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
})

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
})

export type URLInfoResponse = Schema.Schema.Type<typeof URLInfoResponseSchema>

export const VerifySecurityCodeResponseSchema = Schema.Struct({
  verified: Schema.Boolean.annotate({ description: 'True if the code is valid' }),
})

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

export const postBadWordFilterHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalog: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('strict')),
      ).annotate({
        description:
          "Which catalog of bad words to use, we currently maintain two bad word catalogs: <br> <ul> <li>strict - the largest database of bad words which includes profanity, obscenity, sexual, rude, cuss, dirty, swear and objectionable words and phrases. This catalog is suitable for environments of all ages including educational or children's content</li> <li>obscene - like the strict catalog but does not include any mild profanities, idiomatic phrases or words which are considered formal terminology. This catalog is suitable for adult environments where certain types of bad words are considered OK</li> </ul>",
      }),
      'censor-character': Schema.optionalKey(
        Schema.String.annotate({
          description: 'The character to use to censor out the bad words found',
        }),
      ),
      content: Schema.String.annotate({
        description:
          'The content to scan. This can be either a URL to load from, a file upload (multipart/form-data) or an HTML content string',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BadWordFilterResponseSchema),
})

export const getBinListDownloadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'include-iso3': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      'include-8digit': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.instanceOf(File).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  ),
})

export const getBinLookupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'bin-number': Schema.String,
      'customer-ip': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BINLookupResponseSchema),
})

export const postBrowserBotHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      delay: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(3)))
        .annotate({
          description:
            'Delay in seconds to wait before capturing any page data, executing selectors or JavaScript',
        }),
      exec: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({
          description:
            "Execute JavaScript on the website. This parameter accepts JavaScript as either a string containing JavaScript or for sending multiple separate statements a JSON array or POST array can also be used. If a statement returns any value it will be returned in the 'exec-results' response. You can also use the following specially defined user interaction functions: <br> <br> <div> sleep(seconds); Just wait/sleep for the specified number of seconds. <br>click('selector'); Click on the first element matching the given selector. <br>focus('selector'); Focus on the first element matching the given selector. <br>keys('characters'); Send the specified keyboard characters. Use click() or focus() first to send keys to a specific element. <br>enter(); Send the Enter key. <br>tab(); Send the Tab key. <br> </div>",
        }),
      ),
      'ignore-certificate-errors': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description: 'Ignore any TLS/SSL certificate errors and load the page anyway',
        }),
      selector: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Extract content from the page DOM using this selector. Commonly known as a CSS selector, you can find a good reference <a href="https://www.w3schools.com/cssref/css_selectors.asp">here</a>',
        }),
      ),
      timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30)))
        .annotate({
          description:
            'Timeout in seconds. Give up if still trying to load the page after this number of seconds',
        }),
      url: Schema.String.annotate({ description: 'The URL to load' }),
      'user-agent': Schema.optionalKey(
        Schema.String.annotate({
          description: 'Override the browsers default user-agent string with this one',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BrowserBotResponseSchema),
})

export const getConvertHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'from-value': Schema.String,
      'from-type': Schema.String,
      'to-type': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(ConvertResponseSchema),
})

export const getEmailValidateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String,
      'fix-typos': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmailValidateResponseSchema),
})

export const getEmailVerifyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String,
      'fix-typos': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmailVerifyResponseSchema),
})

export const getGeocodeAddressHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      address: Schema.optionalKey(Schema.String),
      'house-number': Schema.optionalKey(Schema.String),
      street: Schema.optionalKey(Schema.String),
      city: Schema.optionalKey(Schema.String),
      county: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(Schema.String),
      'postal-code': Schema.optionalKey(Schema.String),
      'country-code': Schema.optionalKey(Schema.String),
      'language-code': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      'fuzzy-search': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GeocodeAddressResponseSchema),
})

export const getGeocodeReverseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      latitude: Schema.String,
      longitude: Schema.String,
      'language-code': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      zoom: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('address'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GeocodeReverseResponseSchema),
})

export const getHlrLookupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ number: Schema.String, 'country-code': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(HLRLookupResponseSchema),
})

export const getHostReputationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      host: Schema.String,
      'list-rating': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(3))),
      zones: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(HostReputationResponseSchema),
})

export const postHtmlCleanHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      content: Schema.String.annotate({
        description:
          'The HTML content. This can be either a URL to load from, a file upload (multipart/form-data) or an HTML content string',
      }),
      'output-type': Schema.String.annotate({
        description:
          'The level of sanitization, possible values are: <br><b>plain-text</b>: reduce the content to plain text only (no HTML tags at all) <br><b>simple-text</b>: allow only very basic text formatting tags like b, em, i, strong, u <br><b>basic-html</b>: allow advanced text formatting and hyper links <br><b>basic-html-with-images</b>: same as basic html but also allows image tags <br><b>advanced-html</b>: same as basic html with images but also allows many more common HTML tags like table, ul, dl, pre <br>',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.instanceOf(File).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  ),
})

export const postHtmlRenderHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      content: Schema.String.annotate({
        description:
          'The HTML content. This can be either a URL to load from, a file upload (multipart/form-data) or an HTML content string',
      }),
      css: Schema.optionalKey(
        Schema.String.annotate({
          description: "Inject custom CSS into the HTML. e.g. 'body { background-color: red;}'",
        }),
      ),
      delay: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'Number of seconds to wait before rendering the page (can be useful for pages with animations etc)',
        }),
      footer: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The footer HTML to insert into each page. The following dynamic tags are supported: {date}, {title}, {url}, {pageNumber}, {totalPages}',
        }),
      ),
      format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('PDF'))).annotate({
        description: 'Which format to output, available options are: PDF, PNG, JPG',
      }),
      grayscale: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'Render the final document in grayscale' }),
      header: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The header HTML to insert into each page. The following dynamic tags are supported: {date}, {title}, {url}, {pageNumber}, {totalPages}',
        }),
      ),
      'ignore-certificate-errors': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'Ignore any TLS/SSL certificate errors' }),
      'image-height': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              'If rendering to an image format (PNG or JPG) use this image height (in pixels). The default is automatic which dynamically sets the image height based on the content',
          }),
      ),
      'image-width': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1024)))
        .annotate({
          description:
            'If rendering to an image format (PNG or JPG) use this image width (in pixels)',
        }),
      landscape: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'Set the document to landscape orientation' }),
      margin: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ description: 'The document margin (in mm)' }),
      'margin-bottom': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ description: 'The document bottom margin (in mm)' }),
      'margin-left': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ description: 'The document left margin (in mm)' }),
      'margin-right': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ description: 'The document right margin (in mm)' }),
      'margin-top': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ description: 'The document top margin (in mm)' }),
      'page-height': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Set the PDF page height explicitly (in mm)' }),
      ),
      'page-size': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('A4')),
      ).annotate({
        description:
          'Set the document page size, can be one of: A0 - A9, B0 - B10, Comm10E, DLE or Letter',
      }),
      'page-width': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Set the PDF page width explicitly (in mm)' }),
      ),
      timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(300)))
        .annotate({
          description:
            'Timeout in seconds. Give up if still trying to load the HTML content after this number of seconds',
        }),
      title: Schema.optionalKey(Schema.String.annotate({ description: 'The document title' })),
      zoom: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({
          description:
            'Set the zoom factor when rendering the page (2.0 for double size, 0.5 for half size)',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.instanceOf(File).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  ),
})

export const postImageResizeHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      'bg-color': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('transparent')),
      ).annotate({
        description:
          "The image background color in hexadecimal notation (e.g. #0000ff). For PNG output the special value of 'transparent' can also be used. For JPG output the default is black (#000000)",
      }),
      format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('png'))).annotate({
        description: 'The output image format, can be either png or jpg',
      }),
      height: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              "The height to resize to (in px). If you don't set this field then the height will be automatic based on the requested width and image aspect ratio",
          }),
      ),
      'image-url': Schema.String.annotate({
        description:
          'The URL or Base64 encoded Data URL for the source image. You can also upload an image file directly using multipart/form-data',
      }),
      'resize-mode': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('scale')),
      ).annotate({
        description:
          "The resize mode to use, we support 3 main resizing modes: <ul> <li><b>scale</b><br>Resize to within the width and height specified while preserving aspect ratio. In this mode the width or height will be automatically adjusted to fit the aspect ratio</li> <li><b>pad</b><br>Resize to exactly the width and height specified while preserving aspect ratio and pad any space left over. Any padded space will be filled in with the 'bg-color' value</li> <li><b>crop</b><br>Resize to exactly the width and height specified while preserving aspect ratio and crop any space which fall outside the area. The cropping window is centered on the original image</li> </ul>",
      }),
      width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ description: 'The width to resize to (in px)' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.instanceOf(File).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  ),
})

export const postImageWatermarkHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      'bg-color': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('transparent')),
      ).annotate({
        description:
          "The image background color in hexadecimal notation (e.g. #0000ff). For PNG output the special value of 'transparent' can also be used. For JPG output the default is black (#000000)",
      }),
      format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('png'))).annotate({
        description: 'The output image format, can be either png or jpg',
      }),
      height: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ description: 'If set resize the resulting image to this height (in px)' }),
      ),
      'image-url': Schema.String.annotate({
        description:
          'The URL or Base64 encoded Data URL for the source image. You can also upload an image file directly using multipart/form-data',
      }),
      opacity: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
        .annotate({ description: 'The opacity of the watermark (0 to 100)' }),
      position: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('center')),
      ).annotate({
        description:
          'The position of the watermark image, possible values are: <br>center, top-left, top-center, top-right, bottom-left, bottom-center, bottom-right',
      }),
      'resize-mode': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('scale')),
      ).annotate({
        description:
          "The resize mode to use, we support 3 main resizing modes: <ul> <li><b>scale</b><br>Resize to within the width and height specified while preserving aspect ratio. In this mode the width or height will be automatically adjusted to fit the aspect ratio</li> <li><b>pad</b><br>Resize to exactly the width and height specified while preserving aspect ratio and pad any space left over. Any padded space will be filled in with the 'bg-color' value</li> <li><b>crop</b><br>Resize to exactly the width and height specified while preserving aspect ratio and crop any space which fall outside the area. The cropping window is centered on the original image</li> </ul>",
      }),
      'watermark-url': Schema.String.annotate({
        description:
          'The URL or Base64 encoded Data URL for the watermark image. You can also upload an image file directly using multipart/form-data',
      }),
      width: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ description: 'If set resize the resulting image to this width (in px)' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.instanceOf(File).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  ),
})

export const getIpBlocklistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ip: Schema.String,
      'vpn-lookup': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(IPBlocklistResponseSchema),
})

export const getIpBlocklistDownloadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('csv'))),
      'include-vpn': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      cidr: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      ip6: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.instanceOf(File).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  ),
})

export const getIpInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ip: Schema.String,
      'reverse-lookup': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(IPInfoResponseSchema),
})

export const getIpProbeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ ip: Schema.String })),
  response: Schema.toStandardSchemaV1(IPProbeResponseSchema),
})

export const postPhonePlaybackHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      'audio-url': Schema.String.annotate({
        description:
          'A URL to a valid audio file. Accepted audio formats are: <ul> <li>MP3</li> <li>WAV</li> <li>OGG</li> </ul>You can use the following MP3 URL for testing: <br>https://www.neutrinoapi.com/test-files/test1.mp3',
      }),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(3)))
        .annotate({
          description:
            'Limit the total number of calls allowed to the supplied phone number, if the limit is reached within the TTL then error code 14 will be returned',
        }),
      'limit-ttl': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({
          description:
            "Set the TTL in number of days that the 'limit' option will remember a phone number (the default is 1 day and the maximum is 365 days)",
        }),
      number: Schema.String.annotate({
        description: 'The phone number to call. Must be in valid international format',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PhonePlaybackResponseSchema),
})

export const getPhoneValidateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      number: Schema.String,
      'country-code': Schema.optionalKey(Schema.String),
      ip: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PhoneValidateResponseSchema),
})

export const postPhoneVerifyHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      'code-length': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(6)))
        .annotate({
          description: 'The number of digits to use in the security code (between 4 and 12)',
        }),
      'country-code': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'ISO 2-letter country code, assume numbers are based in this country. <br>If not set numbers are assumed to be in international format (with or without the leading + sign)',
        }),
      ),
      'language-code': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en')),
      ).annotate({
        description:
          'The language to playback the verification code in, available languages are: <ul> <li>de - German</li> <li>en - English</li> <li>es - Spanish</li> <li>fr - French</li> <li>it - Italian</li> <li>pt - Portuguese</li> <li>ru - Russian</li> </ul>',
      }),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(3)))
        .annotate({
          description:
            'Limit the total number of calls allowed to the supplied phone number, if the limit is reached within the TTL then error code 14 will be returned',
        }),
      'limit-ttl': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({
          description:
            "Set the TTL in number of days that the 'limit' option will remember a phone number (the default is 1 day and the maximum is 365 days)",
        }),
      number: Schema.String.annotate({
        description: 'The phone number to send the verification code to',
      }),
      'playback-delay': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(800)))
        .annotate({
          description: 'The delay in milliseconds between the playback of each security code',
        }),
      'security-code': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              'Pass in your own security code. This is useful if you have implemented TOTP or similar 2FA methods. If not set then we will generate a secure random code',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PhoneVerifyResponseSchema),
})

export const postQrCodeHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      'bg-color': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('#ffffff')),
      ).annotate({ description: 'The QR code background color' }),
      content: Schema.String.annotate({
        description: 'The content to encode into the QR code (e.g. a URL or a phone number)',
      }),
      'fg-color': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('#000000')),
      ).annotate({ description: 'The QR code foreground color' }),
      height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(256)))
        .annotate({ description: 'The height of the QR code (in px)' }),
      width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(256)))
        .annotate({ description: 'The width of the QR code (in px)' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.instanceOf(File).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  ),
})

export const postSmsVerifyHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      'code-length': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5)))
        .annotate({
          description:
            'The number of digits to use in the security code (must be between 4 and 12)',
        }),
      'country-code': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'ISO 2-letter country code, assume numbers are based in this country. <br>If not set numbers are assumed to be in international format (with or without the leading + sign)',
        }),
      ),
      'language-code': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('en')),
      ).annotate({
        description:
          'The language to send the verification code in, available languages are: <ul> <li>de - German</li> <li>en - English</li> <li>es - Spanish</li> <li>fr - French</li> <li>it - Italian</li> <li>pt - Portuguese</li> <li>ru - Russian</li> </ul>',
      }),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({
          description:
            'Limit the total number of SMS allowed to the supplied phone number, if the limit is reached within the TTL then error code 14 will be returned',
        }),
      'limit-ttl': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({
          description:
            "Set the TTL in number of days that the 'limit' option will remember a phone number (the default is 1 day and the maximum is 365 days)",
        }),
      number: Schema.String.annotate({
        description: 'The phone number to send a verification code to',
      }),
      'security-code': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              'Pass in your own security code. This is useful if you have implemented TOTP or similar 2FA methods. If not set then we will generate a secure random code',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SMSVerifyResponseSchema),
})

export const getUaLookupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ua: Schema.String,
      'ua-version': Schema.optionalKey(Schema.String),
      'ua-platform': Schema.optionalKey(Schema.String),
      'ua-platform-version': Schema.optionalKey(Schema.String),
      'ua-mobile': Schema.optionalKey(Schema.String),
      'device-model': Schema.optionalKey(Schema.String),
      'device-brand': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UALookupResponseSchema),
})

export const getUrlInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String,
      'fetch-content': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      'ignore-certificate-errors': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(60))),
      retry: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(URLInfoResponseSchema),
})

export const getVerifySecurityCodeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'security-code': Schema.String,
      'limit-by': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VerifySecurityCodeResponseSchema),
})
