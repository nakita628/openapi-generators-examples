import { Type, type Static } from 'typebox'

export const APIErrorSchema = Type.Object(
  {
    apiError: Type.Integer({
      description:
        'API error code. If set and > 0 then an API error has occurred your request could not be completed',
    }),
    apiErrorMsg: Type.String({ description: 'API error message' }),
  },
  { ref: 'APIError' },
)

export type APIError = Static<typeof APIErrorSchema>

export const BINLookupResponseSchema = Type.Object(
  {
    'bin-number': Type.String({ description: 'The BIN or IIN number' }),
    'card-brand': Type.String({ description: 'The card brand (e.g. Visa or Mastercard)' }),
    'card-category': Type.String({
      description:
        'The card category. There are many different card categories the most common card categories are: CLASSIC, BUSINESS, CORPORATE, PLATINUM, PREPAID',
    }),
    'card-type': Type.String({
      description: 'The card type, will always be one of: DEBIT, CREDIT, CHARGE CARD',
    }),
    country: Type.String({ description: 'The full country name of the issuer' }),
    'country-code': Type.String({ description: 'The ISO 2-letter country code of the issuer' }),
    'country-code3': Type.String({ description: 'The ISO 3-letter country code of the issuer' }),
    'currency-code': Type.String({
      description: 'ISO 4217 currency code associated with the country of the issuer',
    }),
    'ip-blocklisted': Type.Boolean({
      description:
        'True if the customers IP is listed on one of our blocklists, see the <a href="http://www.neutrinoapi.com/api/ip-blocklist/">IP Blocklist API</a>',
    }),
    'ip-blocklists': Type.Array(Type.String(), {
      description: 'An array of strings indicating which blocklists this IP is listed on',
    }),
    'ip-city': Type.String({ description: 'The city of the customers IP (if detectable)' }),
    'ip-country': Type.String({ description: 'The country of the customers IP' }),
    'ip-country-code': Type.String({
      description: 'The ISO 2-letter country code of the customers IP',
    }),
    'ip-country-code3': Type.String({
      description: 'The ISO 3-letter country code of the customers IP',
    }),
    'ip-matches-bin': Type.Boolean({
      description: 'True if the customers IP country matches the BIN country',
    }),
    'ip-region': Type.String({ description: 'The region of the customers IP (if detectable)' }),
    'is-commercial': Type.Boolean({ description: 'Is this a commercial/business use card' }),
    'is-prepaid': Type.Boolean({ description: 'Is this a prepaid or prepaid reloadable card' }),
    issuer: Type.String({ description: 'The card issuer' }),
    'issuer-phone': Type.String({ description: 'The card issuers phone number' }),
    'issuer-website': Type.String({ description: 'The card issuers website' }),
    valid: Type.Boolean({ description: 'Is this a valid BIN or IIN number' }),
  },
  { ref: 'BINLookupResponse' },
)

export type BINLookupResponse = Static<typeof BINLookupResponseSchema>

export const BadWordFilterResponseSchema = Type.Object(
  {
    'bad-words-list': Type.Array(Type.String(), { description: 'An array of the bad words found' }),
    'bad-words-total': Type.Integer({ description: 'Total number of bad words detected' }),
    'censored-content': Type.String({
      description: 'The censored content (only set if censor-character has been set)',
    }),
    'is-bad': Type.Boolean({ description: 'Does the text contain bad words' }),
  },
  { ref: 'BadWordFilterResponse' },
)

export type BadWordFilterResponse = Static<typeof BadWordFilterResponseSchema>

export const BlacklistSchema = Type.Object(
  {
    'is-listed': Type.Boolean({ description: 'True if the host is currently black-listed' }),
    'list-host': Type.String({ description: 'The hostname of the DNSBL' }),
    'list-name': Type.String({ description: 'The name of the DNSBL' }),
    'list-rating': Type.Integer({
      description: 'The list rating [1-3] with 1 being the best rating and 3 the lowest rating',
    }),
    'response-time': Type.Integer({
      description: 'The DNSBL server response time in milliseconds',
    }),
    'return-code': Type.String({
      description: 'The specific return code for this listing (only set if listed)',
    }),
    'txt-record': Type.String({
      description: 'The TXT record returned for this listing (only set if listed)',
    }),
  },
  { ref: 'Blacklist' },
)

export type Blacklist = Static<typeof BlacklistSchema>

export const BlocklistSensorSchema = Type.Object(
  {
    blocklist: Type.String({
      description: 'The primary blocklist category this sensor belongs to',
    }),
    description: Type.String({
      description:
        'Contains details about the sensor source and what type of malicious activity was detected',
    }),
    id: Type.Integer({
      description: 'The sensor ID. This is a permanent and unique ID for each sensor',
    }),
  },
  { ref: 'BlocklistSensor', description: '' },
)

