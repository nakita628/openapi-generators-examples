import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const APIErrorSchema = type({
  apiError: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'API error code. If set and > 0 then an API error has occurred your request could not be completed',
  ),
  apiErrorMsg: type('string').describe('API error message'),
})

export type APIError = typeof APIErrorSchema.infer

export const BINLookupResponseSchema = type({
  'bin-number': type('string').describe('The BIN or IIN number'),
  'card-brand': type('string').describe('The card brand (e.g. Visa or Mastercard)'),
  'card-category': type('string').describe(
    'The card category. There are many different card categories the most common card categories are: CLASSIC, BUSINESS, CORPORATE, PLATINUM, PREPAID',
  ),
  'card-type': type('string').describe(
    'The card type, will always be one of: DEBIT, CREDIT, CHARGE CARD',
  ),
  country: type('string').describe('The full country name of the issuer'),
  'country-code': type('string').describe('The ISO 2-letter country code of the issuer'),
  'country-code3': type('string').describe('The ISO 3-letter country code of the issuer'),
  'currency-code': type('string').describe(
    'ISO 4217 currency code associated with the country of the issuer',
  ),
  'ip-blocklisted': type('boolean').describe(
    'True if the customers IP is listed on one of our blocklists, see the <a href="http://www.neutrinoapi.com/api/ip-blocklist/">IP Blocklist API</a>',
  ),
  'ip-blocklists': type('string[]').describe(
    'An array of strings indicating which blocklists this IP is listed on',
  ),
  'ip-city': type('string').describe('The city of the customers IP (if detectable)'),
  'ip-country': type('string').describe('The country of the customers IP'),
  'ip-country-code': type('string').describe('The ISO 2-letter country code of the customers IP'),
  'ip-country-code3': type('string').describe('The ISO 3-letter country code of the customers IP'),
  'ip-matches-bin': type('boolean').describe(
    'True if the customers IP country matches the BIN country',
  ),
  'ip-region': type('string').describe('The region of the customers IP (if detectable)'),
  'is-commercial': type('boolean').describe('Is this a commercial/business use card'),
  'is-prepaid': type('boolean').describe('Is this a prepaid or prepaid reloadable card'),
  issuer: type('string').describe('The card issuer'),
  'issuer-phone': type('string').describe('The card issuers phone number'),
  'issuer-website': type('string').describe('The card issuers website'),
  valid: type('boolean').describe('Is this a valid BIN or IIN number'),
})

export type BINLookupResponse = typeof BINLookupResponseSchema.infer

export const BadWordFilterResponseSchema = type({
  'bad-words-list': type('string[]').describe('An array of the bad words found'),
  'bad-words-total': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of bad words detected',
  ),
  'censored-content': type('string').describe(
    'The censored content (only set if censor-character has been set)',
  ),
  'is-bad': type('boolean').describe('Does the text contain bad words'),
})

export type BadWordFilterResponse = typeof BadWordFilterResponseSchema.infer

export const BlacklistSchema = type({
  'is-listed': type('boolean').describe('True if the host is currently black-listed'),
  'list-host': type('string').describe('The hostname of the DNSBL'),
  'list-name': type('string').describe('The name of the DNSBL'),
  'list-rating': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The list rating [1-3] with 1 being the best rating and 3 the lowest rating',
  ),
  'response-time': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The DNSBL server response time in milliseconds',
  ),
  'return-code': type('string').describe(
    'The specific return code for this listing (only set if listed)',
  ),
  'txt-record': type('string').describe(
    'The TXT record returned for this listing (only set if listed)',
  ),
})

export type Blacklist = typeof BlacklistSchema.infer

export const BlocklistSensorSchema = type({
  blocklist: type('string').describe('The primary blocklist category this sensor belongs to'),
  description: type('string').describe(
    'Contains details about the sensor source and what type of malicious activity was detected',
  ),
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The sensor ID. This is a permanent and unique ID for each sensor',
  ),
}).describe('')

export type BlocklistSensor = typeof BlocklistSensorSchema.infer

export const BrowserBotResponseSchema = type({
  content: type('string').describe(
    'The complete raw, decompressed and decoded page content. Usually will be either HTML, JSON or XML',
  ),
  elements: type('string[]').describe(
    'Array containing all the elements matching the supplied selector. <br>Each element object will contain the text content, HTML content and all current element attributes',
  ),
  'error-message': type('string').describe(
    "Contains the error message if an error has occurred ('is-error' will be true)",
  ),
  'exec-results': type('string[]').describe(
    'If you executed any JavaScript this array holds the results as objects',
  ),
  'http-redirect-url': type('string').describe(
    'The redirected URL if the URL responded with an HTTP redirect',
  ),
  'http-status-code': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code the URL returned',
  ),
  'http-status-message': type('string').describe('The HTTP status message the URL returned'),
  'is-error': type('boolean').describe(
    "True if an error has occurred loading the page. Check the 'error-message' field for details",
  ),
  'is-http-ok': type('boolean').describe('True if the HTTP status is OK (200)'),
  'is-http-redirect': type('boolean').describe('True if the URL responded with an HTTP redirect'),
  'is-secure': type('boolean').describe('True if the page is secured using TLS/SSL'),
  'is-timeout': type('boolean').describe(
    "True if a timeout occurred while loading the page. You can set the timeout with the request parameter 'timeout'",
  ),
  'language-code': type('string').describe(
    'The ISO 2-letter language code of the page. Extracted from either the HTML document or via HTTP headers',
  ),
  'load-time': type('number').describe(
    'The number of seconds taken to load the page (from initial request until DOM ready)',
  ),
  'mime-type': type('string').describe('The document MIME type'),
  'response-headers': type({ '[string]': 'string' }).describe(
    'Map containing all the HTTP response headers the URL responded with',
  ),
  'security-details': type({ '[string]': 'string' }).describe(
    'Map containing details of the TLS/SSL setup',
  ),
  'server-ip': type('string').describe('The HTTP servers IP address'),
  title: type('string').describe('The document title'),
  url: type('string').describe('The page URL'),
})

export type BrowserBotResponse = typeof BrowserBotResponseSchema.infer

