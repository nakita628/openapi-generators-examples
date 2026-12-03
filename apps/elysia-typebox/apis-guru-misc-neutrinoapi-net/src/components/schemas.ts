import { t } from 'elysia'

export const APIErrorSchema = t.Object(
  {
    apiError: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'API error code. If set and > 0 then an API error has occurred your request could not be completed',
    }),
    apiErrorMsg: t.String({ description: 'API error message' }),
  },
  { title: 'APIError' },
)

export const BINLookupResponseSchema = t.Object(
  {
    'bin-number': t.String({ description: 'The BIN or IIN number' }),
    'card-brand': t.String({ description: 'The card brand (e.g. Visa or Mastercard)' }),
    'card-category': t.String({
      description:
        'The card category. There are many different card categories the most common card categories are: CLASSIC, BUSINESS, CORPORATE, PLATINUM, PREPAID',
    }),
    'card-type': t.String({
      description: 'The card type, will always be one of: DEBIT, CREDIT, CHARGE CARD',
    }),
    country: t.String({ description: 'The full country name of the issuer' }),
    'country-code': t.String({ description: 'The ISO 2-letter country code of the issuer' }),
    'country-code3': t.String({ description: 'The ISO 3-letter country code of the issuer' }),
    'currency-code': t.String({
      description: 'ISO 4217 currency code associated with the country of the issuer',
    }),
    'ip-blocklisted': t.Boolean({
      description:
        'True if the customers IP is listed on one of our blocklists, see the <a href="http://www.neutrinoapi.com/api/ip-blocklist/">IP Blocklist API</a>',
    }),
    'ip-blocklists': t.Array(t.String(), {
      description: 'An array of strings indicating which blocklists this IP is listed on',
    }),
    'ip-city': t.String({ description: 'The city of the customers IP (if detectable)' }),
    'ip-country': t.String({ description: 'The country of the customers IP' }),
    'ip-country-code': t.String({
      description: 'The ISO 2-letter country code of the customers IP',
    }),
    'ip-country-code3': t.String({
      description: 'The ISO 3-letter country code of the customers IP',
    }),
    'ip-matches-bin': t.Boolean({
      description: 'True if the customers IP country matches the BIN country',
    }),
    'ip-region': t.String({ description: 'The region of the customers IP (if detectable)' }),
    'is-commercial': t.Boolean({ description: 'Is this a commercial/business use card' }),
    'is-prepaid': t.Boolean({ description: 'Is this a prepaid or prepaid reloadable card' }),
    issuer: t.String({ description: 'The card issuer' }),
    'issuer-phone': t.String({ description: 'The card issuers phone number' }),
    'issuer-website': t.String({ description: 'The card issuers website' }),
    valid: t.Boolean({ description: 'Is this a valid BIN or IIN number' }),
  },
  { title: 'BINLookupResponse' },
)

export const BadWordFilterResponseSchema = t.Object(
  {
    'bad-words-list': t.Array(t.String(), { description: 'An array of the bad words found' }),
    'bad-words-total': t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of bad words detected',
    }),
    'censored-content': t.String({
      description: 'The censored content (only set if censor-character has been set)',
    }),
    'is-bad': t.Boolean({ description: 'Does the text contain bad words' }),
  },
  { title: 'BadWordFilterResponse' },
)

export const BlacklistSchema = t.Object(
  {
    'is-listed': t.Boolean({ description: 'True if the host is currently black-listed' }),
    'list-host': t.String({ description: 'The hostname of the DNSBL' }),
    'list-name': t.String({ description: 'The name of the DNSBL' }),
    'list-rating': t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The list rating [1-3] with 1 being the best rating and 3 the lowest rating',
    }),
    'response-time': t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The DNSBL server response time in milliseconds',
    }),
    'return-code': t.String({
      description: 'The specific return code for this listing (only set if listed)',
    }),
    'txt-record': t.String({
      description: 'The TXT record returned for this listing (only set if listed)',
    }),
  },
  { title: 'Blacklist' },
)

export const BlocklistSensorSchema = t.Object(
  {
    blocklist: t.String({ description: 'The primary blocklist category this sensor belongs to' }),
    description: t.String({
      description:
        'Contains details about the sensor source and what type of malicious activity was detected',
    }),
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The sensor ID. This is a permanent and unique ID for each sensor',
    }),
  },
  { title: 'BlocklistSensor', description: '' },
)

