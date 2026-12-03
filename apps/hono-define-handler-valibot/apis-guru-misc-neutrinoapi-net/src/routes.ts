import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const APIErrorSchema = v.object({
  apiError: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'API error code. If set and > 0 then an API error has occurred your request could not be completed',
    ),
  ),
  apiErrorMsg: v.pipe(v.string(), v.description('API error message')),
})

export type APIError = v.InferOutput<typeof APIErrorSchema>

export const BINLookupResponseSchema = v.object({
  'bin-number': v.pipe(v.string(), v.description('The BIN or IIN number')),
  'card-brand': v.pipe(v.string(), v.description('The card brand (e.g. Visa or Mastercard)')),
  'card-category': v.pipe(
    v.string(),
    v.description(
      'The card category. There are many different card categories the most common card categories are: CLASSIC, BUSINESS, CORPORATE, PLATINUM, PREPAID',
    ),
  ),
  'card-type': v.pipe(
    v.string(),
    v.description('The card type, will always be one of: DEBIT, CREDIT, CHARGE CARD'),
  ),
  country: v.pipe(v.string(), v.description('The full country name of the issuer')),
  'country-code': v.pipe(v.string(), v.description('The ISO 2-letter country code of the issuer')),
  'country-code3': v.pipe(v.string(), v.description('The ISO 3-letter country code of the issuer')),
  'currency-code': v.pipe(
    v.string(),
    v.description('ISO 4217 currency code associated with the country of the issuer'),
  ),
  'ip-blocklisted': v.pipe(
    v.boolean(),
    v.description(
      'True if the customers IP is listed on one of our blocklists, see the <a href="http://www.neutrinoapi.com/api/ip-blocklist/">IP Blocklist API</a>',
    ),
  ),
  'ip-blocklists': v.pipe(
    v.array(v.string()),
    v.description('An array of strings indicating which blocklists this IP is listed on'),
  ),
  'ip-city': v.pipe(v.string(), v.description('The city of the customers IP (if detectable)')),
  'ip-country': v.pipe(v.string(), v.description('The country of the customers IP')),
  'ip-country-code': v.pipe(
    v.string(),
    v.description('The ISO 2-letter country code of the customers IP'),
  ),
  'ip-country-code3': v.pipe(
    v.string(),
    v.description('The ISO 3-letter country code of the customers IP'),
  ),
  'ip-matches-bin': v.pipe(
    v.boolean(),
    v.description('True if the customers IP country matches the BIN country'),
  ),
  'ip-region': v.pipe(v.string(), v.description('The region of the customers IP (if detectable)')),
  'is-commercial': v.pipe(v.boolean(), v.description('Is this a commercial/business use card')),
  'is-prepaid': v.pipe(v.boolean(), v.description('Is this a prepaid or prepaid reloadable card')),
  issuer: v.pipe(v.string(), v.description('The card issuer')),
  'issuer-phone': v.pipe(v.string(), v.description('The card issuers phone number')),
  'issuer-website': v.pipe(v.string(), v.description('The card issuers website')),
  valid: v.pipe(v.boolean(), v.description('Is this a valid BIN or IIN number')),
})

export type BINLookupResponse = v.InferOutput<typeof BINLookupResponseSchema>

export const BadWordFilterResponseSchema = v.object({
  'bad-words-list': v.pipe(v.array(v.string()), v.description('An array of the bad words found')),
  'bad-words-total': v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Total number of bad words detected'),
  ),
  'censored-content': v.pipe(
    v.string(),
    v.description('The censored content (only set if censor-character has been set)'),
  ),
  'is-bad': v.pipe(v.boolean(), v.description('Does the text contain bad words')),
})

export type BadWordFilterResponse = v.InferOutput<typeof BadWordFilterResponseSchema>

export const BlacklistSchema = v.object({
  'is-listed': v.pipe(v.boolean(), v.description('True if the host is currently black-listed')),
  'list-host': v.pipe(v.string(), v.description('The hostname of the DNSBL')),
  'list-name': v.pipe(v.string(), v.description('The name of the DNSBL')),
  'list-rating': v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The list rating [1-3] with 1 being the best rating and 3 the lowest rating'),
  ),
  'response-time': v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The DNSBL server response time in milliseconds'),
  ),
  'return-code': v.pipe(
    v.string(),
    v.description('The specific return code for this listing (only set if listed)'),
  ),
  'txt-record': v.pipe(
    v.string(),
    v.description('The TXT record returned for this listing (only set if listed)'),
  ),
})

export type Blacklist = v.InferOutput<typeof BlacklistSchema>

export const BlocklistSensorSchema = v.pipe(
  v.object({
    blocklist: v.pipe(
      v.string(),
      v.description('The primary blocklist category this sensor belongs to'),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'Contains details about the sensor source and what type of malicious activity was detected',
      ),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The sensor ID. This is a permanent and unique ID for each sensor'),
    ),
  }),
  v.description(''),
)

export type BlocklistSensor = v.InferOutput<typeof BlocklistSensorSchema>

export const BrowserBotResponseSchema = v.object({
  content: v.pipe(
    v.string(),
    v.description(
      'The complete raw, decompressed and decoded page content. Usually will be either HTML, JSON or XML',
    ),
  ),
  elements: v.pipe(
    v.array(v.string()),
    v.description(
      'Array containing all the elements matching the supplied selector. <br>Each element object will contain the text content, HTML content and all current element attributes',
    ),
  ),
  'error-message': v.pipe(
    v.string(),
    v.description("Contains the error message if an error has occurred ('is-error' will be true)"),
  ),
  'exec-results': v.pipe(
    v.array(v.string()),
    v.description('If you executed any JavaScript this array holds the results as objects'),
  ),
  'http-redirect-url': v.pipe(
    v.string(),
    v.description('The redirected URL if the URL responded with an HTTP redirect'),
  ),
  'http-status-code': v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The HTTP status code the URL returned'),
  ),
  'http-status-message': v.pipe(
    v.string(),
    v.description('The HTTP status message the URL returned'),
  ),
  'is-error': v.pipe(
    v.boolean(),
    v.description(
      "True if an error has occurred loading the page. Check the 'error-message' field for details",
    ),
  ),
  'is-http-ok': v.pipe(v.boolean(), v.description('True if the HTTP status is OK (200)')),
  'is-http-redirect': v.pipe(
    v.boolean(),
    v.description('True if the URL responded with an HTTP redirect'),
  ),
  'is-secure': v.pipe(v.boolean(), v.description('True if the page is secured using TLS/SSL')),
  'is-timeout': v.pipe(
    v.boolean(),
    v.description(
      "True if a timeout occurred while loading the page. You can set the timeout with the request parameter 'timeout'",
    ),
  ),
  'language-code': v.pipe(
    v.string(),
    v.description(
      'The ISO 2-letter language code of the page. Extracted from either the HTML document or via HTTP headers',
    ),
  ),
  'load-time': v.pipe(
    v.number(),
    v.description(
      'The number of seconds taken to load the page (from initial request until DOM ready)',
    ),
  ),
  'mime-type': v.pipe(v.string(), v.description('The document MIME type')),
  'response-headers': v.pipe(
    v.record(v.string(), v.string()),
    v.description('Map containing all the HTTP response headers the URL responded with'),
  ),
  'security-details': v.pipe(
    v.record(v.string(), v.string()),
    v.description('Map containing details of the TLS/SSL setup'),
  ),
  'server-ip': v.pipe(v.string(), v.description('The HTTP servers IP address')),
  title: v.pipe(v.string(), v.description('The document title')),
  url: v.pipe(v.string(), v.description('The page URL')),
})