export type BlocklistSensor = Static<typeof BlocklistSensorSchema>

export const BrowserBotResponseSchema = Type.Object(
  {
    content: Type.String({
      description:
        'The complete raw, decompressed and decoded page content. Usually will be either HTML, JSON or XML',
    }),
    elements: Type.Array(Type.String(), {
      description:
        'Array containing all the elements matching the supplied selector. <br>Each element object will contain the text content, HTML content and all current element attributes',
    }),
    'error-message': Type.String({
      description: "Contains the error message if an error has occurred ('is-error' will be true)",
    }),
    'exec-results': Type.Array(Type.String(), {
      description: 'If you executed any JavaScript this array holds the results as objects',
    }),
    'http-redirect-url': Type.String({
      description: 'The redirected URL if the URL responded with an HTTP redirect',
    }),
    'http-status-code': Type.Integer({ description: 'The HTTP status code the URL returned' }),
    'http-status-message': Type.String({ description: 'The HTTP status message the URL returned' }),
    'is-error': Type.Boolean({
      description:
        "True if an error has occurred loading the page. Check the 'error-message' field for details",
    }),
    'is-http-ok': Type.Boolean({ description: 'True if the HTTP status is OK (200)' }),
    'is-http-redirect': Type.Boolean({
      description: 'True if the URL responded with an HTTP redirect',
    }),
    'is-secure': Type.Boolean({ description: 'True if the page is secured using TLS/SSL' }),
    'is-timeout': Type.Boolean({
      description:
        "True if a timeout occurred while loading the page. You can set the timeout with the request parameter 'timeout'",
    }),
    'language-code': Type.String({
      description:
        'The ISO 2-letter language code of the page. Extracted from either the HTML document or via HTTP headers',
    }),
    'load-time': Type.Number({
      description:
        'The number of seconds taken to load the page (from initial request until DOM ready)',
    }),
    'mime-type': Type.String({ description: 'The document MIME type' }),
    'response-headers': Type.Record(Type.String(), Type.String(), {
      description: 'Map containing all the HTTP response headers the URL responded with',
    }),
    'security-details': Type.Record(Type.String(), Type.String(), {
      description: 'Map containing details of the TLS/SSL setup',
    }),
    'server-ip': Type.String({ description: 'The HTTP servers IP address' }),
    title: Type.String({ description: 'The document title' }),
    url: Type.String({ description: 'The page URL' }),
  },
  { ref: 'BrowserBotResponse' },
)

export type BrowserBotResponse = Static<typeof BrowserBotResponseSchema>

export const ConvertResponseSchema = Type.Object(
  {
    'from-type': Type.String({ description: 'The type of the value being converted from' }),
    'from-value': Type.String({ description: 'The value being converted from' }),
    result: Type.String({ description: 'The result of the conversion in string format' }),
    'result-float': Type.Number({
      description: 'The result of the conversion as a floating-point number',
    }),
    'to-type': Type.String({ description: 'The type being converted to' }),
    valid: Type.Boolean({
      description: 'True if the conversion was successful and produced a valid result',
    }),
  },
  { ref: 'ConvertResponse' },
)

export type ConvertResponse = Static<typeof ConvertResponseSchema>

export const EmailValidateResponseSchema = Type.Object(
  {
    domain: Type.String({ description: 'The email domain' }),
    'domain-error': Type.Boolean({
      description: 'True if this address has a domain error (e.g. no valid mail server records)',
    }),
    email: Type.String({
      description:
        'The email address. If you have used the fix-typos option then this will be the fixed address',
    }),
    'is-disposable': Type.Boolean({
      description:
        'True if this address is a disposable, temporary or darknet related email address',
    }),
    'is-freemail': Type.Boolean({ description: 'True if this address is a free-mail address' }),
    'is-personal': Type.Boolean({
      description:
        'True if this address belongs to a person. False if this is a role based address, e.g. admin@, help@, office@, etc.',
    }),
    provider: Type.String({ description: 'The email service provider domain' }),
    'syntax-error': Type.Boolean({ description: 'True if this address has a syntax error' }),
    'typos-fixed': Type.Boolean({ description: 'True if typos have been fixed' }),
    valid: Type.Boolean({ description: 'Is this a valid email' }),
  },
  { ref: 'EmailValidateResponse' },
)

export type EmailValidateResponse = Static<typeof EmailValidateResponseSchema>