export const ConvertResponseSchema = type({
  'from-type': type('string').describe('The type of the value being converted from'),
  'from-value': type('string').describe('The value being converted from'),
  result: type('string').describe('The result of the conversion in string format'),
  'result-float': type('number').describe(
    'The result of the conversion as a floating-point number',
  ),
  'to-type': type('string').describe('The type being converted to'),
  valid: type('boolean').describe(
    'True if the conversion was successful and produced a valid result',
  ),
})

export type ConvertResponse = typeof ConvertResponseSchema.infer

export const EmailValidateResponseSchema = type({
  domain: type('string').describe('The email domain'),
  'domain-error': type('boolean').describe(
    'True if this address has a domain error (e.g. no valid mail server records)',
  ),
  email: type('string').describe(
    'The email address. If you have used the fix-typos option then this will be the fixed address',
  ),
  'is-disposable': type('boolean').describe(
    'True if this address is a disposable, temporary or darknet related email address',
  ),
  'is-freemail': type('boolean').describe('True if this address is a free-mail address'),
  'is-personal': type('boolean').describe(
    'True if this address belongs to a person. False if this is a role based address, e.g. admin@, help@, office@, etc.',
  ),
  provider: type('string').describe('The email service provider domain'),
  'syntax-error': type('boolean').describe('True if this address has a syntax error'),
  'typos-fixed': type('boolean').describe('True if typos have been fixed'),
  valid: type('boolean').describe('Is this a valid email'),
})

export type EmailValidateResponse = typeof EmailValidateResponseSchema.infer

export const EmailVerifyResponseSchema = type({
  domain: type('string').describe('The email domain'),
  'domain-error': type('boolean').describe(
    'True if this address has a domain error (e.g. no valid mail server records)',
  ),
  email: type('string').describe(
    'The email address. If you have used the fix-typos option then this will be the fixed address',
  ),
  'is-catch-all': type('boolean').describe(
    'True if this email domain has a catch-all policy (it will accept mail for any username)',
  ),
  'is-deferred': type('boolean').describe(
    'True if the mail server responded with a temporary failure (either a 4xx response code or unresponsive server). You can retry this address later, we recommend waiting at least 15 minutes before retrying',
  ),
  'is-disposable': type('boolean').describe(
    'True if this address is a disposable, temporary or darknet related email address',
  ),
  'is-freemail': type('boolean').describe('True if this address is a free-mail address'),
  'is-personal': type('boolean').describe(
    'True if this address is for a person. False if this is a role based address, e.g. admin@, help@, office@, etc.',
  ),
  provider: type('string').describe('The email service provider domain'),
  'smtp-response': type('string').describe(
    'The raw SMTP response message received during verification',
  ),
  'smtp-status': type('string').describe(
    'The SMTP verification status for the address: <br> <ul> <li>ok - SMTP verification was successful, this is a real address that can receive mail</li> <li>invalid - this is not a valid email address (has either a domain or syntax error)</li> <li>absent - this address is not registered with the email service provider</li> <li>unresponsive - the mail server(s) for this address timed-out or refused to open an SMTP connection</li> <li>unknown - sorry, we could not reliably determine the real status of this address (this address may or may not exist)</li> </ul>',
  ),
  'syntax-error': type('boolean').describe('True if this address has a syntax error'),
  'typos-fixed': type('boolean').describe('True if typos have been fixed'),
  valid: type('boolean').describe('Is this a valid email address (syntax and domain is valid)'),
  verified: type('boolean').describe(
    'True if this address has passed SMTP verification. Check the smtp-status and smtp-response fields for specific verification details',
  ),
})

export type EmailVerifyResponse = typeof EmailVerifyResponseSchema.infer

export const TimezoneSchema = type({
  abbr: type('string').describe('The time zone abbreviation'),
  date: type('string').describe("The current date at the time zone (ISO 8601 format 'YYYY-MM-DD')"),
  id: type('string').describe('The time zone ID as per the IANA time zone database (tzdata)'),
  name: type('string').describe('The full time zone name'),
  offset: type('string').describe("The UTC offset for the time zone (ISO 8601 format '±hh:mm')"),
  time: type('string').describe(
    "The current time at the time zone (ISO 8601 format 'hh:mm:ss.sss')",
  ),
}).describe('Map containing timezone details')

export type Timezone = typeof TimezoneSchema.infer

export const LocationSchema = type({
  address: type('string').describe('The complete address using comma-separated values'),
  'address-components': type({ '[string]': 'string' }).describe(
    'The components which make up the address such as road, city, state, etc',
  ),
  city: type('string').describe('The city of the location'),
  country: type('string').describe('The country of the location'),
  'country-code': type('string').describe('The ISO 2-letter country code of the location'),
  'country-code3': type('string').describe('The ISO 3-letter country code of the location'),
  'currency-code': type('string').describe('ISO 4217 currency code associated with the country'),
  latitude: type('number').describe('The location latitude'),
  'location-tags': type('string[]').describe(
    'Array of strings containing any location tags associated with the address. Tags are additional pieces of metadata about a specific location, there are thousands of different tags. Some examples of tags: shop, office, cafe, bank, pub',
  ),
  'location-type': type('string').describe(
    'The detected location type ordered roughly from most to least precise, possible values are: <br> <ul> <li>address - indicates a precise street address</li> <li>street - accurate to the street level but may not point to the exact location of the house/building number</li> <li>city - accurate to the city level, this includes villages, towns, suburbs, etc</li> <li>postal-code - indicates a postal code area (no house or street information present)</li> <li>railway - location is part of a rail network such as a station or railway track</li> <li>natural - indicates a natural feature, for example a mountain peak or a waterway</li> <li>island - location is an island or archipelago</li> <li>administrative - indicates an administrative boundary such as a country, state or province</li> </ul>',
  ),
  longitude: type('number').describe('The location longitude'),
  'postal-address': type('string').describe(
    'The formatted address using local standards suitable for printing on an envelope',
  ),
  'postal-code': type('string').describe('The postal code for the location'),
  'region-code': type('string').describe('The ISO 3166-2 region code for the location'),
  state: type('string').describe('The state of the location'),
  timezone: type({ '[string]': TimezoneSchema }).describe(
    'Map containing timezone details for the location',
  ),
})

