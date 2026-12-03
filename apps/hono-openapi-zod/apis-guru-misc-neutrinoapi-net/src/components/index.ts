import * as z from 'zod'

export const APIErrorSchema = z
  .object({
    apiError: z
      .int32()
      .meta({
        description:
          'API error code. If set and > 0 then an API error has occurred your request could not be completed',
      }),
    apiErrorMsg: z.string().meta({ description: 'API error message' }),
  })
  .meta({ ref: 'APIError' })

export type APIError = z.infer<typeof APIErrorSchema>

export const BINLookupResponseSchema = z
  .object({
    'bin-number': z.string().meta({ description: 'The BIN or IIN number' }),
    'card-brand': z.string().meta({ description: 'The card brand (e.g. Visa or Mastercard)' }),
    'card-category': z
      .string()
      .meta({
        description:
          'The card category. There are many different card categories the most common card categories are: CLASSIC, BUSINESS, CORPORATE, PLATINUM, PREPAID',
      }),
    'card-type': z
      .string()
      .meta({ description: 'The card type, will always be one of: DEBIT, CREDIT, CHARGE CARD' }),
    country: z.string().meta({ description: 'The full country name of the issuer' }),
    'country-code': z.string().meta({ description: 'The ISO 2-letter country code of the issuer' }),
    'country-code3': z
      .string()
      .meta({ description: 'The ISO 3-letter country code of the issuer' }),
    'currency-code': z
      .string()
      .meta({ description: 'ISO 4217 currency code associated with the country of the issuer' }),
    'ip-blocklisted': z
      .boolean()
      .meta({
        description:
          'True if the customers IP is listed on one of our blocklists, see the <a href="http://www.neutrinoapi.com/api/ip-blocklist/">IP Blocklist API</a>',
      }),
    'ip-blocklists': z
      .array(z.string())
      .meta({
        description: 'An array of strings indicating which blocklists this IP is listed on',
      }),
    'ip-city': z.string().meta({ description: 'The city of the customers IP (if detectable)' }),
    'ip-country': z.string().meta({ description: 'The country of the customers IP' }),
    'ip-country-code': z
      .string()
      .meta({ description: 'The ISO 2-letter country code of the customers IP' }),
    'ip-country-code3': z
      .string()
      .meta({ description: 'The ISO 3-letter country code of the customers IP' }),
    'ip-matches-bin': z
      .boolean()
      .meta({ description: 'True if the customers IP country matches the BIN country' }),
    'ip-region': z.string().meta({ description: 'The region of the customers IP (if detectable)' }),
    'is-commercial': z.boolean().meta({ description: 'Is this a commercial/business use card' }),
    'is-prepaid': z.boolean().meta({ description: 'Is this a prepaid or prepaid reloadable card' }),
    issuer: z.string().meta({ description: 'The card issuer' }),
    'issuer-phone': z.string().meta({ description: 'The card issuers phone number' }),
    'issuer-website': z.string().meta({ description: 'The card issuers website' }),
    valid: z.boolean().meta({ description: 'Is this a valid BIN or IIN number' }),
  })
  .meta({ ref: 'BINLookupResponse' })

export type BINLookupResponse = z.infer<typeof BINLookupResponseSchema>

export const BadWordFilterResponseSchema = z
  .object({
    'bad-words-list': z.array(z.string()).meta({ description: 'An array of the bad words found' }),
    'bad-words-total': z.int32().meta({ description: 'Total number of bad words detected' }),
    'censored-content': z
      .string()
      .meta({ description: 'The censored content (only set if censor-character has been set)' }),
    'is-bad': z.boolean().meta({ description: 'Does the text contain bad words' }),
  })
  .meta({ ref: 'BadWordFilterResponse' })

export type BadWordFilterResponse = z.infer<typeof BadWordFilterResponseSchema>

export const BlacklistSchema = z
  .object({
    'is-listed': z.boolean().meta({ description: 'True if the host is currently black-listed' }),
    'list-host': z.string().meta({ description: 'The hostname of the DNSBL' }),
    'list-name': z.string().meta({ description: 'The name of the DNSBL' }),
    'list-rating': z
      .int32()
      .meta({
        description: 'The list rating [1-3] with 1 being the best rating and 3 the lowest rating',
      }),
    'response-time': z
      .int32()
      .meta({ description: 'The DNSBL server response time in milliseconds' }),
    'return-code': z
      .string()
      .meta({ description: 'The specific return code for this listing (only set if listed)' }),
    'txt-record': z
      .string()
      .meta({ description: 'The TXT record returned for this listing (only set if listed)' }),
  })
  .meta({ ref: 'Blacklist' })

export type Blacklist = z.infer<typeof BlacklistSchema>

export const BlocklistSensorSchema = z
  .object({
    blocklist: z
      .string()
      .meta({ description: 'The primary blocklist category this sensor belongs to' }),
    description: z
      .string()
      .meta({
        description:
          'Contains details about the sensor source and what type of malicious activity was detected',
      }),
    id: z
      .int32()
      .meta({ description: 'The sensor ID. This is a permanent and unique ID for each sensor' }),
  })
  .meta({ description: '' })
  .meta({ ref: 'BlocklistSensor' })