export const BrowserBotResponseSchema = t.Object(
  {
    content: t.String({
      description:
        'The complete raw, decompressed and decoded page content. Usually will be either HTML, JSON or XML',
    }),
    elements: t.Array(t.String(), {
      description:
        'Array containing all the elements matching the supplied selector. <br>Each element object will contain the text content, HTML content and all current element attributes',
    }),
    'error-message': t.String({
      description: "Contains the error message if an error has occurred ('is-error' will be true)",
    }),
    'exec-results': t.Array(t.String(), {
      description: 'If you executed any JavaScript this array holds the results as objects',
    }),
    'http-redirect-url': t.String({
      description: 'The redirected URL if the URL responded with an HTTP redirect',
    }),
    'http-status-code': t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The HTTP status code the URL returned',
    }),
    'http-status-message': t.String({ description: 'The HTTP status message the URL returned' }),
    'is-error': t.Boolean({
      description:
        "True if an error has occurred loading the page. Check the 'error-message' field for details",
    }),
    'is-http-ok': t.Boolean({ description: 'True if the HTTP status is OK (200)' }),
    'is-http-redirect': t.Boolean({
      description: 'True if the URL responded with an HTTP redirect',
    }),
    'is-secure': t.Boolean({ description: 'True if the page is secured using TLS/SSL' }),
    'is-timeout': t.Boolean({
      description:
        "True if a timeout occurred while loading the page. You can set the timeout with the request parameter 'timeout'",
    }),
    'language-code': t.String({
      description:
        'The ISO 2-letter language code of the page. Extracted from either the HTML document or via HTTP headers',
    }),
    'load-time': t.Number({
      format: 'double',
      description:
        'The number of seconds taken to load the page (from initial request until DOM ready)',
    }),
    'mime-type': t.String({ description: 'The document MIME type' }),
    'response-headers': t.Record(t.String(), t.String(), {
      description: 'Map containing all the HTTP response headers the URL responded with',
    }),
    'security-details': t.Record(t.String(), t.String(), {
      description: 'Map containing details of the TLS/SSL setup',
    }),
    'server-ip': t.String({ description: 'The HTTP servers IP address' }),
    title: t.String({ description: 'The document title' }),
    url: t.String({ description: 'The page URL' }),
  },
  { title: 'BrowserBotResponse' },
)

export const ConvertResponseSchema = t.Object(
  {
    'from-type': t.String({ description: 'The type of the value being converted from' }),
    'from-value': t.String({ description: 'The value being converted from' }),
    result: t.String({ description: 'The result of the conversion in string format' }),
    'result-float': t.Number({
      format: 'double',
      description: 'The result of the conversion as a floating-point number',
    }),
    'to-type': t.String({ description: 'The type being converted to' }),
    valid: t.Boolean({
      description: 'True if the conversion was successful and produced a valid result',
    }),
  },
  { title: 'ConvertResponse' },
)

export const EmailValidateResponseSchema = t.Object(
  {
    domain: t.String({ description: 'The email domain' }),
    'domain-error': t.Boolean({
      description: 'True if this address has a domain error (e.g. no valid mail server records)',
    }),
    email: t.String({
      description:
        'The email address. If you have used the fix-typos option then this will be the fixed address',
    }),
    'is-disposable': t.Boolean({
      description:
        'True if this address is a disposable, temporary or darknet related email address',
    }),
    'is-freemail': t.Boolean({ description: 'True if this address is a free-mail address' }),
    'is-personal': t.Boolean({
      description:
        'True if this address belongs to a person. False if this is a role based address, e.g. admin@, help@, office@, etc.',
    }),
    provider: t.String({ description: 'The email service provider domain' }),
    'syntax-error': t.Boolean({ description: 'True if this address has a syntax error' }),
    'typos-fixed': t.Boolean({ description: 'True if typos have been fixed' }),
    valid: t.Boolean({ description: 'Is this a valid email' }),
  },
  { title: 'EmailValidateResponse' },
)