export type Location = typeof LocationSchema.infer

export const GeocodeAddressResponseSchema = type({
  found: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of possible matching locations found',
  ),
  locations: type(LocationSchema).array().describe('Array of matching location objects'),
})

export type GeocodeAddressResponse = typeof GeocodeAddressResponseSchema.infer

export const GeocodeReverseResponseSchema = type({
  address: type('string').describe('The complete address using comma-separated values'),
  'address-components': type({ '[string]': 'string' }).describe(
    'The components which make up the address such as road, city, state, etc',
  ),
  city: type('string').describe('The city of the location'),
  country: type('string').describe('The country of the location'),
  'country-code': type('string').describe('The ISO 2-letter country code of the location'),
  'country-code3': type('string').describe('The ISO 3-letter country code of the location'),
  'currency-code': type('string').describe('ISO 4217 currency code associated with the country'),
  found: type('boolean').describe('True if these coordinates map to a real location'),
  latitude: type('number').describe('The location latitude'),
  'location-tags': type('string[]').describe(
    'Array of strings containing any location tags associated with the address. Tags are additional pieces of metadata about a specific location, there are thousands of different tags. Some examples of tags: shop, office, cafe, bank, pub',
  ),
  'location-type': type('string').describe(
    'The detected location type ordered roughly from most to least precise, possible values are: <br> <ul> <li>address - indicates a precise street address</li> <li>street - accurate to the street level but may not point to the exact location of the house/building number</li> <li>city - accurate to the city level, this includes villages, towns, suburbs, etc</li> <li>postal-code - indicates a postal code area (no house or street information present)</li> <li>railway - location is part of a rail network such as a station or railway track</li> <li>natural - indicates a natural feature, for example a mountain peak or a waterway</li> <li>island - location is an island or archipelago</li> <li>administrative - indicates an administrative boundary such as a country, state or province</li> </ul>',
  ),
  longitude: type('number').describe('The location longitude'),
  'postal-address': type('string').describe(
    'The formatted address using local standards suitable for printing on an envelope',
  ),
  'postal-code': type('string').describe('The postal code for the location'),
  'region-code': type('string').describe('The ISO 3166-2 region code for the location'),
  state: type('string').describe('The state of the location'),
  timezone: type({ '[string]': TimezoneSchema }).describe(
    'Map containing timezone details for the location',
  ),
})

export type GeocodeReverseResponse = typeof GeocodeReverseResponseSchema.infer

export const HLRLookupResponseSchema = type({
  country: type('string').describe('The phone number country'),
  'country-code': type('string').describe('The number location as an ISO 2-letter country code'),
  'country-code3': type('string').describe('The number location as an ISO 3-letter country code'),
  'currency-code': type('string').describe('ISO 4217 currency code associated with the country'),
  'current-network': type('string').describe('The currently used network/carrier name'),
  'hlr-status': type('string').describe(
    'The HLR lookup status, possible values are: <br> <ul> <li>ok - the HLR lookup was successful and the device is connected</li> <li>absent - the number was once registered but the device has been switched off or out of network range for some time</li> <li>unknown - the number is not known by the mobile network</li> <li>invalid - the number is not a valid mobile MSISDN number</li> <li>fixed-line - the number is a registered fixed-line not mobile</li> <li>voip - the number has been detected as a VOIP line</li> <li>failed - the HLR lookup has failed, we could not determine the real status of this number</li> </ul>',
  ),
  'hlr-valid': type('boolean').describe(
    'Was the HLR lookup successful. If true then this is a working and registered cell-phone or mobile device (SMS and phone calls will be delivered)',
  ),
  imsi: type('string').describe(
    'The mobile IMSI number (International Mobile Subscriber Identity)',
  ),
  'international-calling-code': type('string').describe('The international calling code'),
  'international-number': type('string').describe(
    'The number represented in full international format',
  ),
  'is-mobile': type('boolean').describe(
    'True if this is a mobile number (only true with 100% certainty, if the number type is unknown this value will be false)',
  ),
  'is-ported': type('boolean').describe('Has this number been ported to another network'),
  'is-roaming': type('boolean').describe(
    'Is this number currently roaming from its origin country',
  ),
  'local-number': type('string').describe('The number represented in local dialing format'),
  location: type('string').describe(
    'The number location. Could be a city, region or country depending on the type of number',
  ),
  mcc: type('string').describe('The mobile MCC number (Mobile Country Code)'),
  mnc: type('string').describe('The mobile MNC number (Mobile Network Code)'),
  msc: type('string').describe('The mobile MSC number (Mobile Switching Center)'),
  msin: type('string').describe(
    'The mobile MSIN number (Mobile Subscription Identification Number)',
  ),
  'number-type': type('string').describe(
    'The number type, possible values are: <br> <ul> <li>mobile</li> <li>fixed-line</li> <li>premium-rate</li> <li>toll-free</li> <li>voip</li> <li>unknown</li> </ul>',
  ),
  'number-valid': type('boolean').describe('True if this a valid phone number'),
  'origin-network': type('string').describe('The origin network/carrier name'),
  'ported-network': type('string').describe(
    'The ported to network/carrier name (only set if the number has been ported)',
  ),
  'roaming-country-code': type('string').describe(
    'If the number is currently roaming, the ISO 2-letter country code of the roaming in country',
  ),
})

export type HLRLookupResponse = typeof HLRLookupResponseSchema.infer

export const HostReputationResponseSchema = type({
  host: type('string').describe('The IP address or host name'),
  'is-listed': type('boolean').describe('Is this host blacklisted'),
  'list-count': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of DNSBLs the host is listed on',
  ),
  lists: type(BlacklistSchema).array().describe('Array of objects for each DNSBL checked'),
})

export type HostReputationResponse = typeof HostReputationResponseSchema.infer

