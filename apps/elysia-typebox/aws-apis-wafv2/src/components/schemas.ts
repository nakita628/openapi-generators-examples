import { t } from 'elysia'

export const AssociateWebACLResponseSchema = t.Object({})

export const ResourceArnSchema = t.String({ pattern: '.*\\S.*', minLength: 20, maxLength: 2048 })

export const AssociateWebACLRequestSchema = t.Object(
  {
    WebACLArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
  },
  { title: 'AssociateWebACLRequest' },
)

export const WAFInternalErrorExceptionSchema = t.Unknown()

export const WAFInvalidParameterExceptionSchema = t.Unknown()

export const WAFNonexistentItemExceptionSchema = t.Unknown()

export const WAFUnavailableEntityExceptionSchema = t.Unknown()

export const WAFInvalidOperationExceptionSchema = t.Unknown()

export const ConsumedCapacitySchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const CheckCapacityResponseSchema = t.Object({
  Capacity: t.Optional(t.Intersect([ConsumedCapacitySchema, t.Unknown()])),
})

export const ScopeSchema = t.UnionEnum(['CLOUDFRONT', 'REGIONAL'], { default: undefined })

export const EntityNameSchema = t.String({ pattern: '^[\\w\\-]+$', minLength: 1, maxLength: 128 })

export const RulePrioritySchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const SearchStringSchema = t.String()

export const FieldToMatchDataSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 64 })

export const SingleHeaderSchema = t.Object(
  { Name: t.Intersect([FieldToMatchDataSchema, t.Unknown()]) },
  {
    description:
      '<p>Inspect one of the headers in the web request, identified by name, for example, <code>User-Agent</code> or <code>Referer</code>. The name isn\'t case sensitive.</p> <p>You can filter and inspect all headers with the <code>FieldToMatch</code> setting <code>Headers</code>.</p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>Example JSON: <code>"SingleHeader": { "Name": "haystack" }</code> </p>',
  },
)

export const SingleQueryArgumentSchema = t.Object(
  { Name: t.Intersect([FieldToMatchDataSchema, t.Unknown()]) },
  {
    description:
      '<p>Inspect one query argument in the web request, identified by name, for example <i>UserName</i> or <i>SalesRegion</i>. The name isn\'t case sensitive. </p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>Example JSON: <code>"SingleQueryArgument": { "Name": "myArgument" }</code> </p>',
  },
)

export const AllQueryArgumentsSchema = t.Object(
  {},
  {
    description:
      '<p>Inspect all query arguments of the web request. </p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"AllQueryArguments": {}</code> </p>',
  },
)

export const UriPathSchema = t.Object(
  {},
  {
    description:
      '<p>Inspect the path component of the URI of the web request. This is the part of the web request that identifies a resource. For example, <code>/images/daily-ad.jpg</code>.</p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"UriPath": {}</code> </p>',
  },
)

export const QueryStringSchema = t.Object(
  {},
  {
    description:
      '<p>Inspect the query string of the web request. This is the part of a URL that appears after a <code>?</code> character, if any.</p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"QueryString": {}</code> </p>',
  },
)

export const OversizeHandlingSchema = t.UnionEnum(['CONTINUE', 'MATCH', 'NO_MATCH'], {
  default: undefined,
})

export const BodySchema = t.Object(
  { OversizeHandling: t.Optional(t.Intersect([OversizeHandlingSchema, t.Unknown()])) },
  {
    description:
      '<p>Inspect the body of the web request. The body immediately follows the request headers.</p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p>',
  },
)

export const MethodSchema = t.Object(
  {},
  {
    description:
      '<p>Inspect the HTTP method of the web request. The method indicates the type of operation that the request is asking the origin to perform. </p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"Method": {}</code> </p>',
  },
)

export const AllSchema = t.Object(
  {},
  {
    description:
      '<p>Inspect all of the elements that WAF has parsed and extracted from the web request component that you\'ve identified in your <a>FieldToMatch</a> specifications. </p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"All": {}</code> </p>',
  },
)

export const JsonPointerPathSchema = t.String({
  pattern: '([/])|([/](([^~])|(~[01]))+)',
  minLength: 1,
  maxLength: 512,
})

export const JsonPointerPathsSchema = t.Array(JsonPointerPathSchema, { minItems: 1 })

export const JsonMatchPatternSchema = t.Object(
  {
    All: t.Optional(t.Intersect([AllSchema, t.Unknown()])),
    IncludedPaths: t.Optional(t.Intersect([JsonPointerPathsSchema, t.Unknown()])),
  },
  {
    description:
      'The patterns to look for in the JSON body. WAF inspects the results of these pattern matches against the rule inspection criteria. This is used with the <a>FieldToMatch</a> option <code>JsonBody</code>. ',
  },
)

export const JsonMatchScopeSchema = t.UnionEnum(['ALL', 'KEY', 'VALUE'], { default: undefined })

export const BodyParsingFallbackBehaviorSchema = t.UnionEnum(
  ['MATCH', 'NO_MATCH', 'EVALUATE_AS_STRING'],
  { default: undefined },
)