export const EmailVerifyResponseSchema = t.Object(
  {
    domain: t.String({ description: 'The email domain' }),
    'domain-error': t.Boolean({
      description: 'True if this address has a domain error (e.g. no valid mail server records)',
    }),
    email: t.String({
      description:
        'The email address. If you have used the fix-typos option then this will be the fixed address',
    }),
    'is-catch-all': t.Boolean({
      description:
        'True if this email domain has a catch-all policy (it will accept mail for any username)',
    }),
    'is-deferred': t.Boolean({
      description:
        'True if the mail server responded with a temporary failure (either a 4xx response code or unresponsive server). You can retry this address later, we recommend waiting at least 15 minutes before retrying',
    }),
    'is-disposable': t.Boolean({
      description:
        'True if this address is a disposable, temporary or darknet related email address',
    }),
    'is-freemail': t.Boolean({ description: 'True if this address is a free-mail address' }),
    'is-personal': t.Boolean({
      description:
        'True if this address is for a person. False if this is a role based address, e.g. admin@, help@, office@, etc.',
    }),
    provider: t.String({ description: 'The email service provider domain' }),
    'smtp-response': t.String({
      description: 'The raw SMTP response message received during verification',
    }),
    'smtp-status': t.String({
      description:
        'The SMTP verification status for the address: <br> <ul> <li>ok - SMTP verification was successful, this is a real address that can receive mail</li> <li>invalid - this is not a valid email address (has either a domain or syntax error)</li> <li>absent - this address is not registered with the email service provider</li> <li>unresponsive - the mail server(s) for this address timed-out or refused to open an SMTP connection</li> <li>unknown - sorry, we could not reliably determine the real status of this address (this address may or may not exist)</li> </ul>',
    }),
    'syntax-error': t.Boolean({ description: 'True if this address has a syntax error' }),
    'typos-fixed': t.Boolean({ description: 'True if typos have been fixed' }),
    valid: t.Boolean({ description: 'Is this a valid email address (syntax and domain is valid)' }),
    verified: t.Boolean({
      description:
        'True if this address has passed SMTP verification. Check the smtp-status and smtp-response fields for specific verification details',
    }),
  },
  { title: 'EmailVerifyResponse' },
)

export const TimezoneSchema = t.Object(
  {
    abbr: t.String({ example: 'EDT', description: 'The time zone abbreviation' }),
    date: t.String({
      example: '2021-01-01',
      description: "The current date at the time zone (ISO 8601 format 'YYYY-MM-DD')",
    }),
    id: t.String({
      example: 'America/New_York',
      description: 'The time zone ID as per the IANA time zone database (tzdata)',
    }),
    name: t.String({ example: 'Eastern Daylight Time', description: 'The full time zone name' }),
    offset: t.String({
      description: "The UTC offset for the time zone (ISO 8601 format '±hh:mm')",
    }),
    time: t.String({
      example: '12:30:00.00',
      description: "The current time at the time zone (ISO 8601 format 'hh:mm:ss.sss')",
    }),
  },
  { title: 'Timezone', description: 'Map containing timezone details' },
)

export const LocationSchema = t.Object(
  {
    address: t.String({ description: 'The complete address using comma-separated values' }),
    'address-components': t.Record(t.String(), t.String(), {
      description: 'The components which make up the address such as road, city, state, etc',
    }),
    city: t.String({ description: 'The city of the location' }),
    country: t.String({ description: 'The country of the location' }),
    'country-code': t.String({ description: 'The ISO 2-letter country code of the location' }),
    'country-code3': t.String({ description: 'The ISO 3-letter country code of the location' }),
    'currency-code': t.String({
      description: 'ISO 4217 currency code associated with the country',
    }),
    latitude: t.Number({ format: 'double', description: 'The location latitude' }),
    'location-tags': t.Array(t.String(), {
      description:
        'Array of strings containing any location tags associated with the address. Tags are additional pieces of metadata about a specific location, there are thousands of different tags. Some examples of tags: shop, office, cafe, bank, pub',
    }),
    'location-type': t.String({
      description:
        'The detected location type ordered roughly from most to least precise, possible values are: <br> <ul> <li>address - indicates a precise street address</li> <li>street - accurate to the street level but may not point to the exact location of the house/building number</li> <li>city - accurate to the city level, this includes villages, towns, suburbs, etc</li> <li>postal-code - indicates a postal code area (no house or street information present)</li> <li>railway - location is part of a rail network such as a station or railway track</li> <li>natural - indicates a natural feature, for example a mountain peak or a waterway</li> <li>island - location is an island or archipelago</li> <li>administrative - indicates an administrative boundary such as a country, state or province</li> </ul>',
    }),
    longitude: t.Number({ format: 'double', description: 'The location longitude' }),
    'postal-address': t.String({
      description:
        'The formatted address using local standards suitable for printing on an envelope',
    }),
    'postal-code': t.String({ description: 'The postal code for the location' }),
    'region-code': t.String({ description: 'The ISO 3166-2 region code for the location' }),
    state: t.String({ description: 'The state of the location' }),
    timezone: t.Record(t.String(), TimezoneSchema, {
      description: 'Map containing timezone details for the location',
    }),
  },
  { title: 'Location' },
)