export const IPBlocklistResponseSchema = type({
  blocklists: type('string[]').describe(
    'An array of strings indicating which blocklist categories this IP is listed on',
  ),
  cidr: type('string').describe('The CIDR address for this listing (only set if the IP is listed)'),
  ip: type('string').describe('The IP address'),
  'is-bot': type('boolean').describe(
    'IP is hosting a malicious bot or is part of a botnet. This is a broad category which includes brute-force crackers',
  ),
  'is-dshield': type('boolean').describe(
    'IP has been flagged as a significant attack source by DShield (dshield.org)',
  ),
  'is-exploit-bot': type('boolean').describe(
    'IP is hosting an exploit finding bot or is running exploit scanning software',
  ),
  'is-hijacked': type('boolean').describe(
    'IP is part of a hijacked netblock or a netblock controlled by a criminal organization',
  ),
  'is-listed': type('boolean').describe('Is this IP on a blocklist'),
  'is-malware': type('boolean').describe('IP is involved in distributing or is running malware'),
  'is-proxy': type('boolean').describe(
    'IP has been detected as an anonymous web proxy or anonymous HTTP proxy',
  ),
  'is-spam-bot': type('boolean').describe(
    'IP address is hosting a spam bot, comment spamming or any other spamming type software',
  ),
  'is-spider': type('boolean').describe('IP is running a hostile web spider / web crawler'),
  'is-spyware': type('boolean').describe('IP is involved in distributing or is running spyware'),
  'is-tor': type('boolean').describe('IP is a Tor node or running a Tor related service'),
  'is-vpn': type('boolean').describe(
    "IP belongs to a public VPN provider (only set if the 'vpn-lookup' option is enabled)",
  ),
  'last-seen': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The unix time when this IP was last seen on any blocklist. IPs are automatically removed after 7 days therefor this value will never be older than 7 days',
  ),
  'list-count': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of blocklists the IP is listed on',
  ),
  sensors: type(BlocklistSensorSchema)
    .array()
    .describe('An array of objects containing details on which specific sensors detected the IP'),
})

export type IPBlocklistResponse = typeof IPBlocklistResponseSchema.infer

export const IPInfoResponseSchema = type({
  city: type('string').describe('Name of the city (if detectable)'),
  'continent-code': type('string').describe('ISO 2-letter continent code'),
  country: type('string').describe('Full country name'),
  'country-code': type('string').describe('ISO 2-letter country code'),
  'country-code3': type('string').describe('ISO 3-letter country code'),
  'currency-code': type('string').describe('ISO 4217 currency code associated with the country'),
  'host-domain': type('string').describe(
    'The IPs host domain (only set if reverse-lookup has been used)',
  ),
  hostname: type('string').describe(
    'The IPs full hostname (only set if reverse-lookup has been used)',
  ),
  ip: type('string').describe('The IP address'),
  'is-bogon': type('boolean').describe(
    'True if this is a bogon IP address such as a private network, local network or reserved address',
  ),
  'is-v4-mapped': type('boolean').describe(
    'True if this is a <a href="https://en.wikipedia.org/wiki/IPv6#IPv4-mapped_IPv6_addresses">IPv4 mapped IPv6 address</a>',
  ),
  'is-v6': type('boolean').describe('True if this is a IPv6 address. False if IPv4'),
  latitude: type('number').describe('Location latitude'),
  longitude: type('number').describe('Location longitude'),
  region: type('string').describe('Name of the region (if detectable)'),
  'region-code': type('string').describe('ISO 3166-2 region code (if detectable)'),
  timezone: type({ '[string]': TimezoneSchema }).describe(
    'Map containing timezone details for the location',
  ),
  valid: type('boolean').describe('True if this is a valid IPv4 or IPv6 address'),
})

export type IPInfoResponse = typeof IPInfoResponseSchema.infer

export const IPProbeResponseSchema = type({
  'as-age': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The age of the autonomous system (AS) in number of years since registration',
  ),
  'as-cidr': type('string').describe('The autonomous system (AS) CIDR range'),
  'as-country-code': type('string').describe(
    'The autonomous system (AS) ISO 2-letter country code',
  ),
  'as-country-code3': type('string').describe(
    'The autonomous system (AS) ISO 3-letter country code',
  ),
  'as-description': type('string').describe(
    'The autonomous system (AS) description / company name',
  ),
  'as-domains': type('string[]').describe(
    'Array of all the domains associated with the autonomous system (AS)',
  ),
  asn: type('string').describe('The autonomous system (AS) number'),
  city: type('string').describe('Full city name (if detectable)'),
  'continent-code': type('string').describe('ISO 2-letter continent code'),
  country: type('string').describe('Full country name'),
  'country-code': type('string').describe('ISO 2-letter country code'),
  'country-code3': type('string').describe('ISO 3-letter country code'),
  'currency-code': type('string').describe('ISO 4217 currency code associated with the country'),
  'host-domain': type('string').describe('The IPs host domain'),
  hostname: type('string').describe('The IPs full hostname (PTR)'),
  ip: type('string').describe('The IP address'),
  'is-bogon': type('boolean').describe(
    'True if this is a bogon IP address such as a private network, local network or reserved address',
  ),
  'is-hosting': type('boolean').describe(
    'True if this IP belongs to a hosting company. Note that this can still be true even if the provider type is VPN/proxy, this occurs in the case that the IP is detected as both types',
  ),
  'is-isp': type('boolean').describe(
    'True if this IP belongs to an internet service provider. Note that this can still be true even if the provider type is VPN/proxy, this occurs in the case that the IP is detected as both types',
  ),
  'is-proxy': type('boolean').describe('True if this IP ia a proxy'),
  'is-v4-mapped': type('boolean').describe(
    'True if this is a <a href="https://en.wikipedia.org/wiki/IPv6#IPv4-mapped_IPv6_addresses">IPv4 mapped IPv6 address</a>',
  ),
  'is-v6': type('boolean').describe('True if this is a IPv6 address. False if IPv4'),
  'is-vpn': type('boolean').describe('True if this IP ia a VPN'),
  'provider-description': type('string').describe(
    'A description of the provider (usually extracted from the providers website)',
  ),
  'provider-domain': type('string').describe('The domain name of the provider'),
  'provider-type': type('string').describe(
    'The detected provider type, possible values are: <br> <ul> <li>isp - IP belongs to an internet service provider. This includes both mobile, home and business internet providers</li> <li>hosting - IP belongs to a hosting company. This includes website hosting, cloud computing platforms and colocation facilities</li> <li>vpn - IP belongs to a VPN provider</li> <li>proxy - IP belongs to a proxy service. This includes HTTP/SOCKS proxies and browser based proxies</li> <li>university - IP belongs to a university/college/campus</li> <li>government - IP belongs to a government department. This includes military facilities</li> <li>commercial - IP belongs to a commercial entity such as a corporate headquarters or company office</li> <li>unknown - could not identify the provider type</li> </ul>',
  ),
  'provider-website': type('string').describe('The website URL for the provider'),
  region: type('string').describe('Full region name (if detectable)'),
  'region-code': type('string').describe('ISO 3166-2 region code (if detectable)'),
  valid: type('boolean').describe('True if this is a valid IPv4 or IPv6 address'),
  'vpn-domain': type('string').describe(
    'The domain of the VPN provider (may be empty if the VPN domain is not detectable)',
  ),
})