export type BlocklistSensor = z.infer<typeof BlocklistSensorSchema>

export const BrowserBotResponseSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'The complete raw, decompressed and decoded page content. Usually will be either HTML, JSON or XML',
      }),
    elements: z
      .array(z.string())
      .meta({
        description:
          'Array containing all the elements matching the supplied selector. <br>Each element object will contain the text content, HTML content and all current element attributes',
      }),
    'error-message': z
      .string()
      .meta({
        description:
          "Contains the error message if an error has occurred ('is-error' will be true)",
      }),
    'exec-results': z
      .array(z.string())
      .meta({
        description: 'If you executed any JavaScript this array holds the results as objects',
      }),
    'http-redirect-url': z
      .string()
      .meta({ description: 'The redirected URL if the URL responded with an HTTP redirect' }),
    'http-status-code': z.int32().meta({ description: 'The HTTP status code the URL returned' }),
    'http-status-message': z
      .string()
      .meta({ description: 'The HTTP status message the URL returned' }),
    'is-error': z
      .boolean()
      .meta({
        description:
          "True if an error has occurred loading the page. Check the 'error-message' field for details",
      }),
    'is-http-ok': z.boolean().meta({ description: 'True if the HTTP status is OK (200)' }),
    'is-http-redirect': z
      .boolean()
      .meta({ description: 'True if the URL responded with an HTTP redirect' }),
    'is-secure': z.boolean().meta({ description: 'True if the page is secured using TLS/SSL' }),
    'is-timeout': z
      .boolean()
      .meta({
        description:
          "True if a timeout occurred while loading the page. You can set the timeout with the request parameter 'timeout'",
      }),
    'language-code': z
      .string()
      .meta({
        description:
          'The ISO 2-letter language code of the page. Extracted from either the HTML document or via HTTP headers',
      }),
    'load-time': z
      .number()
      .meta({
        description:
          'The number of seconds taken to load the page (from initial request until DOM ready)',
      }),
    'mime-type': z.string().meta({ description: 'The document MIME type' }),
    'response-headers': z
      .record(z.string(), z.string())
      .meta({ description: 'Map containing all the HTTP response headers the URL responded with' }),
    'security-details': z
      .record(z.string(), z.string())
      .meta({ description: 'Map containing details of the TLS/SSL setup' }),
    'server-ip': z.string().meta({ description: 'The HTTP servers IP address' }),
    title: z.string().meta({ description: 'The document title' }),
    url: z.string().meta({ description: 'The page URL' }),
  })
  .meta({ ref: 'BrowserBotResponse' })

export type BrowserBotResponse = z.infer<typeof BrowserBotResponseSchema>

export const ConvertResponseSchema = z
  .object({
    'from-type': z.string().meta({ description: 'The type of the value being converted from' }),
    'from-value': z.string().meta({ description: 'The value being converted from' }),
    result: z.string().meta({ description: 'The result of the conversion in string format' }),
    'result-float': z
      .number()
      .meta({ description: 'The result of the conversion as a floating-point number' }),
    'to-type': z.string().meta({ description: 'The type being converted to' }),
    valid: z
      .boolean()
      .meta({ description: 'True if the conversion was successful and produced a valid result' }),
  })
  .meta({ ref: 'ConvertResponse' })

export type ConvertResponse = z.infer<typeof ConvertResponseSchema>

export const EmailValidateResponseSchema = z
  .object({
    domain: z.string().meta({ description: 'The email domain' }),
    'domain-error': z
      .boolean()
      .meta({
        description: 'True if this address has a domain error (e.g. no valid mail server records)',
      }),
    email: z
      .string()
      .meta({
        description:
          'The email address. If you have used the fix-typos option then this will be the fixed address',
      }),
    'is-disposable': z
      .boolean()
      .meta({
        description:
          'True if this address is a disposable, temporary or darknet related email address',
      }),
    'is-freemail': z.boolean().meta({ description: 'True if this address is a free-mail address' }),
    'is-personal': z
      .boolean()
      .meta({
        description:
          'True if this address belongs to a person. False if this is a role based address, e.g. admin@, help@, office@, etc.',
      }),
    provider: z.string().meta({ description: 'The email service provider domain' }),
    'syntax-error': z.boolean().meta({ description: 'True if this address has a syntax error' }),
    'typos-fixed': z.boolean().meta({ description: 'True if typos have been fixed' }),
    valid: z.boolean().meta({ description: 'Is this a valid email' }),
  })
  .meta({ ref: 'EmailValidateResponse' })

export type EmailValidateResponse = z.infer<typeof EmailValidateResponseSchema>