export const EmailVerifyResponseSchema = Type.Object(
  {
    domain: Type.String({ description: 'The email domain' }),
    'domain-error': Type.Boolean({
      description: 'True if this address has a domain error (e.g. no valid mail server records)',
    }),
    email: Type.String({
      description:
        'The email address. If you have used the fix-typos option then this will be the fixed address',
    }),
    'is-catch-all': Type.Boolean({
      description:
        'True if this email domain has a catch-all policy (it will accept mail for any username)',
    }),
    'is-deferred': Type.Boolean({
      description:
        'True if the mail server responded with a temporary failure (either a 4xx response code or unresponsive server). You can retry this address later, we recommend waiting at least 15 minutes before retrying',
    }),
    'is-disposable': Type.Boolean({
      description:
        'True if this address is a disposable, temporary or darknet related email address',
    }),
    'is-freemail': Type.Boolean({ description: 'True if this address is a free-mail address' }),
    'is-personal': Type.Boolean({
      description:
        'True if this address is for a person. False if this is a role based address, e.g. admin@, help@, office@, etc.',
    }),
    provider: Type.String({ description: 'The email service provider domain' }),
    'smtp-response': Type.String({
      description: 'The raw SMTP response message received during verification',
    }),
    'smtp-status': Type.String({
      description:
        'The SMTP verification status for the address: <br> <ul> <li>ok - SMTP verification was successful, this is a real address that can receive mail</li> <li>invalid - this is not a valid email address (has either a domain or syntax error)</li> <li>absent - this address is not registered with the email service provider</li> <li>unresponsive - the mail server(s) for this address timed-out or refused to open an SMTP connection</li> <li>unknown - sorry, we could not reliably determine the real status of this address (this address may or may not exist)</li> </ul>',
    }),
    'syntax-error': Type.Boolean({ description: 'True if this address has a syntax error' }),
    'typos-fixed': Type.Boolean({ description: 'True if typos have been fixed' }),
    valid: Type.Boolean({
      description: 'Is this a valid email address (syntax and domain is valid)',
    }),
    verified: Type.Boolean({
      description:
        'True if this address has passed SMTP verification. Check the smtp-status and smtp-response fields for specific verification details',
    }),
  },
  { ref: 'EmailVerifyResponse' },
)

export type EmailVerifyResponse = Static<typeof EmailVerifyResponseSchema>

export const TimezoneSchema = Type.Object(
  {
    abbr: Type.String({ description: 'The time zone abbreviation', examples: ['EDT'] }),
    date: Type.String({
      description: "The current date at the time zone (ISO 8601 format 'YYYY-MM-DD')",
      examples: ['2021-01-01'],
    }),
    id: Type.String({
      description: 'The time zone ID as per the IANA time zone database (tzdata)',
      examples: ['America/New_York'],
    }),
    name: Type.String({
      description: 'The full time zone name',
      examples: ['Eastern Daylight Time'],
    }),
    offset: Type.String({
      description: "The UTC offset for the time zone (ISO 8601 format '±hh:mm')",
    }),
    time: Type.String({
      description: "The current time at the time zone (ISO 8601 format 'hh:mm:ss.sss')",
      examples: ['12:30:00.00'],
    }),
  },
  { ref: 'Timezone', description: 'Map containing timezone details' },
)

export type Timezone = Static<typeof TimezoneSchema>

export const LocationSchema = Type.Object(
  {
    address: Type.String({ description: 'The complete address using comma-separated values' }),
    'address-components': Type.Record(Type.String(), Type.String(), {
      description: 'The components which make up the address such as road, city, state, etc',
    }),
    city: Type.String({ description: 'The city of the location' }),
    country: Type.String({ description: 'The country of the location' }),
    'country-code': Type.String({ description: 'The ISO 2-letter country code of the location' }),
    'country-code3': Type.String({ description: 'The ISO 3-letter country code of the location' }),
    'currency-code': Type.String({
      description: 'ISO 4217 currency code associated with the country',
    }),
    latitude: Type.Number({ description: 'The location latitude' }),
    'location-tags': Type.Array(Type.String(), {
      description:
        'Array of strings containing any location tags associated with the address. Tags are additional pieces of metadata about a specific location, there are thousands of different tags. Some examples of tags: shop, office, cafe, bank, pub',
    }),
    'location-type': Type.String({
      description:
        'The detected location type ordered roughly from most to least precise, possible values are: <br> <ul> <li>address - indicates a precise street address</li> <li>street - accurate to the street level but may not point to the exact location of the house/building number</li> <li>city - accurate to the city level, this includes villages, towns, suburbs, etc</li> <li>postal-code - indicates a postal code area (no house or street information present)</li> <li>railway - location is part of a rail network such as a station or railway track</li> <li>natural - indicates a natural feature, for example a mountain peak or a waterway</li> <li>island - location is an island or archipelago</li> <li>administrative - indicates an administrative boundary such as a country, state or province</li> </ul>',
    }),
    longitude: Type.Number({ description: 'The location longitude' }),
    'postal-address': Type.String({
      description:
        'The formatted address using local standards suitable for printing on an envelope',
    }),
    'postal-code': Type.String({ description: 'The postal code for the location' }),
    'region-code': Type.String({ description: 'The ISO 3166-2 region code for the location' }),
    state: Type.String({ description: 'The state of the location' }),
    timezone: Type.Record(Type.String(), TimezoneSchema, {
      description: 'Map containing timezone details for the location',
    }),
  },
  { ref: 'Location' },
)