export type BrowserBotResponse = v.InferOutput<typeof BrowserBotResponseSchema>

export const ConvertResponseSchema = v.object({
  'from-type': v.pipe(v.string(), v.description('The type of the value being converted from')),
  'from-value': v.pipe(v.string(), v.description('The value being converted from')),
  result: v.pipe(v.string(), v.description('The result of the conversion in string format')),
  'result-float': v.pipe(
    v.number(),
    v.description('The result of the conversion as a floating-point number'),
  ),
  'to-type': v.pipe(v.string(), v.description('The type being converted to')),
  valid: v.pipe(
    v.boolean(),
    v.description('True if the conversion was successful and produced a valid result'),
  ),
})

export type ConvertResponse = v.InferOutput<typeof ConvertResponseSchema>

export const EmailValidateResponseSchema = v.object({
  domain: v.pipe(v.string(), v.description('The email domain')),
  'domain-error': v.pipe(
    v.boolean(),
    v.description('True if this address has a domain error (e.g. no valid mail server records)'),
  ),
  email: v.pipe(
    v.string(),
    v.description(
      'The email address. If you have used the fix-typos option then this will be the fixed address',
    ),
  ),
  'is-disposable': v.pipe(
    v.boolean(),
    v.description(
      'True if this address is a disposable, temporary or darknet related email address',
    ),
  ),
  'is-freemail': v.pipe(v.boolean(), v.description('True if this address is a free-mail address')),
  'is-personal': v.pipe(
    v.boolean(),
    v.description(
      'True if this address belongs to a person. False if this is a role based address, e.g. admin@, help@, office@, etc.',
    ),
  ),
  provider: v.pipe(v.string(), v.description('The email service provider domain')),
  'syntax-error': v.pipe(v.boolean(), v.description('True if this address has a syntax error')),
  'typos-fixed': v.pipe(v.boolean(), v.description('True if typos have been fixed')),
  valid: v.pipe(v.boolean(), v.description('Is this a valid email')),
})

export type EmailValidateResponse = v.InferOutput<typeof EmailValidateResponseSchema>

export const EmailVerifyResponseSchema = v.object({
  domain: v.pipe(v.string(), v.description('The email domain')),
  'domain-error': v.pipe(
    v.boolean(),
    v.description('True if this address has a domain error (e.g. no valid mail server records)'),
  ),
  email: v.pipe(
    v.string(),
    v.description(
      'The email address. If you have used the fix-typos option then this will be the fixed address',
    ),
  ),
  'is-catch-all': v.pipe(
    v.boolean(),
    v.description(
      'True if this email domain has a catch-all policy (it will accept mail for any username)',
    ),
  ),
  'is-deferred': v.pipe(
    v.boolean(),
    v.description(
      'True if the mail server responded with a temporary failure (either a 4xx response code or unresponsive server). You can retry this address later, we recommend waiting at least 15 minutes before retrying',
    ),
  ),
  'is-disposable': v.pipe(
    v.boolean(),
    v.description(
      'True if this address is a disposable, temporary or darknet related email address',
    ),
  ),
  'is-freemail': v.pipe(v.boolean(), v.description('True if this address is a free-mail address')),
  'is-personal': v.pipe(
    v.boolean(),
    v.description(
      'True if this address is for a person. False if this is a role based address, e.g. admin@, help@, office@, etc.',
    ),
  ),
  provider: v.pipe(v.string(), v.description('The email service provider domain')),
  'smtp-response': v.pipe(
    v.string(),
    v.description('The raw SMTP response message received during verification'),
  ),
  'smtp-status': v.pipe(
    v.string(),
    v.description(
      'The SMTP verification status for the address: <br> <ul> <li>ok - SMTP verification was successful, this is a real address that can receive mail</li> <li>invalid - this is not a valid email address (has either a domain or syntax error)</li> <li>absent - this address is not registered with the email service provider</li> <li>unresponsive - the mail server(s) for this address timed-out or refused to open an SMTP connection</li> <li>unknown - sorry, we could not reliably determine the real status of this address (this address may or may not exist)</li> </ul>',
    ),
  ),
  'syntax-error': v.pipe(v.boolean(), v.description('True if this address has a syntax error')),
  'typos-fixed': v.pipe(v.boolean(), v.description('True if typos have been fixed')),
  valid: v.pipe(
    v.boolean(),
    v.description('Is this a valid email address (syntax and domain is valid)'),
  ),
  verified: v.pipe(
    v.boolean(),
    v.description(
      'True if this address has passed SMTP verification. Check the smtp-status and smtp-response fields for specific verification details',
    ),
  ),
})

export type EmailVerifyResponse = v.InferOutput<typeof EmailVerifyResponseSchema>