export const EmailVerifyResponseSchema = z
  .object({
    domain: z.string().meta({ description: 'The email domain' }),
    'domain-error': z
      .boolean()
      .meta({
        description: 'True if this address has a domain error (e.g. no valid mail server records)',
      }),
    email: z
      .string()
      .meta({
        description:
          'The email address. If you have used the fix-typos option then this will be the fixed address',
      }),
    'is-catch-all': z
      .boolean()
      .meta({
        description:
          'True if this email domain has a catch-all policy (it will accept mail for any username)',
      }),
    'is-deferred': z
      .boolean()
      .meta({
        description:
          'True if the mail server responded with a temporary failure (either a 4xx response code or unresponsive server). You can retry this address later, we recommend waiting at least 15 minutes before retrying',
      }),
    'is-disposable': z
      .boolean()
      .meta({
        description:
          'True if this address is a disposable, temporary or darknet related email address',
      }),
    'is-freemail': z.boolean().meta({ description: 'True if this address is a free-mail address' }),
    'is-personal': z
      .boolean()
      .meta({
        description:
          'True if this address is for a person. False if this is a role based address, e.g. admin@, help@, office@, etc.',
      }),
    provider: z.string().meta({ description: 'The email service provider domain' }),
    'smtp-response': z
      .string()
      .meta({ description: 'The raw SMTP response message received during verification' }),
    'smtp-status': z
      .string()
      .meta({
        description:
          'The SMTP verification status for the address: <br> <ul> <li>ok - SMTP verification was successful, this is a real address that can receive mail</li> <li>invalid - this is not a valid email address (has either a domain or syntax error)</li> <li>absent - this address is not registered with the email service provider</li> <li>unresponsive - the mail server(s) for this address timed-out or refused to open an SMTP connection</li> <li>unknown - sorry, we could not reliably determine the real status of this address (this address may or may not exist)</li> </ul>',
      }),
    'syntax-error': z.boolean().meta({ description: 'True if this address has a syntax error' }),
    'typos-fixed': z.boolean().meta({ description: 'True if typos have been fixed' }),
    valid: z
      .boolean()
      .meta({ description: 'Is this a valid email address (syntax and domain is valid)' }),
    verified: z
      .boolean()
      .meta({
        description:
          'True if this address has passed SMTP verification. Check the smtp-status and smtp-response fields for specific verification details',
      }),
  })
  .meta({ ref: 'EmailVerifyResponse' })

export type EmailVerifyResponse = z.infer<typeof EmailVerifyResponseSchema>

export const TimezoneSchema = z
  .object({
    abbr: z.string().meta({ description: 'The time zone abbreviation', examples: ['EDT'] }),
    date: z
      .string()
      .meta({
        description: "The current date at the time zone (ISO 8601 format 'YYYY-MM-DD')",
        examples: ['2021-01-01'],
      }),
    id: z
      .string()
      .meta({
        description: 'The time zone ID as per the IANA time zone database (tzdata)',
        examples: ['America/New_York'],
      }),
    name: z
      .string()
      .meta({ description: 'The full time zone name', examples: ['Eastern Daylight Time'] }),
    offset: z
      .string()
      .meta({ description: "The UTC offset for the time zone (ISO 8601 format '±hh:mm')" }),
    time: z
      .string()
      .meta({
        description: "The current time at the time zone (ISO 8601 format 'hh:mm:ss.sss')",
        examples: ['12:30:00.00'],
      }),
  })
  .meta({ description: 'Map containing timezone details' })
  .meta({ ref: 'Timezone' })

export type Timezone = z.infer<typeof TimezoneSchema>

export const LocationSchema = z
  .object({
    address: z.string().meta({ description: 'The complete address using comma-separated values' }),
    'address-components': z
      .record(z.string(), z.string())
      .meta({
        description: 'The components which make up the address such as road, city, state, etc',
      }),
    city: z.string().meta({ description: 'The city of the location' }),
    country: z.string().meta({ description: 'The country of the location' }),
    'country-code': z
      .string()
      .meta({ description: 'The ISO 2-letter country code of the location' }),
    'country-code3': z
      .string()
      .meta({ description: 'The ISO 3-letter country code of the location' }),
    'currency-code': z
      .string()
      .meta({ description: 'ISO 4217 currency code associated with the country' }),
    latitude: z.number().meta({ description: 'The location latitude' }),
    'location-tags': z
      .array(z.string())
      .meta({
        description:
          'Array of strings containing any location tags associated with the address. Tags are additional pieces of metadata about a specific location, there are thousands of different tags. Some examples of tags: shop, office, cafe, bank, pub',
      }),
    'location-type': z
      .string()
      .meta({
        description:
          'The detected location type ordered roughly from most to least precise, possible values are: <br> <ul> <li>address - indicates a precise street address</li> <li>street - accurate to the street level but may not point to the exact location of the house/building number</li> <li>city - accurate to the city level, this includes villages, towns, suburbs, etc</li> <li>postal-code - indicates a postal code area (no house or street information present)</li> <li>railway - location is part of a rail network such as a station or railway track</li> <li>natural - indicates a natural feature, for example a mountain peak or a waterway</li> <li>island - location is an island or archipelago</li> <li>administrative - indicates an administrative boundary such as a country, state or province</li> </ul>',
      }),
    longitude: z.number().meta({ description: 'The location longitude' }),
    'postal-address': z
      .string()
      .meta({
        description:
          'The formatted address using local standards suitable for printing on an envelope',
      }),
    'postal-code': z.string().meta({ description: 'The postal code for the location' }),
    'region-code': z.string().meta({ description: 'The ISO 3166-2 region code for the location' }),
    state: z.string().meta({ description: 'The state of the location' }),
    timezone: z
      .record(z.string(), TimezoneSchema)
      .meta({ description: 'Map containing timezone details for the location' }),
  })
  .meta({ ref: 'Location' })