export type Location = Static<typeof LocationSchema>

export const GeocodeAddressResponseSchema = Type.Object(
  {
    found: Type.Integer({ description: 'The number of possible matching locations found' }),
    locations: Type.Array(LocationSchema, { description: 'Array of matching location objects' }),
  },
  { ref: 'GeocodeAddressResponse' },
)

export type GeocodeAddressResponse = Static<typeof GeocodeAddressResponseSchema>

export const GeocodeReverseResponseSchema = Type.Object(
  {
    address: Type.String({ description: 'The complete address using comma-separated values' }),
    'address-components': Type.Record(Type.String(), Type.String(), {
      description: 'The components which make up the address such as road, city, state, etc',
    }),
    city: Type.String({ description: 'The city of the location' }),
    country: Type.String({ description: 'The country of the location' }),
    'country-code': Type.String({ description: 'The ISO 2-letter country code of the location' }),
    'country-code3': Type.String({ description: 'The ISO 3-letter country code of the location' }),
    'currency-code': Type.String({
      description: 'ISO 4217 currency code associated with the country',
    }),
    found: Type.Boolean({ description: 'True if these coordinates map to a real location' }),
    latitude: Type.Number({ description: 'The location latitude' }),
    'location-tags': Type.Array(Type.String(), {
      description:
        'Array of strings containing any location tags associated with the address. Tags are additional pieces of metadata about a specific location, there are thousands of different tags. Some examples of tags: shop, office, cafe, bank, pub',
    }),
    'location-type': Type.String({
      description:
        'The detected location type ordered roughly from most to least precise, possible values are: <br> <ul> <li>address - indicates a precise street address</li> <li>street - accurate to the street level but may not point to the exact location of the house/building number</li> <li>city - accurate to the city level, this includes villages, towns, suburbs, etc</li> <li>postal-code - indicates a postal code area (no house or street information present)</li> <li>railway - location is part of a rail network such as a station or railway track</li> <li>natural - indicates a natural feature, for example a mountain peak or a waterway</li> <li>island - location is an island or archipelago</li> <li>administrative - indicates an administrative boundary such as a country, state or province</li> </ul>',
    }),
    longitude: Type.Number({ description: 'The location longitude' }),
    'postal-address': Type.String({
      description:
        'The formatted address using local standards suitable for printing on an envelope',
    }),
    'postal-code': Type.String({ description: 'The postal code for the location' }),
    'region-code': Type.String({ description: 'The ISO 3166-2 region code for the location' }),
    state: Type.String({ description: 'The state of the location' }),
    timezone: Type.Record(Type.String(), TimezoneSchema, {
      description: 'Map containing timezone details for the location',
    }),
  },
  { ref: 'GeocodeReverseResponse' },
)

export type GeocodeReverseResponse = Static<typeof GeocodeReverseResponseSchema>

export const HLRLookupResponseSchema = Type.Object(
  {
    country: Type.String({ description: 'The phone number country' }),
    'country-code': Type.String({
      description: 'The number location as an ISO 2-letter country code',
    }),
    'country-code3': Type.String({
      description: 'The number location as an ISO 3-letter country code',
    }),
    'currency-code': Type.String({
      description: 'ISO 4217 currency code associated with the country',
    }),
    'current-network': Type.String({ description: 'The currently used network/carrier name' }),
    'hlr-status': Type.String({
      description:
        'The HLR lookup status, possible values are: <br> <ul> <li>ok - the HLR lookup was successful and the device is connected</li> <li>absent - the number was once registered but the device has been switched off or out of network range for some time</li> <li>unknown - the number is not known by the mobile network</li> <li>invalid - the number is not a valid mobile MSISDN number</li> <li>fixed-line - the number is a registered fixed-line not mobile</li> <li>voip - the number has been detected as a VOIP line</li> <li>failed - the HLR lookup has failed, we could not determine the real status of this number</li> </ul>',
    }),
    'hlr-valid': Type.Boolean({
      description:
        'Was the HLR lookup successful. If true then this is a working and registered cell-phone or mobile device (SMS and phone calls will be delivered)',
    }),
    imsi: Type.String({
      description: 'The mobile IMSI number (International Mobile Subscriber Identity)',
    }),
    'international-calling-code': Type.String({ description: 'The international calling code' }),
    'international-number': Type.String({
      description: 'The number represented in full international format',
    }),
    'is-mobile': Type.Boolean({
      description:
        'True if this is a mobile number (only true with 100% certainty, if the number type is unknown this value will be false)',
    }),
    'is-ported': Type.Boolean({ description: 'Has this number been ported to another network' }),
    'is-roaming': Type.Boolean({
      description: 'Is this number currently roaming from its origin country',
    }),
    'local-number': Type.String({ description: 'The number represented in local dialing format' }),
    location: Type.String({
      description:
        'The number location. Could be a city, region or country depending on the type of number',
    }),
    mcc: Type.String({ description: 'The mobile MCC number (Mobile Country Code)' }),
    mnc: Type.String({ description: 'The mobile MNC number (Mobile Network Code)' }),
    msc: Type.String({ description: 'The mobile MSC number (Mobile Switching Center)' }),
    msin: Type.String({
      description: 'The mobile MSIN number (Mobile Subscription Identification Number)',
    }),
    'number-type': Type.String({
      description:
        'The number type, possible values are: <br> <ul> <li>mobile</li> <li>fixed-line</li> <li>premium-rate</li> <li>toll-free</li> <li>voip</li> <li>unknown</li> </ul>',
    }),
    'number-valid': Type.Boolean({ description: 'True if this a valid phone number' }),
    'origin-network': Type.String({ description: 'The origin network/carrier name' }),
    'ported-network': Type.String({
      description: 'The ported to network/carrier name (only set if the number has been ported)',
    }),
    'roaming-country-code': Type.String({
      description:
        'If the number is currently roaming, the ISO 2-letter country code of the roaming in country',
    }),
  },
  { ref: 'HLRLookupResponse' },
)