export const GeocodeAddressResponseSchema = t.Object(
  {
    found: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of possible matching locations found',
    }),
    locations: t.Array(LocationSchema, { description: 'Array of matching location objects' }),
  },
  { title: 'GeocodeAddressResponse' },
)

export const GeocodeReverseResponseSchema = t.Object(
  {
    address: t.String({ description: 'The complete address using comma-separated values' }),
    'address-components': t.Record(t.String(), t.String(), {
      description: 'The components which make up the address such as road, city, state, etc',
    }),
    city: t.String({ description: 'The city of the location' }),
    country: t.String({ description: 'The country of the location' }),
    'country-code': t.String({ description: 'The ISO 2-letter country code of the location' }),
    'country-code3': t.String({ description: 'The ISO 3-letter country code of the location' }),
    'currency-code': t.String({
      description: 'ISO 4217 currency code associated with the country',
    }),
    found: t.Boolean({ description: 'True if these coordinates map to a real location' }),
    latitude: t.Number({ format: 'double', description: 'The location latitude' }),
    'location-tags': t.Array(t.String(), {
      description:
        'Array of strings containing any location tags associated with the address. Tags are additional pieces of metadata about a specific location, there are thousands of different tags. Some examples of tags: shop, office, cafe, bank, pub',
    }),
    'location-type': t.String({
      description:
        'The detected location type ordered roughly from most to least precise, possible values are: <br> <ul> <li>address - indicates a precise street address</li> <li>street - accurate to the street level but may not point to the exact location of the house/building number</li> <li>city - accurate to the city level, this includes villages, towns, suburbs, etc</li> <li>postal-code - indicates a postal code area (no house or street information present)</li> <li>railway - location is part of a rail network such as a station or railway track</li> <li>natural - indicates a natural feature, for example a mountain peak or a waterway</li> <li>island - location is an island or archipelago</li> <li>administrative - indicates an administrative boundary such as a country, state or province</li> </ul>',
    }),
    longitude: t.Number({ format: 'double', description: 'The location longitude' }),
    'postal-address': t.String({
      description:
        'The formatted address using local standards suitable for printing on an envelope',
    }),
    'postal-code': t.String({ description: 'The postal code for the location' }),
    'region-code': t.String({ description: 'The ISO 3166-2 region code for the location' }),
    state: t.String({ description: 'The state of the location' }),
    timezone: t.Record(t.String(), TimezoneSchema, {
      description: 'Map containing timezone details for the location',
    }),
  },
  { title: 'GeocodeReverseResponse' },
)

export const HLRLookupResponseSchema = t.Object(
  {
    country: t.String({ description: 'The phone number country' }),
    'country-code': t.String({
      description: 'The number location as an ISO 2-letter country code',
    }),
    'country-code3': t.String({
      description: 'The number location as an ISO 3-letter country code',
    }),
    'currency-code': t.String({
      description: 'ISO 4217 currency code associated with the country',
    }),
    'current-network': t.String({ description: 'The currently used network/carrier name' }),
    'hlr-status': t.String({
      description:
        'The HLR lookup status, possible values are: <br> <ul> <li>ok - the HLR lookup was successful and the device is connected</li> <li>absent - the number was once registered but the device has been switched off or out of network range for some time</li> <li>unknown - the number is not known by the mobile network</li> <li>invalid - the number is not a valid mobile MSISDN number</li> <li>fixed-line - the number is a registered fixed-line not mobile</li> <li>voip - the number has been detected as a VOIP line</li> <li>failed - the HLR lookup has failed, we could not determine the real status of this number</li> </ul>',
    }),
    'hlr-valid': t.Boolean({
      description:
        'Was the HLR lookup successful. If true then this is a working and registered cell-phone or mobile device (SMS and phone calls will be delivered)',
    }),
    imsi: t.String({
      description: 'The mobile IMSI number (International Mobile Subscriber Identity)',
    }),
    'international-calling-code': t.String({ description: 'The international calling code' }),
    'international-number': t.String({
      description: 'The number represented in full international format',
    }),
    'is-mobile': t.Boolean({
      description:
        'True if this is a mobile number (only true with 100% certainty, if the number type is unknown this value will be false)',
    }),
    'is-ported': t.Boolean({ description: 'Has this number been ported to another network' }),
    'is-roaming': t.Boolean({
      description: 'Is this number currently roaming from its origin country',
    }),
    'local-number': t.String({ description: 'The number represented in local dialing format' }),
    location: t.String({
      description:
        'The number location. Could be a city, region or country depending on the type of number',
    }),
    mcc: t.String({ description: 'The mobile MCC number (Mobile Country Code)' }),
    mnc: t.String({ description: 'The mobile MNC number (Mobile Network Code)' }),
    msc: t.String({ description: 'The mobile MSC number (Mobile Switching Center)' }),
    msin: t.String({
      description: 'The mobile MSIN number (Mobile Subscription Identification Number)',
    }),
    'number-type': t.String({
      description:
        'The number type, possible values are: <br> <ul> <li>mobile</li> <li>fixed-line</li> <li>premium-rate</li> <li>toll-free</li> <li>voip</li> <li>unknown</li> </ul>',
    }),
    'number-valid': t.Boolean({ description: 'True if this a valid phone number' }),
    'origin-network': t.String({ description: 'The origin network/carrier name' }),
    'ported-network': t.String({
      description: 'The ported to network/carrier name (only set if the number has been ported)',
    }),
    'roaming-country-code': t.String({
      description:
        'If the number is currently roaming, the ISO 2-letter country code of the roaming in country',
    }),
  },
  { title: 'HLRLookupResponse' },
)