export type Location = z.infer<typeof LocationSchema>

export const GeocodeAddressResponseSchema = z
  .object({
    found: z.int32().meta({ description: 'The number of possible matching locations found' }),
    locations: z.array(LocationSchema).meta({ description: 'Array of matching location objects' }),
  })
  .meta({ ref: 'GeocodeAddressResponse' })

export type GeocodeAddressResponse = z.infer<typeof GeocodeAddressResponseSchema>

export const GeocodeReverseResponseSchema = z
  .object({
    address: z.string().meta({ description: 'The complete address using comma-separated values' }),
    'address-components': z
      .record(z.string(), z.string())
      .meta({
        description: 'The components which make up the address such as road, city, state, etc',
      }),
    city: z.string().meta({ description: 'The city of the location' }),
    country: z.string().meta({ description: 'The country of the location' }),
    'country-code': z
      .string()
      .meta({ description: 'The ISO 2-letter country code of the location' }),
    'country-code3': z
      .string()
      .meta({ description: 'The ISO 3-letter country code of the location' }),
    'currency-code': z
      .string()
      .meta({ description: 'ISO 4217 currency code associated with the country' }),
    found: z.boolean().meta({ description: 'True if these coordinates map to a real location' }),
    latitude: z.number().meta({ description: 'The location latitude' }),
    'location-tags': z
      .array(z.string())
      .meta({
        description:
          'Array of strings containing any location tags associated with the address. Tags are additional pieces of metadata about a specific location, there are thousands of different tags. Some examples of tags: shop, office, cafe, bank, pub',
      }),
    'location-type': z
      .string()
      .meta({
        description:
          'The detected location type ordered roughly from most to least precise, possible values are: <br> <ul> <li>address - indicates a precise street address</li> <li>street - accurate to the street level but may not point to the exact location of the house/building number</li> <li>city - accurate to the city level, this includes villages, towns, suburbs, etc</li> <li>postal-code - indicates a postal code area (no house or street information present)</li> <li>railway - location is part of a rail network such as a station or railway track</li> <li>natural - indicates a natural feature, for example a mountain peak or a waterway</li> <li>island - location is an island or archipelago</li> <li>administrative - indicates an administrative boundary such as a country, state or province</li> </ul>',
      }),
    longitude: z.number().meta({ description: 'The location longitude' }),
    'postal-address': z
      .string()
      .meta({
        description:
          'The formatted address using local standards suitable for printing on an envelope',
      }),
    'postal-code': z.string().meta({ description: 'The postal code for the location' }),
    'region-code': z.string().meta({ description: 'The ISO 3166-2 region code for the location' }),
    state: z.string().meta({ description: 'The state of the location' }),
    timezone: z
      .record(z.string(), TimezoneSchema)
      .meta({ description: 'Map containing timezone details for the location' }),
  })
  .meta({ ref: 'GeocodeReverseResponse' })

export type GeocodeReverseResponse = z.infer<typeof GeocodeReverseResponseSchema>

export const HLRLookupResponseSchema = z
  .object({
    country: z.string().meta({ description: 'The phone number country' }),
    'country-code': z
      .string()
      .meta({ description: 'The number location as an ISO 2-letter country code' }),
    'country-code3': z
      .string()
      .meta({ description: 'The number location as an ISO 3-letter country code' }),
    'currency-code': z
      .string()
      .meta({ description: 'ISO 4217 currency code associated with the country' }),
    'current-network': z.string().meta({ description: 'The currently used network/carrier name' }),
    'hlr-status': z
      .string()
      .meta({
        description:
          'The HLR lookup status, possible values are: <br> <ul> <li>ok - the HLR lookup was successful and the device is connected</li> <li>absent - the number was once registered but the device has been switched off or out of network range for some time</li> <li>unknown - the number is not known by the mobile network</li> <li>invalid - the number is not a valid mobile MSISDN number</li> <li>fixed-line - the number is a registered fixed-line not mobile</li> <li>voip - the number has been detected as a VOIP line</li> <li>failed - the HLR lookup has failed, we could not determine the real status of this number</li> </ul>',
      }),
    'hlr-valid': z
      .boolean()
      .meta({
        description:
          'Was the HLR lookup successful. If true then this is a working and registered cell-phone or mobile device (SMS and phone calls will be delivered)',
      }),
    imsi: z
      .string()
      .meta({ description: 'The mobile IMSI number (International Mobile Subscriber Identity)' }),
    'international-calling-code': z
      .string()
      .meta({ description: 'The international calling code' }),
    'international-number': z
      .string()
      .meta({ description: 'The number represented in full international format' }),
    'is-mobile': z
      .boolean()
      .meta({
        description:
          'True if this is a mobile number (only true with 100% certainty, if the number type is unknown this value will be false)',
      }),
    'is-ported': z
      .boolean()
      .meta({ description: 'Has this number been ported to another network' }),
    'is-roaming': z
      .boolean()
      .meta({ description: 'Is this number currently roaming from its origin country' }),
    'local-number': z
      .string()
      .meta({ description: 'The number represented in local dialing format' }),
    location: z
      .string()
      .meta({
        description:
          'The number location. Could be a city, region or country depending on the type of number',
      }),
    mcc: z.string().meta({ description: 'The mobile MCC number (Mobile Country Code)' }),
    mnc: z.string().meta({ description: 'The mobile MNC number (Mobile Network Code)' }),
    msc: z.string().meta({ description: 'The mobile MSC number (Mobile Switching Center)' }),
    msin: z
      .string()
      .meta({ description: 'The mobile MSIN number (Mobile Subscription Identification Number)' }),
    'number-type': z
      .string()
      .meta({
        description:
          'The number type, possible values are: <br> <ul> <li>mobile</li> <li>fixed-line</li> <li>premium-rate</li> <li>toll-free</li> <li>voip</li> <li>unknown</li> </ul>',
      }),
    'number-valid': z.boolean().meta({ description: 'True if this a valid phone number' }),
    'origin-network': z.string().meta({ description: 'The origin network/carrier name' }),
    'ported-network': z
      .string()
      .meta({
        description: 'The ported to network/carrier name (only set if the number has been ported)',
      }),
    'roaming-country-code': z
      .string()
      .meta({
        description:
          'If the number is currently roaming, the ISO 2-letter country code of the roaming in country',
      }),
  })
  .meta({ ref: 'HLRLookupResponse' })