export type HLRLookupResponse = Static<typeof HLRLookupResponseSchema>

export const HostReputationResponseSchema = Type.Object(
  {
    host: Type.String({ description: 'The IP address or host name' }),
    'is-listed': Type.Boolean({ description: 'Is this host blacklisted' }),
    'list-count': Type.Integer({ description: 'The number of DNSBLs the host is listed on' }),
    lists: Type.Array(BlacklistSchema, { description: 'Array of objects for each DNSBL checked' }),
  },
  { ref: 'HostReputationResponse' },
)

export type HostReputationResponse = Static<typeof HostReputationResponseSchema>

export const IPBlocklistResponseSchema = Type.Object(
  {
    blocklists: Type.Array(Type.String(), {
      description: 'An array of strings indicating which blocklist categories this IP is listed on',
    }),
    cidr: Type.String({
      description: 'The CIDR address for this listing (only set if the IP is listed)',
    }),
    ip: Type.String({ description: 'The IP address' }),
    'is-bot': Type.Boolean({
      description:
        'IP is hosting a malicious bot or is part of a botnet. This is a broad category which includes brute-force crackers',
    }),
    'is-dshield': Type.Boolean({
      description: 'IP has been flagged as a significant attack source by DShield (dshield.org)',
    }),
    'is-exploit-bot': Type.Boolean({
      description: 'IP is hosting an exploit finding bot or is running exploit scanning software',
    }),
    'is-hijacked': Type.Boolean({
      description:
        'IP is part of a hijacked netblock or a netblock controlled by a criminal organization',
    }),
    'is-listed': Type.Boolean({ description: 'Is this IP on a blocklist' }),
    'is-malware': Type.Boolean({
      description: 'IP is involved in distributing or is running malware',
    }),
    'is-proxy': Type.Boolean({
      description: 'IP has been detected as an anonymous web proxy or anonymous HTTP proxy',
    }),
    'is-spam-bot': Type.Boolean({
      description:
        'IP address is hosting a spam bot, comment spamming or any other spamming type software',
    }),
    'is-spider': Type.Boolean({ description: 'IP is running a hostile web spider / web crawler' }),
    'is-spyware': Type.Boolean({
      description: 'IP is involved in distributing or is running spyware',
    }),
    'is-tor': Type.Boolean({ description: 'IP is a Tor node or running a Tor related service' }),
    'is-vpn': Type.Boolean({
      description:
        "IP belongs to a public VPN provider (only set if the 'vpn-lookup' option is enabled)",
    }),
    'last-seen': Type.Integer({
      description:
        'The unix time when this IP was last seen on any blocklist. IPs are automatically removed after 7 days therefor this value will never be older than 7 days',
    }),
    'list-count': Type.Integer({ description: 'The number of blocklists the IP is listed on' }),
    sensors: Type.Array(BlocklistSensorSchema, {
      description:
        'An array of objects containing details on which specific sensors detected the IP',
    }),
  },
  { ref: 'IPBlocklistResponse' },
)

export type IPBlocklistResponse = Static<typeof IPBlocklistResponseSchema>