export const HostReputationResponseSchema = t.Object(
  {
    host: t.String({ description: 'The IP address or host name' }),
    'is-listed': t.Boolean({ description: 'Is this host blacklisted' }),
    'list-count': t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of DNSBLs the host is listed on',
    }),
    lists: t.Array(BlacklistSchema, { description: 'Array of objects for each DNSBL checked' }),
  },
  { title: 'HostReputationResponse' },
)

export const IPBlocklistResponseSchema = t.Object(
  {
    blocklists: t.Array(t.String(), {
      description: 'An array of strings indicating which blocklist categories this IP is listed on',
    }),
    cidr: t.String({
      description: 'The CIDR address for this listing (only set if the IP is listed)',
    }),
    ip: t.String({ description: 'The IP address' }),
    'is-bot': t.Boolean({
      description:
        'IP is hosting a malicious bot or is part of a botnet. This is a broad category which includes brute-force crackers',
    }),
    'is-dshield': t.Boolean({
      description: 'IP has been flagged as a significant attack source by DShield (dshield.org)',
    }),
    'is-exploit-bot': t.Boolean({
      description: 'IP is hosting an exploit finding bot or is running exploit scanning software',
    }),
    'is-hijacked': t.Boolean({
      description:
        'IP is part of a hijacked netblock or a netblock controlled by a criminal organization',
    }),
    'is-listed': t.Boolean({ description: 'Is this IP on a blocklist' }),
    'is-malware': t.Boolean({
      description: 'IP is involved in distributing or is running malware',
    }),
    'is-proxy': t.Boolean({
      description: 'IP has been detected as an anonymous web proxy or anonymous HTTP proxy',
    }),
    'is-spam-bot': t.Boolean({
      description:
        'IP address is hosting a spam bot, comment spamming or any other spamming type software',
    }),
    'is-spider': t.Boolean({ description: 'IP is running a hostile web spider / web crawler' }),
    'is-spyware': t.Boolean({
      description: 'IP is involved in distributing or is running spyware',
    }),
    'is-tor': t.Boolean({ description: 'IP is a Tor node or running a Tor related service' }),
    'is-vpn': t.Boolean({
      description:
        "IP belongs to a public VPN provider (only set if the 'vpn-lookup' option is enabled)",
    }),
    'last-seen': t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The unix time when this IP was last seen on any blocklist. IPs are automatically removed after 7 days therefor this value will never be older than 7 days',
    }),
    'list-count': t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of blocklists the IP is listed on',
    }),
    sensors: t.Array(BlocklistSensorSchema, {
      description:
        'An array of objects containing details on which specific sensors detected the IP',
    }),
  },
  { title: 'IPBlocklistResponse' },
)