export type HLRLookupResponse = z.infer<typeof HLRLookupResponseSchema>

export const HostReputationResponseSchema = z
  .object({
    host: z.string().meta({ description: 'The IP address or host name' }),
    'is-listed': z.boolean().meta({ description: 'Is this host blacklisted' }),
    'list-count': z.int32().meta({ description: 'The number of DNSBLs the host is listed on' }),
    lists: z
      .array(BlacklistSchema)
      .meta({ description: 'Array of objects for each DNSBL checked' }),
  })
  .meta({ ref: 'HostReputationResponse' })

export type HostReputationResponse = z.infer<typeof HostReputationResponseSchema>

export const IPBlocklistResponseSchema = z
  .object({
    blocklists: z
      .array(z.string())
      .meta({
        description:
          'An array of strings indicating which blocklist categories this IP is listed on',
      }),
    cidr: z
      .string()
      .meta({ description: 'The CIDR address for this listing (only set if the IP is listed)' }),
    ip: z.string().meta({ description: 'The IP address' }),
    'is-bot': z
      .boolean()
      .meta({
        description:
          'IP is hosting a malicious bot or is part of a botnet. This is a broad category which includes brute-force crackers',
      }),
    'is-dshield': z
      .boolean()
      .meta({
        description: 'IP has been flagged as a significant attack source by DShield (dshield.org)',
      }),
    'is-exploit-bot': z
      .boolean()
      .meta({
        description: 'IP is hosting an exploit finding bot or is running exploit scanning software',
      }),
    'is-hijacked': z
      .boolean()
      .meta({
        description:
          'IP is part of a hijacked netblock or a netblock controlled by a criminal organization',
      }),
    'is-listed': z.boolean().meta({ description: 'Is this IP on a blocklist' }),
    'is-malware': z
      .boolean()
      .meta({ description: 'IP is involved in distributing or is running malware' }),
    'is-proxy': z
      .boolean()
      .meta({
        description: 'IP has been detected as an anonymous web proxy or anonymous HTTP proxy',
      }),
    'is-spam-bot': z
      .boolean()
      .meta({
        description:
          'IP address is hosting a spam bot, comment spamming or any other spamming type software',
      }),
    'is-spider': z
      .boolean()
      .meta({ description: 'IP is running a hostile web spider / web crawler' }),
    'is-spyware': z
      .boolean()
      .meta({ description: 'IP is involved in distributing or is running spyware' }),
    'is-tor': z
      .boolean()
      .meta({ description: 'IP is a Tor node or running a Tor related service' }),
    'is-vpn': z
      .boolean()
      .meta({
        description:
          "IP belongs to a public VPN provider (only set if the 'vpn-lookup' option is enabled)",
      }),
    'last-seen': z
      .int32()
      .meta({
        description:
          'The unix time when this IP was last seen on any blocklist. IPs are automatically removed after 7 days therefor this value will never be older than 7 days',
      }),
    'list-count': z.int32().meta({ description: 'The number of blocklists the IP is listed on' }),
    sensors: z
      .array(BlocklistSensorSchema)
      .meta({
        description:
          'An array of objects containing details on which specific sensors detected the IP',
      }),
  })
  .meta({ ref: 'IPBlocklistResponse' })

export type IPBlocklistResponse = z.infer<typeof IPBlocklistResponseSchema>