export const IPInfoResponseSchema = Type.Object(
  {
    city: Type.String({ description: 'Name of the city (if detectable)' }),
    'continent-code': Type.String({ description: 'ISO 2-letter continent code' }),
    country: Type.String({ description: 'Full country name' }),
    'country-code': Type.String({ description: 'ISO 2-letter country code' }),
    'country-code3': Type.String({ description: 'ISO 3-letter country code' }),
    'currency-code': Type.String({
      description: 'ISO 4217 currency code associated with the country',
    }),
    'host-domain': Type.String({
      description: 'The IPs host domain (only set if reverse-lookup has been used)',
    }),
    hostname: Type.String({
      description: 'The IPs full hostname (only set if reverse-lookup has been used)',
    }),
    ip: Type.String({ description: 'The IP address' }),
    'is-bogon': Type.Boolean({
      description:
        'True if this is a bogon IP address such as a private network, local network or reserved address',
    }),
    'is-v4-mapped': Type.Boolean({
      description:
        'True if this is a <a href="https://en.wikipedia.org/wiki/IPv6#IPv4-mapped_IPv6_addresses">IPv4 mapped IPv6 address</a>',
    }),
    'is-v6': Type.Boolean({ description: 'True if this is a IPv6 address. False if IPv4' }),
    latitude: Type.Number({ description: 'Location latitude' }),
    longitude: Type.Number({ description: 'Location longitude' }),
    region: Type.String({ description: 'Name of the region (if detectable)' }),
    'region-code': Type.String({ description: 'ISO 3166-2 region code (if detectable)' }),
    timezone: Type.Record(Type.String(), TimezoneSchema, {
      description: 'Map containing timezone details for the location',
    }),
    valid: Type.Boolean({ description: 'True if this is a valid IPv4 or IPv6 address' }),
  },
  { ref: 'IPInfoResponse' },
)

export type IPInfoResponse = Static<typeof IPInfoResponseSchema>

export const IPProbeResponseSchema = Type.Object(
  {
    'as-age': Type.Integer({
      description: 'The age of the autonomous system (AS) in number of years since registration',
    }),
    'as-cidr': Type.String({ description: 'The autonomous system (AS) CIDR range' }),
    'as-country-code': Type.String({
      description: 'The autonomous system (AS) ISO 2-letter country code',
    }),
    'as-country-code3': Type.String({
      description: 'The autonomous system (AS) ISO 3-letter country code',
    }),
    'as-description': Type.String({
      description: 'The autonomous system (AS) description / company name',
    }),
    'as-domains': Type.Array(Type.String(), {
      description: 'Array of all the domains associated with the autonomous system (AS)',
    }),
    asn: Type.String({ description: 'The autonomous system (AS) number' }),
    city: Type.String({ description: 'Full city name (if detectable)' }),
    'continent-code': Type.String({ description: 'ISO 2-letter continent code' }),
    country: Type.String({ description: 'Full country name' }),
    'country-code': Type.String({ description: 'ISO 2-letter country code' }),
    'country-code3': Type.String({ description: 'ISO 3-letter country code' }),
    'currency-code': Type.String({
      description: 'ISO 4217 currency code associated with the country',
    }),
    'host-domain': Type.String({ description: 'The IPs host domain' }),
    hostname: Type.String({ description: 'The IPs full hostname (PTR)' }),
    ip: Type.String({ description: 'The IP address' }),
    'is-bogon': Type.Boolean({
      description:
        'True if this is a bogon IP address such as a private network, local network or reserved address',
    }),
    'is-hosting': Type.Boolean({
      description:
        'True if this IP belongs to a hosting company. Note that this can still be true even if the provider type is VPN/proxy, this occurs in the case that the IP is detected as both types',
    }),
    'is-isp': Type.Boolean({
      description:
        'True if this IP belongs to an internet service provider. Note that this can still be true even if the provider type is VPN/proxy, this occurs in the case that the IP is detected as both types',
    }),
    'is-proxy': Type.Boolean({ description: 'True if this IP ia a proxy' }),
    'is-v4-mapped': Type.Boolean({
      description:
        'True if this is a <a href="https://en.wikipedia.org/wiki/IPv6#IPv4-mapped_IPv6_addresses">IPv4 mapped IPv6 address</a>',
    }),
    'is-v6': Type.Boolean({ description: 'True if this is a IPv6 address. False if IPv4' }),
    'is-vpn': Type.Boolean({ description: 'True if this IP ia a VPN' }),
    'provider-description': Type.String({
      description: 'A description of the provider (usually extracted from the providers website)',
    }),
    'provider-domain': Type.String({ description: 'The domain name of the provider' }),
    'provider-type': Type.String({
      description:
        'The detected provider type, possible values are: <br> <ul> <li>isp - IP belongs to an internet service provider. This includes both mobile, home and business internet providers</li> <li>hosting - IP belongs to a hosting company. This includes website hosting, cloud computing platforms and colocation facilities</li> <li>vpn - IP belongs to a VPN provider</li> <li>proxy - IP belongs to a proxy service. This includes HTTP/SOCKS proxies and browser based proxies</li> <li>university - IP belongs to a university/college/campus</li> <li>government - IP belongs to a government department. This includes military facilities</li> <li>commercial - IP belongs to a commercial entity such as a corporate headquarters or company office</li> <li>unknown - could not identify the provider type</li> </ul>',
    }),
    'provider-website': Type.String({ description: 'The website URL for the provider' }),
    region: Type.String({ description: 'Full region name (if detectable)' }),
    'region-code': Type.String({ description: 'ISO 3166-2 region code (if detectable)' }),
    valid: Type.Boolean({ description: 'True if this is a valid IPv4 or IPv6 address' }),
    'vpn-domain': Type.String({
      description:
        'The domain of the VPN provider (may be empty if the VPN domain is not detectable)',
    }),
  },
  { ref: 'IPProbeResponse' },
)