export const TimezoneSchema = v.pipe(
  v.object({
    abbr: v.pipe(
      v.string(),
      v.description('The time zone abbreviation'),
      v.metadata({ examples: ['EDT'] }),
    ),
    date: v.pipe(
      v.string(),
      v.description("The current date at the time zone (ISO 8601 format 'YYYY-MM-DD')"),
      v.metadata({ examples: ['2021-01-01'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The time zone ID as per the IANA time zone database (tzdata)'),
      v.metadata({ examples: ['America/New_York'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The full time zone name'),
      v.metadata({ examples: ['Eastern Daylight Time'] }),
    ),
    offset: v.pipe(
      v.string(),
      v.description("The UTC offset for the time zone (ISO 8601 format '±hh:mm')"),
    ),
    time: v.pipe(
      v.string(),
      v.description("The current time at the time zone (ISO 8601 format 'hh:mm:ss.sss')"),
      v.metadata({ examples: ['12:30:00.00'] }),
    ),
  }),
  v.description('Map containing timezone details'),
)

export type Timezone = v.InferOutput<typeof TimezoneSchema>

export const LocationSchema = v.object({
  address: v.pipe(v.string(), v.description('The complete address using comma-separated values')),
  'address-components': v.pipe(
    v.record(v.string(), v.string()),
    v.description('The components which make up the address such as road, city, state, etc'),
  ),
  city: v.pipe(v.string(), v.description('The city of the location')),
  country: v.pipe(v.string(), v.description('The country of the location')),
  'country-code': v.pipe(
    v.string(),
    v.description('The ISO 2-letter country code of the location'),
  ),
  'country-code3': v.pipe(
    v.string(),
    v.description('The ISO 3-letter country code of the location'),
  ),
  'currency-code': v.pipe(
    v.string(),
    v.description('ISO 4217 currency code associated with the country'),
  ),
  latitude: v.pipe(v.number(), v.description('The location latitude')),
  'location-tags': v.pipe(
    v.array(v.string()),
    v.description(
      'Array of strings containing any location tags associated with the address. Tags are additional pieces of metadata about a specific location, there are thousands of different tags. Some examples of tags: shop, office, cafe, bank, pub',
    ),
  ),
  'location-type': v.pipe(
    v.string(),
    v.description(
      'The detected location type ordered roughly from most to least precise, possible values are: <br> <ul> <li>address - indicates a precise street address</li> <li>street - accurate to the street level but may not point to the exact location of the house/building number</li> <li>city - accurate to the city level, this includes villages, towns, suburbs, etc</li> <li>postal-code - indicates a postal code area (no house or street information present)</li> <li>railway - location is part of a rail network such as a station or railway track</li> <li>natural - indicates a natural feature, for example a mountain peak or a waterway</li> <li>island - location is an island or archipelago</li> <li>administrative - indicates an administrative boundary such as a country, state or province</li> </ul>',
    ),
  ),
  longitude: v.pipe(v.number(), v.description('The location longitude')),
  'postal-address': v.pipe(
    v.string(),
    v.description(
      'The formatted address using local standards suitable for printing on an envelope',
    ),
  ),
  'postal-code': v.pipe(v.string(), v.description('The postal code for the location')),
  'region-code': v.pipe(v.string(), v.description('The ISO 3166-2 region code for the location')),
  state: v.pipe(v.string(), v.description('The state of the location')),
  timezone: v.pipe(
    v.record(v.string(), TimezoneSchema),
    v.description('Map containing timezone details for the location'),
  ),
})

export type Location = v.InferOutput<typeof LocationSchema>

export const GeocodeAddressResponseSchema = v.object({
  found: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The number of possible matching locations found'),
  ),
  locations: v.pipe(v.array(LocationSchema), v.description('Array of matching location objects')),
})

export type GeocodeAddressResponse = v.InferOutput<typeof GeocodeAddressResponseSchema>

export const GeocodeReverseResponseSchema = v.object({
  address: v.pipe(v.string(), v.description('The complete address using comma-separated values')),
  'address-components': v.pipe(
    v.record(v.string(), v.string()),
    v.description('The components which make up the address such as road, city, state, etc'),
  ),
  city: v.pipe(v.string(), v.description('The city of the location')),
  country: v.pipe(v.string(), v.description('The country of the location')),
  'country-code': v.pipe(
    v.string(),
    v.description('The ISO 2-letter country code of the location'),
  ),
  'country-code3': v.pipe(
    v.string(),
    v.description('The ISO 3-letter country code of the location'),
  ),
  'currency-code': v.pipe(
    v.string(),
    v.description('ISO 4217 currency code associated with the country'),
  ),
  found: v.pipe(v.boolean(), v.description('True if these coordinates map to a real location')),
  latitude: v.pipe(v.number(), v.description('The location latitude')),
  'location-tags': v.pipe(
    v.array(v.string()),
    v.description(
      'Array of strings containing any location tags associated with the address. Tags are additional pieces of metadata about a specific location, there are thousands of different tags. Some examples of tags: shop, office, cafe, bank, pub',
    ),
  ),
  'location-type': v.pipe(
    v.string(),
    v.description(
      'The detected location type ordered roughly from most to least precise, possible values are: <br> <ul> <li>address - indicates a precise street address</li> <li>street - accurate to the street level but may not point to the exact location of the house/building number</li> <li>city - accurate to the city level, this includes villages, towns, suburbs, etc</li> <li>postal-code - indicates a postal code area (no house or street information present)</li> <li>railway - location is part of a rail network such as a station or railway track</li> <li>natural - indicates a natural feature, for example a mountain peak or a waterway</li> <li>island - location is an island or archipelago</li> <li>administrative - indicates an administrative boundary such as a country, state or province</li> </ul>',
    ),
  ),
  longitude: v.pipe(v.number(), v.description('The location longitude')),
  'postal-address': v.pipe(
    v.string(),
    v.description(
      'The formatted address using local standards suitable for printing on an envelope',
    ),
  ),
  'postal-code': v.pipe(v.string(), v.description('The postal code for the location')),
  'region-code': v.pipe(v.string(), v.description('The ISO 3166-2 region code for the location')),
  state: v.pipe(v.string(), v.description('The state of the location')),
  timezone: v.pipe(
    v.record(v.string(), TimezoneSchema),
    v.description('Map containing timezone details for the location'),
  ),
})

export type GeocodeReverseResponse = v.InferOutput<typeof GeocodeReverseResponseSchema>

export const HLRLookupResponseSchema = v.object({
  country: v.pipe(v.string(), v.description('The phone number country')),
  'country-code': v.pipe(
    v.string(),
    v.description('The number location as an ISO 2-letter country code'),
  ),
  'country-code3': v.pipe(
    v.string(),
    v.description('The number location as an ISO 3-letter country code'),
  ),
  'currency-code': v.pipe(
    v.string(),
    v.description('ISO 4217 currency code associated with the country'),
  ),
  'current-network': v.pipe(v.string(), v.description('The currently used network/carrier name')),
  'hlr-status': v.pipe(
    v.string(),
    v.description(
      'The HLR lookup status, possible values are: <br> <ul> <li>ok - the HLR lookup was successful and the device is connected</li> <li>absent - the number was once registered but the device has been switched off or out of network range for some time</li> <li>unknown - the number is not known by the mobile network</li> <li>invalid - the number is not a valid mobile MSISDN number</li> <li>fixed-line - the number is a registered fixed-line not mobile</li> <li>voip - the number has been detected as a VOIP line</li> <li>failed - the HLR lookup has failed, we could not determine the real status of this number</li> </ul>',
    ),
  ),
  'hlr-valid': v.pipe(
    v.boolean(),
    v.description(
      'Was the HLR lookup successful. If true then this is a working and registered cell-phone or mobile device (SMS and phone calls will be delivered)',
    ),
  ),
  imsi: v.pipe(
    v.string(),
    v.description('The mobile IMSI number (International Mobile Subscriber Identity)'),
  ),
  'international-calling-code': v.pipe(v.string(), v.description('The international calling code')),
  'international-number': v.pipe(
    v.string(),
    v.description('The number represented in full international format'),
  ),
  'is-mobile': v.pipe(
    v.boolean(),
    v.description(
      'True if this is a mobile number (only true with 100% certainty, if the number type is unknown this value will be false)',
    ),
  ),
  'is-ported': v.pipe(v.boolean(), v.description('Has this number been ported to another network')),
  'is-roaming': v.pipe(
    v.boolean(),
    v.description('Is this number currently roaming from its origin country'),
  ),
  'local-number': v.pipe(
    v.string(),
    v.description('The number represented in local dialing format'),
  ),
  location: v.pipe(
    v.string(),
    v.description(
      'The number location. Could be a city, region or country depending on the type of number',
    ),
  ),
  mcc: v.pipe(v.string(), v.description('The mobile MCC number (Mobile Country Code)')),
  mnc: v.pipe(v.string(), v.description('The mobile MNC number (Mobile Network Code)')),
  msc: v.pipe(v.string(), v.description('The mobile MSC number (Mobile Switching Center)')),
  msin: v.pipe(
    v.string(),
    v.description('The mobile MSIN number (Mobile Subscription Identification Number)'),
  ),
  'number-type': v.pipe(
    v.string(),
    v.description(
      'The number type, possible values are: <br> <ul> <li>mobile</li> <li>fixed-line</li> <li>premium-rate</li> <li>toll-free</li> <li>voip</li> <li>unknown</li> </ul>',
    ),
  ),
  'number-valid': v.pipe(v.boolean(), v.description('True if this a valid phone number')),
  'origin-network': v.pipe(v.string(), v.description('The origin network/carrier name')),
  'ported-network': v.pipe(
    v.string(),
    v.description('The ported to network/carrier name (only set if the number has been ported)'),
  ),
  'roaming-country-code': v.pipe(
    v.string(),
    v.description(
      'If the number is currently roaming, the ISO 2-letter country code of the roaming in country',
    ),
  ),
})

export type HLRLookupResponse = v.InferOutput<typeof HLRLookupResponseSchema>

export const HostReputationResponseSchema = v.object({
  host: v.pipe(v.string(), v.description('The IP address or host name')),
  'is-listed': v.pipe(v.boolean(), v.description('Is this host blacklisted')),
  'list-count': v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The number of DNSBLs the host is listed on'),
  ),
  lists: v.pipe(v.array(BlacklistSchema), v.description('Array of objects for each DNSBL checked')),
})

export type HostReputationResponse = v.InferOutput<typeof HostReputationResponseSchema>

export const IPBlocklistResponseSchema = v.object({
  blocklists: v.pipe(
    v.array(v.string()),
    v.description('An array of strings indicating which blocklist categories this IP is listed on'),
  ),
  cidr: v.pipe(
    v.string(),
    v.description('The CIDR address for this listing (only set if the IP is listed)'),
  ),
  ip: v.pipe(v.string(), v.description('The IP address')),
  'is-bot': v.pipe(
    v.boolean(),
    v.description(
      'IP is hosting a malicious bot or is part of a botnet. This is a broad category which includes brute-force crackers',
    ),
  ),
  'is-dshield': v.pipe(
    v.boolean(),
    v.description('IP has been flagged as a significant attack source by DShield (dshield.org)'),
  ),
  'is-exploit-bot': v.pipe(
    v.boolean(),
    v.description('IP is hosting an exploit finding bot or is running exploit scanning software'),
  ),
  'is-hijacked': v.pipe(
    v.boolean(),
    v.description(
      'IP is part of a hijacked netblock or a netblock controlled by a criminal organization',
    ),
  ),
  'is-listed': v.pipe(v.boolean(), v.description('Is this IP on a blocklist')),
  'is-malware': v.pipe(
    v.boolean(),
    v.description('IP is involved in distributing or is running malware'),
  ),
  'is-proxy': v.pipe(
    v.boolean(),
    v.description('IP has been detected as an anonymous web proxy or anonymous HTTP proxy'),
  ),
  'is-spam-bot': v.pipe(
    v.boolean(),
    v.description(
      'IP address is hosting a spam bot, comment spamming or any other spamming type software',
    ),
  ),
  'is-spider': v.pipe(
    v.boolean(),
    v.description('IP is running a hostile web spider / web crawler'),
  ),
  'is-spyware': v.pipe(
    v.boolean(),
    v.description('IP is involved in distributing or is running spyware'),
  ),
  'is-tor': v.pipe(v.boolean(), v.description('IP is a Tor node or running a Tor related service')),
  'is-vpn': v.pipe(
    v.boolean(),
    v.description(
      "IP belongs to a public VPN provider (only set if the 'vpn-lookup' option is enabled)",
    ),
  ),
  'last-seen': v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The unix time when this IP was last seen on any blocklist. IPs are automatically removed after 7 days therefor this value will never be older than 7 days',
    ),
  ),
  'list-count': v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The number of blocklists the IP is listed on'),
  ),
  sensors: v.pipe(
    v.array(BlocklistSensorSchema),
    v.description(
      'An array of objects containing details on which specific sensors detected the IP',
    ),
  ),
})

export type IPBlocklistResponse = v.InferOutput<typeof IPBlocklistResponseSchema>

export const IPInfoResponseSchema = v.object({
  city: v.pipe(v.string(), v.description('Name of the city (if detectable)')),
  'continent-code': v.pipe(v.string(), v.description('ISO 2-letter continent code')),
  country: v.pipe(v.string(), v.description('Full country name')),
  'country-code': v.pipe(v.string(), v.description('ISO 2-letter country code')),
  'country-code3': v.pipe(v.string(), v.description('ISO 3-letter country code')),
  'currency-code': v.pipe(
    v.string(),
    v.description('ISO 4217 currency code associated with the country'),
  ),
  'host-domain': v.pipe(
    v.string(),
    v.description('The IPs host domain (only set if reverse-lookup has been used)'),
  ),
  hostname: v.pipe(
    v.string(),
    v.description('The IPs full hostname (only set if reverse-lookup has been used)'),
  ),
  ip: v.pipe(v.string(), v.description('The IP address')),
  'is-bogon': v.pipe(
    v.boolean(),
    v.description(
      'True if this is a bogon IP address such as a private network, local network or reserved address',
    ),
  ),
  'is-v4-mapped': v.pipe(
    v.boolean(),
    v.description(
      'True if this is a <a href="https://en.wikipedia.org/wiki/IPv6#IPv4-mapped_IPv6_addresses">IPv4 mapped IPv6 address</a>',
    ),
  ),
  'is-v6': v.pipe(v.boolean(), v.description('True if this is a IPv6 address. False if IPv4')),
  latitude: v.pipe(v.number(), v.description('Location latitude')),
  longitude: v.pipe(v.number(), v.description('Location longitude')),
  region: v.pipe(v.string(), v.description('Name of the region (if detectable)')),
  'region-code': v.pipe(v.string(), v.description('ISO 3166-2 region code (if detectable)')),
  timezone: v.pipe(
    v.record(v.string(), TimezoneSchema),
    v.description('Map containing timezone details for the location'),
  ),
  valid: v.pipe(v.boolean(), v.description('True if this is a valid IPv4 or IPv6 address')),
})

export type IPInfoResponse = v.InferOutput<typeof IPInfoResponseSchema>

export const IPProbeResponseSchema = v.object({
  'as-age': v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The age of the autonomous system (AS) in number of years since registration'),
  ),
  'as-cidr': v.pipe(v.string(), v.description('The autonomous system (AS) CIDR range')),
  'as-country-code': v.pipe(
    v.string(),
    v.description('The autonomous system (AS) ISO 2-letter country code'),
  ),
  'as-country-code3': v.pipe(
    v.string(),
    v.description('The autonomous system (AS) ISO 3-letter country code'),
  ),
  'as-description': v.pipe(
    v.string(),
    v.description('The autonomous system (AS) description / company name'),
  ),
  'as-domains': v.pipe(
    v.array(v.string()),
    v.description('Array of all the domains associated with the autonomous system (AS)'),
  ),
  asn: v.pipe(v.string(), v.description('The autonomous system (AS) number')),
  city: v.pipe(v.string(), v.description('Full city name (if detectable)')),
  'continent-code': v.pipe(v.string(), v.description('ISO 2-letter continent code')),
  country: v.pipe(v.string(), v.description('Full country name')),
  'country-code': v.pipe(v.string(), v.description('ISO 2-letter country code')),
  'country-code3': v.pipe(v.string(), v.description('ISO 3-letter country code')),
  'currency-code': v.pipe(
    v.string(),
    v.description('ISO 4217 currency code associated with the country'),
  ),
  'host-domain': v.pipe(v.string(), v.description('The IPs host domain')),
  hostname: v.pipe(v.string(), v.description('The IPs full hostname (PTR)')),
  ip: v.pipe(v.string(), v.description('The IP address')),
  'is-bogon': v.pipe(
    v.boolean(),
    v.description(
      'True if this is a bogon IP address such as a private network, local network or reserved address',
    ),
  ),
  'is-hosting': v.pipe(
    v.boolean(),
    v.description(
      'True if this IP belongs to a hosting company. Note that this can still be true even if the provider type is VPN/proxy, this occurs in the case that the IP is detected as both types',
    ),
  ),
  'is-isp': v.pipe(
    v.boolean(),
    v.description(
      'True if this IP belongs to an internet service provider. Note that this can still be true even if the provider type is VPN/proxy, this occurs in the case that the IP is detected as both types',
    ),
  ),
  'is-proxy': v.pipe(v.boolean(), v.description('True if this IP ia a proxy')),
  'is-v4-mapped': v.pipe(
    v.boolean(),
    v.description(
      'True if this is a <a href="https://en.wikipedia.org/wiki/IPv6#IPv4-mapped_IPv6_addresses">IPv4 mapped IPv6 address</a>',
    ),
  ),
  'is-v6': v.pipe(v.boolean(), v.description('True if this is a IPv6 address. False if IPv4')),
  'is-vpn': v.pipe(v.boolean(), v.description('True if this IP ia a VPN')),
  'provider-description': v.pipe(
    v.string(),
    v.description('A description of the provider (usually extracted from the providers website)'),
  ),
  'provider-domain': v.pipe(v.string(), v.description('The domain name of the provider')),
  'provider-type': v.pipe(
    v.string(),
    v.description(
      'The detected provider type, possible values are: <br> <ul> <li>isp - IP belongs to an internet service provider. This includes both mobile, home and business internet providers</li> <li>hosting - IP belongs to a hosting company. This includes website hosting, cloud computing platforms and colocation facilities</li> <li>vpn - IP belongs to a VPN provider</li> <li>proxy - IP belongs to a proxy service. This includes HTTP/SOCKS proxies and browser based proxies</li> <li>university - IP belongs to a university/college/campus</li> <li>government - IP belongs to a government department. This includes military facilities</li> <li>commercial - IP belongs to a commercial entity such as a corporate headquarters or company office</li> <li>unknown - could not identify the provider type</li> </ul>',
    ),
  ),
  'provider-website': v.pipe(v.string(), v.description('The website URL for the provider')),
  region: v.pipe(v.string(), v.description('Full region name (if detectable)')),
  'region-code': v.pipe(v.string(), v.description('ISO 3166-2 region code (if detectable)')),
  valid: v.pipe(v.boolean(), v.description('True if this is a valid IPv4 or IPv6 address')),
  'vpn-domain': v.pipe(
    v.string(),
    v.description(
      'The domain of the VPN provider (may be empty if the VPN domain is not detectable)',
    ),
  ),
})