export type IPProbeResponse = typeof IPProbeResponseSchema.infer

export const PhonePlaybackResponseSchema = type({
  calling: type('boolean').describe('True if the call is being made now'),
  'number-valid': type('boolean').describe('True if this a valid phone number'),
})

export type PhonePlaybackResponse = typeof PhonePlaybackResponseSchema.infer

export const PhoneValidateResponseSchema = type({
  country: type('string').describe('The phone number country'),
  'country-code': type('string').describe(
    'The phone number country as an ISO 2-letter country code',
  ),
  'country-code3': type('string').describe(
    'The phone number country as an ISO 3-letter country code',
  ),
  'currency-code': type('string').describe('ISO 4217 currency code associated with the country'),
  'international-calling-code': type('string').describe('The international calling code'),
  'international-number': type('string').describe(
    'The number represented in full international format (E.164)',
  ),
  'is-mobile': type('boolean').describe(
    'True if this is a mobile number. If the number type is unknown this value will be false',
  ),
  'local-number': type('string').describe('The number represented in local dialing format'),
  location: type('string').describe(
    'The phone number location. Could be the city, region or country depending on the type of number',
  ),
  'prefix-network': type('string').describe(
    'The network/carrier who owns the prefix (this only works for some countries, use HLR lookup for global network detection)',
  ),
  type: type('string').describe(
    'The number type based on the number prefix. <br>Possible values are: <br> <ul> <li>mobile</li> <li>fixed-line</li> <li>premium-rate</li> <li>toll-free</li> <li>voip</li> <li>unknown (use HLR lookup)</li> </ul>',
  ),
  valid: type('boolean').describe('Is this a valid phone number'),
})

export type PhoneValidateResponse = typeof PhoneValidateResponseSchema.infer

export const PhoneVerifyResponseSchema = type({
  calling: type('boolean').describe('True if the call is being made now'),
  'number-valid': type('boolean').describe('True if this a valid phone number'),
  'security-code': type('string').describe(
    'The security code generated, you can save this code to perform your own verification or you can use the <a href="https://www.neutrinoapi.com/api/verify-security-code/">Verify Security Code API</a>',
  ),
})

export type PhoneVerifyResponse = typeof PhoneVerifyResponseSchema.infer

export const SMSVerifyResponseSchema = type({
  'number-valid': type('boolean').describe('True if this a valid phone number'),
  'security-code': type('string').describe(
    'The security code generated, you can save this code to perform your own verification or you can use the <a href="https://www.neutrinoapi.com/api/verify-security-code/">Verify Security Code API</a>',
  ),
  sent: type('boolean').describe('True if the SMS has been sent'),
})

export type SMSVerifyResponse = typeof SMSVerifyResponseSchema.infer

export const UALookupResponseSchema = type({
  'browser-engine': type('string').describe(
    'If the client is a web browser which underlying browser engine does it use',
  ),
  'browser-release': type('string').describe(
    'If the client is a web browser which year was this browser version released',
  ),
  'device-brand': type('string').describe('The device brand / manufacturer'),
  'device-height-px': type('number').describe("The device display height in CSS 'px'"),
  'device-model': type('string').describe('The device model'),
  'device-model-code': type('string').describe('The device model code'),
  'device-pixel-ratio': type('number').describe(
    'The device display pixel ratio (the ratio of the resolution in physical pixels to the resolution in CSS pixels)',
  ),
  'device-ppi': type('number').describe('The device display PPI (pixels per inch)'),
  'device-price': type('number').describe('The average device price on release in USD'),
  'device-release': type('string').describe('The year when this device model was released'),
  'device-resolution': type('string').describe(
    'The device display resolution in physical pixels (e.g. 720x1280)',
  ),
  'device-width-px': type('number').describe("The device display width in CSS 'px'"),
  'is-mobile': type('boolean').describe('Is this a mobile device (e.g. a phone or tablet)'),
  'is-webview': type('boolean').describe('Is this a WebView / embedded software client'),
  name: type('string').describe('The client software name'),
  os: type('string').describe('The full operating system name'),
  'os-family': type('string').describe(
    'The operating system family. The major OS families are: Android, Windows, macOS, iOS, Linux',
  ),
  'os-version': type('string').describe('The operating system full version'),
  'os-version-major': type('string').describe('The operating system major version'),
  type: type('string').describe(
    'The user agent type, possible values are: <br> <ul> <li>desktop</li> <li>phone</li> <li>tablet</li> <li>wearable</li> <li>tv</li> <li>console</li> <li>email</li> <li>library</li> <li>robot</li> <li>unknown</li> </ul>',
  ),
  ua: type('string').describe('The user agent string'),
  version: type('string').describe('The client software full version'),
  'version-major': type('string').describe('The client software major version'),
})

export type UALookupResponse = typeof UALookupResponseSchema.infer