export type IPProbeResponse = Static<typeof IPProbeResponseSchema>

export const PhonePlaybackResponseSchema = Type.Object(
  {
    calling: Type.Boolean({ description: 'True if the call is being made now' }),
    'number-valid': Type.Boolean({ description: 'True if this a valid phone number' }),
  },
  { ref: 'PhonePlaybackResponse' },
)

export type PhonePlaybackResponse = Static<typeof PhonePlaybackResponseSchema>

export const PhoneValidateResponseSchema = Type.Object(
  {
    country: Type.String({ description: 'The phone number country' }),
    'country-code': Type.String({
      description: 'The phone number country as an ISO 2-letter country code',
    }),
    'country-code3': Type.String({
      description: 'The phone number country as an ISO 3-letter country code',
    }),
    'currency-code': Type.String({
      description: 'ISO 4217 currency code associated with the country',
    }),
    'international-calling-code': Type.String({ description: 'The international calling code' }),
    'international-number': Type.String({
      description: 'The number represented in full international format (E.164)',
    }),
    'is-mobile': Type.Boolean({
      description:
        'True if this is a mobile number. If the number type is unknown this value will be false',
    }),
    'local-number': Type.String({ description: 'The number represented in local dialing format' }),
    location: Type.String({
      description:
        'The phone number location. Could be the city, region or country depending on the type of number',
    }),
    'prefix-network': Type.String({
      description:
        'The network/carrier who owns the prefix (this only works for some countries, use HLR lookup for global network detection)',
    }),
    type: Type.String({
      description:
        'The number type based on the number prefix. <br>Possible values are: <br> <ul> <li>mobile</li> <li>fixed-line</li> <li>premium-rate</li> <li>toll-free</li> <li>voip</li> <li>unknown (use HLR lookup)</li> </ul>',
    }),
    valid: Type.Boolean({ description: 'Is this a valid phone number' }),
  },
  { ref: 'PhoneValidateResponse' },
)

export type PhoneValidateResponse = Static<typeof PhoneValidateResponseSchema>

export const PhoneVerifyResponseSchema = Type.Object(
  {
    calling: Type.Boolean({ description: 'True if the call is being made now' }),
    'number-valid': Type.Boolean({ description: 'True if this a valid phone number' }),
    'security-code': Type.String({
      description:
        'The security code generated, you can save this code to perform your own verification or you can use the <a href="https://www.neutrinoapi.com/api/verify-security-code/">Verify Security Code API</a>',
    }),
  },
  { ref: 'PhoneVerifyResponse' },
)

export type PhoneVerifyResponse = Static<typeof PhoneVerifyResponseSchema>

export const SMSVerifyResponseSchema = Type.Object(
  {
    'number-valid': Type.Boolean({ description: 'True if this a valid phone number' }),
    'security-code': Type.String({
      description:
        'The security code generated, you can save this code to perform your own verification or you can use the <a href="https://www.neutrinoapi.com/api/verify-security-code/">Verify Security Code API</a>',
    }),
    sent: Type.Boolean({ description: 'True if the SMS has been sent' }),
  },
  { ref: 'SMSVerifyResponse' },
)

export type SMSVerifyResponse = Static<typeof SMSVerifyResponseSchema>