export type IPProbeResponse = v.InferOutput<typeof IPProbeResponseSchema>

export const PhonePlaybackResponseSchema = v.object({
  calling: v.pipe(v.boolean(), v.description('True if the call is being made now')),
  'number-valid': v.pipe(v.boolean(), v.description('True if this a valid phone number')),
})

export type PhonePlaybackResponse = v.InferOutput<typeof PhonePlaybackResponseSchema>

export const PhoneValidateResponseSchema = v.object({
  country: v.pipe(v.string(), v.description('The phone number country')),
  'country-code': v.pipe(
    v.string(),
    v.description('The phone number country as an ISO 2-letter country code'),
  ),
  'country-code3': v.pipe(
    v.string(),
    v.description('The phone number country as an ISO 3-letter country code'),
  ),
  'currency-code': v.pipe(
    v.string(),
    v.description('ISO 4217 currency code associated with the country'),
  ),
  'international-calling-code': v.pipe(v.string(), v.description('The international calling code')),
  'international-number': v.pipe(
    v.string(),
    v.description('The number represented in full international format (E.164)'),
  ),
  'is-mobile': v.pipe(
    v.boolean(),
    v.description(
      'True if this is a mobile number. If the number type is unknown this value will be false',
    ),
  ),
  'local-number': v.pipe(
    v.string(),
    v.description('The number represented in local dialing format'),
  ),
  location: v.pipe(
    v.string(),
    v.description(
      'The phone number location. Could be the city, region or country depending on the type of number',
    ),
  ),
  'prefix-network': v.pipe(
    v.string(),
    v.description(
      'The network/carrier who owns the prefix (this only works for some countries, use HLR lookup for global network detection)',
    ),
  ),
  type: v.pipe(
    v.string(),
    v.description(
      'The number type based on the number prefix. <br>Possible values are: <br> <ul> <li>mobile</li> <li>fixed-line</li> <li>premium-rate</li> <li>toll-free</li> <li>voip</li> <li>unknown (use HLR lookup)</li> </ul>',
    ),
  ),
  valid: v.pipe(v.boolean(), v.description('Is this a valid phone number')),
})