export const URLInfoResponseSchema = type({
  content: type('string').describe(
    "The actual content this URL responded with. Only set if the 'fetch-content' option was used",
  ),
  'content-encoding': type('string').describe('The encoding format the URL uses'),
  'content-size': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The size of the URL content in bytes',
  ),
  'content-type': type('string').describe('The content-type this URL serves'),
  'http-ok': type('boolean').describe('True if this URL responded with an HTTP OK (200) status'),
  'http-redirect': type('boolean').describe('True if this URL responded with an HTTP redirect'),
  'http-status': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code this URL responded with. An HTTP status of 0 indicates a network level issue',
  ),
  'http-status-message': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The HTTP status message assoicated with the status code'),
  'is-error': type('boolean').describe(
    'True if an error occurred while loading the URL. This includes network errors, TLS errors and timeouts',
  ),
  'is-timeout': type('boolean').describe(
    "True if a timeout occurred while loading the URL. You can set the timeout with the request parameter 'timeout'",
  ),
  'language-code': type('string').describe(
    'The ISO 2-letter language code of the page. Extracted from either the HTML document or via HTTP headers',
  ),
  'load-time': type('number').describe('The time taken to load the URL content in seconds'),
  query: type({ '[string]': 'string' }).describe('A key-value map of the URL query paramaters'),
  real: type('boolean').describe('Is this URL actually serving real content'),
  'server-city': type('string').describe(
    'The servers IP geo-location: full city name (if detectable)',
  ),
  'server-country': type('string').describe('The servers IP geo-location: full country name'),
  'server-country-code': type('string').describe(
    'The servers IP geo-location: ISO 2-letter country code',
  ),
  'server-hostname': type('string').describe('The servers hostname (PTR record)'),
  'server-ip': type('string').describe('The IP address of the server hosting this URL'),
  'server-name': type('string').describe('The name of the server software hosting this URL'),
  'server-region': type('string').describe(
    'The servers IP geo-location: full region name (if detectable)',
  ),
  title: type('string').describe('The document title'),
  url: type('string').describe(
    'The fully qualified URL. This may be different to the URL requested if http-redirect is true',
  ),
  'url-path': type('string').describe('The URL path'),
  'url-port': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The URL port',
  ),
  'url-protocol': type('string').describe('The URL protocol, usually http or https'),
  valid: type('boolean').describe('Is this a valid well-formed URL'),
})

export type URLInfoResponse = typeof URLInfoResponseSchema.infer

export const VerifySecurityCodeResponseSchema = type({
  verified: type('boolean').describe('True if the code is valid'),
})

export type VerifySecurityCodeResponse = typeof VerifySecurityCodeResponseSchema.infer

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
  form: {
    '~standard': type({
      'catalog?': type('string').describe(
        "Which catalog of bad words to use, we currently maintain two bad word catalogs: <br> <ul> <li>strict - the largest database of bad words which includes profanity, obscenity, sexual, rude, cuss, dirty, swear and objectionable words and phrases. This catalog is suitable for environments of all ages including educational or children's content</li> <li>obscene - like the strict catalog but does not include any mild profanities, idiomatic phrases or words which are considered formal terminology. This catalog is suitable for adult environments where certain types of bad words are considered OK</li> </ul>",
      ),
      'censor-character?': type('string').describe(
        'The character to use to censor out the bad words found',
      ),
      content: type('string').describe(
        'The content to scan. This can be either a URL to load from, a file upload (multipart/form-data) or an HTML content string',
      ),
    })['~standard'],
  },
  response: { '~standard': BadWordFilterResponseSchema['~standard'] },
})

export const getBinListDownloadHandler = defineHandler({
  query: {
    '~standard': type({
      'include-iso3?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include-8digit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('File')['~standard'] },
})

export const getBinLookupHandler = defineHandler({
  query: { '~standard': type({ 'bin-number': 'string', 'customer-ip?': 'string' })['~standard'] },
  response: { '~standard': BINLookupResponseSchema['~standard'] },
})

export const postBrowserBotHandler = defineHandler({
  form: {
    '~standard': type({
      'delay?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Delay in seconds to wait before capturing any page data, executing selectors or JavaScript',
        ),
      'exec?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          "Execute JavaScript on the website. This parameter accepts JavaScript as either a string containing JavaScript or for sending multiple separate statements a JSON array or POST array can also be used. If a statement returns any value it will be returned in the 'exec-results' response. You can also use the following specially defined user interaction functions: <br> <br> <div> sleep(seconds); Just wait/sleep for the specified number of seconds. <br>click('selector'); Click on the first element matching the given selector. <br>focus('selector'); Focus on the first element matching the given selector. <br>keys('characters'); Send the specified keyboard characters. Use click() or focus() first to send keys to a specific element. <br>enter(); Send the Enter key. <br>tab(); Send the Tab key. <br> </div>",
        ),
      'ignore-certificate-errors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Ignore any TLS/SSL certificate errors and load the page anyway'),
      'selector?': type('string').describe(
        'Extract content from the page DOM using this selector. Commonly known as a CSS selector, you can find a good reference <a href="https://www.w3schools.com/cssref/css_selectors.asp">here</a>',
      ),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Timeout in seconds. Give up if still trying to load the page after this number of seconds',
        ),
      url: type('string').describe('The URL to load'),
      'user-agent?': type('string').describe(
        'Override the browsers default user-agent string with this one',
      ),
    })['~standard'],
  },
  response: { '~standard': BrowserBotResponseSchema['~standard'] },
})