export const UALookupResponseSchema = Type.Object(
  {
    'browser-engine': Type.String({
      description: 'If the client is a web browser which underlying browser engine does it use',
    }),
    'browser-release': Type.String({
      description: 'If the client is a web browser which year was this browser version released',
    }),
    'device-brand': Type.String({ description: 'The device brand / manufacturer' }),
    'device-height-px': Type.Number({ description: "The device display height in CSS 'px'" }),
    'device-model': Type.String({ description: 'The device model' }),
    'device-model-code': Type.String({ description: 'The device model code' }),
    'device-pixel-ratio': Type.Number({
      description:
        'The device display pixel ratio (the ratio of the resolution in physical pixels to the resolution in CSS pixels)',
    }),
    'device-ppi': Type.Number({ description: 'The device display PPI (pixels per inch)' }),
    'device-price': Type.Number({ description: 'The average device price on release in USD' }),
    'device-release': Type.String({ description: 'The year when this device model was released' }),
    'device-resolution': Type.String({
      description: 'The device display resolution in physical pixels (e.g. 720x1280)',
    }),
    'device-width-px': Type.Number({ description: "The device display width in CSS 'px'" }),
    'is-mobile': Type.Boolean({ description: 'Is this a mobile device (e.g. a phone or tablet)' }),
    'is-webview': Type.Boolean({ description: 'Is this a WebView / embedded software client' }),
    name: Type.String({ description: 'The client software name' }),
    os: Type.String({ description: 'The full operating system name' }),
    'os-family': Type.String({
      description:
        'The operating system family. The major OS families are: Android, Windows, macOS, iOS, Linux',
    }),
    'os-version': Type.String({ description: 'The operating system full version' }),
    'os-version-major': Type.String({ description: 'The operating system major version' }),
    type: Type.String({
      description:
        'The user agent type, possible values are: <br> <ul> <li>desktop</li> <li>phone</li> <li>tablet</li> <li>wearable</li> <li>tv</li> <li>console</li> <li>email</li> <li>library</li> <li>robot</li> <li>unknown</li> </ul>',
    }),
    ua: Type.String({ description: 'The user agent string' }),
    version: Type.String({ description: 'The client software full version' }),
    'version-major': Type.String({ description: 'The client software major version' }),
  },
  { ref: 'UALookupResponse' },
)

export type UALookupResponse = Static<typeof UALookupResponseSchema>

export const URLInfoResponseSchema = Type.Object(
  {
    content: Type.String({
      description:
        "The actual content this URL responded with. Only set if the 'fetch-content' option was used",
    }),
    'content-encoding': Type.String({ description: 'The encoding format the URL uses' }),
    'content-size': Type.Integer({ description: 'The size of the URL content in bytes' }),
    'content-type': Type.String({ description: 'The content-type this URL serves' }),
    'http-ok': Type.Boolean({
      description: 'True if this URL responded with an HTTP OK (200) status',
    }),
    'http-redirect': Type.Boolean({
      description: 'True if this URL responded with an HTTP redirect',
    }),
    'http-status': Type.Integer({
      description:
        'The HTTP status code this URL responded with. An HTTP status of 0 indicates a network level issue',
    }),
    'http-status-message': Type.Integer({
      description: 'The HTTP status message assoicated with the status code',
    }),
    'is-error': Type.Boolean({
      description:
        'True if an error occurred while loading the URL. This includes network errors, TLS errors and timeouts',
    }),
    'is-timeout': Type.Boolean({
      description:
        "True if a timeout occurred while loading the URL. You can set the timeout with the request parameter 'timeout'",
    }),
    'language-code': Type.String({
      description:
        'The ISO 2-letter language code of the page. Extracted from either the HTML document or via HTTP headers',
    }),
    'load-time': Type.Number({ description: 'The time taken to load the URL content in seconds' }),
    query: Type.Record(Type.String(), Type.String(), {
      description: 'A key-value map of the URL query paramaters',
    }),
    real: Type.Boolean({ description: 'Is this URL actually serving real content' }),
    'server-city': Type.String({
      description: 'The servers IP geo-location: full city name (if detectable)',
    }),
    'server-country': Type.String({
      description: 'The servers IP geo-location: full country name',
    }),
    'server-country-code': Type.String({
      description: 'The servers IP geo-location: ISO 2-letter country code',
    }),
    'server-hostname': Type.String({ description: 'The servers hostname (PTR record)' }),
    'server-ip': Type.String({ description: 'The IP address of the server hosting this URL' }),
    'server-name': Type.String({ description: 'The name of the server software hosting this URL' }),
    'server-region': Type.String({
      description: 'The servers IP geo-location: full region name (if detectable)',
    }),
    title: Type.String({ description: 'The document title' }),
    url: Type.String({
      description:
        'The fully qualified URL. This may be different to the URL requested if http-redirect is true',
    }),
    'url-path': Type.String({ description: 'The URL path' }),
    'url-port': Type.Integer({ description: 'The URL port' }),
    'url-protocol': Type.String({ description: 'The URL protocol, usually http or https' }),
    valid: Type.Boolean({ description: 'Is this a valid well-formed URL' }),
  },
  { ref: 'URLInfoResponse' },
)

export type URLInfoResponse = Static<typeof URLInfoResponseSchema>

export const VerifySecurityCodeResponseSchema = Type.Object(
  { verified: Type.Boolean({ description: 'True if the code is valid' }) },
  { ref: 'VerifySecurityCodeResponse' },
)

export type VerifySecurityCodeResponse = Static<typeof VerifySecurityCodeResponseSchema>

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