export type PhoneValidateResponse = v.InferOutput<typeof PhoneValidateResponseSchema>

export const PhoneVerifyResponseSchema = v.object({
  calling: v.pipe(v.boolean(), v.description('True if the call is being made now')),
  'number-valid': v.pipe(v.boolean(), v.description('True if this a valid phone number')),
  'security-code': v.pipe(
    v.string(),
    v.description(
      'The security code generated, you can save this code to perform your own verification or you can use the <a href="https://www.neutrinoapi.com/api/verify-security-code/">Verify Security Code API</a>',
    ),
  ),
})

export type PhoneVerifyResponse = v.InferOutput<typeof PhoneVerifyResponseSchema>

export const SMSVerifyResponseSchema = v.object({
  'number-valid': v.pipe(v.boolean(), v.description('True if this a valid phone number')),
  'security-code': v.pipe(
    v.string(),
    v.description(
      'The security code generated, you can save this code to perform your own verification or you can use the <a href="https://www.neutrinoapi.com/api/verify-security-code/">Verify Security Code API</a>',
    ),
  ),
  sent: v.pipe(v.boolean(), v.description('True if the SMS has been sent')),
})

export type SMSVerifyResponse = v.InferOutput<typeof SMSVerifyResponseSchema>

export const UALookupResponseSchema = v.object({
  'browser-engine': v.pipe(
    v.string(),
    v.description('If the client is a web browser which underlying browser engine does it use'),
  ),
  'browser-release': v.pipe(
    v.string(),
    v.description('If the client is a web browser which year was this browser version released'),
  ),
  'device-brand': v.pipe(v.string(), v.description('The device brand / manufacturer')),
  'device-height-px': v.pipe(v.number(), v.description("The device display height in CSS 'px'")),
  'device-model': v.pipe(v.string(), v.description('The device model')),
  'device-model-code': v.pipe(v.string(), v.description('The device model code')),
  'device-pixel-ratio': v.pipe(
    v.number(),
    v.description(
      'The device display pixel ratio (the ratio of the resolution in physical pixels to the resolution in CSS pixels)',
    ),
  ),
  'device-ppi': v.pipe(v.number(), v.description('The device display PPI (pixels per inch)')),
  'device-price': v.pipe(v.number(), v.description('The average device price on release in USD')),
  'device-release': v.pipe(
    v.string(),
    v.description('The year when this device model was released'),
  ),
  'device-resolution': v.pipe(
    v.string(),
    v.description('The device display resolution in physical pixels (e.g. 720x1280)'),
  ),
  'device-width-px': v.pipe(v.number(), v.description("The device display width in CSS 'px'")),
  'is-mobile': v.pipe(
    v.boolean(),
    v.description('Is this a mobile device (e.g. a phone or tablet)'),
  ),
  'is-webview': v.pipe(v.boolean(), v.description('Is this a WebView / embedded software client')),
  name: v.pipe(v.string(), v.description('The client software name')),
  os: v.pipe(v.string(), v.description('The full operating system name')),
  'os-family': v.pipe(
    v.string(),
    v.description(
      'The operating system family. The major OS families are: Android, Windows, macOS, iOS, Linux',
    ),
  ),
  'os-version': v.pipe(v.string(), v.description('The operating system full version')),
  'os-version-major': v.pipe(v.string(), v.description('The operating system major version')),
  type: v.pipe(
    v.string(),
    v.description(
      'The user agent type, possible values are: <br> <ul> <li>desktop</li> <li>phone</li> <li>tablet</li> <li>wearable</li> <li>tv</li> <li>console</li> <li>email</li> <li>library</li> <li>robot</li> <li>unknown</li> </ul>',
    ),
  ),
  ua: v.pipe(v.string(), v.description('The user agent string')),
  version: v.pipe(v.string(), v.description('The client software full version')),
  'version-major': v.pipe(v.string(), v.description('The client software major version')),
})