export const IPInfoResponseSchema = t.Object(
  {
    city: t.String({ description: 'Name of the city (if detectable)' }),
    'continent-code': t.String({ description: 'ISO 2-letter continent code' }),
    country: t.String({ description: 'Full country name' }),
    'country-code': t.String({ description: 'ISO 2-letter country code' }),
    'country-code3': t.String({ description: 'ISO 3-letter country code' }),
    'currency-code': t.String({
      description: 'ISO 4217 currency code associated with the country',
    }),
    'host-domain': t.String({
      description: 'The IPs host domain (only set if reverse-lookup has been used)',
    }),
    hostname: t.String({
      description: 'The IPs full hostname (only set if reverse-lookup has been used)',
    }),
    ip: t.String({ description: 'The IP address' }),
    'is-bogon': t.Boolean({
      description:
        'True if this is a bogon IP address such as a private network, local network or reserved address',
    }),
    'is-v4-mapped': t.Boolean({
      description:
        'True if this is a <a href="https://en.wikipedia.org/wiki/IPv6#IPv4-mapped_IPv6_addresses">IPv4 mapped IPv6 address</a>',
    }),
    'is-v6': t.Boolean({ description: 'True if this is a IPv6 address. False if IPv4' }),
    latitude: t.Number({ format: 'double', description: 'Location latitude' }),
    longitude: t.Number({ format: 'double', description: 'Location longitude' }),
    region: t.String({ description: 'Name of the region (if detectable)' }),
    'region-code': t.String({ description: 'ISO 3166-2 region code (if detectable)' }),
    timezone: t.Record(t.String(), TimezoneSchema, {
      description: 'Map containing timezone details for the location',
    }),
    valid: t.Boolean({ description: 'True if this is a valid IPv4 or IPv6 address' }),
  },
  { title: 'IPInfoResponse' },
)

export const IPProbeResponseSchema = t.Object(
  {
    'as-age': t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The age of the autonomous system (AS) in number of years since registration',
    }),
    'as-cidr': t.String({ description: 'The autonomous system (AS) CIDR range' }),
    'as-country-code': t.String({
      description: 'The autonomous system (AS) ISO 2-letter country code',
    }),
    'as-country-code3': t.String({
      description: 'The autonomous system (AS) ISO 3-letter country code',
    }),
    'as-description': t.String({
      description: 'The autonomous system (AS) description / company name',
    }),
    'as-domains': t.Array(t.String(), {
      description: 'Array of all the domains associated with the autonomous system (AS)',
    }),
    asn: t.String({ description: 'The autonomous system (AS) number' }),
    city: t.String({ description: 'Full city name (if detectable)' }),
    'continent-code': t.String({ description: 'ISO 2-letter continent code' }),
    country: t.String({ description: 'Full country name' }),
    'country-code': t.String({ description: 'ISO 2-letter country code' }),
    'country-code3': t.String({ description: 'ISO 3-letter country code' }),
    'currency-code': t.String({
      description: 'ISO 4217 currency code associated with the country',
    }),
    'host-domain': t.String({ description: 'The IPs host domain' }),
    hostname: t.String({ description: 'The IPs full hostname (PTR)' }),
    ip: t.String({ description: 'The IP address' }),
    'is-bogon': t.Boolean({
      description:
        'True if this is a bogon IP address such as a private network, local network or reserved address',
    }),
    'is-hosting': t.Boolean({
      description:
        'True if this IP belongs to a hosting company. Note that this can still be true even if the provider type is VPN/proxy, this occurs in the case that the IP is detected as both types',
    }),
    'is-isp': t.Boolean({
      description:
        'True if this IP belongs to an internet service provider. Note that this can still be true even if the provider type is VPN/proxy, this occurs in the case that the IP is detected as both types',
    }),
    'is-proxy': t.Boolean({ description: 'True if this IP ia a proxy' }),
    'is-v4-mapped': t.Boolean({
      description:
        'True if this is a <a href="https://en.wikipedia.org/wiki/IPv6#IPv4-mapped_IPv6_addresses">IPv4 mapped IPv6 address</a>',
    }),
    'is-v6': t.Boolean({ description: 'True if this is a IPv6 address. False if IPv4' }),
    'is-vpn': t.Boolean({ description: 'True if this IP ia a VPN' }),
    'provider-description': t.String({
      description: 'A description of the provider (usually extracted from the providers website)',
    }),
    'provider-domain': t.String({ description: 'The domain name of the provider' }),
    'provider-type': t.String({
      description:
        'The detected provider type, possible values are: <br> <ul> <li>isp - IP belongs to an internet service provider. This includes both mobile, home and business internet providers</li> <li>hosting - IP belongs to a hosting company. This includes website hosting, cloud computing platforms and colocation facilities</li> <li>vpn - IP belongs to a VPN provider</li> <li>proxy - IP belongs to a proxy service. This includes HTTP/SOCKS proxies and browser based proxies</li> <li>university - IP belongs to a university/college/campus</li> <li>government - IP belongs to a government department. This includes military facilities</li> <li>commercial - IP belongs to a commercial entity such as a corporate headquarters or company office</li> <li>unknown - could not identify the provider type</li> </ul>',
    }),
    'provider-website': t.String({ description: 'The website URL for the provider' }),
    region: t.String({ description: 'Full region name (if detectable)' }),
    'region-code': t.String({ description: 'ISO 3166-2 region code (if detectable)' }),
    valid: t.Boolean({ description: 'True if this is a valid IPv4 or IPv6 address' }),
    'vpn-domain': t.String({
      description:
        'The domain of the VPN provider (may be empty if the VPN domain is not detectable)',
    }),
  },
  { title: 'IPProbeResponse' },
)