export const IPInfoResponseSchema = z
  .object({
    city: z.string().meta({ description: 'Name of the city (if detectable)' }),
    'continent-code': z.string().meta({ description: 'ISO 2-letter continent code' }),
    country: z.string().meta({ description: 'Full country name' }),
    'country-code': z.string().meta({ description: 'ISO 2-letter country code' }),
    'country-code3': z.string().meta({ description: 'ISO 3-letter country code' }),
    'currency-code': z
      .string()
      .meta({ description: 'ISO 4217 currency code associated with the country' }),
    'host-domain': z
      .string()
      .meta({ description: 'The IPs host domain (only set if reverse-lookup has been used)' }),
    hostname: z
      .string()
      .meta({ description: 'The IPs full hostname (only set if reverse-lookup has been used)' }),
    ip: z.string().meta({ description: 'The IP address' }),
    'is-bogon': z
      .boolean()
      .meta({
        description:
          'True if this is a bogon IP address such as a private network, local network or reserved address',
      }),
    'is-v4-mapped': z
      .boolean()
      .meta({
        description:
          'True if this is a <a href="https://en.wikipedia.org/wiki/IPv6#IPv4-mapped_IPv6_addresses">IPv4 mapped IPv6 address</a>',
      }),
    'is-v6': z.boolean().meta({ description: 'True if this is a IPv6 address. False if IPv4' }),
    latitude: z.number().meta({ description: 'Location latitude' }),
    longitude: z.number().meta({ description: 'Location longitude' }),
    region: z.string().meta({ description: 'Name of the region (if detectable)' }),
    'region-code': z.string().meta({ description: 'ISO 3166-2 region code (if detectable)' }),
    timezone: z
      .record(z.string(), TimezoneSchema)
      .meta({ description: 'Map containing timezone details for the location' }),
    valid: z.boolean().meta({ description: 'True if this is a valid IPv4 or IPv6 address' }),
  })
  .meta({ ref: 'IPInfoResponse' })

export type IPInfoResponse = z.infer<typeof IPInfoResponseSchema>

export const IPProbeResponseSchema = z
  .object({
    'as-age': z
      .int32()
      .meta({
        description: 'The age of the autonomous system (AS) in number of years since registration',
      }),
    'as-cidr': z.string().meta({ description: 'The autonomous system (AS) CIDR range' }),
    'as-country-code': z
      .string()
      .meta({ description: 'The autonomous system (AS) ISO 2-letter country code' }),
    'as-country-code3': z
      .string()
      .meta({ description: 'The autonomous system (AS) ISO 3-letter country code' }),
    'as-description': z
      .string()
      .meta({ description: 'The autonomous system (AS) description / company name' }),
    'as-domains': z
      .array(z.string())
      .meta({ description: 'Array of all the domains associated with the autonomous system (AS)' }),
    asn: z.string().meta({ description: 'The autonomous system (AS) number' }),
    city: z.string().meta({ description: 'Full city name (if detectable)' }),
    'continent-code': z.string().meta({ description: 'ISO 2-letter continent code' }),
    country: z.string().meta({ description: 'Full country name' }),
    'country-code': z.string().meta({ description: 'ISO 2-letter country code' }),
    'country-code3': z.string().meta({ description: 'ISO 3-letter country code' }),
    'currency-code': z
      .string()
      .meta({ description: 'ISO 4217 currency code associated with the country' }),
    'host-domain': z.string().meta({ description: 'The IPs host domain' }),
    hostname: z.string().meta({ description: 'The IPs full hostname (PTR)' }),
    ip: z.string().meta({ description: 'The IP address' }),
    'is-bogon': z
      .boolean()
      .meta({
        description:
          'True if this is a bogon IP address such as a private network, local network or reserved address',
      }),
    'is-hosting': z
      .boolean()
      .meta({
        description:
          'True if this IP belongs to a hosting company. Note that this can still be true even if the provider type is VPN/proxy, this occurs in the case that the IP is detected as both types',
      }),
    'is-isp': z
      .boolean()
      .meta({
        description:
          'True if this IP belongs to an internet service provider. Note that this can still be true even if the provider type is VPN/proxy, this occurs in the case that the IP is detected as both types',
      }),
    'is-proxy': z.boolean().meta({ description: 'True if this IP ia a proxy' }),
    'is-v4-mapped': z
      .boolean()
      .meta({
        description:
          'True if this is a <a href="https://en.wikipedia.org/wiki/IPv6#IPv4-mapped_IPv6_addresses">IPv4 mapped IPv6 address</a>',
      }),
    'is-v6': z.boolean().meta({ description: 'True if this is a IPv6 address. False if IPv4' }),
    'is-vpn': z.boolean().meta({ description: 'True if this IP ia a VPN' }),
    'provider-description': z
      .string()
      .meta({
        description: 'A description of the provider (usually extracted from the providers website)',
      }),
    'provider-domain': z.string().meta({ description: 'The domain name of the provider' }),
    'provider-type': z
      .string()
      .meta({
        description:
          'The detected provider type, possible values are: <br> <ul> <li>isp - IP belongs to an internet service provider. This includes both mobile, home and business internet providers</li> <li>hosting - IP belongs to a hosting company. This includes website hosting, cloud computing platforms and colocation facilities</li> <li>vpn - IP belongs to a VPN provider</li> <li>proxy - IP belongs to a proxy service. This includes HTTP/SOCKS proxies and browser based proxies</li> <li>university - IP belongs to a university/college/campus</li> <li>government - IP belongs to a government department. This includes military facilities</li> <li>commercial - IP belongs to a commercial entity such as a corporate headquarters or company office</li> <li>unknown - could not identify the provider type</li> </ul>',
      }),
    'provider-website': z.string().meta({ description: 'The website URL for the provider' }),
    region: z.string().meta({ description: 'Full region name (if detectable)' }),
    'region-code': z.string().meta({ description: 'ISO 3166-2 region code (if detectable)' }),
    valid: z.boolean().meta({ description: 'True if this is a valid IPv4 or IPv6 address' }),
    'vpn-domain': z
      .string()
      .meta({
        description:
          'The domain of the VPN provider (may be empty if the VPN domain is not detectable)',
      }),
  })
  .meta({ ref: 'IPProbeResponse' })