export type UALookupResponse = v.InferOutput<typeof UALookupResponseSchema>

export const URLInfoResponseSchema = v.object({
  content: v.pipe(
    v.string(),
    v.description(
      "The actual content this URL responded with. Only set if the 'fetch-content' option was used",
    ),
  ),
  'content-encoding': v.pipe(v.string(), v.description('The encoding format the URL uses')),
  'content-size': v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The size of the URL content in bytes'),
  ),
  'content-type': v.pipe(v.string(), v.description('The content-type this URL serves')),
  'http-ok': v.pipe(
    v.boolean(),
    v.description('True if this URL responded with an HTTP OK (200) status'),
  ),
  'http-redirect': v.pipe(
    v.boolean(),
    v.description('True if this URL responded with an HTTP redirect'),
  ),
  'http-status': v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The HTTP status code this URL responded with. An HTTP status of 0 indicates a network level issue',
    ),
  ),
  'http-status-message': v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The HTTP status message assoicated with the status code'),
  ),
  'is-error': v.pipe(
    v.boolean(),
    v.description(
      'True if an error occurred while loading the URL. This includes network errors, TLS errors and timeouts',
    ),
  ),
  'is-timeout': v.pipe(
    v.boolean(),
    v.description(
      "True if a timeout occurred while loading the URL. You can set the timeout with the request parameter 'timeout'",
    ),
  ),
  'language-code': v.pipe(
    v.string(),
    v.description(
      'The ISO 2-letter language code of the page. Extracted from either the HTML document or via HTTP headers',
    ),
  ),
  'load-time': v.pipe(
    v.number(),
    v.description('The time taken to load the URL content in seconds'),
  ),
  query: v.pipe(
    v.record(v.string(), v.string()),
    v.description('A key-value map of the URL query paramaters'),
  ),
  real: v.pipe(v.boolean(), v.description('Is this URL actually serving real content')),
  'server-city': v.pipe(
    v.string(),
    v.description('The servers IP geo-location: full city name (if detectable)'),
  ),
  'server-country': v.pipe(
    v.string(),
    v.description('The servers IP geo-location: full country name'),
  ),
  'server-country-code': v.pipe(
    v.string(),
    v.description('The servers IP geo-location: ISO 2-letter country code'),
  ),
  'server-hostname': v.pipe(v.string(), v.description('The servers hostname (PTR record)')),
  'server-ip': v.pipe(v.string(), v.description('The IP address of the server hosting this URL')),
  'server-name': v.pipe(
    v.string(),
    v.description('The name of the server software hosting this URL'),
  ),
  'server-region': v.pipe(
    v.string(),
    v.description('The servers IP geo-location: full region name (if detectable)'),
  ),
  title: v.pipe(v.string(), v.description('The document title')),
  url: v.pipe(
    v.string(),
    v.description(
      'The fully qualified URL. This may be different to the URL requested if http-redirect is true',
    ),
  ),
  'url-path': v.pipe(v.string(), v.description('The URL path')),
  'url-port': v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The URL port'),
  ),
  'url-protocol': v.pipe(v.string(), v.description('The URL protocol, usually http or https')),
  valid: v.pipe(v.boolean(), v.description('Is this a valid well-formed URL')),
})

export type URLInfoResponse = v.InferOutput<typeof URLInfoResponseSchema>

export const VerifySecurityCodeResponseSchema = v.object({
  verified: v.pipe(v.boolean(), v.description('True if the code is valid')),
})

export type VerifySecurityCodeResponse = v.InferOutput<typeof VerifySecurityCodeResponseSchema>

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
  form: v.object({
    catalog: v.pipe(
      v.optional(v.string(), 'strict'),
      v.description(
        "Which catalog of bad words to use, we currently maintain two bad word catalogs: <br> <ul> <li>strict - the largest database of bad words which includes profanity, obscenity, sexual, rude, cuss, dirty, swear and objectionable words and phrases. This catalog is suitable for environments of all ages including educational or children's content</li> <li>obscene - like the strict catalog but does not include any mild profanities, idiomatic phrases or words which are considered formal terminology. This catalog is suitable for adult environments where certain types of bad words are considered OK</li> </ul>",
      ),
    ),
    'censor-character': v.optional(
      v.pipe(v.string(), v.description('The character to use to censor out the bad words found')),
    ),
    content: v.pipe(
      v.string(),
      v.description(
        'The content to scan. This can be either a URL to load from, a file upload (multipart/form-data) or an HTML content string',
      ),
    ),
  }),
  response: BadWordFilterResponseSchema,
})

export const getBinListDownloadHandler = defineHandler({
  query: v.object({
    'include-iso3': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    'include-8digit': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.optional(v.file(), ''),
})

export const getBinLookupHandler = defineHandler({
  query: v.object({ 'bin-number': v.string(), 'customer-ip': v.optional(v.string()) }),
  response: BINLookupResponseSchema,
})

export const postBrowserBotHandler = defineHandler({
  form: v.object({
    delay: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '3',
      ),
      v.description(
        'Delay in seconds to wait before capturing any page data, executing selectors or JavaScript',
      ),
      v.metadata({ default: 3 }),
    ),
    exec: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          "Execute JavaScript on the website. This parameter accepts JavaScript as either a string containing JavaScript or for sending multiple separate statements a JSON array or POST array can also be used. If a statement returns any value it will be returned in the 'exec-results' response. You can also use the following specially defined user interaction functions: <br> <br> <div> sleep(seconds); Just wait/sleep for the specified number of seconds. <br>click('selector'); Click on the first element matching the given selector. <br>focus('selector'); Focus on the first element matching the given selector. <br>keys('characters'); Send the specified keyboard characters. Use click() or focus() first to send keys to a specific element. <br>enter(); Send the Enter key. <br>tab(); Send the Tab key. <br> </div>",
        ),
      ),
    ),
    'ignore-certificate-errors': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Ignore any TLS/SSL certificate errors and load the page anyway'),
    ),
    selector: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Extract content from the page DOM using this selector. Commonly known as a CSS selector, you can find a good reference <a href="https://www.w3schools.com/cssref/css_selectors.asp">here</a>',
        ),
      ),
    ),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '30',
      ),
      v.description(
        'Timeout in seconds. Give up if still trying to load the page after this number of seconds',
      ),
      v.metadata({ default: 30 }),
    ),
    url: v.pipe(v.string(), v.description('The URL to load')),
    'user-agent': v.optional(
      v.pipe(
        v.string(),
        v.description('Override the browsers default user-agent string with this one'),
      ),
    ),
  }),
  response: BrowserBotResponseSchema,
})

export const getConvertHandler = defineHandler({
  query: v.object({ 'from-value': v.string(), 'from-type': v.string(), 'to-type': v.string() }),
  response: ConvertResponseSchema,
})

