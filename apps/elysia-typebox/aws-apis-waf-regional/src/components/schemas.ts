import { t } from 'elysia'

export const AssociateWebACLResponseSchema = t.Object({})

export const ResourceIdSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 })

export const ResourceArnSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 1224 })

export const AssociateWebACLRequestSchema = t.Object(
  {
    WebACLId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
  },
  { title: 'AssociateWebACLRequest' },
)

export const WAFInternalErrorExceptionSchema = t.Unknown()

export const WAFInvalidAccountExceptionSchema = t.Unknown()

export const WAFInvalidParameterExceptionSchema = t.Unknown()

export const WAFNonexistentItemExceptionSchema = t.Unknown()

export const WAFUnavailableEntityExceptionSchema = t.Unknown()

export const ResourceNameSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 })

export const MatchFieldTypeSchema = t.UnionEnum(
  ['URI', 'QUERY_STRING', 'HEADER', 'METHOD', 'BODY', 'SINGLE_QUERY_ARG', 'ALL_QUERY_ARGS'],
  { default: undefined },
)

export const MatchFieldDataSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 })

export const FieldToMatchSchema = t.Object(
  {
    Type: t.Intersect([MatchFieldTypeSchema, t.Unknown()]),
    Data: t.Optional(t.Intersect([MatchFieldDataSchema, t.Unknown()])),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies where in a web request to look for <code>TargetString</code>.</p>',
  },
)

export const ByteMatchTargetStringSchema = t.String()

export const TextTransformationSchema = t.UnionEnum(
  ['NONE', 'COMPRESS_WHITE_SPACE', 'HTML_ENTITY_DECODE', 'LOWERCASE', 'CMD_LINE', 'URL_DECODE'],
  { default: undefined },
)

export const PositionalConstraintSchema = t.UnionEnum(
  ['EXACTLY', 'STARTS_WITH', 'ENDS_WITH', 'CONTAINS', 'CONTAINS_WORD'],
  { default: undefined },
)