export const JsonBodySchema = t.Object(
  {
    MatchPattern: t.Intersect([JsonMatchPatternSchema, t.Unknown()]),
    MatchScope: t.Intersect([JsonMatchScopeSchema, t.Unknown()]),
    InvalidFallbackBehavior: t.Optional(
      t.Intersect([BodyParsingFallbackBehaviorSchema, t.Unknown()]),
    ),
    OversizeHandling: t.Optional(t.Intersect([OversizeHandlingSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Inspect the body of the web request as JSON. The body immediately follows the request headers. </p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>Use the specifications in this object to indicate which parts of the JSON body to inspect using the rule\'s inspection criteria. WAF inspects only the parts of the JSON that result from the matches that you indicate. </p> <p>Example JSON: <code>"JsonBody": { "MatchPattern": { "All": {} }, "MatchScope": "ALL" }</code> </p>',
  },
)

export const HeaderNamesSchema = t.Array(FieldToMatchDataSchema, { minItems: 1, maxItems: 199 })

export const HeaderMatchPatternSchema = t.Object(
  {
    All: t.Optional(t.Intersect([AllSchema, t.Unknown()])),
    IncludedHeaders: t.Optional(t.Intersect([HeaderNamesSchema, t.Unknown()])),
    ExcludedHeaders: t.Optional(t.Intersect([HeaderNamesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The filter to use to identify the subset of headers to inspect in a web request. </p> <p>You must specify exactly one setting: either <code>All</code>, <code>IncludedHeaders</code>, or <code>ExcludedHeaders</code>.</p> <p>Example JSON: <code>"MatchPattern": { "ExcludedHeaders": {"KeyToExclude1", "KeyToExclude2"} }</code> </p>',
  },
)

export const MapMatchScopeSchema = t.UnionEnum(['ALL', 'KEY', 'VALUE'], { default: undefined })

export const HeadersSchema = t.Object(
  {
    MatchPattern: t.Intersect([HeaderMatchPatternSchema, t.Unknown()]),
    MatchScope: t.Intersect([MapMatchScopeSchema, t.Unknown()]),
    OversizeHandling: t.Intersect([OversizeHandlingSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Inspect all headers in the web request. You can specify the parts of the headers to inspect and you can narrow the set of headers to inspect by including or excluding specific keys.</p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>If you want to inspect just the value of a single header, use the <code>SingleHeader</code> <code>FieldToMatch</code> setting instead.</p> <p>Example JSON: <code>"Headers": { "MatchPattern": { "All": {} }, "MatchScope": "KEY", "OversizeHandling": "MATCH" }</code> </p>',
  },
)

export const SingleCookieNameSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 60 })

export const CookieNamesSchema = t.Array(SingleCookieNameSchema, { minItems: 1, maxItems: 199 })

export const CookieMatchPatternSchema = t.Object(
  {
    All: t.Optional(t.Intersect([AllSchema, t.Unknown()])),
    IncludedCookies: t.Optional(t.Intersect([CookieNamesSchema, t.Unknown()])),
    ExcludedCookies: t.Optional(t.Intersect([CookieNamesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The filter to use to identify the subset of cookies to inspect in a web request. </p> <p>You must specify exactly one setting: either <code>All</code>, <code>IncludedCookies</code>, or <code>ExcludedCookies</code>.</p> <p>Example JSON: <code>"MatchPattern": { "IncludedCookies": {"KeyToInclude1", "KeyToInclude2", "KeyToInclude3"} }</code> </p>',
  },
)

export const CookiesSchema = t.Object(
  {
    MatchPattern: t.Intersect([CookieMatchPatternSchema, t.Unknown()]),
    MatchScope: t.Intersect([MapMatchScopeSchema, t.Unknown()]),
    OversizeHandling: t.Intersect([OversizeHandlingSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Inspect the cookies in the web request. You can specify the parts of the cookies to inspect and you can narrow the set of cookies to inspect by including or excluding specific keys.</p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>Example JSON: <code>"Cookies": { "MatchPattern": { "All": {} }, "MatchScope": "KEY", "OversizeHandling": "MATCH" }</code> </p>',
  },
)

export const FieldToMatchSchema = t.Object(
  {
    SingleHeader: t.Optional(t.Intersect([SingleHeaderSchema, t.Unknown()])),
    SingleQueryArgument: t.Optional(t.Intersect([SingleQueryArgumentSchema, t.Unknown()])),
    AllQueryArguments: t.Optional(t.Intersect([AllQueryArgumentsSchema, t.Unknown()])),
    UriPath: t.Optional(t.Intersect([UriPathSchema, t.Unknown()])),
    QueryString: t.Optional(t.Intersect([QueryStringSchema, t.Unknown()])),
    Body: t.Optional(t.Intersect([BodySchema, t.Unknown()])),
    Method: t.Optional(t.Intersect([MethodSchema, t.Unknown()])),
    JsonBody: t.Optional(t.Intersect([JsonBodySchema, t.Unknown()])),
    Headers: t.Optional(t.Intersect([HeadersSchema, t.Unknown()])),
    Cookies: t.Optional(t.Intersect([CookiesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The part of the web request that you want WAF to inspect. Include the single <code>FieldToMatch</code> type that you want to inspect, with additional specifications as needed, according to the type. You specify a single request component in <code>FieldToMatch</code> for each rule statement that requires it. To inspect more than one component of the web request, create a separate rule statement for each component.</p> <p>Example JSON for a <code>QueryString</code> field to match: </p> <p> <code> "FieldToMatch": { "QueryString": {} }</code> </p> <p>Example JSON for a <code>Method</code> field to match specification:</p> <p> <code> "FieldToMatch": { "Method": { "Name": "DELETE" } }</code> </p>',
  },
)

export const TextTransformationPrioritySchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const TextTransformationTypeSchema = t.UnionEnum(
  [
    'NONE',
    'COMPRESS_WHITE_SPACE',
    'HTML_ENTITY_DECODE',
    'LOWERCASE',
    'CMD_LINE',
    'URL_DECODE',
    'BASE64_DECODE',
    'HEX_DECODE',
    'MD5',
    'REPLACE_COMMENTS',
    'ESCAPE_SEQ_DECODE',
    'SQL_HEX_DECODE',
    'CSS_DECODE',
    'JS_DECODE',
    'NORMALIZE_PATH',
    'NORMALIZE_PATH_WIN',
    'REMOVE_NULLS',
    'REPLACE_NULLS',
    'BASE64_DECODE_EXT',
    'URL_DECODE_UNI',
    'UTF8_TO_UNICODE',
  ],
  { default: undefined },
)

export const TextTransformationSchema = t.Object(
  {
    Priority: t.Intersect([TextTransformationPrioritySchema, t.Unknown()]),
    Type: t.Intersect([TextTransformationTypeSchema, t.Unknown()]),
  },
  {
    description:
      'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. ',
  },
)

export const TextTransformationsSchema = t.Array(TextTransformationSchema, { minItems: 1 })

export const PositionalConstraintSchema = t.UnionEnum(
  ['EXACTLY', 'STARTS_WITH', 'ENDS_WITH', 'CONTAINS', 'CONTAINS_WORD'],
  { default: undefined },
)

export const ByteMatchStatementSchema = t.Object(
  {
    SearchString: t.Intersect([SearchStringSchema, t.Unknown()]),
    FieldToMatch: t.Intersect([FieldToMatchSchema, t.Unknown()]),
    TextTransformations: t.Intersect([TextTransformationsSchema, t.Unknown()]),
    PositionalConstraint: t.Intersect([PositionalConstraintSchema, t.Unknown()]),
  },
  {
    description:
      'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
  },
)

export const SensitivityLevelSchema = t.UnionEnum(['LOW', 'HIGH'], { default: undefined })

export const SqliMatchStatementSchema = t.Object(
  {
    FieldToMatch: t.Intersect([FieldToMatchSchema, t.Unknown()]),
    TextTransformations: t.Intersect([TextTransformationsSchema, t.Unknown()]),
    SensitivityLevel: t.Optional(t.Intersect([SensitivityLevelSchema, t.Unknown()])),
  },
  {
    description:
      'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
  },
)

export const XssMatchStatementSchema = t.Object(
  {
    FieldToMatch: t.Intersect([FieldToMatchSchema, t.Unknown()]),
    TextTransformations: t.Intersect([TextTransformationsSchema, t.Unknown()]),
  },
  {
    description:
      'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
  },
)

export const ComparisonOperatorSchema = t.UnionEnum(['EQ', 'NE', 'LE', 'LT', 'GE', 'GT'], {
  default: undefined,
})

export const SizeSchema = t.Integer({ minimum: 0, maximum: 21474836480 })

export const SizeConstraintStatementSchema = t.Object(
  {
    FieldToMatch: t.Intersect([FieldToMatchSchema, t.Unknown()]),
    ComparisonOperator: t.Intersect([ComparisonOperatorSchema, t.Unknown()]),
    Size: t.Intersect([SizeSchema, t.Unknown()]),
    TextTransformations: t.Intersect([TextTransformationsSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
  },
)

export const CountryCodeSchema = t.UnionEnum(
  [
    'AF',
    'AX',
    'AL',
    'DZ',
    'AS',
    'AD',
    'AO',
    'AI',
    'AQ',
    'AG',
    'AR',
    'AM',
    'AW',
    'AU',
    'AT',
    'AZ',
    'BS',
    'BH',
    'BD',
    'BB',
    'BY',
    'BE',
    'BZ',
    'BJ',
    'BM',
    'BT',
    'BO',
    'BQ',
    'BA',
    'BW',
    'BV',
    'BR',
    'IO',
    'BN',
    'BG',
    'BF',
    'BI',
    'KH',
    'CM',
    'CA',
    'CV',
    'KY',
    'CF',
    'TD',
    'CL',
    'CN',
    'CX',
    'CC',
    'CO',
    'KM',
    'CG',
    'CD',
    'CK',
    'CR',
    'CI',
    'HR',
    'CU',
    'CW',
    'CY',
    'CZ',
    'DK',
    'DJ',
    'DM',
    'DO',
    'EC',
    'EG',
    'SV',
    'GQ',
    'ER',
    'EE',
    'ET',
    'FK',
    'FO',
    'FJ',
    'FI',
    'FR',
    'GF',
    'PF',
    'TF',
    'GA',
    'GM',
    'GE',
    'DE',
    'GH',
    'GI',
    'GR',
    'GL',
    'GD',
    'GP',
    'GU',
    'GT',
    'GG',
    'GN',
    'GW',
    'GY',
    'HT',
    'HM',
    'VA',
    'HN',
    'HK',
    'HU',
    'IS',
    'IN',
    'ID',
    'IR',
    'IQ',
    'IE',
    'IM',
    'IL',
    'IT',
    'JM',
    'JP',
    'JE',
    'JO',
    'KZ',
    'KE',
    'KI',
    'KP',
    'KR',
    'KW',
    'KG',
    'LA',
    'LV',
    'LB',
    'LS',
    'LR',
    'LY',
    'LI',
    'LT',
    'LU',
    'MO',
    'MK',
    'MG',
    'MW',
    'MY',
    'MV',
    'ML',
    'MT',
    'MH',
    'MQ',
    'MR',
    'MU',
    'YT',
    'MX',
    'FM',
    'MD',
    'MC',
    'MN',
    'ME',
    'MS',
    'MA',
    'MZ',
    'MM',
    'NA',
    'NR',
    'NP',
    'NL',
    'NC',
    'NZ',
    'NI',
    'NE',
    'NG',
    'NU',
    'NF',
    'MP',
    'NO',
    'OM',
    'PK',
    'PW',
    'PS',
    'PA',
    'PG',
    'PY',
    'PE',
    'PH',
    'PN',
    'PL',
    'PT',
    'PR',
    'QA',
    'RE',
    'RO',
    'RU',
    'RW',
    'BL',
    'SH',
    'KN',
    'LC',
    'MF',
    'PM',
    'VC',
    'WS',
    'SM',
    'ST',
    'SA',
    'SN',
    'RS',
    'SC',
    'SL',
    'SG',
    'SX',
    'SK',
    'SI',
    'SB',
    'SO',
    'ZA',
    'GS',
    'SS',
    'ES',
    'LK',
    'SD',
    'SR',
    'SJ',
    'SZ',
    'SE',
    'CH',
    'SY',
    'TW',
    'TJ',
    'TZ',
    'TH',
    'TL',
    'TG',
    'TK',
    'TO',
    'TT',
    'TN',
    'TR',
    'TM',
    'TC',
    'TV',
    'UG',
    'UA',
    'AE',
    'GB',
    'US',
    'UM',
    'UY',
    'UZ',
    'VU',
    'VE',
    'VN',
    'VG',
    'VI',
    'WF',
    'EH',
    'YE',
    'ZM',
    'ZW',
    'XK',
  ],
  { default: undefined },
)

export const CountryCodesSchema = t.Array(CountryCodeSchema, { minItems: 1 })

export const ForwardedIPHeaderNameSchema = t.String({
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 255,
})

export const FallbackBehaviorSchema = t.UnionEnum(['MATCH', 'NO_MATCH'], { default: undefined })

export const ForwardedIPConfigSchema = t.Object(
  {
    HeaderName: t.Intersect([ForwardedIPHeaderNameSchema, t.Unknown()]),
    FallbackBehavior: t.Intersect([FallbackBehaviorSchema, t.Unknown()]),
  },
  {
    description:
      "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This configuration is used for <a>GeoMatchStatement</a> and <a>RateBasedStatement</a>. For <a>IPSetReferenceStatement</a>, use <a>IPSetForwardedIPConfig</a> instead. </p> <p>WAF only evaluates the first IP address found in the specified HTTP header. </p>",
  },
)

export const GeoMatchStatementSchema = t.Object(
  {
    CountryCodes: t.Optional(t.Intersect([CountryCodesSchema, t.Unknown()])),
    ForwardedIPConfig: t.Optional(t.Intersect([ForwardedIPConfigSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
  },
)

export const ExcludedRuleSchema = t.Object(
  { Name: t.Intersect([EntityNameSchema, t.Unknown()]) },
  {
    description:
      '<p>Specifies a single rule in a rule group whose action you want to override to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
  },
)

export const ExcludedRulesSchema = t.Array(ExcludedRuleSchema, { maxItems: 100 })

export const ResponseStatusCodeSchema = t.Integer({ minimum: 200, maximum: 599 })

export const CustomHTTPHeaderNameSchema = t.String({
  pattern: '^[a-zA-Z0-9._$-]+$',
  minLength: 1,
  maxLength: 64,
})

export const CustomHTTPHeaderValueSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 255 })

export const CustomHTTPHeaderSchema = t.Object(
  {
    Name: t.Intersect([CustomHTTPHeaderNameSchema, t.Unknown()]),
    Value: t.Intersect([CustomHTTPHeaderValueSchema, t.Unknown()]),
  },
  {
    description:
      'A custom header for custom request and response handling. This is used in <a>CustomResponse</a> and <a>CustomRequestHandling</a>.',
  },
)

export const CustomHTTPHeadersSchema = t.Array(CustomHTTPHeaderSchema, { minItems: 1 })

export const CustomResponseSchema = t.Object(
  {
    ResponseCode: t.Intersect([ResponseStatusCodeSchema, t.Unknown()]),
    CustomResponseBodyKey: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    ResponseHeaders: t.Optional(t.Intersect([CustomHTTPHeadersSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A custom response to send to the client. You can define a custom response for rule actions and default web ACL actions that are set to <a>BlockAction</a>. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
  },
)

export const BlockActionSchema = t.Object(
  { CustomResponse: t.Optional(t.Intersect([CustomResponseSchema, t.Unknown()])) },
  {
    description:
      '<p>Specifies that WAF should block the request and optionally defines additional custom handling for the response to the web request.</p> <p>This is used in the context of other settings, for example to specify values for <a>RuleAction</a> and web ACL <a>DefaultAction</a>. </p>',
  },
)

export const CustomRequestHandlingSchema = t.Object(
  { InsertHeaders: t.Intersect([CustomHTTPHeadersSchema, t.Unknown()]) },
  {
    description:
      '<p>Custom request handling behavior that inserts custom headers into a web request. You can add custom request handling for WAF to use when the rule action doesn\'t block the request. For example, <code>CaptchaAction</code> for requests with valid t okens, and <code>AllowAction</code>. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
  },
)

export const AllowActionSchema = t.Object(
  { CustomRequestHandling: t.Optional(t.Intersect([CustomRequestHandlingSchema, t.Unknown()])) },
  {
    description:
      '<p>Specifies that WAF should allow the request and optionally defines additional custom handling for the request.</p> <p>This is used in the context of other settings, for example to specify values for <a>RuleAction</a> and web ACL <a>DefaultAction</a>. </p>',
  },
)

export const CountActionSchema = t.Object(
  { CustomRequestHandling: t.Optional(t.Intersect([CustomRequestHandlingSchema, t.Unknown()])) },
  {
    description:
      '<p>Specifies that WAF should count the request. Optionally defines additional custom handling for the request.</p> <p>This is used in the context of other settings, for example to specify values for <a>RuleAction</a> and web ACL <a>DefaultAction</a>. </p>',
  },
)

export const CaptchaActionSchema = t.Object(
  { CustomRequestHandling: t.Optional(t.Intersect([CustomRequestHandlingSchema, t.Unknown()])) },
  {
    description:
      "<p>Specifies that WAF should run a <code>CAPTCHA</code> check against the request: </p> <ul> <li> <p>If the request includes a valid, unexpired <code>CAPTCHA</code> token, WAF applies any custom request handling and labels that you've configured and then allows the web request inspection to proceed to the next rule, similar to a <code>CountAction</code>. </p> </li> <li> <p>If the request doesn't include a valid, unexpired token, WAF discontinues the web ACL evaluation of the request and blocks it from going to its intended destination.</p> <p>WAF generates a response that it sends back to the client, which includes the following: </p> <ul> <li> <p>The header <code>x-amzn-waf-action</code> with a value of <code>captcha</code>. </p> </li> <li> <p>The HTTP status code <code>405 Method Not Allowed</code>. </p> </li> <li> <p>If the request contains an <code>Accept</code> header with a value of <code>text/html</code>, the response includes a <code>CAPTCHA</code> JavaScript page interstitial. </p> </li> </ul> </li> </ul> <p>You can configure the expiration time in the <code>CaptchaConfig</code> <code>ImmunityTimeProperty</code> setting at the rule and web ACL level. The rule setting overrides the web ACL setting. </p> <p>This action option is available for rules. It isn't available for web ACL default actions. </p>",
  },
)

export const ChallengeActionSchema = t.Object(
  { CustomRequestHandling: t.Optional(t.Intersect([CustomRequestHandlingSchema, t.Unknown()])) },
  {
    description:
      "<p>Specifies that WAF should run a <code>Challenge</code> check against the request to verify that the request is coming from a legitimate client session: </p> <ul> <li> <p>If the request includes a valid, unexpired challenge token, WAF applies any custom request handling and labels that you've configured and then allows the web request inspection to proceed to the next rule, similar to a <code>CountAction</code>. </p> </li> <li> <p>If the request doesn't include a valid, unexpired challenge token, WAF discontinues the web ACL evaluation of the request and blocks it from going to its intended destination.</p> <p>WAF then generates a challenge response that it sends back to the client, which includes the following: </p> <ul> <li> <p>The header <code>x-amzn-waf-action</code> with a value of <code>challenge</code>. </p> </li> <li> <p>The HTTP status code <code>202 Request Accepted</code>. </p> </li> <li> <p>If the request contains an <code>Accept</code> header with a value of <code>text/html</code>, the response includes a JavaScript page interstitial with a challenge script. </p> </li> </ul> <p>Challenges run silent browser interrogations in the background, and don't generally affect the end user experience. </p> <p>A challenge enforces token acquisition using an interstitial JavaScript challenge that inspects the client session for legitimate behavior. The challenge blocks bots or at least increases the cost of operating sophisticated bots. </p> <p>After the client session successfully responds to the challenge, it receives a new token from WAF, which the challenge script uses to resubmit the original request. </p> </li> </ul> <p>You can configure the expiration time in the <code>ChallengeConfig</code> <code>ImmunityTimeProperty</code> setting at the rule and web ACL level. The rule setting overrides the web ACL setting. </p> <p>This action option is available for rules. It isn't available for web ACL default actions. </p>",
  },
)

export const RuleActionSchema = t.Object(
  {
    Block: t.Optional(t.Intersect([BlockActionSchema, t.Unknown()])),
    Allow: t.Optional(t.Intersect([AllowActionSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([CountActionSchema, t.Unknown()])),
    Captcha: t.Optional(t.Intersect([CaptchaActionSchema, t.Unknown()])),
    Challenge: t.Optional(t.Intersect([ChallengeActionSchema, t.Unknown()])),
  },
  {
    description:
      "The action that WAF should take on a web request when it matches a rule's statement. Settings at the web ACL level can override the rule action setting. ",
  },
)

export const RuleActionOverrideSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    ActionToUse: t.Intersect([RuleActionSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Action setting to use in the place of a rule action that is configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
  },
)

export const RuleActionOverridesSchema = t.Array(RuleActionOverrideSchema, {
  minItems: 1,
  maxItems: 100,
})

export const RuleGroupReferenceStatementSchema = t.Object(
  {
    ARN: t.Intersect([ResourceArnSchema, t.Unknown()]),
    ExcludedRules: t.Optional(t.Intersect([ExcludedRulesSchema, t.Unknown()])),
    RuleActionOverrides: t.Optional(t.Intersect([RuleActionOverridesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
  },
)

export const ForwardedIPPositionSchema = t.UnionEnum(['FIRST', 'LAST', 'ANY'], {
  default: undefined,
})

export const IPSetForwardedIPConfigSchema = t.Object(
  {
    HeaderName: t.Intersect([ForwardedIPHeaderNameSchema, t.Unknown()]),
    FallbackBehavior: t.Intersect([FallbackBehaviorSchema, t.Unknown()]),
    Position: t.Intersect([ForwardedIPPositionSchema, t.Unknown()]),
  },
  {
    description:
      "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This configuration is used only for <a>IPSetReferenceStatement</a>. For <a>GeoMatchStatement</a> and <a>RateBasedStatement</a>, use <a>ForwardedIPConfig</a> instead. </p>",
  },
)

export const IPSetReferenceStatementSchema = t.Object(
  {
    ARN: t.Intersect([ResourceArnSchema, t.Unknown()]),
    IPSetForwardedIPConfig: t.Optional(t.Intersect([IPSetForwardedIPConfigSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
  },
)

export const RegexPatternSetReferenceStatementSchema = t.Object(
  {
    ARN: t.Intersect([ResourceArnSchema, t.Unknown()]),
    FieldToMatch: t.Intersect([FieldToMatchSchema, t.Unknown()]),
    TextTransformations: t.Intersect([TextTransformationsSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
  },
)

export const RateLimitSchema = t.Integer({ minimum: 100, maximum: 2000000000 })

export const RateBasedStatementAggregateKeyTypeSchema = t.UnionEnum(['IP', 'FORWARDED_IP'], {
  default: undefined,
})

export const VendorNameSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 })

export const VersionKeyStringSchema = t.String({
  pattern: '^[\\w#:\\.\\-/]+$',
  minLength: 1,
  maxLength: 64,
})

export const LoginPathStringSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 256 })

export const PayloadTypeSchema = t.UnionEnum(['JSON', 'FORM_ENCODED'], { default: undefined })

export const FieldIdentifierSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 512 })

export const UsernameFieldSchema = t.Object(
  { Identifier: t.Intersect([FieldIdentifierSchema, t.Unknown()]) },
  {
    description:
      'Details about your login page username field for request inspection, used in the <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code> configuration.',
  },
)

export const PasswordFieldSchema = t.Object(
  { Identifier: t.Intersect([FieldIdentifierSchema, t.Unknown()]) },
  {
    description:
      'Details about your login page password field for request inspection, used in the <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code> configuration.',
  },
)

export const InspectionLevelSchema = t.UnionEnum(['COMMON', 'TARGETED'], { default: undefined })

export const AWSManagedRulesBotControlRuleSetSchema = t.Object(
  { InspectionLevel: t.Intersect([InspectionLevelSchema, t.Unknown()]) },
  {
    description:
      'Details for your use of the Bot Control managed rule group, <code>AWSManagedRulesBotControlRuleSet</code>. This configuration is used in <code>ManagedRuleGroupConfig</code>. ',
  },
)

export const StringSchema = t.String()

export const RequestInspectionSchema = t.Object(
  {
    PayloadType: t.Intersect([PayloadTypeSchema, t.Unknown()]),
    UsernameField: t.Intersect([UsernameFieldSchema, t.Unknown()]),
    PasswordField: t.Intersect([PasswordFieldSchema, t.Unknown()]),
  },
  {
    description:
      '<p>The criteria for inspecting login requests, used by the ATP rule group to validate credentials usage. </p> <p>This is part of the <code>AWSManagedRulesATPRuleSet</code> configuration in <code>ManagedRuleGroupConfig</code>.</p> <p>In these settings, you specify how your application accepts login attempts by providing the request payload type and the names of the fields within the request body where the username and password are provided. </p>',
  },
)

export const SuccessCodeSchema = t.Integer({ minimum: 0, maximum: 999 })

export const ResponseInspectionStatusCodeSuccessCodesSchema = t.Array(SuccessCodeSchema, {
  minItems: 1,
  maxItems: 10,
})

export const FailureCodeSchema = t.Integer({ minimum: 0, maximum: 999 })

export const ResponseInspectionStatusCodeFailureCodesSchema = t.Array(FailureCodeSchema, {
  minItems: 1,
  maxItems: 10,
})

export const ResponseInspectionStatusCodeSchema = t.Object(
  {
    SuccessCodes: t.Intersect([ResponseInspectionStatusCodeSuccessCodesSchema, t.Unknown()]),
    FailureCodes: t.Intersect([ResponseInspectionStatusCodeFailureCodesSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Configures inspection of the response status code. This is part of the <code>ResponseInspection</code> configuration for <code>AWSManagedRulesATPRuleSet</code>. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
  },
)

export const ResponseInspectionHeaderNameSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 200,
})

export const SuccessValueSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 100 })

export const ResponseInspectionHeaderSuccessValuesSchema = t.Array(SuccessValueSchema, {
  minItems: 1,
  maxItems: 3,
})

export const FailureValueSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 100 })

export const ResponseInspectionHeaderFailureValuesSchema = t.Array(FailureValueSchema, {
  minItems: 1,
  maxItems: 3,
})

export const ResponseInspectionHeaderSchema = t.Object(
  {
    Name: t.Intersect([ResponseInspectionHeaderNameSchema, t.Unknown()]),
    SuccessValues: t.Intersect([ResponseInspectionHeaderSuccessValuesSchema, t.Unknown()]),
    FailureValues: t.Intersect([ResponseInspectionHeaderFailureValuesSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Configures inspection of the response header. This is part of the <code>ResponseInspection</code> configuration for <code>AWSManagedRulesATPRuleSet</code>. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
  },
)

export const ResponseInspectionBodyContainsSuccessStringsSchema = t.Array(SuccessValueSchema, {
  minItems: 1,
  maxItems: 5,
})

export const ResponseInspectionBodyContainsFailureStringsSchema = t.Array(FailureValueSchema, {
  minItems: 1,
  maxItems: 5,
})

export const ResponseInspectionBodyContainsSchema = t.Object(
  {
    SuccessStrings: t.Intersect([ResponseInspectionBodyContainsSuccessStringsSchema, t.Unknown()]),
    FailureStrings: t.Intersect([ResponseInspectionBodyContainsFailureStringsSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Configures inspection of the response body. WAF can inspect the first 65,536 bytes (64 KB) of the response body. This is part of the <code>ResponseInspection</code> configuration for <code>AWSManagedRulesATPRuleSet</code>. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
  },
)

export const ResponseInspectionJsonSuccessValuesSchema = t.Array(SuccessValueSchema, {
  minItems: 1,
  maxItems: 5,
})

export const ResponseInspectionJsonFailureValuesSchema = t.Array(FailureValueSchema, {
  minItems: 1,
  maxItems: 5,
})

export const ResponseInspectionJsonSchema = t.Object(
  {
    Identifier: t.Intersect([FieldIdentifierSchema, t.Unknown()]),
    SuccessValues: t.Intersect([ResponseInspectionJsonSuccessValuesSchema, t.Unknown()]),
    FailureValues: t.Intersect([ResponseInspectionJsonFailureValuesSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Configures inspection of the response JSON. WAF can inspect the first 65,536 bytes (64 KB) of the response JSON. This is part of the <code>ResponseInspection</code> configuration for <code>AWSManagedRulesATPRuleSet</code>. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
  },
)

export const ResponseInspectionSchema = t.Object(
  {
    StatusCode: t.Optional(t.Intersect([ResponseInspectionStatusCodeSchema, t.Unknown()])),
    Header: t.Optional(t.Intersect([ResponseInspectionHeaderSchema, t.Unknown()])),
    BodyContains: t.Optional(t.Intersect([ResponseInspectionBodyContainsSchema, t.Unknown()])),
    Json: t.Optional(t.Intersect([ResponseInspectionJsonSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The criteria for inspecting responses to login requests, used by the ATP rule group to track login failure rates. </p> <p>The ATP rule group evaluates the responses that your protected resources send back to client login attempts, keeping count of successful and failed attempts from each IP address and client session. Using this information, the rule group labels and mitigates requests from client sessions and IP addresses that submit too many failed login attempts in a short amount of time. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note> <p>This is part of the <code>AWSManagedRulesATPRuleSet</code> configuration in <code>ManagedRuleGroupConfig</code>.</p> <p>Enable login response inspection by configuring exactly one component of the response to inspect. You can't configure more than one. If you don't configure any of the response inspection options, response inspection is disabled. </p>",
  },
)

export const AWSManagedRulesATPRuleSetSchema = t.Object(
  {
    LoginPath: t.Intersect([StringSchema, t.Unknown()]),
    RequestInspection: t.Optional(t.Intersect([RequestInspectionSchema, t.Unknown()])),
    ResponseInspection: t.Optional(t.Intersect([ResponseInspectionSchema, t.Unknown()])),
  },
  {
    description:
      'Details for your use of the account takeover prevention managed rule group, <code>AWSManagedRulesATPRuleSet</code>. This configuration is used in <code>ManagedRuleGroupConfig</code>. ',
  },
)

export const ManagedRuleGroupConfigSchema = t.Object(
  {
    LoginPath: t.Optional(t.Intersect([LoginPathStringSchema, t.Unknown()])),
    PayloadType: t.Optional(t.Intersect([PayloadTypeSchema, t.Unknown()])),
    UsernameField: t.Optional(t.Intersect([UsernameFieldSchema, t.Unknown()])),
    PasswordField: t.Optional(t.Intersect([PasswordFieldSchema, t.Unknown()])),
    AWSManagedRulesBotControlRuleSet: t.Optional(
      t.Intersect([AWSManagedRulesBotControlRuleSetSchema, t.Unknown()]),
    ),
    AWSManagedRulesATPRuleSet: t.Optional(
      t.Intersect([AWSManagedRulesATPRuleSetSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>",
  },
)

export const ManagedRuleGroupConfigsSchema = t.Array(ManagedRuleGroupConfigSchema)

export const LabelMatchScopeSchema = t.UnionEnum(['LABEL', 'NAMESPACE'], { default: undefined })

export const LabelMatchKeySchema = t.String({
  pattern: '^[0-9A-Za-z_\\-:]+$',
  minLength: 1,
  maxLength: 1024,
})

export const LabelMatchStatementSchema = t.Object(
  {
    Scope: t.Intersect([LabelMatchScopeSchema, t.Unknown()]),
    Key: t.Intersect([LabelMatchKeySchema, t.Unknown()]),
  },
  {
    description:
      '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
  },
)

export const RegexPatternStringSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 512 })

export const RegexMatchStatementSchema = t.Object(
  {
    RegexString: t.Intersect([RegexPatternStringSchema, t.Unknown()]),
    FieldToMatch: t.Intersect([FieldToMatchSchema, t.Unknown()]),
    TextTransformations: t.Intersect([TextTransformationsSchema, t.Unknown()]),
  },
  {
    description:
      'A rule statement used to search web request components for a match against a single regular expression. ',
  },
)

const ManagedRuleGroupStatementModule = t.Module({
  ManagedRuleGroupStatement: t.Object(
    {
      VendorName: t.Intersect([VendorNameSchema, t.Unknown()]),
      Name: t.Intersect([EntityNameSchema, t.Unknown()]),
      Version: t.Optional(t.Intersect([VersionKeyStringSchema, t.Unknown()])),
      ExcludedRules: t.Optional(t.Intersect([ExcludedRulesSchema, t.Unknown()])),
      ScopeDownStatement: t.Optional(t.Intersect([t.Ref('Statement'), t.Unknown()])),
      ManagedRuleGroupConfigs: t.Optional(
        t.Intersect([ManagedRuleGroupConfigsSchema, t.Unknown()]),
      ),
      RuleActionOverrides: t.Optional(t.Intersect([RuleActionOverridesSchema, t.Unknown()])),
    },
    {
      description:
        '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
    },
  ),
  NotStatement: t.Object(
    { Statement: t.Intersect([t.Ref('Statement'), t.Unknown()]) },
    {
      description:
        'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
    },
  ),
  OrStatement: t.Object(
    { Statements: t.Intersect([t.Ref('Statements'), t.Unknown()]) },
    {
      description:
        'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
    },
  ),
  Statements: t.Array(t.Ref('Statement')),
  AndStatement: t.Object(
    { Statements: t.Intersect([t.Ref('Statements'), t.Unknown()]) },
    {
      description:
        'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
    },
  ),
  RateBasedStatement: t.Object(
    {
      Limit: t.Intersect([RateLimitSchema, t.Unknown()]),
      AggregateKeyType: t.Intersect([RateBasedStatementAggregateKeyTypeSchema, t.Unknown()]),
      ScopeDownStatement: t.Optional(t.Intersect([t.Ref('Statement'), t.Unknown()])),
      ForwardedIPConfig: t.Optional(t.Intersect([ForwardedIPConfigSchema, t.Unknown()])),
    },
    {
      description:
        '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
    },
  ),
  Statement: t.Object(
    {
      ByteMatchStatement: t.Optional(t.Intersect([ByteMatchStatementSchema, t.Unknown()])),
      SqliMatchStatement: t.Optional(t.Intersect([SqliMatchStatementSchema, t.Unknown()])),
      XssMatchStatement: t.Optional(t.Intersect([XssMatchStatementSchema, t.Unknown()])),
      SizeConstraintStatement: t.Optional(
        t.Intersect([SizeConstraintStatementSchema, t.Unknown()]),
      ),
      GeoMatchStatement: t.Optional(t.Intersect([GeoMatchStatementSchema, t.Unknown()])),
      RuleGroupReferenceStatement: t.Optional(
        t.Intersect([RuleGroupReferenceStatementSchema, t.Unknown()]),
      ),
      IPSetReferenceStatement: t.Optional(
        t.Intersect([IPSetReferenceStatementSchema, t.Unknown()]),
      ),
      RegexPatternSetReferenceStatement: t.Optional(
        t.Intersect([RegexPatternSetReferenceStatementSchema, t.Unknown()]),
      ),
      RateBasedStatement: t.Optional(t.Intersect([t.Ref('RateBasedStatement'), t.Unknown()])),
      AndStatement: t.Optional(t.Intersect([t.Ref('AndStatement'), t.Unknown()])),
      OrStatement: t.Optional(t.Intersect([t.Ref('OrStatement'), t.Unknown()])),
      NotStatement: t.Optional(t.Intersect([t.Ref('NotStatement'), t.Unknown()])),
      ManagedRuleGroupStatement: t.Optional(
        t.Intersect([t.Ref('ManagedRuleGroupStatement'), t.Unknown()]),
      ),
      LabelMatchStatement: t.Optional(t.Intersect([LabelMatchStatementSchema, t.Unknown()])),
      RegexMatchStatement: t.Optional(t.Intersect([RegexMatchStatementSchema, t.Unknown()])),
    },
    {
      description:
        '<p>The processing guidance for a <a>Rule</a>, used by WAF to determine whether a web request matches the rule. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>',
    },
  ),
})

export const ManagedRuleGroupStatementSchema = ManagedRuleGroupStatementModule.Import(
  'ManagedRuleGroupStatement',
)

export const NotStatementSchema = ManagedRuleGroupStatementModule.Import('NotStatement')

export const OrStatementSchema = ManagedRuleGroupStatementModule.Import('OrStatement')

export const StatementsSchema = ManagedRuleGroupStatementModule.Import('Statements')

export const AndStatementSchema = ManagedRuleGroupStatementModule.Import('AndStatement')

export const RateBasedStatementSchema = ManagedRuleGroupStatementModule.Import('RateBasedStatement')

export const StatementSchema = ManagedRuleGroupStatementModule.Import('Statement')

export const NoneActionSchema = t.Object(
  {},
  {
    description:
      '<p>Specifies that WAF should do nothing. This is used for the <code>OverrideAction</code> setting on a <a>Rule</a> when the rule uses a rule group reference statement. </p> <p>This is used in the context of other settings, for example to specify values for <a>RuleAction</a> and web ACL <a>DefaultAction</a>. </p> <p>JSON specification: <code>"None": {}</code> </p>',
  },
)

export const OverrideActionSchema = t.Object(
  {
    Count: t.Optional(t.Intersect([CountActionSchema, t.Unknown()])),
    None: t.Optional(t.Intersect([NoneActionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The action to use in the place of the action that results from the rule group evaluation. Set the override action to none to leave the result of the rule group alone. Set it to count to override the result to count only. </p> <p>You can only use this for rule statements that reference a rule group, like <code>RuleGroupReferenceStatement</code> and <code>ManagedRuleGroupStatement</code>. </p> <note> <p>This option is usually set to none. It does not affect how the rules in the rule group are evaluated. If you want the rules in the rule group to only count matches, do not use this and instead use the rule action override option, with <code>Count</code> action, in your rule group reference statement settings. </p> </note>',
  },
)

export const LabelNameSchema = t.String({
  pattern: '^[0-9A-Za-z_\\-:]+$',
  minLength: 1,
  maxLength: 1024,
})

export const LabelSchema = t.Object(
  { Name: t.Intersect([LabelNameSchema, t.Unknown()]) },
  {
    description:
      'A single label container. This is used as an element of a label array in multiple contexts, for example, in <code>RuleLabels</code> inside a <a>Rule</a> and in <code>Labels</code> inside a <a>SampledHTTPRequest</a>. ',
  },
)

export const LabelsSchema = t.Array(LabelSchema)

export const BooleanSchema = t.Boolean()

export const MetricNameSchema = t.String({
  pattern: '^[\\w#:\\.\\-/]+$',
  minLength: 1,
  maxLength: 255,
})

export const VisibilityConfigSchema = t.Object(
  {
    SampledRequestsEnabled: t.Intersect([BooleanSchema, t.Unknown()]),
    CloudWatchMetricsEnabled: t.Intersect([BooleanSchema, t.Unknown()]),
    MetricName: t.Intersect([MetricNameSchema, t.Unknown()]),
  },
  {
    description:
      'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
  },
)

export const TimeWindowSecondSchema = t.Integer({ minimum: 60, maximum: 259200 })

export const ImmunityTimePropertySchema = t.Object(
  { ImmunityTime: t.Intersect([TimeWindowSecondSchema, t.Unknown()]) },
  {
    description:
      'Used for CAPTCHA and challenge token settings. Determines how long a <code>CAPTCHA</code> or challenge timestamp remains valid after WAF updates it for a successful <code>CAPTCHA</code> or challenge response. ',
  },
)

export const CaptchaConfigSchema = t.Object(
  { ImmunityTimeProperty: t.Optional(t.Intersect([ImmunityTimePropertySchema, t.Unknown()])) },
  {
    description:
      'Specifies how WAF should handle <code>CAPTCHA</code> evaluations. This is available at the web ACL level and in each rule. ',
  },
)

export const ChallengeConfigSchema = t.Object(
  { ImmunityTimeProperty: t.Optional(t.Intersect([ImmunityTimePropertySchema, t.Unknown()])) },
  {
    description:
      'Specifies how WAF should handle <code>Challenge</code> evaluations. This is available at the web ACL level and in each rule. ',
  },
)

export const RuleSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Priority: t.Intersect([RulePrioritySchema, t.Unknown()]),
    Statement: t.Intersect([StatementSchema, t.Unknown()]),
    Action: t.Optional(t.Intersect([RuleActionSchema, t.Unknown()])),
    OverrideAction: t.Optional(t.Intersect([OverrideActionSchema, t.Unknown()])),
    RuleLabels: t.Optional(t.Intersect([LabelsSchema, t.Unknown()])),
    VisibilityConfig: t.Intersect([VisibilityConfigSchema, t.Unknown()]),
    CaptchaConfig: t.Optional(t.Intersect([CaptchaConfigSchema, t.Unknown()])),
    ChallengeConfig: t.Optional(t.Intersect([ChallengeConfigSchema, t.Unknown()])),
  },
  {
    description:
      'A single rule, which you can use in a <a>WebACL</a> or <a>RuleGroup</a> to identify web requests that you want to allow, block, or count. Each rule includes one top-level <a>Statement</a> that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
  },
)

export const RulesSchema = t.Array(RuleSchema)

export const CheckCapacityRequestSchema = t.Object(
  {
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    Rules: t.Intersect([RulesSchema, t.Unknown()]),
  },
  { title: 'CheckCapacityRequest' },
)

export const WAFLimitsExceededExceptionSchema = t.Unknown()

export const WAFInvalidResourceExceptionSchema = t.Unknown()

export const WAFSubscriptionNotFoundExceptionSchema = t.Unknown()

export const WAFExpiredManagedRuleGroupVersionExceptionSchema = t.Unknown()

export const APIKeySchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 2048 })

export const CreateAPIKeyResponseSchema = t.Object({
  APIKey: t.Optional(t.Intersect([APIKeySchema, t.Unknown()])),
})

export const TokenDomainSchema = t.String({
  pattern: '^[\\w\\.\\-/]+$',
  minLength: 1,
  maxLength: 253,
})

export const APIKeyTokenDomainsSchema = t.Array(TokenDomainSchema, { minItems: 1 })

export const CreateAPIKeyRequestSchema = t.Object(
  {
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    TokenDomains: t.Intersect([APIKeyTokenDomainsSchema, t.Unknown()]),
  },
  { title: 'CreateAPIKeyRequest' },
)

export const EntityIdSchema = t.String({
  pattern: '^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$',
  minLength: 1,
  maxLength: 36,
})

export const EntityDescriptionSchema = t.String({
  pattern: '^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$',
  minLength: 1,
  maxLength: 256,
})

export const LockTokenSchema = t.String({
  pattern: '^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$',
  minLength: 1,
  maxLength: 36,
})

export const IPSetSummarySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    LockToken: t.Optional(t.Intersect([LockTokenSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  },
  {
    description:
      'High-level information about an <a>IPSet</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage an <code>IPSet</code>, and the ARN, that you provide to the <a>IPSetReferenceStatement</a> to use the address set in a <a>Rule</a>.',
  },
)

export const CreateIPSetResponseSchema = t.Object({
  Summary: t.Optional(t.Intersect([IPSetSummarySchema, t.Unknown()])),
})

export const IPAddressVersionSchema = t.UnionEnum(['IPV4', 'IPV6'], { default: undefined })

export const IPAddressSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 50 })

export const IPAddressesSchema = t.Array(IPAddressSchema)

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A tag associated with an Amazon Web Services resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing or other management. Typically, the tag key represents a category, such as "environment", and the tag value represents a specific value within that category, such as "test," "development," or "production". Or you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can tag the Amazon Web Services resources that you manage through WAF: web ACLs, rule groups, IP sets, and regex pattern sets. You can\'t manage or view tags through the WAF console. </p>',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 1 })

export const CreateIPSetRequestSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    IPAddressVersion: t.Intersect([IPAddressVersionSchema, t.Unknown()]),
    Addresses: t.Intersect([IPAddressesSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateIPSetRequest' },
)

export const WAFDuplicateItemExceptionSchema = t.Unknown()

export const WAFOptimisticLockExceptionSchema = t.Unknown()

export const WAFTagOperationExceptionSchema = t.Unknown()

export const WAFTagOperationInternalErrorExceptionSchema = t.Unknown()

export const RegexPatternSetSummarySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    LockToken: t.Optional(t.Intersect([LockTokenSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  },
  {
    description:
      'High-level information about a <a>RegexPatternSet</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>RegexPatternSet</code>, and the ARN, that you provide to the <a>RegexPatternSetReferenceStatement</a> to use the pattern set in a <a>Rule</a>.',
  },
)

export const CreateRegexPatternSetResponseSchema = t.Object({
  Summary: t.Optional(t.Intersect([RegexPatternSetSummarySchema, t.Unknown()])),
})

export const RegexSchema = t.Object(
  { RegexString: t.Optional(t.Intersect([RegexPatternStringSchema, t.Unknown()])) },
  { description: 'A single regular expression. This is used in a <a>RegexPatternSet</a>.' },
)

export const RegularExpressionListSchema = t.Array(RegexSchema)

export const CreateRegexPatternSetRequestSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    RegularExpressionList: t.Intersect([RegularExpressionListSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateRegexPatternSetRequest' },
)

export const RuleGroupSummarySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    LockToken: t.Optional(t.Intersect([LockTokenSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  },
  {
    description:
      'High-level information about a <a>RuleGroup</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>RuleGroup</code>, and the ARN, that you provide to the <a>RuleGroupReferenceStatement</a> to use the rule group in a <a>Rule</a>.',
  },
)

export const CreateRuleGroupResponseSchema = t.Object({
  Summary: t.Optional(t.Intersect([RuleGroupSummarySchema, t.Unknown()])),
})

export const CapacityUnitSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ResponseContentTypeSchema = t.UnionEnum(
  ['TEXT_PLAIN', 'TEXT_HTML', 'APPLICATION_JSON'],
  { default: undefined },
)

export const ResponseContentSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 10240,
})

export const CustomResponseBodySchema = t.Object(
  {
    ContentType: t.Intersect([ResponseContentTypeSchema, t.Unknown()]),
    Content: t.Intersect([ResponseContentSchema, t.Unknown()]),
  },
  {
    description:
      'The response body to use in a custom response to a web request. This is referenced by key from <a>CustomResponse</a> <code>CustomResponseBodyKey</code>.',
  },
)

export const CustomResponseBodiesSchema = t.Record(t.String(), CustomResponseBodySchema, {
  minProperties: 1,
})

export const CreateRuleGroupRequestSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    Capacity: t.Intersect([CapacityUnitSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([RulesSchema, t.Unknown()])),
    VisibilityConfig: t.Intersect([VisibilityConfigSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    CustomResponseBodies: t.Optional(t.Intersect([CustomResponseBodiesSchema, t.Unknown()])),
  },
  { title: 'CreateRuleGroupRequest' },
)

export const WebACLSummarySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    LockToken: t.Optional(t.Intersect([LockTokenSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  },
  {
    description:
      'High-level information about a <a>WebACL</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>WebACL</code>, and the ARN, that you provide to operations like <a>AssociateWebACL</a>.',
  },
)

export const CreateWebACLResponseSchema = t.Object({
  Summary: t.Optional(t.Intersect([WebACLSummarySchema, t.Unknown()])),
})

export const DefaultActionSchema = t.Object(
  {
    Block: t.Optional(t.Intersect([BlockActionSchema, t.Unknown()])),
    Allow: t.Optional(t.Intersect([AllowActionSchema, t.Unknown()])),
  },
  {
    description:
      "In a <a>WebACL</a>, this is the action that you want WAF to perform when a web request doesn't match any of the rules in the <code>WebACL</code>. The default action must be a terminating action.",
  },
)

export const TokenDomainsSchema = t.Array(TokenDomainSchema)

export const SizeInspectionLimitSchema = t.UnionEnum(['KB_16', 'KB_32', 'KB_48', 'KB_64'], {
  default: undefined,
})

export const RequestBodyAssociatedResourceTypeConfigSchema = t.Object(
  { DefaultSizeInspectionLimit: t.Intersect([SizeInspectionLimitSchema, t.Unknown()]) },
  {
    description:
      '<p>Customizes the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default size is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note> <p>This is used in the <code>AssociationConfig</code> of the web ACL. </p>',
  },
)

export const RequestBodySchema = t.Record(t.String(), RequestBodyAssociatedResourceTypeConfigSchema)

export const AssociationConfigSchema = t.Object(
  { RequestBody: t.Optional(t.Intersect([RequestBodySchema, t.Unknown()])) },
  {
    description:
      '<p>Specifies custom configurations for the associations between the web ACL and protected resources. </p> <p>Use this to customize the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
  },
)

export const CreateWebACLRequestSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    DefaultAction: t.Intersect([DefaultActionSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([RulesSchema, t.Unknown()])),
    VisibilityConfig: t.Intersect([VisibilityConfigSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    CustomResponseBodies: t.Optional(t.Intersect([CustomResponseBodiesSchema, t.Unknown()])),
    CaptchaConfig: t.Optional(t.Intersect([CaptchaConfigSchema, t.Unknown()])),
    ChallengeConfig: t.Optional(t.Intersect([ChallengeConfigSchema, t.Unknown()])),
    TokenDomains: t.Optional(t.Intersect([TokenDomainsSchema, t.Unknown()])),
    AssociationConfig: t.Optional(t.Intersect([AssociationConfigSchema, t.Unknown()])),
  },
  { title: 'CreateWebACLRequest' },
)

export const WAFConfigurationWarningExceptionSchema = t.Unknown()

export const DeleteFirewallManagerRuleGroupsResponseSchema = t.Object({
  NextWebACLLockToken: t.Optional(t.Intersect([LockTokenSchema, t.Unknown()])),
})

export const DeleteFirewallManagerRuleGroupsRequestSchema = t.Object(
  {
    WebACLArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    WebACLLockToken: t.Intersect([LockTokenSchema, t.Unknown()]),
  },
  { title: 'DeleteFirewallManagerRuleGroupsRequest' },
)

export const DeleteIPSetResponseSchema = t.Object({})

export const DeleteIPSetRequestSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    Id: t.Intersect([EntityIdSchema, t.Unknown()]),
    LockToken: t.Intersect([LockTokenSchema, t.Unknown()]),
  },
  { title: 'DeleteIPSetRequest' },
)

export const WAFAssociatedItemExceptionSchema = t.Unknown()

export const DeleteLoggingConfigurationResponseSchema = t.Object({})

export const DeleteLoggingConfigurationRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'DeleteLoggingConfigurationRequest' },
)

export const DeletePermissionPolicyResponseSchema = t.Object({})

export const DeletePermissionPolicyRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'DeletePermissionPolicyRequest' },
)

export const DeleteRegexPatternSetResponseSchema = t.Object({})

export const DeleteRegexPatternSetRequestSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    Id: t.Intersect([EntityIdSchema, t.Unknown()]),
    LockToken: t.Intersect([LockTokenSchema, t.Unknown()]),
  },
  { title: 'DeleteRegexPatternSetRequest' },
)

export const DeleteRuleGroupResponseSchema = t.Object({})

export const DeleteRuleGroupRequestSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    Id: t.Intersect([EntityIdSchema, t.Unknown()]),
    LockToken: t.Intersect([LockTokenSchema, t.Unknown()]),
  },
  { title: 'DeleteRuleGroupRequest' },
)

export const DeleteWebACLResponseSchema = t.Object({})

export const DeleteWebACLRequestSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    Id: t.Intersect([EntityIdSchema, t.Unknown()]),
    LockToken: t.Intersect([LockTokenSchema, t.Unknown()]),
  },
  { title: 'DeleteWebACLRequest' },
)

export const RuleSummarySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([RuleActionSchema, t.Unknown()])),
  },
  {
    description:
      'High-level information about a <a>Rule</a>, returned by operations like <a>DescribeManagedRuleGroup</a>. This provides information like the ID, that you can use to retrieve and manage a <code>RuleGroup</code>, and the ARN, that you provide to the <a>RuleGroupReferenceStatement</a> to use the rule group in a <a>Rule</a>.',
  },
)

export const RuleSummariesSchema = t.Array(RuleSummarySchema)

export const LabelSummarySchema = t.Object(
  { Name: t.Optional(t.Intersect([LabelNameSchema, t.Unknown()])) },
  {
    description:
      '<p>List of labels used by one or more of the rules of a <a>RuleGroup</a>. This summary object is used for the following rule group lists: </p> <ul> <li> <p> <code>AvailableLabels</code> - Labels that rules add to matching requests. These labels are defined in the <code>RuleLabels</code> for a <a>Rule</a>. </p> </li> <li> <p> <code>ConsumedLabels</code> - Labels that rules match against. These labels are defined in a <code>LabelMatchStatement</code> specification, in the <a>Statement</a> definition of a rule. </p> </li> </ul>',
  },
)

export const LabelSummariesSchema = t.Array(LabelSummarySchema)

export const DescribeManagedRuleGroupResponseSchema = t.Object({
  VersionName: t.Optional(t.Intersect([VersionKeyStringSchema, t.Unknown()])),
  SnsTopicArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  Capacity: t.Optional(t.Intersect([CapacityUnitSchema, t.Unknown()])),
  Rules: t.Optional(t.Intersect([RuleSummariesSchema, t.Unknown()])),
  LabelNamespace: t.Optional(t.Intersect([LabelNameSchema, t.Unknown()])),
  AvailableLabels: t.Optional(t.Intersect([LabelSummariesSchema, t.Unknown()])),
  ConsumedLabels: t.Optional(t.Intersect([LabelSummariesSchema, t.Unknown()])),
})

export const DescribeManagedRuleGroupRequestSchema = t.Object(
  {
    VendorName: t.Intersect([VendorNameSchema, t.Unknown()]),
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    VersionName: t.Optional(t.Intersect([VersionKeyStringSchema, t.Unknown()])),
  },
  { title: 'DescribeManagedRuleGroupRequest' },
)

export const DisassociateWebACLResponseSchema = t.Object({})

export const DisassociateWebACLRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'DisassociateWebACLRequest' },
)

export const DownloadUrlSchema = t.String()

export const GenerateMobileSdkReleaseUrlResponseSchema = t.Object({
  Url: t.Optional(t.Intersect([DownloadUrlSchema, t.Unknown()])),
})

export const PlatformSchema = t.UnionEnum(['IOS', 'ANDROID'], { default: undefined })

export const GenerateMobileSdkReleaseUrlRequestSchema = t.Object(
  {
    Platform: t.Intersect([PlatformSchema, t.Unknown()]),
    ReleaseVersion: t.Intersect([VersionKeyStringSchema, t.Unknown()]),
  },
  { title: 'GenerateMobileSdkReleaseUrlRequest' },
)

export const TimestampSchema = t.Date()

export const GetDecryptedAPIKeyResponseSchema = t.Object({
  TokenDomains: t.Optional(t.Intersect([TokenDomainsSchema, t.Unknown()])),
  CreationTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const GetDecryptedAPIKeyRequestSchema = t.Object(
  {
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    APIKey: t.Intersect([APIKeySchema, t.Unknown()]),
  },
  { title: 'GetDecryptedAPIKeyRequest' },
)

export const IPSetSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Id: t.Intersect([EntityIdSchema, t.Unknown()]),
    ARN: t.Intersect([ResourceArnSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    IPAddressVersion: t.Intersect([IPAddressVersionSchema, t.Unknown()]),
    Addresses: t.Intersect([IPAddressesSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Contains zero or more IP addresses or blocks of IP addresses specified in Classless Inter-Domain Routing (CIDR) notation. WAF supports all IPv4 and IPv6 CIDR ranges except for /0. For information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>. </p> <p>WAF assigns an ARN to each <code>IPSet</code> that you create. To use an IP set in a rule, you provide the ARN to the <a>Rule</a> statement <a>IPSetReferenceStatement</a>. </p>',
  },
)

export const GetIPSetResponseSchema = t.Object({
  IPSet: t.Optional(t.Intersect([IPSetSchema, t.Unknown()])),
  LockToken: t.Optional(t.Intersect([LockTokenSchema, t.Unknown()])),
})

export const GetIPSetRequestSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    Id: t.Intersect([EntityIdSchema, t.Unknown()]),
  },
  { title: 'GetIPSetRequest' },
)

export const LogDestinationConfigsSchema = t.Array(ResourceArnSchema, {
  minItems: 1,
  maxItems: 100,
})

export const RedactedFieldsSchema = t.Array(FieldToMatchSchema, { maxItems: 100 })

export const FilterBehaviorSchema = t.UnionEnum(['KEEP', 'DROP'], { default: undefined })

export const FilterRequirementSchema = t.UnionEnum(['MEETS_ALL', 'MEETS_ANY'], {
  default: undefined,
})

export const ActionValueSchema = t.UnionEnum(
  ['ALLOW', 'BLOCK', 'COUNT', 'CAPTCHA', 'CHALLENGE', 'EXCLUDED_AS_COUNT'],
  { default: undefined },
)

export const ActionConditionSchema = t.Object(
  { Action: t.Intersect([ActionValueSchema, t.Unknown()]) },
  { description: 'A single action condition for a <a>Condition</a> in a logging filter.' },
)

export const LabelNameConditionSchema = t.Object(
  { LabelName: t.Intersect([LabelNameSchema, t.Unknown()]) },
  { description: 'A single label name condition for a <a>Condition</a> in a logging filter.' },
)

export const ConditionSchema = t.Object(
  {
    ActionCondition: t.Optional(t.Intersect([ActionConditionSchema, t.Unknown()])),
    LabelNameCondition: t.Optional(t.Intersect([LabelNameConditionSchema, t.Unknown()])),
  },
  { description: 'A single match condition for a <a>Filter</a>.' },
)

export const ConditionsSchema = t.Array(ConditionSchema, { minItems: 1 })

export const FilterSchema = t.Object(
  {
    Behavior: t.Intersect([FilterBehaviorSchema, t.Unknown()]),
    Requirement: t.Intersect([FilterRequirementSchema, t.Unknown()]),
    Conditions: t.Intersect([ConditionsSchema, t.Unknown()]),
  },
  { description: 'A single logging filter, used in <a>LoggingFilter</a>. ' },
)

export const FiltersSchema = t.Array(FilterSchema, { minItems: 1 })

export const LoggingFilterSchema = t.Object(
  {
    Filters: t.Intersect([FiltersSchema, t.Unknown()]),
    DefaultBehavior: t.Intersect([FilterBehaviorSchema, t.Unknown()]),
  },
  {
    description:
      "<p>Filtering that specifies which web requests are kept in the logs and which are dropped, defined for a web ACL's <a>LoggingConfiguration</a>. </p> <p>You can filter on the rule action and on the web request labels that were applied by matching rules during web ACL evaluation. </p>",
  },
)

export const LoggingConfigurationSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    LogDestinationConfigs: t.Intersect([LogDestinationConfigsSchema, t.Unknown()]),
    RedactedFields: t.Optional(t.Intersect([RedactedFieldsSchema, t.Unknown()])),
    ManagedByFirewallManager: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LoggingFilter: t.Optional(t.Intersect([LoggingFilterSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Defines an association between logging destinations and a web ACL resource, for logging from WAF. As part of the association, you can specify parts of the standard logging fields to keep out of the logs and you can specify filters so that you log only a subset of the logging records. </p> <note> <p>You can define one logging destination per web ACL.</p> </note> <p>You can access information about the traffic that WAF inspects using the following steps:</p> <ol> <li> <p>Create your logging destination. You can use an Amazon CloudWatch Logs log group, an Amazon Simple Storage Service (Amazon S3) bucket, or an Amazon Kinesis Data Firehose. </p> <p>The name that you give the destination must start with <code>aws-waf-logs-</code>. Depending on the type of destination, you might need to configure additional settings or permissions. </p> <p>For configuration requirements and pricing information for each destination type, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/logging.html">Logging web ACL traffic</a> in the <i>WAF Developer Guide</i>.</p> </li> <li> <p>Associate your logging destination to your web ACL using a <code>PutLoggingConfiguration</code> request.</p> </li> </ol> <p>When you successfully enable logging using a <code>PutLoggingConfiguration</code> request, WAF creates an additional role or policy that is required to write logs to the logging destination. For an Amazon CloudWatch Logs log group, WAF creates a resource policy on the log group. For an Amazon S3 bucket, WAF creates a bucket policy. For an Amazon Kinesis Data Firehose, WAF creates a service-linked role.</p> <p>For additional information about web ACL logging, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/logging.html">Logging web ACL traffic information</a> in the <i>WAF Developer Guide</i>.</p>',
  },
)

export const GetLoggingConfigurationResponseSchema = t.Object({
  LoggingConfiguration: t.Optional(t.Intersect([LoggingConfigurationSchema, t.Unknown()])),
})

export const GetLoggingConfigurationRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'GetLoggingConfigurationRequest' },
)

export const TimeWindowDaySchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ManagedRuleSetVersionSchema = t.Object(
  {
    AssociatedRuleGroupArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    Capacity: t.Optional(t.Intersect([CapacityUnitSchema, t.Unknown()])),
    ForecastedLifetime: t.Optional(t.Intersect([TimeWindowDaySchema, t.Unknown()])),
    PublishTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdateTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ExpiryTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information for a single version of a managed rule set. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
  },
)

export const PublishedVersionsSchema = t.Record(t.String(), ManagedRuleSetVersionSchema)

export const ManagedRuleSetSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Id: t.Intersect([EntityIdSchema, t.Unknown()]),
    ARN: t.Intersect([ResourceArnSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    PublishedVersions: t.Optional(t.Intersect([PublishedVersionsSchema, t.Unknown()])),
    RecommendedVersion: t.Optional(t.Intersect([VersionKeyStringSchema, t.Unknown()])),
    LabelNamespace: t.Optional(t.Intersect([LabelNameSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A set of rules that is managed by Amazon Web Services and Amazon Web Services Marketplace sellers to provide versioned managed rule groups for customers of WAF.</p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
  },
)

export const GetManagedRuleSetResponseSchema = t.Object({
  ManagedRuleSet: t.Optional(t.Intersect([ManagedRuleSetSchema, t.Unknown()])),
  LockToken: t.Optional(t.Intersect([LockTokenSchema, t.Unknown()])),
})

export const GetManagedRuleSetRequestSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    Id: t.Intersect([EntityIdSchema, t.Unknown()]),
  },
  { title: 'GetManagedRuleSetRequest' },
)

export const ReleaseNotesSchema = t.String()

export const MobileSdkReleaseSchema = t.Object(
  {
    ReleaseVersion: t.Optional(t.Intersect([VersionKeyStringSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ReleaseNotes: t.Optional(t.Intersect([ReleaseNotesSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information for a release of the mobile SDK, including release notes and tags.</p> <p>The mobile SDK is not generally available. Customers who have access to the mobile SDK can use it to establish and manage WAF tokens for use in HTTP(S) requests from a mobile device to WAF. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
  },
)

export const GetMobileSdkReleaseResponseSchema = t.Object({
  MobileSdkRelease: t.Optional(t.Intersect([MobileSdkReleaseSchema, t.Unknown()])),
})

export const GetMobileSdkReleaseRequestSchema = t.Object(
  {
    Platform: t.Intersect([PlatformSchema, t.Unknown()]),
    ReleaseVersion: t.Intersect([VersionKeyStringSchema, t.Unknown()]),
  },
  { title: 'GetMobileSdkReleaseRequest' },
)

export const PolicyStringSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 395000 })

export const GetPermissionPolicyResponseSchema = t.Object({
  Policy: t.Optional(t.Intersect([PolicyStringSchema, t.Unknown()])),
})

export const GetPermissionPolicyRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'GetPermissionPolicyRequest' },
)

export const RateBasedStatementManagedKeysIPSetSchema = t.Object(
  {
    IPAddressVersion: t.Optional(t.Intersect([IPAddressVersionSchema, t.Unknown()])),
    Addresses: t.Optional(t.Intersect([IPAddressesSchema, t.Unknown()])),
  },
  {
    description:
      'The set of IP addresses that are currently blocked for a <a>RateBasedStatement</a>.',
  },
)

export const GetRateBasedStatementManagedKeysResponseSchema = t.Object({
  ManagedKeysIPV4: t.Optional(t.Intersect([RateBasedStatementManagedKeysIPSetSchema, t.Unknown()])),
  ManagedKeysIPV6: t.Optional(t.Intersect([RateBasedStatementManagedKeysIPSetSchema, t.Unknown()])),
})

export const GetRateBasedStatementManagedKeysRequestSchema = t.Object(
  {
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    WebACLName: t.Intersect([EntityNameSchema, t.Unknown()]),
    WebACLId: t.Intersect([EntityIdSchema, t.Unknown()]),
    RuleGroupRuleName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    RuleName: t.Intersect([EntityNameSchema, t.Unknown()]),
  },
  { title: 'GetRateBasedStatementManagedKeysRequest' },
)

export const RegexPatternSetSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    RegularExpressionList: t.Optional(t.Intersect([RegularExpressionListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains one or more regular expressions. </p> <p>WAF assigns an ARN to each <code>RegexPatternSet</code> that you create. To use a set in a rule, you provide the ARN to the <a>Rule</a> statement <a>RegexPatternSetReferenceStatement</a>. </p>',
  },
)

export const GetRegexPatternSetResponseSchema = t.Object({
  RegexPatternSet: t.Optional(t.Intersect([RegexPatternSetSchema, t.Unknown()])),
  LockToken: t.Optional(t.Intersect([LockTokenSchema, t.Unknown()])),
})

export const GetRegexPatternSetRequestSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    Id: t.Intersect([EntityIdSchema, t.Unknown()]),
  },
  { title: 'GetRegexPatternSetRequest' },
)

export const RuleGroupSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Id: t.Intersect([EntityIdSchema, t.Unknown()]),
    Capacity: t.Intersect([CapacityUnitSchema, t.Unknown()]),
    ARN: t.Intersect([ResourceArnSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([RulesSchema, t.Unknown()])),
    VisibilityConfig: t.Intersect([VisibilityConfigSchema, t.Unknown()]),
    LabelNamespace: t.Optional(t.Intersect([LabelNameSchema, t.Unknown()])),
    CustomResponseBodies: t.Optional(t.Intersect([CustomResponseBodiesSchema, t.Unknown()])),
    AvailableLabels: t.Optional(t.Intersect([LabelSummariesSchema, t.Unknown()])),
    ConsumedLabels: t.Optional(t.Intersect([LabelSummariesSchema, t.Unknown()])),
  },
  {
    description:
      ' A rule group defines a collection of rules to inspect and control web requests that you can use in a <a>WebACL</a>. When you create a rule group, you define an immutable capacity limit. If you update a rule group, you must stay within the capacity. This allows others to reuse the rule group with confidence in its capacity requirements. ',
  },
)

export const GetRuleGroupResponseSchema = t.Object({
  RuleGroup: t.Optional(t.Intersect([RuleGroupSchema, t.Unknown()])),
  LockToken: t.Optional(t.Intersect([LockTokenSchema, t.Unknown()])),
})

export const GetRuleGroupRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    Scope: t.Optional(t.Intersect([ScopeSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  },
  { title: 'GetRuleGroupRequest' },
)

export const IPStringSchema = t.String()

export const CountrySchema = t.String()

export const URIStringSchema = t.String()

export const HTTPMethodSchema = t.String()

export const HTTPVersionSchema = t.String()

export const HeaderNameSchema = t.String()

export const HeaderValueSchema = t.String()

export const HTTPHeaderSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([HeaderNameSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([HeaderValueSchema, t.Unknown()])),
  },
  {
    description:
      'Part of the response from <a>GetSampledRequests</a>. This is a complex type that appears as <code>Headers</code> in the response syntax. <code>HTTPHeader</code> contains the names and values of all of the headers that appear in one of the web requests. ',
  },
)

export const HTTPHeadersSchema = t.Array(HTTPHeaderSchema)

export const HTTPRequestSchema = t.Object(
  {
    ClientIP: t.Optional(t.Intersect([IPStringSchema, t.Unknown()])),
    Country: t.Optional(t.Intersect([CountrySchema, t.Unknown()])),
    URI: t.Optional(t.Intersect([URIStringSchema, t.Unknown()])),
    Method: t.Optional(t.Intersect([HTTPMethodSchema, t.Unknown()])),
    HTTPVersion: t.Optional(t.Intersect([HTTPVersionSchema, t.Unknown()])),
    Headers: t.Optional(t.Intersect([HTTPHeadersSchema, t.Unknown()])),
  },
  {
    description:
      'Part of the response from <a>GetSampledRequests</a>. This is a complex type that appears as <code>Request</code> in the response syntax. <code>HTTPRequest</code> contains information about one of the web requests. ',
  },
)

export const SampleWeightSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ActionSchema = t.String()

export const ResponseCodeSchema = t.Integer({ maximum: 9007199254740991 })

export const SolveTimestampSchema = t.Integer({ maximum: 9007199254740991 })

export const FailureReasonSchema = t.UnionEnum(
  ['TOKEN_MISSING', 'TOKEN_EXPIRED', 'TOKEN_INVALID', 'TOKEN_DOMAIN_MISMATCH'],
  { default: undefined },
)

export const CaptchaResponseSchema = t.Object(
  {
    ResponseCode: t.Optional(t.Intersect([ResponseCodeSchema, t.Unknown()])),
    SolveTimestamp: t.Optional(t.Intersect([SolveTimestampSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  },
  {
    description:
      'The result from the inspection of the web request for a valid <code>CAPTCHA</code> token. ',
  },
)

export const ChallengeResponseSchema = t.Object(
  {
    ResponseCode: t.Optional(t.Intersect([ResponseCodeSchema, t.Unknown()])),
    SolveTimestamp: t.Optional(t.Intersect([SolveTimestampSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  },
  {
    description: 'The result from the inspection of the web request for a valid challenge token. ',
  },
)

export const SampledHTTPRequestSchema = t.Object(
  {
    Request: t.Intersect([HTTPRequestSchema, t.Unknown()]),
    Weight: t.Intersect([SampleWeightSchema, t.Unknown()]),
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
    RuleNameWithinRuleGroup: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    RequestHeadersInserted: t.Optional(t.Intersect([HTTPHeadersSchema, t.Unknown()])),
    ResponseCodeSent: t.Optional(t.Intersect([ResponseStatusCodeSchema, t.Unknown()])),
    Labels: t.Optional(t.Intersect([LabelsSchema, t.Unknown()])),
    CaptchaResponse: t.Optional(t.Intersect([CaptchaResponseSchema, t.Unknown()])),
    ChallengeResponse: t.Optional(t.Intersect([ChallengeResponseSchema, t.Unknown()])),
    OverriddenAction: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a single sampled web request. The response from <a>GetSampledRequests</a> includes a <code>SampledHTTPRequests</code> complex type that appears as <code>SampledRequests</code> in the response syntax. <code>SampledHTTPRequests</code> contains an array of <code>SampledHTTPRequest</code> objects.',
  },
)

export const SampledHTTPRequestsSchema = t.Array(SampledHTTPRequestSchema)

export const PopulationSizeSchema = t.Integer({ maximum: 9007199254740991 })

export const TimeWindowSchema = t.Object(
  {
    StartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      '<p>In a <a>GetSampledRequests</a> request, the <code>StartTime</code> and <code>EndTime</code> objects specify the time range for which you want WAF to return a sample of web requests.</p> <p>You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours.</p> <p>In a <a>GetSampledRequests</a> response, the <code>StartTime</code> and <code>EndTime</code> objects specify the time range for which WAF actually returned a sample of web requests. WAF gets the specified number of requests from among the first 5,000 requests that your Amazon Web Services resource receives during the specified time period. If your resource receives more than 5,000 requests during that period, WAF stops sampling after the 5,000th request. In that case, <code>EndTime</code> is the time that WAF received the 5,000th request.</p>',
  },
)

export const GetSampledRequestsResponseSchema = t.Object({
  SampledRequests: t.Optional(t.Intersect([SampledHTTPRequestsSchema, t.Unknown()])),
  PopulationSize: t.Optional(t.Intersect([PopulationSizeSchema, t.Unknown()])),
  TimeWindow: t.Optional(t.Intersect([TimeWindowSchema, t.Unknown()])),
})

export const ListMaxItemsSchema = t.Integer({ minimum: 1, maximum: 500 })

export const GetSampledRequestsRequestSchema = t.Object(
  {
    WebAclArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    RuleMetricName: t.Intersect([MetricNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    TimeWindow: t.Intersect([TimeWindowSchema, t.Unknown()]),
    MaxItems: t.Intersect([ListMaxItemsSchema, t.Unknown()]),
  },
  { title: 'GetSampledRequestsRequest' },
)

export const FirewallManagerStatementSchema = t.Object(
  {
    ManagedRuleGroupStatement: t.Optional(
      t.Intersect([ManagedRuleGroupStatementSchema, t.Unknown()]),
    ),
    RuleGroupReferenceStatement: t.Optional(
      t.Intersect([RuleGroupReferenceStatementSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The processing guidance for an Firewall Manager rule. This is like a regular rule <a>Statement</a>, but it can only contain a single rule group reference.',
  },
)

export const FirewallManagerRuleGroupSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Priority: t.Intersect([RulePrioritySchema, t.Unknown()]),
    FirewallManagerStatement: t.Intersect([FirewallManagerStatementSchema, t.Unknown()]),
    OverrideAction: t.Intersect([OverrideActionSchema, t.Unknown()]),
    VisibilityConfig: t.Intersect([VisibilityConfigSchema, t.Unknown()]),
  },
  { description: "A rule group that's defined for an Firewall Manager WAF policy." },
)

export const FirewallManagerRuleGroupsSchema = t.Array(FirewallManagerRuleGroupSchema)

export const WebACLSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Id: t.Intersect([EntityIdSchema, t.Unknown()]),
    ARN: t.Intersect([ResourceArnSchema, t.Unknown()]),
    DefaultAction: t.Intersect([DefaultActionSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([RulesSchema, t.Unknown()])),
    VisibilityConfig: t.Intersect([VisibilityConfigSchema, t.Unknown()]),
    Capacity: t.Optional(t.Intersect([ConsumedCapacitySchema, t.Unknown()])),
    PreProcessFirewallManagerRuleGroups: t.Optional(
      t.Intersect([FirewallManagerRuleGroupsSchema, t.Unknown()]),
    ),
    PostProcessFirewallManagerRuleGroups: t.Optional(
      t.Intersect([FirewallManagerRuleGroupsSchema, t.Unknown()]),
    ),
    ManagedByFirewallManager: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LabelNamespace: t.Optional(t.Intersect([LabelNameSchema, t.Unknown()])),
    CustomResponseBodies: t.Optional(t.Intersect([CustomResponseBodiesSchema, t.Unknown()])),
    CaptchaConfig: t.Optional(t.Intersect([CaptchaConfigSchema, t.Unknown()])),
    ChallengeConfig: t.Optional(t.Intersect([ChallengeConfigSchema, t.Unknown()])),
    TokenDomains: t.Optional(t.Intersect([TokenDomainsSchema, t.Unknown()])),
    AssociationConfig: t.Optional(t.Intersect([AssociationConfigSchema, t.Unknown()])),
  },
  {
    description:
      ' A web ACL defines a collection of rules to use to inspect and control web requests. Each rule has an action defined (allow, block, or count) for requests that match the statement of the rule. In the web ACL, you assign a default action to take (allow, block) for any request that does not match any of the rules. The rules in a web ACL can be a combination of the types <a>Rule</a>, <a>RuleGroup</a>, and managed rule group. You can associate a web ACL with one or more Amazon Web Services resources to protect. The resources can be an Amazon CloudFront distribution, an Amazon API Gateway REST API, an Application Load Balancer, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. ',
  },
)

export const OutputUrlSchema = t.String()

export const GetWebACLResponseSchema = t.Object({
  WebACL: t.Optional(t.Intersect([WebACLSchema, t.Unknown()])),
  LockToken: t.Optional(t.Intersect([LockTokenSchema, t.Unknown()])),
  ApplicationIntegrationURL: t.Optional(t.Intersect([OutputUrlSchema, t.Unknown()])),
})

export const GetWebACLRequestSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    Id: t.Intersect([EntityIdSchema, t.Unknown()]),
  },
  { title: 'GetWebACLRequest' },
)

export const GetWebACLForResourceResponseSchema = t.Object({
  WebACL: t.Optional(t.Intersect([WebACLSchema, t.Unknown()])),
})

export const GetWebACLForResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'GetWebACLForResourceRequest' },
)

export const NextMarkerSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 256 })

export const APIKeyVersionSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const APIKeySummarySchema = t.Object(
  {
    TokenDomains: t.Optional(t.Intersect([TokenDomainsSchema, t.Unknown()])),
    APIKey: t.Optional(t.Intersect([APIKeySchema, t.Unknown()])),
    CreationTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([APIKeyVersionSchema, t.Unknown()])),
  },
  { description: 'Information for a single API key. ' },
)

export const APIKeySummariesSchema = t.Array(APIKeySummarySchema)

export const ListAPIKeysResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
  APIKeySummaries: t.Optional(t.Intersect([APIKeySummariesSchema, t.Unknown()])),
  ApplicationIntegrationURL: t.Optional(t.Intersect([OutputUrlSchema, t.Unknown()])),
})

export const PaginationLimitSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListAPIKeysRequestSchema = t.Object(
  {
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListAPIKeysRequest' },
)

export const ManagedRuleGroupVersionSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([VersionKeyStringSchema, t.Unknown()])),
    LastUpdateTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Describes a single version of a managed rule group. ' },
)

export const ManagedRuleGroupVersionsSchema = t.Array(ManagedRuleGroupVersionSchema)

export const ListAvailableManagedRuleGroupVersionsResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
  Versions: t.Optional(t.Intersect([ManagedRuleGroupVersionsSchema, t.Unknown()])),
  CurrentDefaultVersion: t.Optional(t.Intersect([VersionKeyStringSchema, t.Unknown()])),
})

export const ListAvailableManagedRuleGroupVersionsRequestSchema = t.Object(
  {
    VendorName: t.Intersect([VendorNameSchema, t.Unknown()]),
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListAvailableManagedRuleGroupVersionsRequest' },
)

export const ManagedRuleGroupSummarySchema = t.Object(
  {
    VendorName: t.Optional(t.Intersect([VendorNameSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    VersioningSupported: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'High-level information about a managed rule group, returned by <a>ListAvailableManagedRuleGroups</a>. This provides information like the name and vendor name, that you provide when you add a <a>ManagedRuleGroupStatement</a> to a web ACL. Managed rule groups include Amazon Web Services Managed Rules rule groups, which are free of charge to WAF customers, and Amazon Web Services Marketplace managed rule groups, which you can subscribe to through Amazon Web Services Marketplace. ',
  },
)

export const ManagedRuleGroupSummariesSchema = t.Array(ManagedRuleGroupSummarySchema)

export const ListAvailableManagedRuleGroupsResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
  ManagedRuleGroups: t.Optional(t.Intersect([ManagedRuleGroupSummariesSchema, t.Unknown()])),
})

export const ListAvailableManagedRuleGroupsRequestSchema = t.Object(
  {
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListAvailableManagedRuleGroupsRequest' },
)

export const IPSetSummariesSchema = t.Array(IPSetSummarySchema)

export const ListIPSetsResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
  IPSets: t.Optional(t.Intersect([IPSetSummariesSchema, t.Unknown()])),
})

export const ListIPSetsRequestSchema = t.Object(
  {
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListIPSetsRequest' },
)

export const LoggingConfigurationsSchema = t.Array(LoggingConfigurationSchema)

export const ListLoggingConfigurationsResponseSchema = t.Object({
  LoggingConfigurations: t.Optional(t.Intersect([LoggingConfigurationsSchema, t.Unknown()])),
  NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
})

export const ListLoggingConfigurationsRequestSchema = t.Object(
  {
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListLoggingConfigurationsRequest' },
)

export const ManagedRuleSetSummarySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([EntityIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    LockToken: t.Optional(t.Intersect([LockTokenSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    LabelNamespace: t.Optional(t.Intersect([LabelNameSchema, t.Unknown()])),
  },
  {
    description:
      '<p>High-level information for a managed rule set. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
  },
)

export const ManagedRuleSetSummariesSchema = t.Array(ManagedRuleSetSummarySchema)

export const ListManagedRuleSetsResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
  ManagedRuleSets: t.Optional(t.Intersect([ManagedRuleSetSummariesSchema, t.Unknown()])),
})

export const ListManagedRuleSetsRequestSchema = t.Object(
  {
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListManagedRuleSetsRequest' },
)

export const ReleaseSummarySchema = t.Object(
  {
    ReleaseVersion: t.Optional(t.Intersect([VersionKeyStringSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'High level information for an SDK release. ' },
)

export const ReleaseSummariesSchema = t.Array(ReleaseSummarySchema)

export const ListMobileSdkReleasesResponseSchema = t.Object({
  ReleaseSummaries: t.Optional(t.Intersect([ReleaseSummariesSchema, t.Unknown()])),
  NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
})

export const ListMobileSdkReleasesRequestSchema = t.Object(
  {
    Platform: t.Intersect([PlatformSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListMobileSdkReleasesRequest' },
)

export const RegexPatternSetSummariesSchema = t.Array(RegexPatternSetSummarySchema)

export const ListRegexPatternSetsResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
  RegexPatternSets: t.Optional(t.Intersect([RegexPatternSetSummariesSchema, t.Unknown()])),
})

export const ListRegexPatternSetsRequestSchema = t.Object(
  {
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListRegexPatternSetsRequest' },
)

export const ResourceArnsSchema = t.Array(ResourceArnSchema)

export const ListResourcesForWebACLResponseSchema = t.Object({
  ResourceArns: t.Optional(t.Intersect([ResourceArnsSchema, t.Unknown()])),
})

export const ResourceTypeSchema = t.UnionEnum(
  [
    'APPLICATION_LOAD_BALANCER',
    'API_GATEWAY',
    'APPSYNC',
    'COGNITO_USER_POOL',
    'APP_RUNNER_SERVICE',
  ],
  { default: undefined },
)

export const ListResourcesForWebACLRequestSchema = t.Object(
  {
    WebACLArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
  },
  { title: 'ListResourcesForWebACLRequest' },
)

export const RuleGroupSummariesSchema = t.Array(RuleGroupSummarySchema)

export const ListRuleGroupsResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
  RuleGroups: t.Optional(t.Intersect([RuleGroupSummariesSchema, t.Unknown()])),
})

export const ListRuleGroupsRequestSchema = t.Object(
  {
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListRuleGroupsRequest' },
)

export const TagInfoForResourceSchema = t.Object(
  {
    ResourceARN: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The collection of tagging definitions for an Amazon Web Services resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing or other management. Typically, the tag key represents a category, such as "environment", and the tag value represents a specific value within that category, such as "test," "development," or "production". Or you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can tag the Amazon Web Services resources that you manage through WAF: web ACLs, rule groups, IP sets, and regex pattern sets. You can\'t manage or view tags through the WAF console. </p>',
  },
)

export const ListTagsForResourceResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
  TagInfoForResource: t.Optional(t.Intersect([TagInfoForResourceSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
    ResourceARN: t.Intersect([ResourceArnSchema, t.Unknown()]),
  },
  { title: 'ListTagsForResourceRequest' },
)

export const WebACLSummariesSchema = t.Array(WebACLSummarySchema)

export const ListWebACLsResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
  WebACLs: t.Optional(t.Intersect([WebACLSummariesSchema, t.Unknown()])),
})

export const ListWebACLsRequestSchema = t.Object(
  {
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListWebACLsRequest' },
)

export const PutLoggingConfigurationResponseSchema = t.Object({
  LoggingConfiguration: t.Optional(t.Intersect([LoggingConfigurationSchema, t.Unknown()])),
})

export const PutLoggingConfigurationRequestSchema = t.Object(
  { LoggingConfiguration: t.Intersect([LoggingConfigurationSchema, t.Unknown()]) },
  { title: 'PutLoggingConfigurationRequest' },
)

export const WAFServiceLinkedRoleErrorExceptionSchema = t.Unknown()

export const WAFLogDestinationPermissionIssueExceptionSchema = t.Unknown()

export const PutManagedRuleSetVersionsResponseSchema = t.Object({
  NextLockToken: t.Optional(t.Intersect([LockTokenSchema, t.Unknown()])),
})

export const VersionToPublishSchema = t.Object(
  {
    AssociatedRuleGroupArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    ForecastedLifetime: t.Optional(t.Intersect([TimeWindowDaySchema, t.Unknown()])),
  },
  {
    description:
      "<p>A version of the named managed rule group, that the rule group's vendor publishes for use by customers. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>",
  },
)

export const VersionsToPublishSchema = t.Record(t.String(), VersionToPublishSchema)

export const PutManagedRuleSetVersionsRequestSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    Id: t.Intersect([EntityIdSchema, t.Unknown()]),
    LockToken: t.Intersect([LockTokenSchema, t.Unknown()]),
    RecommendedVersion: t.Optional(t.Intersect([VersionKeyStringSchema, t.Unknown()])),
    VersionsToPublish: t.Optional(t.Intersect([VersionsToPublishSchema, t.Unknown()])),
  },
  { title: 'PutManagedRuleSetVersionsRequest' },
)

export const PutPermissionPolicyResponseSchema = t.Object({})

export const PutPermissionPolicyRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    Policy: t.Intersect([PolicyStringSchema, t.Unknown()]),
  },
  { title: 'PutPermissionPolicyRequest' },
)

export const WAFInvalidPermissionPolicyExceptionSchema = t.Unknown()

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateIPSetResponseSchema = t.Object({
  NextLockToken: t.Optional(t.Intersect([LockTokenSchema, t.Unknown()])),
})

export const UpdateIPSetRequestSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    Id: t.Intersect([EntityIdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    Addresses: t.Intersect([IPAddressesSchema, t.Unknown()]),
    LockToken: t.Intersect([LockTokenSchema, t.Unknown()]),
  },
  { title: 'UpdateIPSetRequest' },
)

export const UpdateManagedRuleSetVersionExpiryDateResponseSchema = t.Object({
  ExpiringVersion: t.Optional(t.Intersect([VersionKeyStringSchema, t.Unknown()])),
  ExpiryTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  NextLockToken: t.Optional(t.Intersect([LockTokenSchema, t.Unknown()])),
})

export const UpdateManagedRuleSetVersionExpiryDateRequestSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    Id: t.Intersect([EntityIdSchema, t.Unknown()]),
    LockToken: t.Intersect([LockTokenSchema, t.Unknown()]),
    VersionToExpire: t.Intersect([VersionKeyStringSchema, t.Unknown()]),
    ExpiryTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { title: 'UpdateManagedRuleSetVersionExpiryDateRequest' },
)

export const UpdateRegexPatternSetResponseSchema = t.Object({
  NextLockToken: t.Optional(t.Intersect([LockTokenSchema, t.Unknown()])),
})

export const UpdateRegexPatternSetRequestSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    Id: t.Intersect([EntityIdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    RegularExpressionList: t.Intersect([RegularExpressionListSchema, t.Unknown()]),
    LockToken: t.Intersect([LockTokenSchema, t.Unknown()]),
  },
  { title: 'UpdateRegexPatternSetRequest' },
)

export const UpdateRuleGroupResponseSchema = t.Object({
  NextLockToken: t.Optional(t.Intersect([LockTokenSchema, t.Unknown()])),
})

export const UpdateRuleGroupRequestSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    Id: t.Intersect([EntityIdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([RulesSchema, t.Unknown()])),
    VisibilityConfig: t.Intersect([VisibilityConfigSchema, t.Unknown()]),
    LockToken: t.Intersect([LockTokenSchema, t.Unknown()]),
    CustomResponseBodies: t.Optional(t.Intersect([CustomResponseBodiesSchema, t.Unknown()])),
  },
  { title: 'UpdateRuleGroupRequest' },
)

export const UpdateWebACLResponseSchema = t.Object({
  NextLockToken: t.Optional(t.Intersect([LockTokenSchema, t.Unknown()])),
})

export const UpdateWebACLRequestSchema = t.Object(
  {
    Name: t.Intersect([EntityNameSchema, t.Unknown()]),
    Scope: t.Intersect([ScopeSchema, t.Unknown()]),
    Id: t.Intersect([EntityIdSchema, t.Unknown()]),
    DefaultAction: t.Intersect([DefaultActionSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([EntityDescriptionSchema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([RulesSchema, t.Unknown()])),
    VisibilityConfig: t.Intersect([VisibilityConfigSchema, t.Unknown()]),
    LockToken: t.Intersect([LockTokenSchema, t.Unknown()]),
    CustomResponseBodies: t.Optional(t.Intersect([CustomResponseBodiesSchema, t.Unknown()])),
    CaptchaConfig: t.Optional(t.Intersect([CaptchaConfigSchema, t.Unknown()])),
    ChallengeConfig: t.Optional(t.Intersect([ChallengeConfigSchema, t.Unknown()])),
    TokenDomains: t.Optional(t.Intersect([TokenDomainsSchema, t.Unknown()])),
    AssociationConfig: t.Optional(t.Intersect([AssociationConfigSchema, t.Unknown()])),
  },
  { title: 'UpdateWebACLRequest' },
)

export const AssociatedResourceTypeSchema = t.Literal('CLOUDFRONT')