export const getEmailValidateHandler = defineHandler({
  query: v.object({
    email: v.string(),
    'fix-typos': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: EmailValidateResponseSchema,
})

export const getEmailVerifyHandler = defineHandler({
  query: v.object({
    email: v.string(),
    'fix-typos': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: EmailVerifyResponseSchema,
})

export const getGeocodeAddressHandler = defineHandler({
  query: v.object({
    address: v.optional(v.string()),
    'house-number': v.optional(v.string()),
    street: v.optional(v.string()),
    city: v.optional(v.string()),
    county: v.optional(v.string()),
    state: v.optional(v.string()),
    'postal-code': v.optional(v.string()),
    'country-code': v.optional(v.string()),
    'language-code': v.optional(v.string(), 'en'),
    'fuzzy-search': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: GeocodeAddressResponseSchema,
})

export const getGeocodeReverseHandler = defineHandler({
  query: v.object({
    latitude: v.string(),
    longitude: v.string(),
    'language-code': v.optional(v.string(), 'en'),
    zoom: v.optional(v.string(), 'address'),
  }),
  response: GeocodeReverseResponseSchema,
})

export const getHlrLookupHandler = defineHandler({
  query: v.object({ number: v.string(), 'country-code': v.optional(v.string()) }),
  response: HLRLookupResponseSchema,
})

export const getHostReputationHandler = defineHandler({
  query: v.object({
    host: v.string(),
    'list-rating': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '3',
      ),
      v.metadata({ default: 3 }),
    ),
    zones: v.optional(v.string()),
  }),
  response: HostReputationResponseSchema,
})

export const postHtmlCleanHandler = defineHandler({
  form: v.object({
    content: v.pipe(
      v.string(),
      v.description(
        'The HTML content. This can be either a URL to load from, a file upload (multipart/form-data) or an HTML content string',
      ),
    ),
    'output-type': v.pipe(
      v.string(),
      v.description(
        'The level of sanitization, possible values are: <br><b>plain-text</b>: reduce the content to plain text only (no HTML tags at all) <br><b>simple-text</b>: allow only very basic text formatting tags like b, em, i, strong, u <br><b>basic-html</b>: allow advanced text formatting and hyper links <br><b>basic-html-with-images</b>: same as basic html but also allows image tags <br><b>advanced-html</b>: same as basic html with images but also allows many more common HTML tags like table, ul, dl, pre <br>',
      ),
    ),
  }),
  response: v.optional(v.file(), ''),
})

export const postHtmlRenderHandler = defineHandler({
  form: v.object({
    content: v.pipe(
      v.string(),
      v.description(
        'The HTML content. This can be either a URL to load from, a file upload (multipart/form-data) or an HTML content string',
      ),
    ),
    css: v.optional(
      v.pipe(
        v.string(),
        v.description("Inject custom CSS into the HTML. e.g. 'body { background-color: red;}'"),
      ),
    ),
    delay: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.description(
        'Number of seconds to wait before rendering the page (can be useful for pages with animations etc)',
      ),
      v.metadata({ default: 0 }),
    ),
    footer: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The footer HTML to insert into each page. The following dynamic tags are supported: {date}, {title}, {url}, {pageNumber}, {totalPages}',
        ),
      ),
    ),
    format: v.pipe(
      v.optional(v.string(), 'PDF'),
      v.description('Which format to output, available options are: PDF, PNG, JPG'),
    ),
    grayscale: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Render the final document in grayscale'),
    ),
    header: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The header HTML to insert into each page. The following dynamic tags are supported: {date}, {title}, {url}, {pageNumber}, {totalPages}',
        ),
      ),
    ),
    'ignore-certificate-errors': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Ignore any TLS/SSL certificate errors'),
    ),
    'image-height': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'If rendering to an image format (PNG or JPG) use this image height (in pixels). The default is automatic which dynamically sets the image height based on the content',
        ),
      ),
    ),
    'image-width': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1024',
      ),
      v.description(
        'If rendering to an image format (PNG or JPG) use this image width (in pixels)',
      ),
      v.metadata({ default: 1024 }),
    ),
    landscape: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Set the document to landscape orientation'),
    ),
    margin: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.description('The document margin (in mm)'),
      v.metadata({ default: 0 }),
    ),
    'margin-bottom': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.description('The document bottom margin (in mm)'),
      v.metadata({ default: 0 }),
    ),
    'margin-left': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.description('The document left margin (in mm)'),
      v.metadata({ default: 0 }),
    ),
    'margin-right': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.description('The document right margin (in mm)'),
      v.metadata({ default: 0 }),
    ),
    'margin-top': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.description('The document top margin (in mm)'),
      v.metadata({ default: 0 }),
    ),
    'page-height': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Set the PDF page height explicitly (in mm)'),
      ),
    ),
    'page-size': v.pipe(
      v.optional(v.string(), 'A4'),
      v.description(
        'Set the document page size, can be one of: A0 - A9, B0 - B10, Comm10E, DLE or Letter',
      ),
    ),
    'page-width': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Set the PDF page width explicitly (in mm)'),
      ),
    ),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '300',
      ),
      v.description(
        'Timeout in seconds. Give up if still trying to load the HTML content after this number of seconds',
      ),
      v.metadata({ default: 300 }),
    ),
    title: v.optional(v.pipe(v.string(), v.description('The document title'))),
    zoom: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.description(
        'Set the zoom factor when rendering the page (2.0 for double size, 0.5 for half size)',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  response: v.optional(v.file(), ''),
})

export const postImageResizeHandler = defineHandler({
  form: v.object({
    'bg-color': v.pipe(
      v.optional(v.string(), 'transparent'),
      v.description(
        "The image background color in hexadecimal notation (e.g. #0000ff). For PNG output the special value of 'transparent' can also be used. For JPG output the default is black (#000000)",
      ),
    ),
    format: v.pipe(
      v.optional(v.string(), 'png'),
      v.description('The output image format, can be either png or jpg'),
    ),
    height: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          "The height to resize to (in px). If you don't set this field then the height will be automatic based on the requested width and image aspect ratio",
        ),
      ),
    ),
    'image-url': v.pipe(
      v.string(),
      v.description(
        'The URL or Base64 encoded Data URL for the source image. You can also upload an image file directly using multipart/form-data',
      ),
    ),
    'resize-mode': v.pipe(
      v.optional(v.string(), 'scale'),
      v.description(
        "The resize mode to use, we support 3 main resizing modes: <ul> <li><b>scale</b><br>Resize to within the width and height specified while preserving aspect ratio. In this mode the width or height will be automatically adjusted to fit the aspect ratio</li> <li><b>pad</b><br>Resize to exactly the width and height specified while preserving aspect ratio and pad any space left over. Any padded space will be filled in with the 'bg-color' value</li> <li><b>crop</b><br>Resize to exactly the width and height specified while preserving aspect ratio and crop any space which fall outside the area. The cropping window is centered on the original image</li> </ul>",
      ),
    ),
    width: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.description('The width to resize to (in px)'),
    ),
  }),
  response: v.optional(v.file(), ''),
})

export const postImageWatermarkHandler = defineHandler({
  form: v.object({
    'bg-color': v.pipe(
      v.optional(v.string(), 'transparent'),
      v.description(
        "The image background color in hexadecimal notation (e.g. #0000ff). For PNG output the special value of 'transparent' can also be used. For JPG output the default is black (#000000)",
      ),
    ),
    format: v.pipe(
      v.optional(v.string(), 'png'),
      v.description('The output image format, can be either png or jpg'),
    ),
    height: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('If set resize the resulting image to this height (in px)'),
      ),
    ),
    'image-url': v.pipe(
      v.string(),
      v.description(
        'The URL or Base64 encoded Data URL for the source image. You can also upload an image file directly using multipart/form-data',
      ),
    ),
    opacity: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.description('The opacity of the watermark (0 to 100)'),
      v.metadata({ default: 50 }),
    ),
    position: v.pipe(
      v.optional(v.string(), 'center'),
      v.description(
        'The position of the watermark image, possible values are: <br>center, top-left, top-center, top-right, bottom-left, bottom-center, bottom-right',
      ),
    ),
    'resize-mode': v.pipe(
      v.optional(v.string(), 'scale'),
      v.description(
        "The resize mode to use, we support 3 main resizing modes: <ul> <li><b>scale</b><br>Resize to within the width and height specified while preserving aspect ratio. In this mode the width or height will be automatically adjusted to fit the aspect ratio</li> <li><b>pad</b><br>Resize to exactly the width and height specified while preserving aspect ratio and pad any space left over. Any padded space will be filled in with the 'bg-color' value</li> <li><b>crop</b><br>Resize to exactly the width and height specified while preserving aspect ratio and crop any space which fall outside the area. The cropping window is centered on the original image</li> </ul>",
      ),
    ),
    'watermark-url': v.pipe(
      v.string(),
      v.description(
        'The URL or Base64 encoded Data URL for the watermark image. You can also upload an image file directly using multipart/form-data',
      ),
    ),
    width: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('If set resize the resulting image to this width (in px)'),
      ),
    ),
  }),
  response: v.optional(v.file(), ''),
})