export const ByteMatchTupleSchema = t.Object(
  {
    FieldToMatch: t.Intersect([FieldToMatchSchema, t.Unknown()]),
    TargetString: t.Intersect([ByteMatchTargetStringSchema, t.Unknown()]),
    TextTransformation: t.Intersect([TextTransformationSchema, t.Unknown()]),
    PositionalConstraint: t.Intersect([PositionalConstraintSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The bytes (typically a string that corresponds with ASCII characters) that you want AWS WAF to search for in web requests, the location in requests that you want AWS WAF to search, and other settings.</p>',
  },
)

export const ByteMatchTuplesSchema = t.Array(ByteMatchTupleSchema)

export const ByteMatchSetSchema = t.Object(
  {
    ByteMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    ByteMatchTuples: t.Intersect([ByteMatchTuplesSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>In a <a>GetByteMatchSet</a> request, <code>ByteMatchSet</code> is a complex type that contains the <code>ByteMatchSetId</code> and <code>Name</code> of a <code>ByteMatchSet</code>, and the values that you specified when you updated the <code>ByteMatchSet</code>. </p> <p>A complex type that contains <code>ByteMatchTuple</code> objects, which specify the parts of web requests that you want AWS WAF to inspect and the values that you want AWS WAF to search for. If a <code>ByteMatchSet</code> contains more than one <code>ByteMatchTuple</code> object, a request needs to match the settings in only one <code>ByteMatchTuple</code> to be considered a match.</p>',
  },
)

export const ChangeTokenSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 })

export const CreateByteMatchSetResponseSchema = t.Object({
  ByteMatchSet: t.Optional(t.Intersect([ByteMatchSetSchema, t.Unknown()])),
  ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
})

export const CreateByteMatchSetRequestSchema = t.Object(
  {
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  { title: 'CreateByteMatchSetRequest' },
)

export const WAFDisallowedNameExceptionSchema = t.Unknown()

export const WAFStaleDataExceptionSchema = t.Unknown()

export const WAFLimitsExceededExceptionSchema = t.Unknown()

export const GeoMatchConstraintTypeSchema = t.Literal('Country')

export const GeoMatchConstraintValueSchema = t.UnionEnum(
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
  ],
  { default: undefined },
)

export const GeoMatchConstraintSchema = t.Object(
  {
    Type: t.Intersect([GeoMatchConstraintTypeSchema, t.Unknown()]),
    Value: t.Intersect([GeoMatchConstraintValueSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The country from which web requests originate that you want AWS WAF to search for.</p>',
  },
)

export const GeoMatchConstraintsSchema = t.Array(GeoMatchConstraintSchema)

export const GeoMatchSetSchema = t.Object(
  {
    GeoMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    GeoMatchConstraints: t.Intersect([GeoMatchConstraintsSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains one or more countries that AWS WAF will search for.</p>',
  },
)

export const CreateGeoMatchSetResponseSchema = t.Object({
  GeoMatchSet: t.Optional(t.Intersect([GeoMatchSetSchema, t.Unknown()])),
  ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
})

export const CreateGeoMatchSetRequestSchema = t.Object(
  {
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  { title: 'CreateGeoMatchSetRequest' },
)

export const IPSetDescriptorTypeSchema = t.UnionEnum(['IPV4', 'IPV6'], { default: undefined })

export const IPSetDescriptorValueSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 50,
})

export const IPSetDescriptorSchema = t.Object(
  {
    Type: t.Intersect([IPSetDescriptorTypeSchema, t.Unknown()]),
    Value: t.Intersect([IPSetDescriptorValueSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the IP address type (<code>IPV4</code> or <code>IPV6</code>) and the IP address range (in CIDR format) that web requests originate from.</p>',
  },
)

export const IPSetDescriptorsSchema = t.Array(IPSetDescriptorSchema)

export const IPSetSchema = t.Object(
  {
    IPSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    IPSetDescriptors: t.Intersect([IPSetDescriptorsSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains one or more IP addresses or blocks of IP addresses specified in Classless Inter-Domain Routing (CIDR) notation. AWS WAF supports IPv4 address ranges: /8 and any range between /16 through /32. AWS WAF supports IPv6 address ranges: /24, /32, /48, /56, /64, and /128.</p> <p>To specify an individual IP address, you specify the four-part IP address followed by a <code>/32</code>, for example, 192.0.2.0/32. To block a range of IP addresses, you can specify /8 or any range between /16 through /32 (for IPv4) or /24, /32, /48, /56, /64, or /128 (for IPv6). For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>. </p>',
  },
)

export const CreateIPSetResponseSchema = t.Object(
  {
    IPSet: t.Optional(t.Intersect([IPSetSchema, t.Unknown()])),
    ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
  },
  {
    example: {
      ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f',
      IPSet: {
        IPSetDescriptors: [{ Type: 'IPV4', Value: '192.0.2.44/32' }],
        IPSetId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
        Name: 'MyIPSetFriendlyName',
      },
    },
  },
)

export const CreateIPSetRequestSchema = t.Object(
  {
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  { title: 'CreateIPSetRequest' },
)

export const MetricNameSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 })

export const NegatedSchema = t.Boolean()

export const PredicateTypeSchema = t.UnionEnum(
  [
    'IPMatch',
    'ByteMatch',
    'SqlInjectionMatch',
    'GeoMatch',
    'SizeConstraint',
    'XssMatch',
    'RegexMatch',
  ],
  { default: undefined },
)

export const PredicateSchema = t.Object(
  {
    Negated: t.Intersect([NegatedSchema, t.Unknown()]),
    Type: t.Intersect([PredicateTypeSchema, t.Unknown()]),
    DataId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the <a>ByteMatchSet</a>, <a>IPSet</a>, <a>SqlInjectionMatchSet</a>, <a>XssMatchSet</a>, <a>RegexMatchSet</a>, <a>GeoMatchSet</a>, and <a>SizeConstraintSet</a> objects that you want to add to a <code>Rule</code> and, for each object, indicates whether you want to negate the settings, for example, requests that do NOT originate from the IP address 192.0.2.44. </p>',
  },
)

export const PredicatesSchema = t.Array(PredicateSchema)

export const RateKeySchema = t.Literal('IP')

export const RateLimitSchema = t.Integer({ minimum: 100, maximum: 2000000000 })

export const RateBasedRuleSchema = t.Object(
  {
    RuleId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    MatchPredicates: t.Intersect([PredicatesSchema, t.Unknown()]),
    RateKey: t.Intersect([RateKeySchema, t.Unknown()]),
    RateLimit: t.Intersect([RateLimitSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A <code>RateBasedRule</code> is identical to a regular <a>Rule</a>, with one addition: a <code>RateBasedRule</code> counts the number of requests that arrive from a specified IP address every five minutes. For example, based on recent requests that you\'ve seen from an attacker, you might create a <code>RateBasedRule</code> that includes the following conditions: </p> <ul> <li> <p>The requests come from 192.0.2.44.</p> </li> <li> <p>They contain the value <code>BadBot</code> in the <code>User-Agent</code> header.</p> </li> </ul> <p>In the rule, you also define the rate limit as 1,000.</p> <p>Requests that meet both of these conditions and exceed 1,000 requests every five minutes trigger the rule\'s action (block or count), which is defined in the web ACL.</p>',
  },
)

export const CreateRateBasedRuleResponseSchema = t.Object({
  Rule: t.Optional(t.Intersect([RateBasedRuleSchema, t.Unknown()])),
  ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
})

export const TagKeySchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A tag associated with an AWS resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each AWS resource, up to 50 tags for a resource.</p> <p>Tagging is only available through the API, SDKs, and CLI. You can\'t manage or view tags through the AWS WAF Classic console. You can tag the AWS resources that you manage through AWS WAF Classic: web ACLs, rule groups, and rules. </p>',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 1 })

export const CreateRateBasedRuleRequestSchema = t.Object(
  {
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    MetricName: t.Intersect([MetricNameSchema, t.Unknown()]),
    RateKey: t.Intersect([RateKeySchema, t.Unknown()]),
    RateLimit: t.Intersect([RateLimitSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateRateBasedRuleRequest' },
)

export const WAFTagOperationExceptionSchema = t.Unknown()

export const WAFTagOperationInternalErrorExceptionSchema = t.Unknown()

export const WAFBadRequestExceptionSchema = t.Unknown()

export const RegexMatchTupleSchema = t.Object(
  {
    FieldToMatch: t.Intersect([FieldToMatchSchema, t.Unknown()]),
    TextTransformation: t.Intersect([TextTransformationSchema, t.Unknown()]),
    RegexPatternSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The regular expression pattern that you want AWS WAF to search for in web requests, the location in requests that you want AWS WAF to search, and other settings. Each <code>RegexMatchTuple</code> object contains: </p> <ul> <li> <p>The part of a web request that you want AWS WAF to inspect, such as a query string or the value of the <code>User-Agent</code> header. </p> </li> <li> <p>The identifier of the pattern (a regular expression) that you want AWS WAF to look for. For more information, see <a>RegexPatternSet</a>. </p> </li> <li> <p>Whether to perform any conversions on the request, such as converting it to lowercase, before inspecting it for the specified string.</p> </li> </ul>',
  },
)

export const RegexMatchTuplesSchema = t.Array(RegexMatchTupleSchema)

export const RegexMatchSetSchema = t.Object(
  {
    RegexMatchSetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    RegexMatchTuples: t.Optional(t.Intersect([RegexMatchTuplesSchema, t.Unknown()])),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>In a <a>GetRegexMatchSet</a> request, <code>RegexMatchSet</code> is a complex type that contains the <code>RegexMatchSetId</code> and <code>Name</code> of a <code>RegexMatchSet</code>, and the values that you specified when you updated the <code>RegexMatchSet</code>.</p> <p> The values are contained in a <code>RegexMatchTuple</code> object, which specify the parts of web requests that you want AWS WAF to inspect and the values that you want AWS WAF to search for. If a <code>RegexMatchSet</code> contains more than one <code>RegexMatchTuple</code> object, a request needs to match the settings in only one <code>ByteMatchTuple</code> to be considered a match.</p>',
  },
)

export const CreateRegexMatchSetResponseSchema = t.Object({
  RegexMatchSet: t.Optional(t.Intersect([RegexMatchSetSchema, t.Unknown()])),
  ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
})

export const CreateRegexMatchSetRequestSchema = t.Object(
  {
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  { title: 'CreateRegexMatchSetRequest' },
)

export const RegexPatternStringSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 512 })

export const RegexPatternStringsSchema = t.Array(RegexPatternStringSchema, { maxItems: 10 })

export const RegexPatternSetSchema = t.Object(
  {
    RegexPatternSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    RegexPatternStrings: t.Intersect([RegexPatternStringsSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The <code>RegexPatternSet</code> specifies the regular expression (regex) pattern that you want AWS WAF to search for, such as <code>B[a@]dB[o0]t</code>. You can then configure AWS WAF to reject those requests.</p>',
  },
)

export const CreateRegexPatternSetResponseSchema = t.Object({
  RegexPatternSet: t.Optional(t.Intersect([RegexPatternSetSchema, t.Unknown()])),
  ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
})

export const CreateRegexPatternSetRequestSchema = t.Object(
  {
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  { title: 'CreateRegexPatternSetRequest' },
)

export const RuleSchema = t.Object(
  {
    RuleId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    Predicates: t.Intersect([PredicatesSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A combination of <a>ByteMatchSet</a>, <a>IPSet</a>, and/or <a>SqlInjectionMatchSet</a> objects that identify the web requests that you want to allow, block, or count. For example, you might create a <code>Rule</code> that includes the following predicates:</p> <ul> <li> <p>An <code>IPSet</code> that causes AWS WAF to search for web requests that originate from the IP address <code>192.0.2.44</code> </p> </li> <li> <p>A <code>ByteMatchSet</code> that causes AWS WAF to search for web requests for which the value of the <code>User-Agent</code> header is <code>BadBot</code>.</p> </li> </ul> <p>To match the settings in this <code>Rule</code>, a request must originate from <code>192.0.2.44</code> AND include a <code>User-Agent</code> header for which the value is <code>BadBot</code>.</p>',
  },
)

export const CreateRuleResponseSchema = t.Object(
  {
    Rule: t.Optional(t.Intersect([RuleSchema, t.Unknown()])),
    ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
  },
  {
    example: {
      ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f',
      Rule: {
        MetricName: 'WAFByteHeaderRule',
        Name: 'WAFByteHeaderRule',
        Predicates: [{ DataId: 'MyByteMatchSetID', Negated: false, Type: 'ByteMatch' }],
        RuleId: 'WAFRule-1-Example',
      },
    },
  },
)

export const CreateRuleRequestSchema = t.Object(
  {
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    MetricName: t.Intersect([MetricNameSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateRuleRequest' },
)

export const RuleGroupSchema = t.Object(
  {
    RuleGroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A collection of predefined rules that you can add to a web ACL.</p> <p>Rule groups are subject to the following limits:</p> <ul> <li> <p>Three rule groups per account. You can request an increase to this limit by contacting customer support.</p> </li> <li> <p>One rule group per web ACL.</p> </li> <li> <p>Ten rules per rule group.</p> </li> </ul>',
  },
)

export const CreateRuleGroupResponseSchema = t.Object({
  RuleGroup: t.Optional(t.Intersect([RuleGroupSchema, t.Unknown()])),
  ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
})

export const CreateRuleGroupRequestSchema = t.Object(
  {
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    MetricName: t.Intersect([MetricNameSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateRuleGroupRequest' },
)

export const ComparisonOperatorSchema = t.UnionEnum(['EQ', 'NE', 'LE', 'LT', 'GE', 'GT'], {
  default: undefined,
})

export const SizeSchema = t.Integer({ minimum: 0, maximum: 21474836480 })

export const SizeConstraintSchema = t.Object(
  {
    FieldToMatch: t.Intersect([FieldToMatchSchema, t.Unknown()]),
    TextTransformation: t.Intersect([TextTransformationSchema, t.Unknown()]),
    ComparisonOperator: t.Intersect([ComparisonOperatorSchema, t.Unknown()]),
    Size: t.Intersect([SizeSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies a constraint on the size of a part of the web request. AWS WAF uses the <code>Size</code>, <code>ComparisonOperator</code>, and <code>FieldToMatch</code> to build an expression in the form of "<code>Size</code> <code>ComparisonOperator</code> size in bytes of <code>FieldToMatch</code>". If that expression is true, the <code>SizeConstraint</code> is considered to match.</p>',
  },
)

export const SizeConstraintsSchema = t.Array(SizeConstraintSchema)

export const SizeConstraintSetSchema = t.Object(
  {
    SizeConstraintSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    SizeConstraints: t.Intersect([SizeConstraintsSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A complex type that contains <code>SizeConstraint</code> objects, which specify the parts of web requests that you want AWS WAF to inspect the size of. If a <code>SizeConstraintSet</code> contains more than one <code>SizeConstraint</code> object, a request only needs to match one constraint to be considered a match.</p>',
  },
)

export const CreateSizeConstraintSetResponseSchema = t.Object(
  {
    SizeConstraintSet: t.Optional(t.Intersect([SizeConstraintSetSchema, t.Unknown()])),
    ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
  },
  {
    example: {
      ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f',
      SizeConstraintSet: {
        Name: 'MySampleSizeConstraintSet',
        SizeConstraintSetId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
        SizeConstraints: [
          {
            ComparisonOperator: 'GT',
            FieldToMatch: { Type: 'QUERY_STRING' },
            Size: 0,
            TextTransformation: 'NONE',
          },
        ],
      },
    },
  },
)

export const CreateSizeConstraintSetRequestSchema = t.Object(
  {
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  { title: 'CreateSizeConstraintSetRequest' },
)

export const SqlInjectionMatchTupleSchema = t.Object(
  {
    FieldToMatch: t.Intersect([FieldToMatchSchema, t.Unknown()]),
    TextTransformation: t.Intersect([TextTransformationSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the part of a web request that you want AWS WAF to inspect for snippets of malicious SQL code and, if you want AWS WAF to inspect a header, the name of the header.</p>',
  },
)

export const SqlInjectionMatchTuplesSchema = t.Array(SqlInjectionMatchTupleSchema)

export const SqlInjectionMatchSetSchema = t.Object(
  {
    SqlInjectionMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    SqlInjectionMatchTuples: t.Intersect([SqlInjectionMatchTuplesSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A complex type that contains <code>SqlInjectionMatchTuple</code> objects, which specify the parts of web requests that you want AWS WAF to inspect for snippets of malicious SQL code and, if you want AWS WAF to inspect a header, the name of the header. If a <code>SqlInjectionMatchSet</code> contains more than one <code>SqlInjectionMatchTuple</code> object, a request needs to include snippets of SQL code in only one of the specified parts of the request to be considered a match.</p>',
  },
)

export const CreateSqlInjectionMatchSetResponseSchema = t.Object(
  {
    SqlInjectionMatchSet: t.Optional(t.Intersect([SqlInjectionMatchSetSchema, t.Unknown()])),
    ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
  },
  {
    example: {
      ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f',
      SqlInjectionMatchSet: {
        Name: 'MySQLInjectionMatchSet',
        SqlInjectionMatchSetId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
        SqlInjectionMatchTuples: [
          { FieldToMatch: { Type: 'QUERY_STRING' }, TextTransformation: 'URL_DECODE' },
        ],
      },
    },
    description: 'The response to a <code>CreateSqlInjectionMatchSet</code> request.',
  },
)

export const CreateSqlInjectionMatchSetRequestSchema = t.Object(
  {
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  {
    title: 'CreateSqlInjectionMatchSetRequest',
    description: 'A request to create a <a>SqlInjectionMatchSet</a>.',
  },
)

export const WafActionTypeSchema = t.UnionEnum(['BLOCK', 'ALLOW', 'COUNT'], { default: undefined })

export const WafActionSchema = t.Object(
  { Type: t.Intersect([WafActionTypeSchema, t.Unknown()]) },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>For the action that is associated with a rule in a <code>WebACL</code>, specifies the action that you want AWS WAF to perform when a web request matches all of the conditions in a rule. For the default action in a <code>WebACL</code>, specifies the action that you want AWS WAF to take when a web request doesn\'t match all of the conditions in any of the rules in a <code>WebACL</code>. </p>',
  },
)

export const RulePrioritySchema = t.Integer({ maximum: 9007199254740991 })

export const WafOverrideActionTypeSchema = t.UnionEnum(['NONE', 'COUNT'], { default: undefined })

export const WafOverrideActionSchema = t.Object(
  { Type: t.Intersect([WafOverrideActionTypeSchema, t.Unknown()]) },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The action to take if any rule within the <code>RuleGroup</code> matches a request. </p>',
  },
)

export const WafRuleTypeSchema = t.UnionEnum(['REGULAR', 'RATE_BASED', 'GROUP'], {
  default: undefined,
})

export const ExcludedRuleSchema = t.Object(
  { RuleId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The rule to exclude from a rule group. This is applicable only when the <code>ActivatedRule</code> refers to a <code>RuleGroup</code>. The rule must belong to the <code>RuleGroup</code> that is specified by the <code>ActivatedRule</code>. </p>',
  },
)

export const ExcludedRulesSchema = t.Array(ExcludedRuleSchema)

export const ActivatedRuleSchema = t.Object(
  {
    Priority: t.Intersect([RulePrioritySchema, t.Unknown()]),
    RuleId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Action: t.Optional(t.Intersect([WafActionSchema, t.Unknown()])),
    OverrideAction: t.Optional(t.Intersect([WafOverrideActionSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([WafRuleTypeSchema, t.Unknown()])),
    ExcludedRules: t.Optional(t.Intersect([ExcludedRulesSchema, t.Unknown()])),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The <code>ActivatedRule</code> object in an <a>UpdateWebACL</a> request specifies a <code>Rule</code> that you want to insert or delete, the priority of the <code>Rule</code> in the <code>WebACL</code>, and the action that you want AWS WAF to take when a web request matches the <code>Rule</code> (<code>ALLOW</code>, <code>BLOCK</code>, or <code>COUNT</code>).</p> <p>To specify whether to insert or delete a <code>Rule</code>, use the <code>Action</code> parameter in the <a>WebACLUpdate</a> data type.</p>',
  },
)

export const ActivatedRulesSchema = t.Array(ActivatedRuleSchema)

export const WebACLSchema = t.Object(
  {
    WebACLId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    DefaultAction: t.Intersect([WafActionSchema, t.Unknown()]),
    Rules: t.Intersect([ActivatedRulesSchema, t.Unknown()]),
    WebACLArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains the <code>Rules</code> that identify the requests that you want to allow, block, or count. In a <code>WebACL</code>, you also specify a default action (<code>ALLOW</code> or <code>BLOCK</code>), and the action for each <code>Rule</code> that you add to a <code>WebACL</code>, for example, block requests from specified IP addresses or block requests from specified referrers. You also associate the <code>WebACL</code> with a CloudFront distribution to identify the requests that you want AWS WAF to filter. If you add more than one <code>Rule</code> to a <code>WebACL</code>, a request needs to match only one of the specifications to be allowed, blocked, or counted. For more information, see <a>UpdateWebACL</a>.</p>',
  },
)

export const CreateWebACLResponseSchema = t.Object(
  {
    WebACL: t.Optional(t.Intersect([WebACLSchema, t.Unknown()])),
    ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
  },
  {
    example: {
      ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f',
      WebACL: {
        DefaultAction: { Type: 'ALLOW' },
        MetricName: 'CreateExample',
        Name: 'CreateExample',
        Rules: [{ Action: { Type: 'ALLOW' }, Priority: 1, RuleId: 'WAFRule-1-Example' }],
        WebACLId: 'example-46da-4444-5555-example',
      },
    },
  },
)

export const CreateWebACLRequestSchema = t.Object(
  {
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    MetricName: t.Intersect([MetricNameSchema, t.Unknown()]),
    DefaultAction: t.Intersect([WafActionSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateWebACLRequest' },
)

export const S3ObjectUrlSchema = t.String({ minLength: 1 })

export const CreateWebACLMigrationStackResponseSchema = t.Object({
  S3ObjectUrl: t.Intersect([S3ObjectUrlSchema, t.Unknown()]),
})

export const S3BucketNameSchema = t.String({
  pattern: '^aws-waf-migration-[0-9A-Za-z\\.\\-_]*',
  minLength: 3,
  maxLength: 63,
})

export const IgnoreUnsupportedTypeSchema = t.Boolean()

export const CreateWebACLMigrationStackRequestSchema = t.Object(
  {
    WebACLId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    S3BucketName: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    IgnoreUnsupportedType: t.Intersect([IgnoreUnsupportedTypeSchema, t.Unknown()]),
  },
  { title: 'CreateWebACLMigrationStackRequest' },
)

export const WAFInvalidOperationExceptionSchema = t.Unknown()

export const WAFEntityMigrationExceptionSchema = t.Unknown()

export const XssMatchTupleSchema = t.Object(
  {
    FieldToMatch: t.Intersect([FieldToMatchSchema, t.Unknown()]),
    TextTransformation: t.Intersect([TextTransformationSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the part of a web request that you want AWS WAF to inspect for cross-site scripting attacks and, if you want AWS WAF to inspect a header, the name of the header.</p>',
  },
)

export const XssMatchTuplesSchema = t.Array(XssMatchTupleSchema)

export const XssMatchSetSchema = t.Object(
  {
    XssMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    XssMatchTuples: t.Intersect([XssMatchTuplesSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A complex type that contains <code>XssMatchTuple</code> objects, which specify the parts of web requests that you want AWS WAF to inspect for cross-site scripting attacks and, if you want AWS WAF to inspect a header, the name of the header. If a <code>XssMatchSet</code> contains more than one <code>XssMatchTuple</code> object, a request needs to include cross-site scripting attacks in only one of the specified parts of the request to be considered a match.</p>',
  },
)

export const CreateXssMatchSetResponseSchema = t.Object(
  {
    XssMatchSet: t.Optional(t.Intersect([XssMatchSetSchema, t.Unknown()])),
    ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
  },
  {
    example: {
      ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f',
      XssMatchSet: {
        Name: 'MySampleXssMatchSet',
        XssMatchSetId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
        XssMatchTuples: [
          { FieldToMatch: { Type: 'QUERY_STRING' }, TextTransformation: 'URL_DECODE' },
        ],
      },
    },
    description: 'The response to a <code>CreateXssMatchSet</code> request.',
  },
)

export const CreateXssMatchSetRequestSchema = t.Object(
  {
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  { title: 'CreateXssMatchSetRequest', description: 'A request to create an <a>XssMatchSet</a>.' },
)

export const DeleteByteMatchSetResponseSchema = t.Object(
  { ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])) },
  { example: { ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' } },
)

export const DeleteByteMatchSetRequestSchema = t.Object(
  {
    ByteMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  { title: 'DeleteByteMatchSetRequest' },
)

export const WAFReferencedItemExceptionSchema = t.Unknown()

export const WAFNonEmptyEntityExceptionSchema = t.Unknown()

export const DeleteGeoMatchSetResponseSchema = t.Object({
  ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
})

export const DeleteGeoMatchSetRequestSchema = t.Object(
  {
    GeoMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  { title: 'DeleteGeoMatchSetRequest' },
)

export const DeleteIPSetResponseSchema = t.Object(
  { ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])) },
  { example: { ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' } },
)

export const DeleteIPSetRequestSchema = t.Object(
  {
    IPSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  { title: 'DeleteIPSetRequest' },
)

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

export const DeleteRateBasedRuleResponseSchema = t.Object({
  ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
})

export const DeleteRateBasedRuleRequestSchema = t.Object(
  {
    RuleId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  { title: 'DeleteRateBasedRuleRequest' },
)

export const DeleteRegexMatchSetResponseSchema = t.Object({
  ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
})

export const DeleteRegexMatchSetRequestSchema = t.Object(
  {
    RegexMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  { title: 'DeleteRegexMatchSetRequest' },
)

export const DeleteRegexPatternSetResponseSchema = t.Object({
  ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
})

export const DeleteRegexPatternSetRequestSchema = t.Object(
  {
    RegexPatternSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  { title: 'DeleteRegexPatternSetRequest' },
)

export const DeleteRuleResponseSchema = t.Object(
  { ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])) },
  { example: { ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' } },
)

export const DeleteRuleRequestSchema = t.Object(
  {
    RuleId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  { title: 'DeleteRuleRequest' },
)

export const DeleteRuleGroupResponseSchema = t.Object({
  ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
})

export const DeleteRuleGroupRequestSchema = t.Object(
  {
    RuleGroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  { title: 'DeleteRuleGroupRequest' },
)

export const DeleteSizeConstraintSetResponseSchema = t.Object(
  { ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])) },
  { example: { ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' } },
)

export const DeleteSizeConstraintSetRequestSchema = t.Object(
  {
    SizeConstraintSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  { title: 'DeleteSizeConstraintSetRequest' },
)

export const DeleteSqlInjectionMatchSetResponseSchema = t.Object(
  { ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])) },
  {
    example: { ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' },
    description: 'The response to a request to delete a <a>SqlInjectionMatchSet</a> from AWS WAF.',
  },
)

export const DeleteSqlInjectionMatchSetRequestSchema = t.Object(
  {
    SqlInjectionMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  {
    title: 'DeleteSqlInjectionMatchSetRequest',
    description: 'A request to delete a <a>SqlInjectionMatchSet</a> from AWS WAF.',
  },
)

export const DeleteWebACLResponseSchema = t.Object(
  { ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])) },
  { example: { ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' } },
)

export const DeleteWebACLRequestSchema = t.Object(
  {
    WebACLId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  { title: 'DeleteWebACLRequest' },
)

export const DeleteXssMatchSetResponseSchema = t.Object(
  { ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])) },
  {
    example: { ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' },
    description: 'The response to a request to delete an <a>XssMatchSet</a> from AWS WAF.',
  },
)

export const DeleteXssMatchSetRequestSchema = t.Object(
  {
    XssMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  {
    title: 'DeleteXssMatchSetRequest',
    description: 'A request to delete an <a>XssMatchSet</a> from AWS WAF.',
  },
)

export const DisassociateWebACLResponseSchema = t.Object({})

export const DisassociateWebACLRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'DisassociateWebACLRequest' },
)

export const GetByteMatchSetResponseSchema = t.Object(
  { ByteMatchSet: t.Optional(t.Intersect([ByteMatchSetSchema, t.Unknown()])) },
  {
    example: {
      ByteMatchSet: {
        ByteMatchSetId: 'exampleIDs3t-46da-4fdb-b8d5-abc321j569j5',
        ByteMatchTuples: [
          {
            FieldToMatch: { Data: 'referer', Type: 'HEADER' },
            PositionalConstraint: 'CONTAINS',
            TargetString: 'badrefer1',
            TextTransformation: 'NONE',
          },
        ],
        Name: 'ByteMatchNameExample',
      },
    },
  },
)

export const GetByteMatchSetRequestSchema = t.Object(
  { ByteMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetByteMatchSetRequest' },
)

export const GetChangeTokenResponseSchema = t.Object(
  { ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])) },
  { example: { ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' } },
)

export const GetChangeTokenRequestSchema = t.Object({}, { title: 'GetChangeTokenRequest' })

export const ChangeTokenStatusSchema = t.UnionEnum(['PROVISIONED', 'PENDING', 'INSYNC'], {
  default: undefined,
})

export const GetChangeTokenStatusResponseSchema = t.Object(
  { ChangeTokenStatus: t.Optional(t.Intersect([ChangeTokenStatusSchema, t.Unknown()])) },
  { example: { ChangeTokenStatus: 'PENDING' } },
)

export const GetChangeTokenStatusRequestSchema = t.Object(
  { ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]) },
  { title: 'GetChangeTokenStatusRequest' },
)

export const GetGeoMatchSetResponseSchema = t.Object({
  GeoMatchSet: t.Optional(t.Intersect([GeoMatchSetSchema, t.Unknown()])),
})

export const GetGeoMatchSetRequestSchema = t.Object(
  { GeoMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetGeoMatchSetRequest' },
)

export const GetIPSetResponseSchema = t.Object(
  { IPSet: t.Optional(t.Intersect([IPSetSchema, t.Unknown()])) },
  {
    example: {
      IPSet: {
        IPSetDescriptors: [{ Type: 'IPV4', Value: '192.0.2.44/32' }],
        IPSetId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
        Name: 'MyIPSetFriendlyName',
      },
    },
  },
)

export const GetIPSetRequestSchema = t.Object(
  { IPSetId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetIPSetRequest' },
)

export const LogDestinationConfigsSchema = t.Array(ResourceArnSchema, { minItems: 1, maxItems: 1 })

export const RedactedFieldsSchema = t.Array(FieldToMatchSchema)

export const LoggingConfigurationSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    LogDestinationConfigs: t.Intersect([LogDestinationConfigsSchema, t.Unknown()]),
    RedactedFields: t.Optional(t.Intersect([RedactedFieldsSchema, t.Unknown()])),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The Amazon Kinesis Data Firehose, <code>RedactedFields</code> information, and the web ACL Amazon Resource Name (ARN).</p>',
  },
)

export const GetLoggingConfigurationResponseSchema = t.Object({
  LoggingConfiguration: t.Optional(t.Intersect([LoggingConfigurationSchema, t.Unknown()])),
})

export const GetLoggingConfigurationRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'GetLoggingConfigurationRequest' },
)

export const PolicyStringSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 395000 })

export const GetPermissionPolicyResponseSchema = t.Object({
  Policy: t.Optional(t.Intersect([PolicyStringSchema, t.Unknown()])),
})

export const GetPermissionPolicyRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'GetPermissionPolicyRequest' },
)

export const GetRateBasedRuleResponseSchema = t.Object({
  Rule: t.Optional(t.Intersect([RateBasedRuleSchema, t.Unknown()])),
})

export const GetRateBasedRuleRequestSchema = t.Object(
  { RuleId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetRateBasedRuleRequest' },
)

export const ManagedKeySchema = t.String()

export const ManagedKeysSchema = t.Array(ManagedKeySchema)

export const NextMarkerSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 1224 })

export const GetRateBasedRuleManagedKeysResponseSchema = t.Object({
  ManagedKeys: t.Optional(t.Intersect([ManagedKeysSchema, t.Unknown()])),
  NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
})

export const GetRateBasedRuleManagedKeysRequestSchema = t.Object(
  {
    RuleId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
  },
  { title: 'GetRateBasedRuleManagedKeysRequest' },
)

export const GetRegexMatchSetResponseSchema = t.Object({
  RegexMatchSet: t.Optional(t.Intersect([RegexMatchSetSchema, t.Unknown()])),
})

export const GetRegexMatchSetRequestSchema = t.Object(
  { RegexMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetRegexMatchSetRequest' },
)

export const GetRegexPatternSetResponseSchema = t.Object({
  RegexPatternSet: t.Optional(t.Intersect([RegexPatternSetSchema, t.Unknown()])),
})

export const GetRegexPatternSetRequestSchema = t.Object(
  { RegexPatternSetId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetRegexPatternSetRequest' },
)

export const GetRuleResponseSchema = t.Object(
  { Rule: t.Optional(t.Intersect([RuleSchema, t.Unknown()])) },
  {
    example: {
      Rule: {
        MetricName: 'WAFByteHeaderRule',
        Name: 'WAFByteHeaderRule',
        Predicates: [{ DataId: 'MyByteMatchSetID', Negated: false, Type: 'ByteMatch' }],
        RuleId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
      },
    },
  },
)

export const GetRuleRequestSchema = t.Object(
  { RuleId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetRuleRequest' },
)

export const GetRuleGroupResponseSchema = t.Object({
  RuleGroup: t.Optional(t.Intersect([RuleGroupSchema, t.Unknown()])),
})

export const GetRuleGroupRequestSchema = t.Object(
  { RuleGroupId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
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
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The response from a <a>GetSampledRequests</a> request includes an <code>HTTPHeader</code> complex type that appears as <code>Headers</code> in the response syntax. <code>HTTPHeader</code> contains the names and values of all of the headers that appear in one of the web requests that were returned by <code>GetSampledRequests</code>. </p>',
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
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The response from a <a>GetSampledRequests</a> request includes an <code>HTTPRequest</code> complex type that appears as <code>Request</code> in the response syntax. <code>HTTPRequest</code> contains information about one of the web requests that were returned by <code>GetSampledRequests</code>. </p>',
  },
)

export const SampleWeightSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const TimestampSchema = t.Date()

export const ActionSchema = t.String()

export const SampledHTTPRequestSchema = t.Object(
  {
    Request: t.Intersect([HTTPRequestSchema, t.Unknown()]),
    Weight: t.Intersect([SampleWeightSchema, t.Unknown()]),
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
    RuleWithinRuleGroup: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The response from a <a>GetSampledRequests</a> request includes a <code>SampledHTTPRequests</code> complex type that appears as <code>SampledRequests</code> in the response syntax. <code>SampledHTTPRequests</code> contains one <code>SampledHTTPRequest</code> object for each web request that is returned by <code>GetSampledRequests</code>.</p>',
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
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>In a <a>GetSampledRequests</a> request, the <code>StartTime</code> and <code>EndTime</code> objects specify the time range for which you want AWS WAF to return a sample of web requests.</p> <p>You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. </p> <p>In a <a>GetSampledRequests</a> response, the <code>StartTime</code> and <code>EndTime</code> objects specify the time range for which AWS WAF actually returned a sample of web requests. AWS WAF gets the specified number of requests from among the first 5,000 requests that your AWS resource receives during the specified time period. If your resource receives more than 5,000 requests during that period, AWS WAF stops sampling after the 5,000th request. In that case, <code>EndTime</code> is the time that AWS WAF received the 5,000th request. </p>',
  },
)

export const GetSampledRequestsResponseSchema = t.Object(
  {
    SampledRequests: t.Optional(t.Intersect([SampledHTTPRequestsSchema, t.Unknown()])),
    PopulationSize: t.Optional(t.Intersect([PopulationSizeSchema, t.Unknown()])),
    TimeWindow: t.Optional(t.Intersect([TimeWindowSchema, t.Unknown()])),
  },
  {
    example: {
      PopulationSize: 50,
      SampledRequests: [
        {
          Action: 'BLOCK',
          Request: {
            ClientIP: '192.0.2.44',
            Country: 'US',
            HTTPVersion: 'HTTP/1.1',
            Headers: [{ Name: 'User-Agent', Value: 'BadBot ' }],
            Method: 'HEAD',
          },
          Timestamp: '2016-09-27T14:55Z',
          Weight: 1,
        },
      ],
      TimeWindow: { EndTime: '2016-09-27T15:50Z', StartTime: '2016-09-27T14:50Z' },
    },
  },
)

export const GetSampledRequestsMaxItemsSchema = t.Integer({ minimum: 1, maximum: 500 })

export const GetSampledRequestsRequestSchema = t.Object(
  {
    WebAclId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    RuleId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    TimeWindow: t.Intersect([TimeWindowSchema, t.Unknown()]),
    MaxItems: t.Intersect([GetSampledRequestsMaxItemsSchema, t.Unknown()]),
  },
  { title: 'GetSampledRequestsRequest' },
)

export const GetSizeConstraintSetResponseSchema = t.Object(
  { SizeConstraintSet: t.Optional(t.Intersect([SizeConstraintSetSchema, t.Unknown()])) },
  {
    example: {
      SizeConstraintSet: {
        Name: 'MySampleSizeConstraintSet',
        SizeConstraintSetId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
        SizeConstraints: [
          {
            ComparisonOperator: 'GT',
            FieldToMatch: { Type: 'QUERY_STRING' },
            Size: 0,
            TextTransformation: 'NONE',
          },
        ],
      },
    },
  },
)

export const GetSizeConstraintSetRequestSchema = t.Object(
  { SizeConstraintSetId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetSizeConstraintSetRequest' },
)

export const GetSqlInjectionMatchSetResponseSchema = t.Object(
  { SqlInjectionMatchSet: t.Optional(t.Intersect([SqlInjectionMatchSetSchema, t.Unknown()])) },
  {
    example: {
      SqlInjectionMatchSet: {
        Name: 'MySQLInjectionMatchSet',
        SqlInjectionMatchSetId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
        SqlInjectionMatchTuples: [
          { FieldToMatch: { Type: 'QUERY_STRING' }, TextTransformation: 'URL_DECODE' },
        ],
      },
    },
    description: 'The response to a <a>GetSqlInjectionMatchSet</a> request.',
  },
)

export const GetSqlInjectionMatchSetRequestSchema = t.Object(
  { SqlInjectionMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  {
    title: 'GetSqlInjectionMatchSetRequest',
    description: 'A request to get a <a>SqlInjectionMatchSet</a>.',
  },
)

export const GetWebACLResponseSchema = t.Object(
  { WebACL: t.Optional(t.Intersect([WebACLSchema, t.Unknown()])) },
  {
    example: {
      WebACL: {
        DefaultAction: { Type: 'ALLOW' },
        MetricName: 'CreateExample',
        Name: 'CreateExample',
        Rules: [{ Action: { Type: 'ALLOW' }, Priority: 1, RuleId: 'WAFRule-1-Example' }],
        WebACLId: 'createwebacl-1472061481310',
      },
    },
  },
)

export const GetWebACLRequestSchema = t.Object(
  { WebACLId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetWebACLRequest' },
)

export const WebACLSummarySchema = t.Object(
  {
    WebACLId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains the identifier and the name or description of the <a>WebACL</a>.</p>',
  },
)

export const GetWebACLForResourceResponseSchema = t.Object({
  WebACLSummary: t.Optional(t.Intersect([WebACLSummarySchema, t.Unknown()])),
})

export const GetWebACLForResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'GetWebACLForResourceRequest' },
)

export const GetXssMatchSetResponseSchema = t.Object(
  { XssMatchSet: t.Optional(t.Intersect([XssMatchSetSchema, t.Unknown()])) },
  {
    example: {
      XssMatchSet: {
        Name: 'MySampleXssMatchSet',
        XssMatchSetId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
        XssMatchTuples: [
          { FieldToMatch: { Type: 'QUERY_STRING' }, TextTransformation: 'URL_DECODE' },
        ],
      },
    },
    description: 'The response to a <a>GetXssMatchSet</a> request.',
  },
)

export const GetXssMatchSetRequestSchema = t.Object(
  { XssMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { title: 'GetXssMatchSetRequest', description: 'A request to get an <a>XssMatchSet</a>.' },
)

export const ListActivatedRulesInRuleGroupResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
  ActivatedRules: t.Optional(t.Intersect([ActivatedRulesSchema, t.Unknown()])),
})

export const PaginationLimitSchema = t.Integer({ minimum: 0, maximum: 100 })

export const ListActivatedRulesInRuleGroupRequestSchema = t.Object(
  {
    RuleGroupId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListActivatedRulesInRuleGroupRequest' },
)

export const ByteMatchSetSummarySchema = t.Object(
  {
    ByteMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returned by <a>ListByteMatchSets</a>. Each <code>ByteMatchSetSummary</code> object includes the <code>Name</code> and <code>ByteMatchSetId</code> for one <a>ByteMatchSet</a>.</p>',
  },
)

export const ByteMatchSetSummariesSchema = t.Array(ByteMatchSetSummarySchema)

export const ListByteMatchSetsResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
  ByteMatchSets: t.Optional(t.Intersect([ByteMatchSetSummariesSchema, t.Unknown()])),
})

export const ListByteMatchSetsRequestSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListByteMatchSetsRequest' },
)

export const GeoMatchSetSummarySchema = t.Object(
  {
    GeoMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains the identifier and the name of the <code>GeoMatchSet</code>.</p>',
  },
)

export const GeoMatchSetSummariesSchema = t.Array(GeoMatchSetSummarySchema)

export const ListGeoMatchSetsResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
  GeoMatchSets: t.Optional(t.Intersect([GeoMatchSetSummariesSchema, t.Unknown()])),
})

export const ListGeoMatchSetsRequestSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListGeoMatchSetsRequest' },
)

export const IPSetSummarySchema = t.Object(
  {
    IPSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains the identifier and the name of the <code>IPSet</code>.</p>',
  },
)

export const IPSetSummariesSchema = t.Array(IPSetSummarySchema)

export const ListIPSetsResponseSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    IPSets: t.Optional(t.Intersect([IPSetSummariesSchema, t.Unknown()])),
  },
  {
    example: {
      IPSets: [{ IPSetId: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f', Name: 'MyIPSetFriendlyName' }],
    },
  },
)

export const ListIPSetsRequestSchema = t.Object(
  {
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
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListLoggingConfigurationsRequest' },
)

export const RuleSummarySchema = t.Object(
  {
    RuleId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains the identifier and the friendly name or description of the <code>Rule</code>.</p>',
  },
)

export const RuleSummariesSchema = t.Array(RuleSummarySchema)

export const ListRateBasedRulesResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
  Rules: t.Optional(t.Intersect([RuleSummariesSchema, t.Unknown()])),
})

export const ListRateBasedRulesRequestSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListRateBasedRulesRequest' },
)

export const RegexMatchSetSummarySchema = t.Object(
  {
    RegexMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returned by <a>ListRegexMatchSets</a>. Each <code>RegexMatchSetSummary</code> object includes the <code>Name</code> and <code>RegexMatchSetId</code> for one <a>RegexMatchSet</a>.</p>',
  },
)

export const RegexMatchSetSummariesSchema = t.Array(RegexMatchSetSummarySchema)

export const ListRegexMatchSetsResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
  RegexMatchSets: t.Optional(t.Intersect([RegexMatchSetSummariesSchema, t.Unknown()])),
})

export const ListRegexMatchSetsRequestSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListRegexMatchSetsRequest' },
)

export const RegexPatternSetSummarySchema = t.Object(
  {
    RegexPatternSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returned by <a>ListRegexPatternSets</a>. Each <code>RegexPatternSetSummary</code> object includes the <code>Name</code> and <code>RegexPatternSetId</code> for one <a>RegexPatternSet</a>.</p>',
  },
)

export const RegexPatternSetSummariesSchema = t.Array(RegexPatternSetSummarySchema)

export const ListRegexPatternSetsResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
  RegexPatternSets: t.Optional(t.Intersect([RegexPatternSetSummariesSchema, t.Unknown()])),
})

export const ListRegexPatternSetsRequestSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListRegexPatternSetsRequest' },
)

export const ResourceArnsSchema = t.Array(ResourceArnSchema)

export const ListResourcesForWebACLResponseSchema = t.Object({
  ResourceArns: t.Optional(t.Intersect([ResourceArnsSchema, t.Unknown()])),
})

export const ResourceTypeSchema = t.UnionEnum(['APPLICATION_LOAD_BALANCER', 'API_GATEWAY'], {
  default: undefined,
})

export const ListResourcesForWebACLRequestSchema = t.Object(
  {
    WebACLId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
  },
  { title: 'ListResourcesForWebACLRequest' },
)

export const RuleGroupSummarySchema = t.Object(
  {
    RuleGroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains the identifier and the friendly name or description of the <code>RuleGroup</code>.</p>',
  },
)

export const RuleGroupSummariesSchema = t.Array(RuleGroupSummarySchema)

export const ListRuleGroupsResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
  RuleGroups: t.Optional(t.Intersect([RuleGroupSummariesSchema, t.Unknown()])),
})

export const ListRuleGroupsRequestSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListRuleGroupsRequest' },
)

export const ListRulesResponseSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([RuleSummariesSchema, t.Unknown()])),
  },
  { example: { Rules: [{ Name: 'WAFByteHeaderRule', RuleId: 'WAFRule-1-Example' }] } },
)

export const ListRulesRequestSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListRulesRequest' },
)

export const SizeConstraintSetSummarySchema = t.Object(
  {
    SizeConstraintSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The <code>Id</code> and <code>Name</code> of a <code>SizeConstraintSet</code>.</p>',
  },
)

export const SizeConstraintSetSummariesSchema = t.Array(SizeConstraintSetSummarySchema)

export const ListSizeConstraintSetsResponseSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    SizeConstraintSets: t.Optional(t.Intersect([SizeConstraintSetSummariesSchema, t.Unknown()])),
  },
  {
    example: {
      SizeConstraintSets: [
        {
          Name: 'MySampleSizeConstraintSet',
          SizeConstraintSetId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
        },
      ],
    },
  },
)

export const ListSizeConstraintSetsRequestSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListSizeConstraintSetsRequest' },
)

export const SqlInjectionMatchSetSummarySchema = t.Object(
  {
    SqlInjectionMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The <code>Id</code> and <code>Name</code> of a <code>SqlInjectionMatchSet</code>.</p>',
  },
)

export const SqlInjectionMatchSetSummariesSchema = t.Array(SqlInjectionMatchSetSummarySchema)

export const ListSqlInjectionMatchSetsResponseSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    SqlInjectionMatchSets: t.Optional(
      t.Intersect([SqlInjectionMatchSetSummariesSchema, t.Unknown()]),
    ),
  },
  {
    example: {
      SqlInjectionMatchSets: [
        {
          Name: 'MySQLInjectionMatchSet',
          SqlInjectionMatchSetId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
        },
      ],
    },
    description: 'The response to a <a>ListSqlInjectionMatchSets</a> request.',
  },
)

export const ListSqlInjectionMatchSetsRequestSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  {
    title: 'ListSqlInjectionMatchSetsRequest',
    description:
      'A request to list the <a>SqlInjectionMatchSet</a> objects created by the current AWS account.',
  },
)

export const SubscribedRuleGroupSummarySchema = t.Object(
  {
    RuleGroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    MetricName: t.Intersect([MetricNameSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A summary of the rule groups you are subscribed to.</p>',
  },
)

export const SubscribedRuleGroupSummariesSchema = t.Array(SubscribedRuleGroupSummarySchema)

export const ListSubscribedRuleGroupsResponseSchema = t.Object({
  NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
  RuleGroups: t.Optional(t.Intersect([SubscribedRuleGroupSummariesSchema, t.Unknown()])),
})

export const ListSubscribedRuleGroupsRequestSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListSubscribedRuleGroupsRequest' },
)

export const TagInfoForResourceSchema = t.Object(
  {
    ResourceARN: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Information for a tag associated with an AWS resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each AWS resource, up to 50 tags for a resource.</p> <p>Tagging is only available through the API, SDKs, and CLI. You can\'t manage or view tags through the AWS WAF Classic console. You can tag the AWS resources that you manage through AWS WAF Classic: web ACLs, rule groups, and rules. </p>',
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

export const ListWebACLsResponseSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    WebACLs: t.Optional(t.Intersect([WebACLSummariesSchema, t.Unknown()])),
  },
  { example: { WebACLs: [{ Name: 'WebACLexample', WebACLId: 'webacl-1472061481310' }] } },
)

export const ListWebACLsRequestSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  { title: 'ListWebACLsRequest' },
)

export const XssMatchSetSummarySchema = t.Object(
  {
    XssMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The <code>Id</code> and <code>Name</code> of an <code>XssMatchSet</code>.</p>',
  },
)

export const XssMatchSetSummariesSchema = t.Array(XssMatchSetSummarySchema)

export const ListXssMatchSetsResponseSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    XssMatchSets: t.Optional(t.Intersect([XssMatchSetSummariesSchema, t.Unknown()])),
  },
  {
    example: {
      XssMatchSets: [
        { Name: 'MySampleXssMatchSet', XssMatchSetId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5' },
      ],
    },
    description: 'The response to a <a>ListXssMatchSets</a> request.',
  },
)

export const ListXssMatchSetsRequestSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([NextMarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PaginationLimitSchema, t.Unknown()])),
  },
  {
    title: 'ListXssMatchSetsRequest',
    description:
      'A request to list the <a>XssMatchSet</a> objects created by the current AWS account.',
  },
)

export const PutLoggingConfigurationResponseSchema = t.Object({
  LoggingConfiguration: t.Optional(t.Intersect([LoggingConfigurationSchema, t.Unknown()])),
})

export const PutLoggingConfigurationRequestSchema = t.Object(
  { LoggingConfiguration: t.Intersect([LoggingConfigurationSchema, t.Unknown()]) },
  { title: 'PutLoggingConfigurationRequest' },
)

export const WAFServiceLinkedRoleErrorExceptionSchema = t.Unknown()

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

export const UpdateByteMatchSetResponseSchema = t.Object(
  { ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])) },
  { example: { ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' } },
)

export const ChangeActionSchema = t.UnionEnum(['INSERT', 'DELETE'], { default: undefined })

export const ByteMatchSetUpdateSchema = t.Object(
  {
    Action: t.Intersect([ChangeActionSchema, t.Unknown()]),
    ByteMatchTuple: t.Intersect([ByteMatchTupleSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>In an <a>UpdateByteMatchSet</a> request, <code>ByteMatchSetUpdate</code> specifies whether to insert or delete a <a>ByteMatchTuple</a> and includes the settings for the <code>ByteMatchTuple</code>.</p>',
  },
)

export const ByteMatchSetUpdatesSchema = t.Array(ByteMatchSetUpdateSchema, { minItems: 1 })

export const UpdateByteMatchSetRequestSchema = t.Object(
  {
    ByteMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
    Updates: t.Intersect([ByteMatchSetUpdatesSchema, t.Unknown()]),
  },
  { title: 'UpdateByteMatchSetRequest' },
)

export const WAFNonexistentContainerExceptionSchema = t.Unknown()

export const UpdateGeoMatchSetResponseSchema = t.Object({
  ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
})

export const GeoMatchSetUpdateSchema = t.Object(
  {
    Action: t.Intersect([ChangeActionSchema, t.Unknown()]),
    GeoMatchConstraint: t.Intersect([GeoMatchConstraintSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the type of update to perform to an <a>GeoMatchSet</a> with <a>UpdateGeoMatchSet</a>.</p>',
  },
)

export const GeoMatchSetUpdatesSchema = t.Array(GeoMatchSetUpdateSchema, { minItems: 1 })

export const UpdateGeoMatchSetRequestSchema = t.Object(
  {
    GeoMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
    Updates: t.Intersect([GeoMatchSetUpdatesSchema, t.Unknown()]),
  },
  { title: 'UpdateGeoMatchSetRequest' },
)

export const UpdateIPSetResponseSchema = t.Object(
  { ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])) },
  { example: { ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' } },
)

export const IPSetUpdateSchema = t.Object(
  {
    Action: t.Intersect([ChangeActionSchema, t.Unknown()]),
    IPSetDescriptor: t.Intersect([IPSetDescriptorSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the type of update to perform to an <a>IPSet</a> with <a>UpdateIPSet</a>.</p>',
  },
)

export const IPSetUpdatesSchema = t.Array(IPSetUpdateSchema, { minItems: 1 })

export const UpdateIPSetRequestSchema = t.Object(
  {
    IPSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
    Updates: t.Intersect([IPSetUpdatesSchema, t.Unknown()]),
  },
  { title: 'UpdateIPSetRequest' },
)

export const UpdateRateBasedRuleResponseSchema = t.Object({
  ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
})

export const RuleUpdateSchema = t.Object(
  {
    Action: t.Intersect([ChangeActionSchema, t.Unknown()]),
    Predicate: t.Intersect([PredicateSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies a <code>Predicate</code> (such as an <code>IPSet</code>) and indicates whether you want to add it to a <code>Rule</code> or delete it from a <code>Rule</code>.</p>',
  },
)

export const RuleUpdatesSchema = t.Array(RuleUpdateSchema)

export const UpdateRateBasedRuleRequestSchema = t.Object(
  {
    RuleId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
    Updates: t.Intersect([RuleUpdatesSchema, t.Unknown()]),
    RateLimit: t.Intersect([RateLimitSchema, t.Unknown()]),
  },
  { title: 'UpdateRateBasedRuleRequest' },
)

export const UpdateRegexMatchSetResponseSchema = t.Object({
  ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
})

export const RegexMatchSetUpdateSchema = t.Object(
  {
    Action: t.Intersect([ChangeActionSchema, t.Unknown()]),
    RegexMatchTuple: t.Intersect([RegexMatchTupleSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>In an <a>UpdateRegexMatchSet</a> request, <code>RegexMatchSetUpdate</code> specifies whether to insert or delete a <a>RegexMatchTuple</a> and includes the settings for the <code>RegexMatchTuple</code>.</p>',
  },
)

export const RegexMatchSetUpdatesSchema = t.Array(RegexMatchSetUpdateSchema, { minItems: 1 })

export const UpdateRegexMatchSetRequestSchema = t.Object(
  {
    RegexMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Updates: t.Intersect([RegexMatchSetUpdatesSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  { title: 'UpdateRegexMatchSetRequest' },
)

export const UpdateRegexPatternSetResponseSchema = t.Object({
  ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
})

export const RegexPatternSetUpdateSchema = t.Object(
  {
    Action: t.Intersect([ChangeActionSchema, t.Unknown()]),
    RegexPatternString: t.Intersect([RegexPatternStringSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>In an <a>UpdateRegexPatternSet</a> request, <code>RegexPatternSetUpdate</code> specifies whether to insert or delete a <code>RegexPatternString</code> and includes the settings for the <code>RegexPatternString</code>.</p>',
  },
)

export const RegexPatternSetUpdatesSchema = t.Array(RegexPatternSetUpdateSchema, { minItems: 1 })

export const UpdateRegexPatternSetRequestSchema = t.Object(
  {
    RegexPatternSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Updates: t.Intersect([RegexPatternSetUpdatesSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  { title: 'UpdateRegexPatternSetRequest' },
)

export const WAFInvalidRegexPatternExceptionSchema = t.Unknown()

export const UpdateRuleResponseSchema = t.Object(
  { ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])) },
  { example: { ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' } },
)

export const UpdateRuleRequestSchema = t.Object(
  {
    RuleId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
    Updates: t.Intersect([RuleUpdatesSchema, t.Unknown()]),
  },
  { title: 'UpdateRuleRequest' },
)

export const UpdateRuleGroupResponseSchema = t.Object({
  ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])),
})

export const RuleGroupUpdateSchema = t.Object(
  {
    Action: t.Intersect([ChangeActionSchema, t.Unknown()]),
    ActivatedRule: t.Intersect([ActivatedRuleSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies an <code>ActivatedRule</code> and indicates whether you want to add it to a <code>RuleGroup</code> or delete it from a <code>RuleGroup</code>.</p>',
  },
)

export const RuleGroupUpdatesSchema = t.Array(RuleGroupUpdateSchema, { minItems: 1 })

export const UpdateRuleGroupRequestSchema = t.Object(
  {
    RuleGroupId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Updates: t.Intersect([RuleGroupUpdatesSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
  },
  { title: 'UpdateRuleGroupRequest' },
)

export const UpdateSizeConstraintSetResponseSchema = t.Object(
  { ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])) },
  { example: { ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' } },
)

export const SizeConstraintSetUpdateSchema = t.Object(
  {
    Action: t.Intersect([ChangeActionSchema, t.Unknown()]),
    SizeConstraint: t.Intersect([SizeConstraintSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the part of a web request that you want to inspect the size of and indicates whether you want to add the specification to a <a>SizeConstraintSet</a> or delete it from a <code>SizeConstraintSet</code>.</p>',
  },
)

export const SizeConstraintSetUpdatesSchema = t.Array(SizeConstraintSetUpdateSchema, {
  minItems: 1,
})

export const UpdateSizeConstraintSetRequestSchema = t.Object(
  {
    SizeConstraintSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
    Updates: t.Intersect([SizeConstraintSetUpdatesSchema, t.Unknown()]),
  },
  { title: 'UpdateSizeConstraintSetRequest' },
)

export const UpdateSqlInjectionMatchSetResponseSchema = t.Object(
  { ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])) },
  {
    example: { ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' },
    description: 'The response to an <a>UpdateSqlInjectionMatchSets</a> request.',
  },
)

export const SqlInjectionMatchSetUpdateSchema = t.Object(
  {
    Action: t.Intersect([ChangeActionSchema, t.Unknown()]),
    SqlInjectionMatchTuple: t.Intersect([SqlInjectionMatchTupleSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the part of a web request that you want to inspect for snippets of malicious SQL code and indicates whether you want to add the specification to a <a>SqlInjectionMatchSet</a> or delete it from a <code>SqlInjectionMatchSet</code>.</p>',
  },
)

export const SqlInjectionMatchSetUpdatesSchema = t.Array(SqlInjectionMatchSetUpdateSchema, {
  minItems: 1,
})

export const UpdateSqlInjectionMatchSetRequestSchema = t.Object(
  {
    SqlInjectionMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
    Updates: t.Intersect([SqlInjectionMatchSetUpdatesSchema, t.Unknown()]),
  },
  {
    title: 'UpdateSqlInjectionMatchSetRequest',
    description: 'A request to update a <a>SqlInjectionMatchSet</a>.',
  },
)

export const UpdateWebACLResponseSchema = t.Object(
  { ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])) },
  { example: { ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' } },
)

export const WebACLUpdateSchema = t.Object(
  {
    Action: t.Intersect([ChangeActionSchema, t.Unknown()]),
    ActivatedRule: t.Intersect([ActivatedRuleSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies whether to insert a <code>Rule</code> into or delete a <code>Rule</code> from a <code>WebACL</code>.</p>',
  },
)

export const WebACLUpdatesSchema = t.Array(WebACLUpdateSchema)

export const UpdateWebACLRequestSchema = t.Object(
  {
    WebACLId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
    Updates: t.Optional(t.Intersect([WebACLUpdatesSchema, t.Unknown()])),
    DefaultAction: t.Optional(t.Intersect([WafActionSchema, t.Unknown()])),
  },
  { title: 'UpdateWebACLRequest' },
)

export const WAFSubscriptionNotFoundExceptionSchema = t.Unknown()

export const UpdateXssMatchSetResponseSchema = t.Object(
  { ChangeToken: t.Optional(t.Intersect([ChangeTokenSchema, t.Unknown()])) },
  {
    example: { ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' },
    description: 'The response to an <a>UpdateXssMatchSets</a> request.',
  },
)

export const XssMatchSetUpdateSchema = t.Object(
  {
    Action: t.Intersect([ChangeActionSchema, t.Unknown()]),
    XssMatchTuple: t.Intersect([XssMatchTupleSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the part of a web request that you want to inspect for cross-site scripting attacks and indicates whether you want to add the specification to an <a>XssMatchSet</a> or delete it from an <code>XssMatchSet</code>.</p>',
  },
)

export const XssMatchSetUpdatesSchema = t.Array(XssMatchSetUpdateSchema, { minItems: 1 })

export const UpdateXssMatchSetRequestSchema = t.Object(
  {
    XssMatchSetId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    ChangeToken: t.Intersect([ChangeTokenSchema, t.Unknown()]),
    Updates: t.Intersect([XssMatchSetUpdatesSchema, t.Unknown()]),
  },
  { title: 'UpdateXssMatchSetRequest', description: 'A request to update an <a>XssMatchSet</a>.' },
)