export type IPProbeResponse = z.infer<typeof IPProbeResponseSchema>

export const PhonePlaybackResponseSchema = z
  .object({
    calling: z.boolean().meta({ description: 'True if the call is being made now' }),
    'number-valid': z.boolean().meta({ description: 'True if this a valid phone number' }),
  })
  .meta({ ref: 'PhonePlaybackResponse' })

export type PhonePlaybackResponse = z.infer<typeof PhonePlaybackResponseSchema>

export const PhoneValidateResponseSchema = z
  .object({
    country: z.string().meta({ description: 'The phone number country' }),
    'country-code': z
      .string()
      .meta({ description: 'The phone number country as an ISO 2-letter country code' }),
    'country-code3': z
      .string()
      .meta({ description: 'The phone number country as an ISO 3-letter country code' }),
    'currency-code': z
      .string()
      .meta({ description: 'ISO 4217 currency code associated with the country' }),
    'international-calling-code': z
      .string()
      .meta({ description: 'The international calling code' }),
    'international-number': z
      .string()
      .meta({ description: 'The number represented in full international format (E.164)' }),
    'is-mobile': z
      .boolean()
      .meta({
        description:
          'True if this is a mobile number. If the number type is unknown this value will be false',
      }),
    'local-number': z
      .string()
      .meta({ description: 'The number represented in local dialing format' }),
    location: z
      .string()
      .meta({
        description:
          'The phone number location. Could be the city, region or country depending on the type of number',
      }),
    'prefix-network': z
      .string()
      .meta({
        description:
          'The network/carrier who owns the prefix (this only works for some countries, use HLR lookup for global network detection)',
      }),
    type: z
      .string()
      .meta({
        description:
          'The number type based on the number prefix. <br>Possible values are: <br> <ul> <li>mobile</li> <li>fixed-line</li> <li>premium-rate</li> <li>toll-free</li> <li>voip</li> <li>unknown (use HLR lookup)</li> </ul>',
      }),
    valid: z.boolean().meta({ description: 'Is this a valid phone number' }),
  })
  .meta({ ref: 'PhoneValidateResponse' })

export type PhoneValidateResponse = z.infer<typeof PhoneValidateResponseSchema>

export const PhoneVerifyResponseSchema = z
  .object({
    calling: z.boolean().meta({ description: 'True if the call is being made now' }),
    'number-valid': z.boolean().meta({ description: 'True if this a valid phone number' }),
    'security-code': z
      .string()
      .meta({
        description:
          'The security code generated, you can save this code to perform your own verification or you can use the <a href="https://www.neutrinoapi.com/api/verify-security-code/">Verify Security Code API</a>',
      }),
  })
  .meta({ ref: 'PhoneVerifyResponse' })

export type PhoneVerifyResponse = z.infer<typeof PhoneVerifyResponseSchema>

export const SMSVerifyResponseSchema = z
  .object({
    'number-valid': z.boolean().meta({ description: 'True if this a valid phone number' }),
    'security-code': z
      .string()
      .meta({
        description:
          'The security code generated, you can save this code to perform your own verification or you can use the <a href="https://www.neutrinoapi.com/api/verify-security-code/">Verify Security Code API</a>',
      }),
    sent: z.boolean().meta({ description: 'True if the SMS has been sent' }),
  })
  .meta({ ref: 'SMSVerifyResponse' })

export type SMSVerifyResponse = z.infer<typeof SMSVerifyResponseSchema>