export const getIpBlocklistHandler = defineHandler({
  query: v.object({
    ip: v.string(),
    'vpn-lookup': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: IPBlocklistResponseSchema,
})

export const getIpBlocklistDownloadHandler = defineHandler({
  query: v.object({
    format: v.optional(v.string(), 'csv'),
    'include-vpn': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cidr: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    ip6: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.optional(v.file(), ''),
})

export const getIpInfoHandler = defineHandler({
  query: v.object({
    ip: v.string(),
    'reverse-lookup': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: IPInfoResponseSchema,
})

export const getIpProbeHandler = defineHandler({
  query: v.object({ ip: v.string() }),
  response: IPProbeResponseSchema,
})

export const postPhonePlaybackHandler = defineHandler({
  form: v.object({
    'audio-url': v.pipe(
      v.string(),
      v.description(
        'A URL to a valid audio file. Accepted audio formats are: <ul> <li>MP3</li> <li>WAV</li> <li>OGG</li> </ul>You can use the following MP3 URL for testing: <br>https://www.neutrinoapi.com/test-files/test1.mp3',
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '3',
      ),
      v.description(
        'Limit the total number of calls allowed to the supplied phone number, if the limit is reached within the TTL then error code 14 will be returned',
      ),
      v.metadata({ default: 3 }),
    ),
    'limit-ttl': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.description(
        "Set the TTL in number of days that the 'limit' option will remember a phone number (the default is 1 day and the maximum is 365 days)",
      ),
      v.metadata({ default: 1 }),
    ),
    number: v.pipe(
      v.string(),
      v.description('The phone number to call. Must be in valid international format'),
    ),
  }),
  response: PhonePlaybackResponseSchema,
})

export const getPhoneValidateHandler = defineHandler({
  query: v.object({
    number: v.string(),
    'country-code': v.optional(v.string()),
    ip: v.optional(v.string()),
  }),
  response: PhoneValidateResponseSchema,
})

export const postPhoneVerifyHandler = defineHandler({
  form: v.object({
    'code-length': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '6',
      ),
      v.description('The number of digits to use in the security code (between 4 and 12)'),
      v.metadata({ default: 6 }),
    ),
    'country-code': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'ISO 2-letter country code, assume numbers are based in this country. <br>If not set numbers are assumed to be in international format (with or without the leading + sign)',
        ),
      ),
    ),
    'language-code': v.pipe(
      v.optional(v.string(), 'en'),
      v.description(
        'The language to playback the verification code in, available languages are: <ul> <li>de - German</li> <li>en - English</li> <li>es - Spanish</li> <li>fr - French</li> <li>it - Italian</li> <li>pt - Portuguese</li> <li>ru - Russian</li> </ul>',
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '3',
      ),
      v.description(
        'Limit the total number of calls allowed to the supplied phone number, if the limit is reached within the TTL then error code 14 will be returned',
      ),
      v.metadata({ default: 3 }),
    ),
    'limit-ttl': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.description(
        "Set the TTL in number of days that the 'limit' option will remember a phone number (the default is 1 day and the maximum is 365 days)",
      ),
      v.metadata({ default: 1 }),
    ),
    number: v.pipe(v.string(), v.description('The phone number to send the verification code to')),
    'playback-delay': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '800',
      ),
      v.description('The delay in milliseconds between the playback of each security code'),
      v.metadata({ default: 800 }),
    ),
    'security-code': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'Pass in your own security code. This is useful if you have implemented TOTP or similar 2FA methods. If not set then we will generate a secure random code',
        ),
      ),
    ),
  }),
  response: PhoneVerifyResponseSchema,
})

export const postQrCodeHandler = defineHandler({
  form: v.object({
    'bg-color': v.pipe(
      v.optional(v.string(), '#ffffff'),
      v.description('The QR code background color'),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content to encode into the QR code (e.g. a URL or a phone number)'),
    ),
    'fg-color': v.pipe(
      v.optional(v.string(), '#000000'),
      v.description('The QR code foreground color'),
    ),
    height: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '256',
      ),
      v.description('The height of the QR code (in px)'),
      v.metadata({ default: 256 }),
    ),
    width: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '256',
      ),
      v.description('The width of the QR code (in px)'),
      v.metadata({ default: 256 }),
    ),
  }),
  response: v.optional(v.file(), ''),
})

export const postSmsVerifyHandler = defineHandler({
  form: v.object({
    'code-length': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5',
      ),
      v.description('The number of digits to use in the security code (must be between 4 and 12)'),
      v.metadata({ default: 5 }),
    ),
    'country-code': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'ISO 2-letter country code, assume numbers are based in this country. <br>If not set numbers are assumed to be in international format (with or without the leading + sign)',
        ),
      ),
    ),
    'language-code': v.pipe(
      v.optional(v.string(), 'en'),
      v.description(
        'The language to send the verification code in, available languages are: <ul> <li>de - German</li> <li>en - English</li> <li>es - Spanish</li> <li>fr - French</li> <li>it - Italian</li> <li>pt - Portuguese</li> <li>ru - Russian</li> </ul>',
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.description(
        'Limit the total number of SMS allowed to the supplied phone number, if the limit is reached within the TTL then error code 14 will be returned',
      ),
      v.metadata({ default: 10 }),
    ),
    'limit-ttl': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.description(
        "Set the TTL in number of days that the 'limit' option will remember a phone number (the default is 1 day and the maximum is 365 days)",
      ),
      v.metadata({ default: 1 }),
    ),
    number: v.pipe(v.string(), v.description('The phone number to send a verification code to')),
    'security-code': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'Pass in your own security code. This is useful if you have implemented TOTP or similar 2FA methods. If not set then we will generate a secure random code',
        ),
      ),
    ),
  }),
  response: SMSVerifyResponseSchema,
})

export const getUaLookupHandler = defineHandler({
  query: v.object({
    ua: v.string(),
    'ua-version': v.optional(v.string()),
    'ua-platform': v.optional(v.string()),
    'ua-platform-version': v.optional(v.string()),
    'ua-mobile': v.optional(v.string()),
    'device-model': v.optional(v.string()),
    'device-brand': v.optional(v.string()),
  }),
  response: UALookupResponseSchema,
})

export const getUrlInfoHandler = defineHandler({
  query: v.object({
    url: v.string(),
    'fetch-content': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    'ignore-certificate-errors': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '60',
      ),
      v.metadata({ default: 60 }),
    ),
    retry: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: URLInfoResponseSchema,
})

export const getVerifySecurityCodeHandler = defineHandler({
  query: v.object({ 'security-code': v.string(), 'limit-by': v.optional(v.string()) }),
  response: VerifySecurityCodeResponseSchema,
})