export const PhonePlaybackResponseSchema = t.Object(
  {
    calling: t.Boolean({ description: 'True if the call is being made now' }),
    'number-valid': t.Boolean({ description: 'True if this a valid phone number' }),
  },
  { title: 'PhonePlaybackResponse' },
)

export const PhoneValidateResponseSchema = t.Object(
  {
    country: t.String({ description: 'The phone number country' }),
    'country-code': t.String({
      description: 'The phone number country as an ISO 2-letter country code',
    }),
    'country-code3': t.String({
      description: 'The phone number country as an ISO 3-letter country code',
    }),
    'currency-code': t.String({
      description: 'ISO 4217 currency code associated with the country',
    }),
    'international-calling-code': t.String({ description: 'The international calling code' }),
    'international-number': t.String({
      description: 'The number represented in full international format (E.164)',
    }),
    'is-mobile': t.Boolean({
      description:
        'True if this is a mobile number. If the number type is unknown this value will be false',
    }),
    'local-number': t.String({ description: 'The number represented in local dialing format' }),
    location: t.String({
      description:
        'The phone number location. Could be the city, region or country depending on the type of number',
    }),
    'prefix-network': t.String({
      description:
        'The network/carrier who owns the prefix (this only works for some countries, use HLR lookup for global network detection)',
    }),
    type: t.String({
      description:
        'The number type based on the number prefix. <br>Possible values are: <br> <ul> <li>mobile</li> <li>fixed-line</li> <li>premium-rate</li> <li>toll-free</li> <li>voip</li> <li>unknown (use HLR lookup)</li> </ul>',
    }),
    valid: t.Boolean({ description: 'Is this a valid phone number' }),
  },
  { title: 'PhoneValidateResponse' },
)

export const PhoneVerifyResponseSchema = t.Object(
  {
    calling: t.Boolean({ description: 'True if the call is being made now' }),
    'number-valid': t.Boolean({ description: 'True if this a valid phone number' }),
    'security-code': t.String({
      description:
        'The security code generated, you can save this code to perform your own verification or you can use the <a href="https://www.neutrinoapi.com/api/verify-security-code/">Verify Security Code API</a>',
    }),
  },
  { title: 'PhoneVerifyResponse' },
)

export const SMSVerifyResponseSchema = t.Object(
  {
    'number-valid': t.Boolean({ description: 'True if this a valid phone number' }),
    'security-code': t.String({
      description:
        'The security code generated, you can save this code to perform your own verification or you can use the <a href="https://www.neutrinoapi.com/api/verify-security-code/">Verify Security Code API</a>',
    }),
    sent: t.Boolean({ description: 'True if the SMS has been sent' }),
  },
  { title: 'SMSVerifyResponse' },
)