export const getConvertHandler = defineHandler({
  query: {
    '~standard': type({ 'from-value': 'string', 'from-type': 'string', 'to-type': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': ConvertResponseSchema['~standard'] },
})

export const getEmailValidateHandler = defineHandler({
  query: {
    '~standard': type({
      email: 'string',
      'fix-typos?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': EmailValidateResponseSchema['~standard'] },
})

export const getEmailVerifyHandler = defineHandler({
  query: {
    '~standard': type({
      email: 'string',
      'fix-typos?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': EmailVerifyResponseSchema['~standard'] },
})

export const getGeocodeAddressHandler = defineHandler({
  query: {
    '~standard': type({
      'address?': 'string',
      'house-number?': 'string',
      'street?': 'string',
      'city?': 'string',
      'county?': 'string',
      'state?': 'string',
      'postal-code?': 'string',
      'country-code?': 'string',
      'language-code?': 'string',
      'fuzzy-search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GeocodeAddressResponseSchema['~standard'] },
})

export const getGeocodeReverseHandler = defineHandler({
  query: {
    '~standard': type({
      latitude: 'string',
      longitude: 'string',
      'language-code?': 'string',
      'zoom?': 'string',
    })['~standard'],
  },
  response: { '~standard': GeocodeReverseResponseSchema['~standard'] },
})

export const getHlrLookupHandler = defineHandler({
  query: { '~standard': type({ number: 'string', 'country-code?': 'string' })['~standard'] },
  response: { '~standard': HLRLookupResponseSchema['~standard'] },
})

export const getHostReputationHandler = defineHandler({
  query: {
    '~standard': type({
      host: 'string',
      'list-rating?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'zones?': 'string',
    })['~standard'],
  },
  response: { '~standard': HostReputationResponseSchema['~standard'] },
})

export const postHtmlCleanHandler = defineHandler({
  form: {
    '~standard': type({
      content: type('string').describe(
        'The HTML content. This can be either a URL to load from, a file upload (multipart/form-data) or an HTML content string',
      ),
      'output-type': type('string').describe(
        'The level of sanitization, possible values are: <br><b>plain-text</b>: reduce the content to plain text only (no HTML tags at all) <br><b>simple-text</b>: allow only very basic text formatting tags like b, em, i, strong, u <br><b>basic-html</b>: allow advanced text formatting and hyper links <br><b>basic-html-with-images</b>: same as basic html but also allows image tags <br><b>advanced-html</b>: same as basic html with images but also allows many more common HTML tags like table, ul, dl, pre <br>',
      ),
    })['~standard'],
  },
  response: { '~standard': type('File')['~standard'] },
})

export const postHtmlRenderHandler = defineHandler({
  form: {
    '~standard': type({
      content: type('string').describe(
        'The HTML content. This can be either a URL to load from, a file upload (multipart/form-data) or an HTML content string',
      ),
      'css?': type('string').describe(
        "Inject custom CSS into the HTML. e.g. 'body { background-color: red;}'",
      ),
      'delay?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Number of seconds to wait before rendering the page (can be useful for pages with animations etc)',
        ),
      'footer?': type('string').describe(
        'The footer HTML to insert into each page. The following dynamic tags are supported: {date}, {title}, {url}, {pageNumber}, {totalPages}',
      ),
      'format?': type('string').describe(
        'Which format to output, available options are: PDF, PNG, JPG',
      ),
      'grayscale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Render the final document in grayscale'),
      'header?': type('string').describe(
        'The header HTML to insert into each page. The following dynamic tags are supported: {date}, {title}, {url}, {pageNumber}, {totalPages}',
      ),
      'ignore-certificate-errors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Ignore any TLS/SSL certificate errors'),
      'image-height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'If rendering to an image format (PNG or JPG) use this image height (in pixels). The default is automatic which dynamically sets the image height based on the content',
        ),
      'image-width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('If rendering to an image format (PNG or JPG) use this image width (in pixels)'),
      'landscape?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Set the document to landscape orientation'),
      'margin?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('The document margin (in mm)'),
      'margin-bottom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('The document bottom margin (in mm)'),
      'margin-left?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('The document left margin (in mm)'),
      'margin-right?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('The document right margin (in mm)'),
      'margin-top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('The document top margin (in mm)'),
      'page-height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Set the PDF page height explicitly (in mm)'),
      'page-size?': type('string').describe(
        'Set the document page size, can be one of: A0 - A9, B0 - B10, Comm10E, DLE or Letter',
      ),
      'page-width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Set the PDF page width explicitly (in mm)'),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Timeout in seconds. Give up if still trying to load the HTML content after this number of seconds',
        ),
      'title?': type('string').describe('The document title'),
      'zoom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          'Set the zoom factor when rendering the page (2.0 for double size, 0.5 for half size)',
        ),
    })['~standard'],
  },
  response: { '~standard': type('File')['~standard'] },
})

export const postImageResizeHandler = defineHandler({
  form: {
    '~standard': type({
      'bg-color?': type('string').describe(
        "The image background color in hexadecimal notation (e.g. #0000ff). For PNG output the special value of 'transparent' can also be used. For JPG output the default is black (#000000)",
      ),
      'format?': type('string').describe('The output image format, can be either png or jpg'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          "The height to resize to (in px). If you don't set this field then the height will be automatic based on the requested width and image aspect ratio",
        ),
      'image-url': type('string').describe(
        'The URL or Base64 encoded Data URL for the source image. You can also upload an image file directly using multipart/form-data',
      ),
      'resize-mode?': type('string').describe(
        "The resize mode to use, we support 3 main resizing modes: <ul> <li><b>scale</b><br>Resize to within the width and height specified while preserving aspect ratio. In this mode the width or height will be automatically adjusted to fit the aspect ratio</li> <li><b>pad</b><br>Resize to exactly the width and height specified while preserving aspect ratio and pad any space left over. Any padded space will be filled in with the 'bg-color' value</li> <li><b>crop</b><br>Resize to exactly the width and height specified while preserving aspect ratio and crop any space which fall outside the area. The cropping window is centered on the original image</li> </ul>",
      ),
      width: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The width to resize to (in px)'),
    })['~standard'],
  },
  response: { '~standard': type('File')['~standard'] },
})

export const postImageWatermarkHandler = defineHandler({
  form: {
    '~standard': type({
      'bg-color?': type('string').describe(
        "The image background color in hexadecimal notation (e.g. #0000ff). For PNG output the special value of 'transparent' can also be used. For JPG output the default is black (#000000)",
      ),
      'format?': type('string').describe('The output image format, can be either png or jpg'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('If set resize the resulting image to this height (in px)'),
      'image-url': type('string').describe(
        'The URL or Base64 encoded Data URL for the source image. You can also upload an image file directly using multipart/form-data',
      ),
      'opacity?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The opacity of the watermark (0 to 100)'),
      'position?': type('string').describe(
        'The position of the watermark image, possible values are: <br>center, top-left, top-center, top-right, bottom-left, bottom-center, bottom-right',
      ),
      'resize-mode?': type('string').describe(
        "The resize mode to use, we support 3 main resizing modes: <ul> <li><b>scale</b><br>Resize to within the width and height specified while preserving aspect ratio. In this mode the width or height will be automatically adjusted to fit the aspect ratio</li> <li><b>pad</b><br>Resize to exactly the width and height specified while preserving aspect ratio and pad any space left over. Any padded space will be filled in with the 'bg-color' value</li> <li><b>crop</b><br>Resize to exactly the width and height specified while preserving aspect ratio and crop any space which fall outside the area. The cropping window is centered on the original image</li> </ul>",
      ),
      'watermark-url': type('string').describe(
        'The URL or Base64 encoded Data URL for the watermark image. You can also upload an image file directly using multipart/form-data',
      ),
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('If set resize the resulting image to this width (in px)'),
    })['~standard'],
  },
  response: { '~standard': type('File')['~standard'] },
})

export const getIpBlocklistHandler = defineHandler({
  query: {
    '~standard': type({
      ip: 'string',
      'vpn-lookup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IPBlocklistResponseSchema['~standard'] },
})

export const getIpBlocklistDownloadHandler = defineHandler({
  query: {
    '~standard': type({
      'format?': 'string',
      'include-vpn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cidr?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ip6?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('File')['~standard'] },
})

export const getIpInfoHandler = defineHandler({
  query: {
    '~standard': type({
      ip: 'string',
      'reverse-lookup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IPInfoResponseSchema['~standard'] },
})

export const getIpProbeHandler = defineHandler({
  query: { '~standard': type({ ip: 'string' })['~standard'] },
  response: { '~standard': IPProbeResponseSchema['~standard'] },
})

export const postPhonePlaybackHandler = defineHandler({
  form: {
    '~standard': type({
      'audio-url': type('string').describe(
        'A URL to a valid audio file. Accepted audio formats are: <ul> <li>MP3</li> <li>WAV</li> <li>OGG</li> </ul>You can use the following MP3 URL for testing: <br>https://www.neutrinoapi.com/test-files/test1.mp3',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Limit the total number of calls allowed to the supplied phone number, if the limit is reached within the TTL then error code 14 will be returned',
        ),
      'limit-ttl?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          "Set the TTL in number of days that the 'limit' option will remember a phone number (the default is 1 day and the maximum is 365 days)",
        ),
      number: type('string').describe(
        'The phone number to call. Must be in valid international format',
      ),
    })['~standard'],
  },
  response: { '~standard': PhonePlaybackResponseSchema['~standard'] },
})

export const getPhoneValidateHandler = defineHandler({
  query: {
    '~standard': type({ number: 'string', 'country-code?': 'string', 'ip?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': PhoneValidateResponseSchema['~standard'] },
})

export const postPhoneVerifyHandler = defineHandler({
  form: {
    '~standard': type({
      'code-length?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of digits to use in the security code (between 4 and 12)'),
      'country-code?': type('string').describe(
        'ISO 2-letter country code, assume numbers are based in this country. <br>If not set numbers are assumed to be in international format (with or without the leading + sign)',
      ),
      'language-code?': type('string').describe(
        'The language to playback the verification code in, available languages are: <ul> <li>de - German</li> <li>en - English</li> <li>es - Spanish</li> <li>fr - French</li> <li>it - Italian</li> <li>pt - Portuguese</li> <li>ru - Russian</li> </ul>',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Limit the total number of calls allowed to the supplied phone number, if the limit is reached within the TTL then error code 14 will be returned',
        ),
      'limit-ttl?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          "Set the TTL in number of days that the 'limit' option will remember a phone number (the default is 1 day and the maximum is 365 days)",
        ),
      number: type('string').describe('The phone number to send the verification code to'),
      'playback-delay?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The delay in milliseconds between the playback of each security code'),
      'security-code?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Pass in your own security code. This is useful if you have implemented TOTP or similar 2FA methods. If not set then we will generate a secure random code',
        ),
    })['~standard'],
  },
  response: { '~standard': PhoneVerifyResponseSchema['~standard'] },
})

export const postQrCodeHandler = defineHandler({
  form: {
    '~standard': type({
      'bg-color?': type('string').describe('The QR code background color'),
      content: type('string').describe(
        'The content to encode into the QR code (e.g. a URL or a phone number)',
      ),
      'fg-color?': type('string').describe('The QR code foreground color'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The height of the QR code (in px)'),
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The width of the QR code (in px)'),
    })['~standard'],
  },
  response: { '~standard': type('File')['~standard'] },
})

export const postSmsVerifyHandler = defineHandler({
  form: {
    '~standard': type({
      'code-length?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of digits to use in the security code (must be between 4 and 12)'),
      'country-code?': type('string').describe(
        'ISO 2-letter country code, assume numbers are based in this country. <br>If not set numbers are assumed to be in international format (with or without the leading + sign)',
      ),
      'language-code?': type('string').describe(
        'The language to send the verification code in, available languages are: <ul> <li>de - German</li> <li>en - English</li> <li>es - Spanish</li> <li>fr - French</li> <li>it - Italian</li> <li>pt - Portuguese</li> <li>ru - Russian</li> </ul>',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Limit the total number of SMS allowed to the supplied phone number, if the limit is reached within the TTL then error code 14 will be returned',
        ),
      'limit-ttl?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          "Set the TTL in number of days that the 'limit' option will remember a phone number (the default is 1 day and the maximum is 365 days)",
        ),
      number: type('string').describe('The phone number to send a verification code to'),
      'security-code?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Pass in your own security code. This is useful if you have implemented TOTP or similar 2FA methods. If not set then we will generate a secure random code',
        ),
    })['~standard'],
  },
  response: { '~standard': SMSVerifyResponseSchema['~standard'] },
})

export const getUaLookupHandler = defineHandler({
  query: {
    '~standard': type({
      ua: 'string',
      'ua-version?': 'string',
      'ua-platform?': 'string',
      'ua-platform-version?': 'string',
      'ua-mobile?': 'string',
      'device-model?': 'string',
      'device-brand?': 'string',
    })['~standard'],
  },
  response: { '~standard': UALookupResponseSchema['~standard'] },
})

export const getUrlInfoHandler = defineHandler({
  query: {
    '~standard': type({
      url: 'string',
      'fetch-content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ignore-certificate-errors?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'retry?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': URLInfoResponseSchema['~standard'] },
})

export const getVerifySecurityCodeHandler = defineHandler({
  query: { '~standard': type({ 'security-code': 'string', 'limit-by?': 'string' })['~standard'] },
  response: { '~standard': VerifySecurityCodeResponseSchema['~standard'] },
})