export const UALookupResponseSchema = z
  .object({
    'browser-engine': z
      .string()
      .meta({
        description: 'If the client is a web browser which underlying browser engine does it use',
      }),
    'browser-release': z
      .string()
      .meta({
        description: 'If the client is a web browser which year was this browser version released',
      }),
    'device-brand': z.string().meta({ description: 'The device brand / manufacturer' }),
    'device-height-px': z.number().meta({ description: "The device display height in CSS 'px'" }),
    'device-model': z.string().meta({ description: 'The device model' }),
    'device-model-code': z.string().meta({ description: 'The device model code' }),
    'device-pixel-ratio': z
      .number()
      .meta({
        description:
          'The device display pixel ratio (the ratio of the resolution in physical pixels to the resolution in CSS pixels)',
      }),
    'device-ppi': z.number().meta({ description: 'The device display PPI (pixels per inch)' }),
    'device-price': z.number().meta({ description: 'The average device price on release in USD' }),
    'device-release': z
      .string()
      .meta({ description: 'The year when this device model was released' }),
    'device-resolution': z
      .string()
      .meta({ description: 'The device display resolution in physical pixels (e.g. 720x1280)' }),
    'device-width-px': z.number().meta({ description: "The device display width in CSS 'px'" }),
    'is-mobile': z
      .boolean()
      .meta({ description: 'Is this a mobile device (e.g. a phone or tablet)' }),
    'is-webview': z.boolean().meta({ description: 'Is this a WebView / embedded software client' }),
    name: z.string().meta({ description: 'The client software name' }),
    os: z.string().meta({ description: 'The full operating system name' }),
    'os-family': z
      .string()
      .meta({
        description:
          'The operating system family. The major OS families are: Android, Windows, macOS, iOS, Linux',
      }),
    'os-version': z.string().meta({ description: 'The operating system full version' }),
    'os-version-major': z.string().meta({ description: 'The operating system major version' }),
    type: z
      .string()
      .meta({
        description:
          'The user agent type, possible values are: <br> <ul> <li>desktop</li> <li>phone</li> <li>tablet</li> <li>wearable</li> <li>tv</li> <li>console</li> <li>email</li> <li>library</li> <li>robot</li> <li>unknown</li> </ul>',
      }),
    ua: z.string().meta({ description: 'The user agent string' }),
    version: z.string().meta({ description: 'The client software full version' }),
    'version-major': z.string().meta({ description: 'The client software major version' }),
  })
  .meta({ ref: 'UALookupResponse' })

export type UALookupResponse = z.infer<typeof UALookupResponseSchema>

export const URLInfoResponseSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          "The actual content this URL responded with. Only set if the 'fetch-content' option was used",
      }),
    'content-encoding': z.string().meta({ description: 'The encoding format the URL uses' }),
    'content-size': z.int32().meta({ description: 'The size of the URL content in bytes' }),
    'content-type': z.string().meta({ description: 'The content-type this URL serves' }),
    'http-ok': z
      .boolean()
      .meta({ description: 'True if this URL responded with an HTTP OK (200) status' }),
    'http-redirect': z
      .boolean()
      .meta({ description: 'True if this URL responded with an HTTP redirect' }),
    'http-status': z
      .int32()
      .meta({
        description:
          'The HTTP status code this URL responded with. An HTTP status of 0 indicates a network level issue',
      }),
    'http-status-message': z
      .int32()
      .meta({ description: 'The HTTP status message assoicated with the status code' }),
    'is-error': z
      .boolean()
      .meta({
        description:
          'True if an error occurred while loading the URL. This includes network errors, TLS errors and timeouts',
      }),
    'is-timeout': z
      .boolean()
      .meta({
        description:
          "True if a timeout occurred while loading the URL. You can set the timeout with the request parameter 'timeout'",
      }),
    'language-code': z
      .string()
      .meta({
        description:
          'The ISO 2-letter language code of the page. Extracted from either the HTML document or via HTTP headers',
      }),
    'load-time': z
      .number()
      .meta({ description: 'The time taken to load the URL content in seconds' }),
    query: z
      .record(z.string(), z.string())
      .meta({ description: 'A key-value map of the URL query paramaters' }),
    real: z.boolean().meta({ description: 'Is this URL actually serving real content' }),
    'server-city': z
      .string()
      .meta({ description: 'The servers IP geo-location: full city name (if detectable)' }),
    'server-country': z
      .string()
      .meta({ description: 'The servers IP geo-location: full country name' }),
    'server-country-code': z
      .string()
      .meta({ description: 'The servers IP geo-location: ISO 2-letter country code' }),
    'server-hostname': z.string().meta({ description: 'The servers hostname (PTR record)' }),
    'server-ip': z.string().meta({ description: 'The IP address of the server hosting this URL' }),
    'server-name': z
      .string()
      .meta({ description: 'The name of the server software hosting this URL' }),
    'server-region': z
      .string()
      .meta({ description: 'The servers IP geo-location: full region name (if detectable)' }),
    title: z.string().meta({ description: 'The document title' }),
    url: z
      .string()
      .meta({
        description:
          'The fully qualified URL. This may be different to the URL requested if http-redirect is true',
      }),
    'url-path': z.string().meta({ description: 'The URL path' }),
    'url-port': z.int32().meta({ description: 'The URL port' }),
    'url-protocol': z.string().meta({ description: 'The URL protocol, usually http or https' }),
    valid: z.boolean().meta({ description: 'Is this a valid well-formed URL' }),
  })
  .meta({ ref: 'URLInfoResponse' })

export type URLInfoResponse = z.infer<typeof URLInfoResponseSchema>

export const VerifySecurityCodeResponseSchema = z
  .object({ verified: z.boolean().meta({ description: 'True if the code is valid' }) })
  .meta({ ref: 'VerifySecurityCodeResponse' })

export type VerifySecurityCodeResponse = z.infer<typeof VerifySecurityCodeResponseSchema>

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