export const UALookupResponseSchema = t.Object(
  {
    'browser-engine': t.String({
      description: 'If the client is a web browser which underlying browser engine does it use',
    }),
    'browser-release': t.String({
      description: 'If the client is a web browser which year was this browser version released',
    }),
    'device-brand': t.String({ description: 'The device brand / manufacturer' }),
    'device-height-px': t.Number({
      format: 'double',
      description: "The device display height in CSS 'px'",
    }),
    'device-model': t.String({ description: 'The device model' }),
    'device-model-code': t.String({ description: 'The device model code' }),
    'device-pixel-ratio': t.Number({
      format: 'double',
      description:
        'The device display pixel ratio (the ratio of the resolution in physical pixels to the resolution in CSS pixels)',
    }),
    'device-ppi': t.Number({
      format: 'double',
      description: 'The device display PPI (pixels per inch)',
    }),
    'device-price': t.Number({
      format: 'double',
      description: 'The average device price on release in USD',
    }),
    'device-release': t.String({ description: 'The year when this device model was released' }),
    'device-resolution': t.String({
      description: 'The device display resolution in physical pixels (e.g. 720x1280)',
    }),
    'device-width-px': t.Number({
      format: 'double',
      description: "The device display width in CSS 'px'",
    }),
    'is-mobile': t.Boolean({ description: 'Is this a mobile device (e.g. a phone or tablet)' }),
    'is-webview': t.Boolean({ description: 'Is this a WebView / embedded software client' }),
    name: t.String({ description: 'The client software name' }),
    os: t.String({ description: 'The full operating system name' }),
    'os-family': t.String({
      description:
        'The operating system family. The major OS families are: Android, Windows, macOS, iOS, Linux',
    }),
    'os-version': t.String({ description: 'The operating system full version' }),
    'os-version-major': t.String({ description: 'The operating system major version' }),
    type: t.String({
      description:
        'The user agent type, possible values are: <br> <ul> <li>desktop</li> <li>phone</li> <li>tablet</li> <li>wearable</li> <li>tv</li> <li>console</li> <li>email</li> <li>library</li> <li>robot</li> <li>unknown</li> </ul>',
    }),
    ua: t.String({ description: 'The user agent string' }),
    version: t.String({ description: 'The client software full version' }),
    'version-major': t.String({ description: 'The client software major version' }),
  },
  { title: 'UALookupResponse' },
)

export const URLInfoResponseSchema = t.Object(
  {
    content: t.String({
      description:
        "The actual content this URL responded with. Only set if the 'fetch-content' option was used",
    }),
    'content-encoding': t.String({ description: 'The encoding format the URL uses' }),
    'content-size': t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The size of the URL content in bytes',
    }),
    'content-type': t.String({ description: 'The content-type this URL serves' }),
    'http-ok': t.Boolean({
      description: 'True if this URL responded with an HTTP OK (200) status',
    }),
    'http-redirect': t.Boolean({ description: 'True if this URL responded with an HTTP redirect' }),
    'http-status': t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The HTTP status code this URL responded with. An HTTP status of 0 indicates a network level issue',
    }),
    'http-status-message': t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The HTTP status message assoicated with the status code',
    }),
    'is-error': t.Boolean({
      description:
        'True if an error occurred while loading the URL. This includes network errors, TLS errors and timeouts',
    }),
    'is-timeout': t.Boolean({
      description:
        "True if a timeout occurred while loading the URL. You can set the timeout with the request parameter 'timeout'",
    }),
    'language-code': t.String({
      description:
        'The ISO 2-letter language code of the page. Extracted from either the HTML document or via HTTP headers',
    }),
    'load-time': t.Number({
      format: 'double',
      description: 'The time taken to load the URL content in seconds',
    }),
    query: t.Record(t.String(), t.String(), {
      description: 'A key-value map of the URL query paramaters',
    }),
    real: t.Boolean({ description: 'Is this URL actually serving real content' }),
    'server-city': t.String({
      description: 'The servers IP geo-location: full city name (if detectable)',
    }),
    'server-country': t.String({ description: 'The servers IP geo-location: full country name' }),
    'server-country-code': t.String({
      description: 'The servers IP geo-location: ISO 2-letter country code',
    }),
    'server-hostname': t.String({ description: 'The servers hostname (PTR record)' }),
    'server-ip': t.String({ description: 'The IP address of the server hosting this URL' }),
    'server-name': t.String({ description: 'The name of the server software hosting this URL' }),
    'server-region': t.String({
      description: 'The servers IP geo-location: full region name (if detectable)',
    }),
    title: t.String({ description: 'The document title' }),
    url: t.String({
      description:
        'The fully qualified URL. This may be different to the URL requested if http-redirect is true',
    }),
    'url-path': t.String({ description: 'The URL path' }),
    'url-port': t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The URL port',
    }),
    'url-protocol': t.String({ description: 'The URL protocol, usually http or https' }),
    valid: t.Boolean({ description: 'Is this a valid well-formed URL' }),
  },
  { title: 'URLInfoResponse' },
)

export const VerifySecurityCodeResponseSchema = t.Object(
  { verified: t.Boolean({ description: 'True if the code is valid' }) },
  { title: 'VerifySecurityCodeResponse' },
)
