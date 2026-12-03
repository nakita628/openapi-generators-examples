import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AssociateWebACLResponseSchema = type({})

export type AssociateWebACLResponse = typeof AssociateWebACLResponseSchema.infer

export const ResourceIdSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ResourceId = typeof ResourceIdSchema.infer

export const ResourceArnSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))

export type ResourceArn = typeof ResourceArnSchema.infer

export const AssociateWebACLRequestSchema = type({
  WebACLId: type(ResourceIdSchema).and(
    type('unknown').describe('A unique identifier (ID) for the web ACL. '),
  ),
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The ARN (Amazon Resource Name) of the resource to be protected, either an application load balancer or Amazon API Gateway stage. </p> <p>The ARN should be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:aws:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Amazon API Gateway stage: <code>arn:aws:apigateway:<i>region</i>::/restapis/<i>api-id</i>/stages/<i>stage-name</i> </code> </p> </li> </ul>',
    ),
  ),
})

export type AssociateWebACLRequest = typeof AssociateWebACLRequestSchema.infer

export const WAFInternalErrorExceptionSchema = type('unknown')

export type WAFInternalErrorException = typeof WAFInternalErrorExceptionSchema.infer

export const WAFInvalidAccountExceptionSchema = type('unknown')

export type WAFInvalidAccountException = typeof WAFInvalidAccountExceptionSchema.infer

export const WAFInvalidParameterExceptionSchema = type('unknown')

export type WAFInvalidParameterException = typeof WAFInvalidParameterExceptionSchema.infer

export const WAFNonexistentItemExceptionSchema = type('unknown')

export type WAFNonexistentItemException = typeof WAFNonexistentItemExceptionSchema.infer

export const WAFUnavailableEntityExceptionSchema = type('unknown')

export type WAFUnavailableEntityException = typeof WAFUnavailableEntityExceptionSchema.infer

export const ResourceNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ResourceName = typeof ResourceNameSchema.infer

export const MatchFieldTypeSchema = type(
  "'URI' | 'QUERY_STRING' | 'HEADER' | 'METHOD' | 'BODY' | 'SINGLE_QUERY_ARG' | 'ALL_QUERY_ARGS'",
)

export type MatchFieldType = typeof MatchFieldTypeSchema.infer

export const MatchFieldDataSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type MatchFieldData = typeof MatchFieldDataSchema.infer

export const FieldToMatchSchema = type({
  Type: type(MatchFieldTypeSchema).and(
    type('unknown').describe(
      '<p>The part of the web request that you want AWS WAF to search for a specified string. Parts of a request that you can search include the following:</p> <ul> <li> <p> <code>HEADER</code>: A specified request header, for example, the value of the <code>User-Agent</code> or <code>Referer</code> header. If you choose <code>HEADER</code> for the type, specify the name of the header in <code>Data</code>.</p> </li> <li> <p> <code>METHOD</code>: The HTTP method, which indicated the type of operation that the request is asking the origin to perform. Amazon CloudFront supports the following methods: <code>DELETE</code>, <code>GET</code>, <code>HEAD</code>, <code>OPTIONS</code>, <code>PATCH</code>, <code>POST</code>, and <code>PUT</code>.</p> </li> <li> <p> <code>QUERY_STRING</code>: A query string, which is the part of a URL that appears after a <code>?</code> character, if any.</p> </li> <li> <p> <code>URI</code>: The part of a web request that identifies a resource, for example, <code>/images/daily-ad.jpg</code>.</p> </li> <li> <p> <code>BODY</code>: The part of a request that contains any additional data that you want to send to your web server as the HTTP request body, such as data from a form. The request body immediately follows the request headers. Note that only the first <code>8192</code> bytes of the request body are forwarded to AWS WAF for inspection. To allow or block requests based on the length of the body, you can create a size constraint set. For more information, see <a>CreateSizeConstraintSet</a>. </p> </li> <li> <p> <code>SINGLE_QUERY_ARG</code>: The parameter in the query string that you will inspect, such as <i>UserName</i> or <i>SalesRegion</i>. The maximum length for <code>SINGLE_QUERY_ARG</code> is 30 characters.</p> </li> <li> <p> <code>ALL_QUERY_ARGS</code>: Similar to <code>SINGLE_QUERY_ARG</code>, but rather than inspecting a single parameter, AWS WAF will inspect all parameters within the query for the value or regex pattern that you specify in <code>TargetString</code>.</p> </li> </ul>',
    ),
  ),
  'Data?': type(MatchFieldDataSchema).and(
    type('unknown').describe(
      '<p>When the value of <code>Type</code> is <code>HEADER</code>, enter the name of the header that you want AWS WAF to search, for example, <code>User-Agent</code> or <code>Referer</code>. The name of the header is not case sensitive.</p> <p>When the value of <code>Type</code> is <code>SINGLE_QUERY_ARG</code>, enter the name of the parameter that you want AWS WAF to search, for example, <code>UserName</code> or <code>SalesRegion</code>. The parameter name is not case sensitive.</p> <p>If the value of <code>Type</code> is any other value, omit <code>Data</code>.</p>',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies where in a web request to look for <code>TargetString</code>.</p>',
)

export type FieldToMatch = typeof FieldToMatchSchema.infer

export const ByteMatchTargetStringSchema = type('string')

export type ByteMatchTargetString = typeof ByteMatchTargetStringSchema.infer

export const TextTransformationSchema = type(
  "'NONE' | 'COMPRESS_WHITE_SPACE' | 'HTML_ENTITY_DECODE' | 'LOWERCASE' | 'CMD_LINE' | 'URL_DECODE'",
)

export type TextTransformation = typeof TextTransformationSchema.infer

export const PositionalConstraintSchema = type(
  "'EXACTLY' | 'STARTS_WITH' | 'ENDS_WITH' | 'CONTAINS' | 'CONTAINS_WORD'",
)

export type PositionalConstraint = typeof PositionalConstraintSchema.infer

export const ByteMatchTupleSchema = type({
  FieldToMatch: type(FieldToMatchSchema).and(
    type('unknown').describe(
      'The part of a web request that you want AWS WAF to search, such as a specified header or a query string. For more information, see <a>FieldToMatch</a>.',
    ),
  ),
  TargetString: type(ByteMatchTargetStringSchema).and(
    type('unknown').describe(
      "<p>The value that you want AWS WAF to search for. AWS WAF searches for the specified string in the part of web requests that you specified in <code>FieldToMatch</code>. The maximum length of the value is 50 bytes.</p> <p>Valid values depend on the values that you specified for <code>FieldToMatch</code>:</p> <ul> <li> <p> <code>HEADER</code>: The value that you want AWS WAF to search for in the request header that you specified in <a>FieldToMatch</a>, for example, the value of the <code>User-Agent</code> or <code>Referer</code> header.</p> </li> <li> <p> <code>METHOD</code>: The HTTP method, which indicates the type of operation specified in the request. CloudFront supports the following methods: <code>DELETE</code>, <code>GET</code>, <code>HEAD</code>, <code>OPTIONS</code>, <code>PATCH</code>, <code>POST</code>, and <code>PUT</code>.</p> </li> <li> <p> <code>QUERY_STRING</code>: The value that you want AWS WAF to search for in the query string, which is the part of a URL that appears after a <code>?</code> character.</p> </li> <li> <p> <code>URI</code>: The value that you want AWS WAF to search for in the part of a URL that identifies a resource, for example, <code>/images/daily-ad.jpg</code>.</p> </li> <li> <p> <code>BODY</code>: The part of a request that contains any additional data that you want to send to your web server as the HTTP request body, such as data from a form. The request body immediately follows the request headers. Note that only the first <code>8192</code> bytes of the request body are forwarded to AWS WAF for inspection. To allow or block requests based on the length of the body, you can create a size constraint set. For more information, see <a>CreateSizeConstraintSet</a>. </p> </li> <li> <p> <code>SINGLE_QUERY_ARG</code>: The parameter in the query string that you will inspect, such as <i>UserName</i> or <i>SalesRegion</i>. The maximum length for <code>SINGLE_QUERY_ARG</code> is 30 characters.</p> </li> <li> <p> <code>ALL_QUERY_ARGS</code>: Similar to <code>SINGLE_QUERY_ARG</code>, but instead of inspecting a single parameter, AWS WAF inspects all parameters within the query string for the value or regex pattern that you specify in <code>TargetString</code>.</p> </li> </ul> <p>If <code>TargetString</code> includes alphabetic characters A-Z and a-z, note that the value is case sensitive.</p> <p> <b>If you're using the AWS WAF API</b> </p> <p>Specify a base64-encoded version of the value. The maximum length of the value before you base64-encode it is 50 bytes.</p> <p>For example, suppose the value of <code>Type</code> is <code>HEADER</code> and the value of <code>Data</code> is <code>User-Agent</code>. If you want to search the <code>User-Agent</code> header for the value <code>BadBot</code>, you base64-encode <code>BadBot</code> using MIME base64-encoding and include the resulting value, <code>QmFkQm90</code>, in the value of <code>TargetString</code>.</p> <p> <b>If you're using the AWS CLI or one of the AWS SDKs</b> </p> <p>The value that you want AWS WAF to search for. The SDK automatically base64 encodes the value.</p>",
    ),
  ),
  TextTransformation: type(TextTransformationSchema).and(
    type('unknown').describe(
      '<p>Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass AWS WAF. If you specify a transformation, AWS WAF performs the transformation on <code>FieldToMatch</code> before inspecting it for a match.</p> <p>You can only specify a single type of TextTransformation.</p> <p> <b>CMD_LINE</b> </p> <p>When you\'re concerned that attackers are injecting an operating system command line command and using unusual formatting to disguise some or all of the command, use this option to perform the following transformations:</p> <ul> <li> <p>Delete the following characters: \\ " \' ^</p> </li> <li> <p>Delete spaces before the following characters: / (</p> </li> <li> <p>Replace the following characters with a space: , ;</p> </li> <li> <p>Replace multiple spaces with one space</p> </li> <li> <p>Convert uppercase letters (A-Z) to lowercase (a-z)</p> </li> </ul> <p> <b>COMPRESS_WHITE_SPACE</b> </p> <p>Use this option to replace the following characters with a space character (decimal 32):</p> <ul> <li> <p>\\f, formfeed, decimal 12</p> </li> <li> <p>\\t, tab, decimal 9</p> </li> <li> <p>\\n, newline, decimal 10</p> </li> <li> <p>\\r, carriage return, decimal 13</p> </li> <li> <p>\\v, vertical tab, decimal 11</p> </li> <li> <p>non-breaking space, decimal 160</p> </li> </ul> <p> <code>COMPRESS_WHITE_SPACE</code> also replaces multiple spaces with one space.</p> <p> <b>HTML_ENTITY_DECODE</b> </p> <p>Use this option to replace HTML-encoded characters with unencoded characters. <code>HTML_ENTITY_DECODE</code> performs the following operations:</p> <ul> <li> <p>Replaces <code>(ampersand)quot;</code> with <code>"</code> </p> </li> <li> <p>Replaces <code>(ampersand)nbsp;</code> with a non-breaking space, decimal 160</p> </li> <li> <p>Replaces <code>(ampersand)lt;</code> with a "less than" symbol</p> </li> <li> <p>Replaces <code>(ampersand)gt;</code> with <code>&gt;</code> </p> </li> <li> <p>Replaces characters that are represented in hexadecimal format, <code>(ampersand)#xhhhh;</code>, with the corresponding characters</p> </li> <li> <p>Replaces characters that are represented in decimal format, <code>(ampersand)#nnnn;</code>, with the corresponding characters</p> </li> </ul> <p> <b>LOWERCASE</b> </p> <p>Use this option to convert uppercase letters (A-Z) to lowercase (a-z).</p> <p> <b>URL_DECODE</b> </p> <p>Use this option to decode a URL-encoded value.</p> <p> <b>NONE</b> </p> <p>Specify <code>NONE</code> if you don\'t want to perform any text transformations.</p>',
    ),
  ),
  PositionalConstraint: type(PositionalConstraintSchema).and(
    type('unknown').describe(
      "<p>Within the portion of a web request that you want to search (for example, in the query string, if any), specify where you want AWS WAF to search. Valid values include the following:</p> <p> <b>CONTAINS</b> </p> <p>The specified part of the web request must include the value of <code>TargetString</code>, but the location doesn't matter.</p> <p> <b>CONTAINS_WORD</b> </p> <p>The specified part of the web request must include the value of <code>TargetString</code>, and <code>TargetString</code> must contain only alphanumeric characters or underscore (A-Z, a-z, 0-9, or _). In addition, <code>TargetString</code> must be a word, which means one of the following:</p> <ul> <li> <p> <code>TargetString</code> exactly matches the value of the specified part of the web request, such as the value of a header.</p> </li> <li> <p> <code>TargetString</code> is at the beginning of the specified part of the web request and is followed by a character other than an alphanumeric character or underscore (_), for example, <code>BadBot;</code>.</p> </li> <li> <p> <code>TargetString</code> is at the end of the specified part of the web request and is preceded by a character other than an alphanumeric character or underscore (_), for example, <code>;BadBot</code>.</p> </li> <li> <p> <code>TargetString</code> is in the middle of the specified part of the web request and is preceded and followed by characters other than alphanumeric characters or underscore (_), for example, <code>-BadBot;</code>.</p> </li> </ul> <p> <b>EXACTLY</b> </p> <p>The value of the specified part of the web request must exactly match the value of <code>TargetString</code>.</p> <p> <b>STARTS_WITH</b> </p> <p>The value of <code>TargetString</code> must appear at the beginning of the specified part of the web request.</p> <p> <b>ENDS_WITH</b> </p> <p>The value of <code>TargetString</code> must appear at the end of the specified part of the web request.</p>",
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The bytes (typically a string that corresponds with ASCII characters) that you want AWS WAF to search for in web requests, the location in requests that you want AWS WAF to search, and other settings.</p>',
)

export type ByteMatchTuple = typeof ByteMatchTupleSchema.infer

export const ByteMatchTuplesSchema = type(ByteMatchTupleSchema).array()

export type ByteMatchTuples = typeof ByteMatchTuplesSchema.infer

export const ByteMatchSetSchema = type({
  ByteMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>The <code>ByteMatchSetId</code> for a <code>ByteMatchSet</code>. You use <code>ByteMatchSetId</code> to get information about a <code>ByteMatchSet</code> (see <a>GetByteMatchSet</a>), update a <code>ByteMatchSet</code> (see <a>UpdateByteMatchSet</a>), insert a <code>ByteMatchSet</code> into a <code>Rule</code> or delete one from a <code>Rule</code> (see <a>UpdateRule</a>), and delete a <code>ByteMatchSet</code> from AWS WAF (see <a>DeleteByteMatchSet</a>).</p> <p> <code>ByteMatchSetId</code> is returned by <a>CreateByteMatchSet</a> and by <a>ListByteMatchSets</a>.</p>',
    ),
  ),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>ByteMatchSet</a>. You can't change <code>Name</code> after you create a <code>ByteMatchSet</code>.",
    ),
  ),
  ByteMatchTuples: type(ByteMatchTuplesSchema).and(
    type('unknown').describe(
      'Specifies the bytes (typically a string that corresponds with ASCII characters) that you want AWS WAF to search for in web requests, the location in requests that you want AWS WAF to search, and other settings.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>In a <a>GetByteMatchSet</a> request, <code>ByteMatchSet</code> is a complex type that contains the <code>ByteMatchSetId</code> and <code>Name</code> of a <code>ByteMatchSet</code>, and the values that you specified when you updated the <code>ByteMatchSet</code>. </p> <p>A complex type that contains <code>ByteMatchTuple</code> objects, which specify the parts of web requests that you want AWS WAF to inspect and the values that you want AWS WAF to search for. If a <code>ByteMatchSet</code> contains more than one <code>ByteMatchTuple</code> object, a request needs to match the settings in only one <code>ByteMatchTuple</code> to be considered a match.</p>',
)

export type ByteMatchSet = typeof ByteMatchSetSchema.infer

export const ChangeTokenSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ChangeToken = typeof ChangeTokenSchema.infer

export const CreateByteMatchSetResponseSchema = type({
  'ByteMatchSet?': type(ByteMatchSetSchema).and(
    type('unknown').describe(
      'A <a>ByteMatchSet</a> that contains no <code>ByteMatchTuple</code> objects.',
    ),
  ),
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>CreateByteMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type CreateByteMatchSetResponse = typeof CreateByteMatchSetResponseSchema.infer

export const CreateByteMatchSetRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>ByteMatchSet</a>. You can't change <code>Name</code> after you create a <code>ByteMatchSet</code>.",
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
})

export type CreateByteMatchSetRequest = typeof CreateByteMatchSetRequestSchema.infer

export const WAFDisallowedNameExceptionSchema = type('unknown')

export type WAFDisallowedNameException = typeof WAFDisallowedNameExceptionSchema.infer

export const WAFStaleDataExceptionSchema = type('unknown')

export type WAFStaleDataException = typeof WAFStaleDataExceptionSchema.infer

export const WAFLimitsExceededExceptionSchema = type('unknown')

export type WAFLimitsExceededException = typeof WAFLimitsExceededExceptionSchema.infer

export const GeoMatchConstraintTypeSchema = type("'Country'")

export type GeoMatchConstraintType = typeof GeoMatchConstraintTypeSchema.infer

export const GeoMatchConstraintValueSchema = type.enumerated(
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
)

export type GeoMatchConstraintValue = typeof GeoMatchConstraintValueSchema.infer

export const GeoMatchConstraintSchema = type({
  Type: type(GeoMatchConstraintTypeSchema).and(
    type('unknown').describe(
      'The type of geographical area you want AWS WAF to search for. Currently <code>Country</code> is the only valid value.',
    ),
  ),
  Value: type(GeoMatchConstraintValueSchema).and(
    type('unknown').describe('The country that you want AWS WAF to search for.'),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The country from which web requests originate that you want AWS WAF to search for.</p>',
)

export type GeoMatchConstraint = typeof GeoMatchConstraintSchema.infer

export const GeoMatchConstraintsSchema = type(GeoMatchConstraintSchema).array()

export type GeoMatchConstraints = typeof GeoMatchConstraintsSchema.infer

export const GeoMatchSetSchema = type({
  GeoMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>The <code>GeoMatchSetId</code> for an <code>GeoMatchSet</code>. You use <code>GeoMatchSetId</code> to get information about a <code>GeoMatchSet</code> (see <a>GeoMatchSet</a>), update a <code>GeoMatchSet</code> (see <a>UpdateGeoMatchSet</a>), insert a <code>GeoMatchSet</code> into a <code>Rule</code> or delete one from a <code>Rule</code> (see <a>UpdateRule</a>), and delete a <code>GeoMatchSet</code> from AWS WAF (see <a>DeleteGeoMatchSet</a>).</p> <p> <code>GeoMatchSetId</code> is returned by <a>CreateGeoMatchSet</a> and by <a>ListGeoMatchSets</a>.</p>',
    ),
  ),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>GeoMatchSet</a>. You can't change the name of an <code>GeoMatchSet</code> after you create it.",
    ),
  ),
  GeoMatchConstraints: type(GeoMatchConstraintsSchema).and(
    type('unknown').describe(
      'An array of <a>GeoMatchConstraint</a> objects, which contain the country that you want AWS WAF to search for.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains one or more countries that AWS WAF will search for.</p>',
)

export type GeoMatchSet = typeof GeoMatchSetSchema.infer

export const CreateGeoMatchSetResponseSchema = type({
  'GeoMatchSet?': type(GeoMatchSetSchema).and(
    type('unknown').describe(
      'The <a>GeoMatchSet</a> returned in the <code>CreateGeoMatchSet</code> response. The <code>GeoMatchSet</code> contains no <code>GeoMatchConstraints</code>.',
    ),
  ),
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>CreateGeoMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type CreateGeoMatchSetResponse = typeof CreateGeoMatchSetResponseSchema.infer

export const CreateGeoMatchSetRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>GeoMatchSet</a>. You can't change <code>Name</code> after you create the <code>GeoMatchSet</code>.",
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
})

export type CreateGeoMatchSetRequest = typeof CreateGeoMatchSetRequestSchema.infer

export const IPSetDescriptorTypeSchema = type("'IPV4' | 'IPV6'")

export type IPSetDescriptorType = typeof IPSetDescriptorTypeSchema.infer

export const IPSetDescriptorValueSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type IPSetDescriptorValue = typeof IPSetDescriptorValueSchema.infer

export const IPSetDescriptorSchema = type({
  Type: type(IPSetDescriptorTypeSchema).and(
    type('unknown').describe('Specify <code>IPV4</code> or <code>IPV6</code>.'),
  ),
  Value: type(IPSetDescriptorValueSchema).and(
    type('unknown').describe(
      '<p>Specify an IPv4 address by using CIDR notation. For example:</p> <ul> <li> <p>To configure AWS WAF to allow, block, or count requests that originated from the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure AWS WAF to allow, block, or count requests that originated from IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p> <p>Specify an IPv6 address by using CIDR notation. For example:</p> <ul> <li> <p>To configure AWS WAF to allow, block, or count requests that originated from the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure AWS WAF to allow, block, or count requests that originated from IP addresses 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the IP address type (<code>IPV4</code> or <code>IPV6</code>) and the IP address range (in CIDR format) that web requests originate from.</p>',
)

export type IPSetDescriptor = typeof IPSetDescriptorSchema.infer

export const IPSetDescriptorsSchema = type(IPSetDescriptorSchema).array()

export type IPSetDescriptors = typeof IPSetDescriptorsSchema.infer

export const IPSetSchema = type({
  IPSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>The <code>IPSetId</code> for an <code>IPSet</code>. You use <code>IPSetId</code> to get information about an <code>IPSet</code> (see <a>GetIPSet</a>), update an <code>IPSet</code> (see <a>UpdateIPSet</a>), insert an <code>IPSet</code> into a <code>Rule</code> or delete one from a <code>Rule</code> (see <a>UpdateRule</a>), and delete an <code>IPSet</code> from AWS WAF (see <a>DeleteIPSet</a>).</p> <p> <code>IPSetId</code> is returned by <a>CreateIPSet</a> and by <a>ListIPSets</a>.</p>',
    ),
  ),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>IPSet</a>. You can't change the name of an <code>IPSet</code> after you create it.",
    ),
  ),
  IPSetDescriptors: type(IPSetDescriptorsSchema).and(
    type('unknown').describe(
      'The IP address type (<code>IPV4</code> or <code>IPV6</code>) and the IP address range (in CIDR notation) that web requests originate from. If the <code>WebACL</code> is associated with a CloudFront distribution and the viewer did not use an HTTP proxy or a load balancer to send the request, this is the value of the c-ip field in the CloudFront access logs.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains one or more IP addresses or blocks of IP addresses specified in Classless Inter-Domain Routing (CIDR) notation. AWS WAF supports IPv4 address ranges: /8 and any range between /16 through /32. AWS WAF supports IPv6 address ranges: /24, /32, /48, /56, /64, and /128.</p> <p>To specify an individual IP address, you specify the four-part IP address followed by a <code>/32</code>, for example, 192.0.2.0/32. To block a range of IP addresses, you can specify /8 or any range between /16 through /32 (for IPv4) or /24, /32, /48, /56, /64, or /128 (for IPv6). For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>. </p>',
)

export type IPSet = typeof IPSetSchema.infer

export const CreateIPSetResponseSchema = type({
  'IPSet?': type(IPSetSchema).and(
    type('unknown').describe('The <a>IPSet</a> returned in the <code>CreateIPSet</code> response.'),
  ),
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>CreateIPSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type CreateIPSetResponse = typeof CreateIPSetResponseSchema.infer

export const CreateIPSetRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>IPSet</a>. You can't change <code>Name</code> after you create the <code>IPSet</code>.",
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
})

export type CreateIPSetRequest = typeof CreateIPSetRequestSchema.infer

export const MetricNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type MetricName = typeof MetricNameSchema.infer

export const NegatedSchema = type('boolean')

export type Negated = typeof NegatedSchema.infer

export const PredicateTypeSchema = type(
  "'IPMatch' | 'ByteMatch' | 'SqlInjectionMatch' | 'GeoMatch' | 'SizeConstraint' | 'XssMatch' | 'RegexMatch'",
)

export type PredicateType = typeof PredicateTypeSchema.infer

export const PredicateSchema = type({
  Negated: type(NegatedSchema).and(
    type('unknown').describe(
      '<p>Set <code>Negated</code> to <code>False</code> if you want AWS WAF to allow, block, or count requests based on the settings in the specified <a>ByteMatchSet</a>, <a>IPSet</a>, <a>SqlInjectionMatchSet</a>, <a>XssMatchSet</a>, <a>RegexMatchSet</a>, <a>GeoMatchSet</a>, or <a>SizeConstraintSet</a>. For example, if an <code>IPSet</code> includes the IP address <code>192.0.2.44</code>, AWS WAF will allow or block requests based on that IP address.</p> <p>Set <code>Negated</code> to <code>True</code> if you want AWS WAF to allow or block a request based on the negation of the settings in the <a>ByteMatchSet</a>, <a>IPSet</a>, <a>SqlInjectionMatchSet</a>, <a>XssMatchSet</a>, <a>RegexMatchSet</a>, <a>GeoMatchSet</a>, or <a>SizeConstraintSet</a>. For example, if an <code>IPSet</code> includes the IP address <code>192.0.2.44</code>, AWS WAF will allow, block, or count requests based on all IP addresses <i>except</i> <code>192.0.2.44</code>.</p>',
    ),
  ),
  Type: type(PredicateTypeSchema).and(
    type('unknown').describe(
      'The type of predicate in a <code>Rule</code>, such as <code>ByteMatch</code> or <code>IPSet</code>.',
    ),
  ),
  DataId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'A unique identifier for a predicate in a <code>Rule</code>, such as <code>ByteMatchSetId</code> or <code>IPSetId</code>. The ID is returned by the corresponding <code>Create</code> or <code>List</code> command.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the <a>ByteMatchSet</a>, <a>IPSet</a>, <a>SqlInjectionMatchSet</a>, <a>XssMatchSet</a>, <a>RegexMatchSet</a>, <a>GeoMatchSet</a>, and <a>SizeConstraintSet</a> objects that you want to add to a <code>Rule</code> and, for each object, indicates whether you want to negate the settings, for example, requests that do NOT originate from the IP address 192.0.2.44. </p>',
)

export type Predicate = typeof PredicateSchema.infer

export const PredicatesSchema = type(PredicateSchema).array()

export type Predicates = typeof PredicatesSchema.infer

export const RateKeySchema = type("'IP'")

export type RateKey = typeof RateKeySchema.infer

export const RateLimitSchema = type('number.integer >= 100 & number.integer <= 2000000000')

export type RateLimit = typeof RateLimitSchema.infer

export const RateBasedRuleSchema = type({
  RuleId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'A unique identifier for a <code>RateBasedRule</code>. You use <code>RuleId</code> to get more information about a <code>RateBasedRule</code> (see <a>GetRateBasedRule</a>), update a <code>RateBasedRule</code> (see <a>UpdateRateBasedRule</a>), insert a <code>RateBasedRule</code> into a <code>WebACL</code> or delete one from a <code>WebACL</code> (see <a>UpdateWebACL</a>), or delete a <code>RateBasedRule</code> from AWS WAF (see <a>DeleteRateBasedRule</a>).',
    ),
  ),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description for a <code>RateBasedRule</code>. You can't change the name of a <code>RateBasedRule</code> after you create it.",
    ),
  ),
  'MetricName?': type(MetricNameSchema).and(
    type('unknown').describe(
      'A friendly name or description for the metrics for a <code>RateBasedRule</code>. The name can contain only alphanumeric characters (A-Z, a-z, 0-9), with maximum length 128 and minimum length one. It can\'t contain whitespace or metric names reserved for AWS WAF, including "All" and "Default_Action." You can\'t change the name of the metric after you create the <code>RateBasedRule</code>.',
    ),
  ),
  MatchPredicates: type(PredicatesSchema).and(
    type('unknown').describe(
      'The <code>Predicates</code> object contains one <code>Predicate</code> element for each <a>ByteMatchSet</a>, <a>IPSet</a>, or <a>SqlInjectionMatchSet</a> object that you want to include in a <code>RateBasedRule</code>.',
    ),
  ),
  RateKey: type(RateKeySchema).and(
    type('unknown').describe(
      'The field that AWS WAF uses to determine if requests are likely arriving from single source and thus subject to rate monitoring. The only valid value for <code>RateKey</code> is <code>IP</code>. <code>IP</code> indicates that requests arriving from the same IP address are subject to the <code>RateLimit</code> that is specified in the <code>RateBasedRule</code>.',
    ),
  ),
  RateLimit: type(RateLimitSchema).and(
    type('unknown').describe(
      'The maximum number of requests, which have an identical value in the field specified by the <code>RateKey</code>, allowed in a five-minute period. If the number of requests exceeds the <code>RateLimit</code> and the other predicates specified in the rule are also met, AWS WAF triggers the action that is specified for this rule.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A <code>RateBasedRule</code> is identical to a regular <a>Rule</a>, with one addition: a <code>RateBasedRule</code> counts the number of requests that arrive from a specified IP address every five minutes. For example, based on recent requests that you\'ve seen from an attacker, you might create a <code>RateBasedRule</code> that includes the following conditions: </p> <ul> <li> <p>The requests come from 192.0.2.44.</p> </li> <li> <p>They contain the value <code>BadBot</code> in the <code>User-Agent</code> header.</p> </li> </ul> <p>In the rule, you also define the rate limit as 1,000.</p> <p>Requests that meet both of these conditions and exceed 1,000 requests every five minutes trigger the rule\'s action (block or count), which is defined in the web ACL.</p>',
)

export type RateBasedRule = typeof RateBasedRuleSchema.infer

export const CreateRateBasedRuleResponseSchema = type({
  'Rule?': type(RateBasedRuleSchema).and(
    type('unknown').describe(
      'The <a>RateBasedRule</a> that is returned in the <code>CreateRateBasedRule</code> response.',
    ),
  ),
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>CreateRateBasedRule</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type CreateRateBasedRuleResponse = typeof CreateRateBasedRuleResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('<p/>')),
  Value: type(TagValueSchema).and(type('unknown').describe('<p/>')),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A tag associated with an AWS resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each AWS resource, up to 50 tags for a resource.</p> <p>Tagging is only available through the API, SDKs, and CLI. You can\'t manage or view tags through the AWS WAF Classic console. You can tag the AWS resources that you manage through AWS WAF Classic: web ACLs, rule groups, and rules. </p>',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('unknown[] >= 1'))

export type TagList = typeof TagListSchema.infer

export const CreateRateBasedRuleRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>RateBasedRule</a>. You can't change the name of a <code>RateBasedRule</code> after you create it.",
    ),
  ),
  MetricName: type(MetricNameSchema).and(
    type('unknown').describe(
      'A friendly name or description for the metrics for this <code>RateBasedRule</code>. The name can contain only alphanumeric characters (A-Z, a-z, 0-9), with maximum length 128 and minimum length one. It can\'t contain whitespace or metric names reserved for AWS WAF, including "All" and "Default_Action." You can\'t change the name of the metric after you create the <code>RateBasedRule</code>.',
    ),
  ),
  RateKey: type(RateKeySchema).and(
    type('unknown').describe(
      'The field that AWS WAF uses to determine if requests are likely arriving from a single source and thus subject to rate monitoring. The only valid value for <code>RateKey</code> is <code>IP</code>. <code>IP</code> indicates that requests that arrive from the same IP address are subject to the <code>RateLimit</code> that is specified in the <code>RateBasedRule</code>.',
    ),
  ),
  RateLimit: type(RateLimitSchema).and(
    type('unknown').describe(
      'The maximum number of requests, which have an identical value in the field that is specified by <code>RateKey</code>, allowed in a five-minute period. If the number of requests exceeds the <code>RateLimit</code> and the other predicates specified in the rule are also met, AWS WAF triggers the action that is specified for this rule.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>CreateRateBasedRule</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('<p/>')),
})

export type CreateRateBasedRuleRequest = typeof CreateRateBasedRuleRequestSchema.infer

export const WAFTagOperationExceptionSchema = type('unknown')

export type WAFTagOperationException = typeof WAFTagOperationExceptionSchema.infer

export const WAFTagOperationInternalErrorExceptionSchema = type('unknown')

export type WAFTagOperationInternalErrorException =
  typeof WAFTagOperationInternalErrorExceptionSchema.infer

export const WAFBadRequestExceptionSchema = type('unknown')

export type WAFBadRequestException = typeof WAFBadRequestExceptionSchema.infer

export const RegexMatchTupleSchema = type({
  FieldToMatch: type(FieldToMatchSchema).and(
    type('unknown').describe(
      'Specifies where in a web request to look for the <code>RegexPatternSet</code>.',
    ),
  ),
  TextTransformation: type(TextTransformationSchema).and(
    type('unknown').describe(
      '<p>Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass AWS WAF. If you specify a transformation, AWS WAF performs the transformation on <code>RegexPatternSet</code> before inspecting a request for a match.</p> <p>You can only specify a single type of TextTransformation.</p> <p> <b>CMD_LINE</b> </p> <p>When you\'re concerned that attackers are injecting an operating system commandline command and using unusual formatting to disguise some or all of the command, use this option to perform the following transformations:</p> <ul> <li> <p>Delete the following characters: \\ " \' ^</p> </li> <li> <p>Delete spaces before the following characters: / (</p> </li> <li> <p>Replace the following characters with a space: , ;</p> </li> <li> <p>Replace multiple spaces with one space</p> </li> <li> <p>Convert uppercase letters (A-Z) to lowercase (a-z)</p> </li> </ul> <p> <b>COMPRESS_WHITE_SPACE</b> </p> <p>Use this option to replace the following characters with a space character (decimal 32):</p> <ul> <li> <p>\\f, formfeed, decimal 12</p> </li> <li> <p>\\t, tab, decimal 9</p> </li> <li> <p>\\n, newline, decimal 10</p> </li> <li> <p>\\r, carriage return, decimal 13</p> </li> <li> <p>\\v, vertical tab, decimal 11</p> </li> <li> <p>non-breaking space, decimal 160</p> </li> </ul> <p> <code>COMPRESS_WHITE_SPACE</code> also replaces multiple spaces with one space.</p> <p> <b>HTML_ENTITY_DECODE</b> </p> <p>Use this option to replace HTML-encoded characters with unencoded characters. <code>HTML_ENTITY_DECODE</code> performs the following operations:</p> <ul> <li> <p>Replaces <code>(ampersand)quot;</code> with <code>"</code> </p> </li> <li> <p>Replaces <code>(ampersand)nbsp;</code> with a non-breaking space, decimal 160</p> </li> <li> <p>Replaces <code>(ampersand)lt;</code> with a "less than" symbol</p> </li> <li> <p>Replaces <code>(ampersand)gt;</code> with <code>&gt;</code> </p> </li> <li> <p>Replaces characters that are represented in hexadecimal format, <code>(ampersand)#xhhhh;</code>, with the corresponding characters</p> </li> <li> <p>Replaces characters that are represented in decimal format, <code>(ampersand)#nnnn;</code>, with the corresponding characters</p> </li> </ul> <p> <b>LOWERCASE</b> </p> <p>Use this option to convert uppercase letters (A-Z) to lowercase (a-z).</p> <p> <b>URL_DECODE</b> </p> <p>Use this option to decode a URL-encoded value.</p> <p> <b>NONE</b> </p> <p>Specify <code>NONE</code> if you don\'t want to perform any text transformations.</p>',
    ),
  ),
  RegexPatternSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>The <code>RegexPatternSetId</code> for a <code>RegexPatternSet</code>. You use <code>RegexPatternSetId</code> to get information about a <code>RegexPatternSet</code> (see <a>GetRegexPatternSet</a>), update a <code>RegexPatternSet</code> (see <a>UpdateRegexPatternSet</a>), insert a <code>RegexPatternSet</code> into a <code>RegexMatchSet</code> or delete one from a <code>RegexMatchSet</code> (see <a>UpdateRegexMatchSet</a>), and delete an <code>RegexPatternSet</code> from AWS WAF (see <a>DeleteRegexPatternSet</a>).</p> <p> <code>RegexPatternSetId</code> is returned by <a>CreateRegexPatternSet</a> and by <a>ListRegexPatternSets</a>.</p>',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The regular expression pattern that you want AWS WAF to search for in web requests, the location in requests that you want AWS WAF to search, and other settings. Each <code>RegexMatchTuple</code> object contains: </p> <ul> <li> <p>The part of a web request that you want AWS WAF to inspect, such as a query string or the value of the <code>User-Agent</code> header. </p> </li> <li> <p>The identifier of the pattern (a regular expression) that you want AWS WAF to look for. For more information, see <a>RegexPatternSet</a>. </p> </li> <li> <p>Whether to perform any conversions on the request, such as converting it to lowercase, before inspecting it for the specified string.</p> </li> </ul>',
)

export type RegexMatchTuple = typeof RegexMatchTupleSchema.infer

export const RegexMatchTuplesSchema = type(RegexMatchTupleSchema).array()

export type RegexMatchTuples = typeof RegexMatchTuplesSchema.infer

export const RegexMatchSetSchema = type({
  'RegexMatchSetId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>The <code>RegexMatchSetId</code> for a <code>RegexMatchSet</code>. You use <code>RegexMatchSetId</code> to get information about a <code>RegexMatchSet</code> (see <a>GetRegexMatchSet</a>), update a <code>RegexMatchSet</code> (see <a>UpdateRegexMatchSet</a>), insert a <code>RegexMatchSet</code> into a <code>Rule</code> or delete one from a <code>Rule</code> (see <a>UpdateRule</a>), and delete a <code>RegexMatchSet</code> from AWS WAF (see <a>DeleteRegexMatchSet</a>).</p> <p> <code>RegexMatchSetId</code> is returned by <a>CreateRegexMatchSet</a> and by <a>ListRegexMatchSets</a>.</p>',
    ),
  ),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>RegexMatchSet</a>. You can't change <code>Name</code> after you create a <code>RegexMatchSet</code>.",
    ),
  ),
  'RegexMatchTuples?': type(RegexMatchTuplesSchema).and(
    type('unknown').describe(
      '<p>Contains an array of <a>RegexMatchTuple</a> objects. Each <code>RegexMatchTuple</code> object contains: </p> <ul> <li> <p>The part of a web request that you want AWS WAF to inspect, such as a query string or the value of the <code>User-Agent</code> header. </p> </li> <li> <p>The identifier of the pattern (a regular expression) that you want AWS WAF to look for. For more information, see <a>RegexPatternSet</a>.</p> </li> <li> <p>Whether to perform any conversions on the request, such as converting it to lowercase, before inspecting it for the specified string.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>In a <a>GetRegexMatchSet</a> request, <code>RegexMatchSet</code> is a complex type that contains the <code>RegexMatchSetId</code> and <code>Name</code> of a <code>RegexMatchSet</code>, and the values that you specified when you updated the <code>RegexMatchSet</code>.</p> <p> The values are contained in a <code>RegexMatchTuple</code> object, which specify the parts of web requests that you want AWS WAF to inspect and the values that you want AWS WAF to search for. If a <code>RegexMatchSet</code> contains more than one <code>RegexMatchTuple</code> object, a request needs to match the settings in only one <code>ByteMatchTuple</code> to be considered a match.</p>',
)

export type RegexMatchSet = typeof RegexMatchSetSchema.infer

export const CreateRegexMatchSetResponseSchema = type({
  'RegexMatchSet?': type(RegexMatchSetSchema).and(
    type('unknown').describe(
      'A <a>RegexMatchSet</a> that contains no <code>RegexMatchTuple</code> objects.',
    ),
  ),
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>CreateRegexMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type CreateRegexMatchSetResponse = typeof CreateRegexMatchSetResponseSchema.infer

export const CreateRegexMatchSetRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>RegexMatchSet</a>. You can't change <code>Name</code> after you create a <code>RegexMatchSet</code>.",
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
})

export type CreateRegexMatchSetRequest = typeof CreateRegexMatchSetRequestSchema.infer

export const RegexPatternStringSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type RegexPatternString = typeof RegexPatternStringSchema.infer

export const RegexPatternStringsSchema = type(type(RegexPatternStringSchema).array()).and(
  type('unknown[] <= 10'),
)

export type RegexPatternStrings = typeof RegexPatternStringsSchema.infer

export const RegexPatternSetSchema = type({
  RegexPatternSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>The identifier for the <code>RegexPatternSet</code>. You use <code>RegexPatternSetId</code> to get information about a <code>RegexPatternSet</code>, update a <code>RegexPatternSet</code>, remove a <code>RegexPatternSet</code> from a <code>RegexMatchSet</code>, and delete a <code>RegexPatternSet</code> from AWS WAF.</p> <p> <code>RegexMatchSetId</code> is returned by <a>CreateRegexPatternSet</a> and by <a>ListRegexPatternSets</a>.</p>',
    ),
  ),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>RegexPatternSet</a>. You can't change <code>Name</code> after you create a <code>RegexPatternSet</code>.",
    ),
  ),
  RegexPatternStrings: type(RegexPatternStringsSchema).and(
    type('unknown').describe(
      'Specifies the regular expression (regex) patterns that you want AWS WAF to search for, such as <code>B[a@]dB[o0]t</code>.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The <code>RegexPatternSet</code> specifies the regular expression (regex) pattern that you want AWS WAF to search for, such as <code>B[a@]dB[o0]t</code>. You can then configure AWS WAF to reject those requests.</p>',
)

export type RegexPatternSet = typeof RegexPatternSetSchema.infer

export const CreateRegexPatternSetResponseSchema = type({
  'RegexPatternSet?': type(RegexPatternSetSchema).and(
    type('unknown').describe('A <a>RegexPatternSet</a> that contains no objects.'),
  ),
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>CreateRegexPatternSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type CreateRegexPatternSetResponse = typeof CreateRegexPatternSetResponseSchema.infer

export const CreateRegexPatternSetRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>RegexPatternSet</a>. You can't change <code>Name</code> after you create a <code>RegexPatternSet</code>.",
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
})

export type CreateRegexPatternSetRequest = typeof CreateRegexPatternSetRequestSchema.infer

export const RuleSchema = type({
  RuleId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>A unique identifier for a <code>Rule</code>. You use <code>RuleId</code> to get more information about a <code>Rule</code> (see <a>GetRule</a>), update a <code>Rule</code> (see <a>UpdateRule</a>), insert a <code>Rule</code> into a <code>WebACL</code> or delete a one from a <code>WebACL</code> (see <a>UpdateWebACL</a>), or delete a <code>Rule</code> from AWS WAF (see <a>DeleteRule</a>).</p> <p> <code>RuleId</code> is returned by <a>CreateRule</a> and by <a>ListRules</a>.</p>',
    ),
  ),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The friendly name or description for the <code>Rule</code>. You can't change the name of a <code>Rule</code> after you create it.",
    ),
  ),
  'MetricName?': type(MetricNameSchema).and(
    type('unknown').describe(
      'A friendly name or description for the metrics for this <code>Rule</code>. The name can contain only alphanumeric characters (A-Z, a-z, 0-9), with maximum length 128 and minimum length one. It can\'t contain whitespace or metric names reserved for AWS WAF, including "All" and "Default_Action." You can\'t change <code>MetricName</code> after you create the <code>Rule</code>.',
    ),
  ),
  Predicates: type(PredicatesSchema).and(
    type('unknown').describe(
      'The <code>Predicates</code> object contains one <code>Predicate</code> element for each <a>ByteMatchSet</a>, <a>IPSet</a>, or <a>SqlInjectionMatchSet</a> object that you want to include in a <code>Rule</code>.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A combination of <a>ByteMatchSet</a>, <a>IPSet</a>, and/or <a>SqlInjectionMatchSet</a> objects that identify the web requests that you want to allow, block, or count. For example, you might create a <code>Rule</code> that includes the following predicates:</p> <ul> <li> <p>An <code>IPSet</code> that causes AWS WAF to search for web requests that originate from the IP address <code>192.0.2.44</code> </p> </li> <li> <p>A <code>ByteMatchSet</code> that causes AWS WAF to search for web requests for which the value of the <code>User-Agent</code> header is <code>BadBot</code>.</p> </li> </ul> <p>To match the settings in this <code>Rule</code>, a request must originate from <code>192.0.2.44</code> AND include a <code>User-Agent</code> header for which the value is <code>BadBot</code>.</p>',
)

export type Rule = typeof RuleSchema.infer

export const CreateRuleResponseSchema = type({
  'Rule?': type(RuleSchema).and(
    type('unknown').describe('The <a>Rule</a> returned in the <code>CreateRule</code> response.'),
  ),
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>CreateRule</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type CreateRuleResponse = typeof CreateRuleResponseSchema.infer

export const CreateRuleRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>Rule</a>. You can't change the name of a <code>Rule</code> after you create it.",
    ),
  ),
  MetricName: type(MetricNameSchema).and(
    type('unknown').describe(
      'A friendly name or description for the metrics for this <code>Rule</code>. The name can contain only alphanumeric characters (A-Z, a-z, 0-9), with maximum length 128 and minimum length one. It can\'t contain whitespace or metric names reserved for AWS WAF, including "All" and "Default_Action." You can\'t change the name of the metric after you create the <code>Rule</code>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('<p/>')),
})

export type CreateRuleRequest = typeof CreateRuleRequestSchema.infer

export const RuleGroupSchema = type({
  RuleGroupId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>A unique identifier for a <code>RuleGroup</code>. You use <code>RuleGroupId</code> to get more information about a <code>RuleGroup</code> (see <a>GetRuleGroup</a>), update a <code>RuleGroup</code> (see <a>UpdateRuleGroup</a>), insert a <code>RuleGroup</code> into a <code>WebACL</code> or delete a one from a <code>WebACL</code> (see <a>UpdateWebACL</a>), or delete a <code>RuleGroup</code> from AWS WAF (see <a>DeleteRuleGroup</a>).</p> <p> <code>RuleGroupId</code> is returned by <a>CreateRuleGroup</a> and by <a>ListRuleGroups</a>.</p>',
    ),
  ),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "The friendly name or description for the <code>RuleGroup</code>. You can't change the name of a <code>RuleGroup</code> after you create it.",
    ),
  ),
  'MetricName?': type(MetricNameSchema).and(
    type('unknown').describe(
      'A friendly name or description for the metrics for this <code>RuleGroup</code>. The name can contain only alphanumeric characters (A-Z, a-z, 0-9), with maximum length 128 and minimum length one. It can\'t contain whitespace or metric names reserved for AWS WAF, including "All" and "Default_Action." You can\'t change the name of the metric after you create the <code>RuleGroup</code>.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A collection of predefined rules that you can add to a web ACL.</p> <p>Rule groups are subject to the following limits:</p> <ul> <li> <p>Three rule groups per account. You can request an increase to this limit by contacting customer support.</p> </li> <li> <p>One rule group per web ACL.</p> </li> <li> <p>Ten rules per rule group.</p> </li> </ul>',
)

export type RuleGroup = typeof RuleGroupSchema.infer

export const CreateRuleGroupResponseSchema = type({
  'RuleGroup?': type(RuleGroupSchema).and(type('unknown').describe('An empty <a>RuleGroup</a>.')),
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>CreateRuleGroup</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type CreateRuleGroupResponse = typeof CreateRuleGroupResponseSchema.infer

export const CreateRuleGroupRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>RuleGroup</a>. You can't change <code>Name</code> after you create a <code>RuleGroup</code>.",
    ),
  ),
  MetricName: type(MetricNameSchema).and(
    type('unknown').describe(
      'A friendly name or description for the metrics for this <code>RuleGroup</code>. The name can contain only alphanumeric characters (A-Z, a-z, 0-9), with maximum length 128 and minimum length one. It can\'t contain whitespace or metric names reserved for AWS WAF, including "All" and "Default_Action." You can\'t change the name of the metric after you create the <code>RuleGroup</code>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('<p/>')),
})

export type CreateRuleGroupRequest = typeof CreateRuleGroupRequestSchema.infer

export const ComparisonOperatorSchema = type("'EQ' | 'NE' | 'LE' | 'LT' | 'GE' | 'GT'")

export type ComparisonOperator = typeof ComparisonOperatorSchema.infer

export const SizeSchema = type('number.integer >= 0 & number.integer <= 21474836480')

export type Size = typeof SizeSchema.infer

export const SizeConstraintSchema = type({
  FieldToMatch: type(FieldToMatchSchema).and(
    type('unknown').describe('Specifies where in a web request to look for the size constraint.'),
  ),
  TextTransformation: type(TextTransformationSchema).and(
    type('unknown').describe(
      '<p>Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass AWS WAF. If you specify a transformation, AWS WAF performs the transformation on <code>FieldToMatch</code> before inspecting it for a match.</p> <p>You can only specify a single type of TextTransformation.</p> <p>Note that if you choose <code>BODY</code> for the value of <code>Type</code>, you must choose <code>NONE</code> for <code>TextTransformation</code> because CloudFront forwards only the first 8192 bytes for inspection. </p> <p> <b>NONE</b> </p> <p>Specify <code>NONE</code> if you don\'t want to perform any text transformations.</p> <p> <b>CMD_LINE</b> </p> <p>When you\'re concerned that attackers are injecting an operating system command line command and using unusual formatting to disguise some or all of the command, use this option to perform the following transformations:</p> <ul> <li> <p>Delete the following characters: \\ " \' ^</p> </li> <li> <p>Delete spaces before the following characters: / (</p> </li> <li> <p>Replace the following characters with a space: , ;</p> </li> <li> <p>Replace multiple spaces with one space</p> </li> <li> <p>Convert uppercase letters (A-Z) to lowercase (a-z)</p> </li> </ul> <p> <b>COMPRESS_WHITE_SPACE</b> </p> <p>Use this option to replace the following characters with a space character (decimal 32):</p> <ul> <li> <p>\\f, formfeed, decimal 12</p> </li> <li> <p>\\t, tab, decimal 9</p> </li> <li> <p>\\n, newline, decimal 10</p> </li> <li> <p>\\r, carriage return, decimal 13</p> </li> <li> <p>\\v, vertical tab, decimal 11</p> </li> <li> <p>non-breaking space, decimal 160</p> </li> </ul> <p> <code>COMPRESS_WHITE_SPACE</code> also replaces multiple spaces with one space.</p> <p> <b>HTML_ENTITY_DECODE</b> </p> <p>Use this option to replace HTML-encoded characters with unencoded characters. <code>HTML_ENTITY_DECODE</code> performs the following operations:</p> <ul> <li> <p>Replaces <code>(ampersand)quot;</code> with <code>"</code> </p> </li> <li> <p>Replaces <code>(ampersand)nbsp;</code> with a non-breaking space, decimal 160</p> </li> <li> <p>Replaces <code>(ampersand)lt;</code> with a "less than" symbol</p> </li> <li> <p>Replaces <code>(ampersand)gt;</code> with <code>&gt;</code> </p> </li> <li> <p>Replaces characters that are represented in hexadecimal format, <code>(ampersand)#xhhhh;</code>, with the corresponding characters</p> </li> <li> <p>Replaces characters that are represented in decimal format, <code>(ampersand)#nnnn;</code>, with the corresponding characters</p> </li> </ul> <p> <b>LOWERCASE</b> </p> <p>Use this option to convert uppercase letters (A-Z) to lowercase (a-z).</p> <p> <b>URL_DECODE</b> </p> <p>Use this option to decode a URL-encoded value.</p>',
    ),
  ),
  ComparisonOperator: type(ComparisonOperatorSchema).and(
    type('unknown').describe(
      '<p>The type of comparison you want AWS WAF to perform. AWS WAF uses this in combination with the provided <code>Size</code> and <code>FieldToMatch</code> to build an expression in the form of "<code>Size</code> <code>ComparisonOperator</code> size in bytes of <code>FieldToMatch</code>". If that expression is true, the <code>SizeConstraint</code> is considered to match.</p> <p> <b>EQ</b>: Used to test if the <code>Size</code> is equal to the size of the <code>FieldToMatch</code> </p> <p> <b>NE</b>: Used to test if the <code>Size</code> is not equal to the size of the <code>FieldToMatch</code> </p> <p> <b>LE</b>: Used to test if the <code>Size</code> is less than or equal to the size of the <code>FieldToMatch</code> </p> <p> <b>LT</b>: Used to test if the <code>Size</code> is strictly less than the size of the <code>FieldToMatch</code> </p> <p> <b>GE</b>: Used to test if the <code>Size</code> is greater than or equal to the size of the <code>FieldToMatch</code> </p> <p> <b>GT</b>: Used to test if the <code>Size</code> is strictly greater than the size of the <code>FieldToMatch</code> </p>',
    ),
  ),
  Size: type(SizeSchema).and(
    type('unknown').describe(
      '<p>The size in bytes that you want AWS WAF to compare against the size of the specified <code>FieldToMatch</code>. AWS WAF uses this in combination with <code>ComparisonOperator</code> and <code>FieldToMatch</code> to build an expression in the form of "<code>Size</code> <code>ComparisonOperator</code> size in bytes of <code>FieldToMatch</code>". If that expression is true, the <code>SizeConstraint</code> is considered to match.</p> <p>Valid values for size are 0 - 21474836480 bytes (0 - 20 GB).</p> <p>If you specify <code>URI</code> for the value of <code>Type</code>, the / in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies a constraint on the size of a part of the web request. AWS WAF uses the <code>Size</code>, <code>ComparisonOperator</code>, and <code>FieldToMatch</code> to build an expression in the form of "<code>Size</code> <code>ComparisonOperator</code> size in bytes of <code>FieldToMatch</code>". If that expression is true, the <code>SizeConstraint</code> is considered to match.</p>',
)

export type SizeConstraint = typeof SizeConstraintSchema.infer

export const SizeConstraintsSchema = type(SizeConstraintSchema).array()

export type SizeConstraints = typeof SizeConstraintsSchema.infer

export const SizeConstraintSetSchema = type({
  SizeConstraintSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>A unique identifier for a <code>SizeConstraintSet</code>. You use <code>SizeConstraintSetId</code> to get information about a <code>SizeConstraintSet</code> (see <a>GetSizeConstraintSet</a>), update a <code>SizeConstraintSet</code> (see <a>UpdateSizeConstraintSet</a>), insert a <code>SizeConstraintSet</code> into a <code>Rule</code> or delete one from a <code>Rule</code> (see <a>UpdateRule</a>), and delete a <code>SizeConstraintSet</code> from AWS WAF (see <a>DeleteSizeConstraintSet</a>).</p> <p> <code>SizeConstraintSetId</code> is returned by <a>CreateSizeConstraintSet</a> and by <a>ListSizeConstraintSets</a>.</p>',
    ),
  ),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name, if any, of the <code>SizeConstraintSet</code>.'),
  ),
  SizeConstraints: type(SizeConstraintsSchema).and(
    type('unknown').describe(
      'Specifies the parts of web requests that you want to inspect the size of.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A complex type that contains <code>SizeConstraint</code> objects, which specify the parts of web requests that you want AWS WAF to inspect the size of. If a <code>SizeConstraintSet</code> contains more than one <code>SizeConstraint</code> object, a request only needs to match one constraint to be considered a match.</p>',
)

export type SizeConstraintSet = typeof SizeConstraintSetSchema.infer

export const CreateSizeConstraintSetResponseSchema = type({
  'SizeConstraintSet?': type(SizeConstraintSetSchema).and(
    type('unknown').describe(
      'A <a>SizeConstraintSet</a> that contains no <code>SizeConstraint</code> objects.',
    ),
  ),
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>CreateSizeConstraintSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type CreateSizeConstraintSetResponse = typeof CreateSizeConstraintSetResponseSchema.infer

export const CreateSizeConstraintSetRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>SizeConstraintSet</a>. You can't change <code>Name</code> after you create a <code>SizeConstraintSet</code>.",
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
})

export type CreateSizeConstraintSetRequest = typeof CreateSizeConstraintSetRequestSchema.infer

export const SqlInjectionMatchTupleSchema = type({
  FieldToMatch: type(FieldToMatchSchema).and(
    type('unknown').describe(
      'Specifies where in a web request to look for snippets of malicious SQL code.',
    ),
  ),
  TextTransformation: type(TextTransformationSchema).and(
    type('unknown').describe(
      '<p>Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass AWS WAF. If you specify a transformation, AWS WAF performs the transformation on <code>FieldToMatch</code> before inspecting it for a match.</p> <p>You can only specify a single type of TextTransformation.</p> <p> <b>CMD_LINE</b> </p> <p>When you\'re concerned that attackers are injecting an operating system command line command and using unusual formatting to disguise some or all of the command, use this option to perform the following transformations:</p> <ul> <li> <p>Delete the following characters: \\ " \' ^</p> </li> <li> <p>Delete spaces before the following characters: / (</p> </li> <li> <p>Replace the following characters with a space: , ;</p> </li> <li> <p>Replace multiple spaces with one space</p> </li> <li> <p>Convert uppercase letters (A-Z) to lowercase (a-z)</p> </li> </ul> <p> <b>COMPRESS_WHITE_SPACE</b> </p> <p>Use this option to replace the following characters with a space character (decimal 32):</p> <ul> <li> <p>\\f, formfeed, decimal 12</p> </li> <li> <p>\\t, tab, decimal 9</p> </li> <li> <p>\\n, newline, decimal 10</p> </li> <li> <p>\\r, carriage return, decimal 13</p> </li> <li> <p>\\v, vertical tab, decimal 11</p> </li> <li> <p>non-breaking space, decimal 160</p> </li> </ul> <p> <code>COMPRESS_WHITE_SPACE</code> also replaces multiple spaces with one space.</p> <p> <b>HTML_ENTITY_DECODE</b> </p> <p>Use this option to replace HTML-encoded characters with unencoded characters. <code>HTML_ENTITY_DECODE</code> performs the following operations:</p> <ul> <li> <p>Replaces <code>(ampersand)quot;</code> with <code>"</code> </p> </li> <li> <p>Replaces <code>(ampersand)nbsp;</code> with a non-breaking space, decimal 160</p> </li> <li> <p>Replaces <code>(ampersand)lt;</code> with a "less than" symbol</p> </li> <li> <p>Replaces <code>(ampersand)gt;</code> with <code>&gt;</code> </p> </li> <li> <p>Replaces characters that are represented in hexadecimal format, <code>(ampersand)#xhhhh;</code>, with the corresponding characters</p> </li> <li> <p>Replaces characters that are represented in decimal format, <code>(ampersand)#nnnn;</code>, with the corresponding characters</p> </li> </ul> <p> <b>LOWERCASE</b> </p> <p>Use this option to convert uppercase letters (A-Z) to lowercase (a-z).</p> <p> <b>URL_DECODE</b> </p> <p>Use this option to decode a URL-encoded value.</p> <p> <b>NONE</b> </p> <p>Specify <code>NONE</code> if you don\'t want to perform any text transformations.</p>',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the part of a web request that you want AWS WAF to inspect for snippets of malicious SQL code and, if you want AWS WAF to inspect a header, the name of the header.</p>',
)

export type SqlInjectionMatchTuple = typeof SqlInjectionMatchTupleSchema.infer

export const SqlInjectionMatchTuplesSchema = type(SqlInjectionMatchTupleSchema).array()

export type SqlInjectionMatchTuples = typeof SqlInjectionMatchTuplesSchema.infer

export const SqlInjectionMatchSetSchema = type({
  SqlInjectionMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>A unique identifier for a <code>SqlInjectionMatchSet</code>. You use <code>SqlInjectionMatchSetId</code> to get information about a <code>SqlInjectionMatchSet</code> (see <a>GetSqlInjectionMatchSet</a>), update a <code>SqlInjectionMatchSet</code> (see <a>UpdateSqlInjectionMatchSet</a>), insert a <code>SqlInjectionMatchSet</code> into a <code>Rule</code> or delete one from a <code>Rule</code> (see <a>UpdateRule</a>), and delete a <code>SqlInjectionMatchSet</code> from AWS WAF (see <a>DeleteSqlInjectionMatchSet</a>).</p> <p> <code>SqlInjectionMatchSetId</code> is returned by <a>CreateSqlInjectionMatchSet</a> and by <a>ListSqlInjectionMatchSets</a>.</p>',
    ),
  ),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name, if any, of the <code>SqlInjectionMatchSet</code>.'),
  ),
  SqlInjectionMatchTuples: type(SqlInjectionMatchTuplesSchema).and(
    type('unknown').describe(
      'Specifies the parts of web requests that you want to inspect for snippets of malicious SQL code.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A complex type that contains <code>SqlInjectionMatchTuple</code> objects, which specify the parts of web requests that you want AWS WAF to inspect for snippets of malicious SQL code and, if you want AWS WAF to inspect a header, the name of the header. If a <code>SqlInjectionMatchSet</code> contains more than one <code>SqlInjectionMatchTuple</code> object, a request needs to include snippets of SQL code in only one of the specified parts of the request to be considered a match.</p>',
)

export type SqlInjectionMatchSet = typeof SqlInjectionMatchSetSchema.infer

export const CreateSqlInjectionMatchSetResponseSchema = type({
  'SqlInjectionMatchSet?': type(SqlInjectionMatchSetSchema).and(
    type('unknown').describe('A <a>SqlInjectionMatchSet</a>.'),
  ),
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>CreateSqlInjectionMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
}).describe('The response to a <code>CreateSqlInjectionMatchSet</code> request.')

export type CreateSqlInjectionMatchSetResponse =
  typeof CreateSqlInjectionMatchSetResponseSchema.infer

export const CreateSqlInjectionMatchSetRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description for the <a>SqlInjectionMatchSet</a> that you're creating. You can't change <code>Name</code> after you create the <code>SqlInjectionMatchSet</code>.",
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
}).describe('A request to create a <a>SqlInjectionMatchSet</a>.')

export type CreateSqlInjectionMatchSetRequest = typeof CreateSqlInjectionMatchSetRequestSchema.infer

export const WafActionTypeSchema = type("'BLOCK' | 'ALLOW' | 'COUNT'")

export type WafActionType = typeof WafActionTypeSchema.infer

export const WafActionSchema = type({
  Type: type(WafActionTypeSchema).and(
    type('unknown').describe(
      "<p>Specifies how you want AWS WAF to respond to requests that match the settings in a <code>Rule</code>. Valid settings include the following:</p> <ul> <li> <p> <code>ALLOW</code>: AWS WAF allows requests</p> </li> <li> <p> <code>BLOCK</code>: AWS WAF blocks requests</p> </li> <li> <p> <code>COUNT</code>: AWS WAF increments a counter of the requests that match all of the conditions in the rule. AWS WAF then continues to inspect the web request based on the remaining rules in the web ACL. You can't specify <code>COUNT</code> for the default action for a <code>WebACL</code>.</p> </li> </ul>",
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>For the action that is associated with a rule in a <code>WebACL</code>, specifies the action that you want AWS WAF to perform when a web request matches all of the conditions in a rule. For the default action in a <code>WebACL</code>, specifies the action that you want AWS WAF to take when a web request doesn\'t match all of the conditions in any of the rules in a <code>WebACL</code>. </p>',
)

export type WafAction = typeof WafActionSchema.infer

export const RulePrioritySchema = type('number.integer')

export type RulePriority = typeof RulePrioritySchema.infer

export const WafOverrideActionTypeSchema = type("'NONE' | 'COUNT'")

export type WafOverrideActionType = typeof WafOverrideActionTypeSchema.infer

export const WafOverrideActionSchema = type({
  Type: type(WafOverrideActionTypeSchema).and(
    type('unknown').describe(
      " <code>COUNT</code> overrides the action specified by the individual rule within a <code>RuleGroup</code> . If set to <code>NONE</code>, the rule's action will take place.",
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The action to take if any rule within the <code>RuleGroup</code> matches a request. </p>',
)

export type WafOverrideAction = typeof WafOverrideActionSchema.infer

export const WafRuleTypeSchema = type("'REGULAR' | 'RATE_BASED' | 'GROUP'")

export type WafRuleType = typeof WafRuleTypeSchema.infer

export const ExcludedRuleSchema = type({
  RuleId: type(ResourceIdSchema).and(
    type('unknown').describe('The unique identifier for the rule to exclude from the rule group.'),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The rule to exclude from a rule group. This is applicable only when the <code>ActivatedRule</code> refers to a <code>RuleGroup</code>. The rule must belong to the <code>RuleGroup</code> that is specified by the <code>ActivatedRule</code>. </p>',
)

export type ExcludedRule = typeof ExcludedRuleSchema.infer

export const ExcludedRulesSchema = type(ExcludedRuleSchema).array()

export type ExcludedRules = typeof ExcludedRulesSchema.infer

export const ActivatedRuleSchema = type({
  Priority: type(RulePrioritySchema).and(
    type('unknown').describe(
      "Specifies the order in which the <code>Rules</code> in a <code>WebACL</code> are evaluated. Rules with a lower value for <code>Priority</code> are evaluated before <code>Rules</code> with a higher value. The value must be a unique integer. If you add multiple <code>Rules</code> to a <code>WebACL</code>, the values don't need to be consecutive.",
    ),
  ),
  RuleId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>The <code>RuleId</code> for a <code>Rule</code>. You use <code>RuleId</code> to get more information about a <code>Rule</code> (see <a>GetRule</a>), update a <code>Rule</code> (see <a>UpdateRule</a>), insert a <code>Rule</code> into a <code>WebACL</code> or delete a one from a <code>WebACL</code> (see <a>UpdateWebACL</a>), or delete a <code>Rule</code> from AWS WAF (see <a>DeleteRule</a>).</p> <p> <code>RuleId</code> is returned by <a>CreateRule</a> and by <a>ListRules</a>.</p>',
    ),
  ),
  'Action?': type(WafActionSchema).and(
    type('unknown').describe(
      '<p>Specifies the action that CloudFront or AWS WAF takes when a web request matches the conditions in the <code>Rule</code>. Valid values for <code>Action</code> include the following:</p> <ul> <li> <p> <code>ALLOW</code>: CloudFront responds with the requested object.</p> </li> <li> <p> <code>BLOCK</code>: CloudFront responds with an HTTP 403 (Forbidden) status code.</p> </li> <li> <p> <code>COUNT</code>: AWS WAF increments a counter of requests that match the conditions in the rule and then continues to inspect the web request based on the remaining rules in the web ACL. </p> </li> </ul> <p> <code>ActivatedRule|OverrideAction</code> applies only when updating or adding a <code>RuleGroup</code> to a <code>WebACL</code>. In this case, you do not use <code>ActivatedRule|Action</code>. For all other update requests, <code>ActivatedRule|Action</code> is used instead of <code>ActivatedRule|OverrideAction</code>.</p>',
    ),
  ),
  'OverrideAction?': type(WafOverrideActionSchema).and(
    type('unknown').describe(
      '<p>Use the <code>OverrideAction</code> to test your <code>RuleGroup</code>.</p> <p>Any rule in a <code>RuleGroup</code> can potentially block a request. If you set the <code>OverrideAction</code> to <code>None</code>, the <code>RuleGroup</code> will block a request if any individual rule in the <code>RuleGroup</code> matches the request and is configured to block that request. However if you first want to test the <code>RuleGroup</code>, set the <code>OverrideAction</code> to <code>Count</code>. The <code>RuleGroup</code> will then override any block action specified by individual rules contained within the group. Instead of blocking matching requests, those requests will be counted. You can view a record of counted requests using <a>GetSampledRequests</a>. </p> <p> <code>ActivatedRule|OverrideAction</code> applies only when updating or adding a <code>RuleGroup</code> to a <code>WebACL</code>. In this case you do not use <code>ActivatedRule|Action</code>. For all other update requests, <code>ActivatedRule|Action</code> is used instead of <code>ActivatedRule|OverrideAction</code>.</p>',
    ),
  ),
  'Type?': type(WafRuleTypeSchema).and(
    type('unknown').describe(
      'The rule type, either <code>REGULAR</code>, as defined by <a>Rule</a>, <code>RATE_BASED</code>, as defined by <a>RateBasedRule</a>, or <code>GROUP</code>, as defined by <a>RuleGroup</a>. The default is REGULAR. Although this field is optional, be aware that if you try to add a RATE_BASED rule to a web ACL without setting the type, the <a>UpdateWebACL</a> request will fail because the request tries to add a REGULAR rule with the specified ID, which does not exist. ',
    ),
  ),
  'ExcludedRules?': type(ExcludedRulesSchema).and(
    type('unknown').describe(
      '<p>An array of rules to exclude from a rule group. This is applicable only when the <code>ActivatedRule</code> refers to a <code>RuleGroup</code>.</p> <p>Sometimes it is necessary to troubleshoot rule groups that are blocking traffic unexpectedly (false positives). One troubleshooting technique is to identify the specific rule within the rule group that is blocking the legitimate traffic and then disable (exclude) that particular rule. You can exclude rules from both your own rule groups and AWS Marketplace rule groups that have been associated with a web ACL.</p> <p>Specifying <code>ExcludedRules</code> does not remove those rules from the rule group. Rather, it changes the action for the rules to <code>COUNT</code>. Therefore, requests that match an <code>ExcludedRule</code> are counted but not blocked. The <code>RuleGroup</code> owner will receive COUNT metrics for each <code>ExcludedRule</code>.</p> <p>If you want to exclude rules from a rule group that is already associated with a web ACL, perform the following steps:</p> <ol> <li> <p>Use the AWS WAF logs to identify the IDs of the rules that you want to exclude. For more information about the logs, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/logging.html">Logging Web ACL Traffic Information</a>.</p> </li> <li> <p>Submit an <a>UpdateWebACL</a> request that has two actions:</p> <ul> <li> <p>The first action deletes the existing rule group from the web ACL. That is, in the <a>UpdateWebACL</a> request, the first <code>Updates:Action</code> should be <code>DELETE</code> and <code>Updates:ActivatedRule:RuleId</code> should be the rule group that contains the rules that you want to exclude.</p> </li> <li> <p>The second action inserts the same rule group back in, but specifying the rules to exclude. That is, the second <code>Updates:Action</code> should be <code>INSERT</code>, <code>Updates:ActivatedRule:RuleId</code> should be the rule group that you just removed, and <code>ExcludedRules</code> should contain the rules that you want to exclude.</p> </li> </ul> </li> </ol>',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The <code>ActivatedRule</code> object in an <a>UpdateWebACL</a> request specifies a <code>Rule</code> that you want to insert or delete, the priority of the <code>Rule</code> in the <code>WebACL</code>, and the action that you want AWS WAF to take when a web request matches the <code>Rule</code> (<code>ALLOW</code>, <code>BLOCK</code>, or <code>COUNT</code>).</p> <p>To specify whether to insert or delete a <code>Rule</code>, use the <code>Action</code> parameter in the <a>WebACLUpdate</a> data type.</p>',
)

export type ActivatedRule = typeof ActivatedRuleSchema.infer

export const ActivatedRulesSchema = type(ActivatedRuleSchema).array()

export type ActivatedRules = typeof ActivatedRulesSchema.infer

export const WebACLSchema = type({
  WebACLId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>A unique identifier for a <code>WebACL</code>. You use <code>WebACLId</code> to get information about a <code>WebACL</code> (see <a>GetWebACL</a>), update a <code>WebACL</code> (see <a>UpdateWebACL</a>), and delete a <code>WebACL</code> from AWS WAF (see <a>DeleteWebACL</a>).</p> <p> <code>WebACLId</code> is returned by <a>CreateWebACL</a> and by <a>ListWebACLs</a>.</p>',
    ),
  ),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <code>WebACL</code>. You can't change the name of a <code>WebACL</code> after you create it.",
    ),
  ),
  'MetricName?': type(MetricNameSchema).and(
    type('unknown').describe(
      'A friendly name or description for the metrics for this <code>WebACL</code>. The name can contain only alphanumeric characters (A-Z, a-z, 0-9), with maximum length 128 and minimum length one. It can\'t contain whitespace or metric names reserved for AWS WAF, including "All" and "Default_Action." You can\'t change <code>MetricName</code> after you create the <code>WebACL</code>.',
    ),
  ),
  DefaultAction: type(WafActionSchema).and(
    type('unknown').describe(
      'The action to perform if none of the <code>Rules</code> contained in the <code>WebACL</code> match. The action is specified by the <a>WafAction</a> object.',
    ),
  ),
  Rules: type(ActivatedRulesSchema).and(
    type('unknown').describe(
      'An array that contains the action for each <code>Rule</code> in a <code>WebACL</code>, the priority of the <code>Rule</code>, and the ID of the <code>Rule</code>.',
    ),
  ),
  'WebACLArn?': type(ResourceArnSchema).and(
    type('unknown').describe('Tha Amazon Resource Name (ARN) of the web ACL.'),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains the <code>Rules</code> that identify the requests that you want to allow, block, or count. In a <code>WebACL</code>, you also specify a default action (<code>ALLOW</code> or <code>BLOCK</code>), and the action for each <code>Rule</code> that you add to a <code>WebACL</code>, for example, block requests from specified IP addresses or block requests from specified referrers. You also associate the <code>WebACL</code> with a CloudFront distribution to identify the requests that you want AWS WAF to filter. If you add more than one <code>Rule</code> to a <code>WebACL</code>, a request needs to match only one of the specifications to be allowed, blocked, or counted. For more information, see <a>UpdateWebACL</a>.</p>',
)

export type WebACL = typeof WebACLSchema.infer

export const CreateWebACLResponseSchema = type({
  'WebACL?': type(WebACLSchema).and(
    type('unknown').describe(
      'The <a>WebACL</a> returned in the <code>CreateWebACL</code> response.',
    ),
  ),
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>CreateWebACL</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type CreateWebACLResponse = typeof CreateWebACLResponseSchema.infer

export const CreateWebACLRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>WebACL</a>. You can't change <code>Name</code> after you create the <code>WebACL</code>.",
    ),
  ),
  MetricName: type(MetricNameSchema).and(
    type('unknown').describe(
      'A friendly name or description for the metrics for this <code>WebACL</code>.The name can contain only alphanumeric characters (A-Z, a-z, 0-9), with maximum length 128 and minimum length one. It can\'t contain whitespace or metric names reserved for AWS WAF, including "All" and "Default_Action." You can\'t change <code>MetricName</code> after you create the <code>WebACL</code>.',
    ),
  ),
  DefaultAction: type(WafActionSchema).and(
    type('unknown').describe(
      "The action that you want AWS WAF to take when a request doesn't match the criteria specified in any of the <code>Rule</code> objects that are associated with the <code>WebACL</code>.",
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('<p/>')),
})

export type CreateWebACLRequest = typeof CreateWebACLRequestSchema.infer

export const S3ObjectUrlSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type S3ObjectUrl = typeof S3ObjectUrlSchema.infer

export const CreateWebACLMigrationStackResponseSchema = type({
  S3ObjectUrl: type(S3ObjectUrlSchema).and(
    type('unknown').describe('The URL of the template created in Amazon S3. '),
  ),
})

export type CreateWebACLMigrationStackResponse =
  typeof CreateWebACLMigrationStackResponseSchema.infer

export const S3BucketNameSchema = type('string')
  .and(/^aws-waf-migration-[0-9A-Za-z\.\-_]*/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3BucketName = typeof S3BucketNameSchema.infer

export const IgnoreUnsupportedTypeSchema = type('boolean')

export type IgnoreUnsupportedType = typeof IgnoreUnsupportedTypeSchema.infer

export const CreateWebACLMigrationStackRequestSchema = type({
  WebACLId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The UUID of the WAF Classic web ACL that you want to migrate to WAF v2.',
    ),
  ),
  S3BucketName: type(S3BucketNameSchema).and(
    type('unknown').describe(
      '<p>The name of the Amazon S3 bucket to store the CloudFormation template in. The S3 bucket must be configured as follows for the migration: </p> <ul> <li> <p>The bucket name must start with <code>aws-waf-migration-</code>. For example, <code>aws-waf-migration-my-web-acl</code>.</p> </li> <li> <p>The bucket must be in the Region where you are deploying the template. For example, for a web ACL in us-west-2, you must use an Amazon S3 bucket in us-west-2 and you must deploy the template stack to us-west-2. </p> </li> <li> <p>The bucket policies must permit the migration process to write data. For listings of the bucket policies, see the Examples section. </p> </li> </ul>',
    ),
  ),
  IgnoreUnsupportedType: type(IgnoreUnsupportedTypeSchema).and(
    type('unknown').describe(
      "Indicates whether to exclude entities that can't be migrated or to stop the migration. Set this to true to ignore unsupported entities in the web ACL during the migration. Otherwise, if AWS WAF encounters unsupported entities, it stops the process and throws an exception. ",
    ),
  ),
})

export type CreateWebACLMigrationStackRequest = typeof CreateWebACLMigrationStackRequestSchema.infer

export const WAFInvalidOperationExceptionSchema = type('unknown')

export type WAFInvalidOperationException = typeof WAFInvalidOperationExceptionSchema.infer

export const WAFEntityMigrationExceptionSchema = type('unknown')

export type WAFEntityMigrationException = typeof WAFEntityMigrationExceptionSchema.infer

export const XssMatchTupleSchema = type({
  FieldToMatch: type(FieldToMatchSchema).and(
    type('unknown').describe(
      'Specifies where in a web request to look for cross-site scripting attacks.',
    ),
  ),
  TextTransformation: type(TextTransformationSchema).and(
    type('unknown').describe(
      '<p>Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass AWS WAF. If you specify a transformation, AWS WAF performs the transformation on <code>FieldToMatch</code> before inspecting it for a match.</p> <p>You can only specify a single type of TextTransformation.</p> <p> <b>CMD_LINE</b> </p> <p>When you\'re concerned that attackers are injecting an operating system command line command and using unusual formatting to disguise some or all of the command, use this option to perform the following transformations:</p> <ul> <li> <p>Delete the following characters: \\ " \' ^</p> </li> <li> <p>Delete spaces before the following characters: / (</p> </li> <li> <p>Replace the following characters with a space: , ;</p> </li> <li> <p>Replace multiple spaces with one space</p> </li> <li> <p>Convert uppercase letters (A-Z) to lowercase (a-z)</p> </li> </ul> <p> <b>COMPRESS_WHITE_SPACE</b> </p> <p>Use this option to replace the following characters with a space character (decimal 32):</p> <ul> <li> <p>\\f, formfeed, decimal 12</p> </li> <li> <p>\\t, tab, decimal 9</p> </li> <li> <p>\\n, newline, decimal 10</p> </li> <li> <p>\\r, carriage return, decimal 13</p> </li> <li> <p>\\v, vertical tab, decimal 11</p> </li> <li> <p>non-breaking space, decimal 160</p> </li> </ul> <p> <code>COMPRESS_WHITE_SPACE</code> also replaces multiple spaces with one space.</p> <p> <b>HTML_ENTITY_DECODE</b> </p> <p>Use this option to replace HTML-encoded characters with unencoded characters. <code>HTML_ENTITY_DECODE</code> performs the following operations:</p> <ul> <li> <p>Replaces <code>(ampersand)quot;</code> with <code>"</code> </p> </li> <li> <p>Replaces <code>(ampersand)nbsp;</code> with a non-breaking space, decimal 160</p> </li> <li> <p>Replaces <code>(ampersand)lt;</code> with a "less than" symbol</p> </li> <li> <p>Replaces <code>(ampersand)gt;</code> with <code>&gt;</code> </p> </li> <li> <p>Replaces characters that are represented in hexadecimal format, <code>(ampersand)#xhhhh;</code>, with the corresponding characters</p> </li> <li> <p>Replaces characters that are represented in decimal format, <code>(ampersand)#nnnn;</code>, with the corresponding characters</p> </li> </ul> <p> <b>LOWERCASE</b> </p> <p>Use this option to convert uppercase letters (A-Z) to lowercase (a-z).</p> <p> <b>URL_DECODE</b> </p> <p>Use this option to decode a URL-encoded value.</p> <p> <b>NONE</b> </p> <p>Specify <code>NONE</code> if you don\'t want to perform any text transformations.</p>',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the part of a web request that you want AWS WAF to inspect for cross-site scripting attacks and, if you want AWS WAF to inspect a header, the name of the header.</p>',
)

export type XssMatchTuple = typeof XssMatchTupleSchema.infer

export const XssMatchTuplesSchema = type(XssMatchTupleSchema).array()

export type XssMatchTuples = typeof XssMatchTuplesSchema.infer

export const XssMatchSetSchema = type({
  XssMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>A unique identifier for an <code>XssMatchSet</code>. You use <code>XssMatchSetId</code> to get information about an <code>XssMatchSet</code> (see <a>GetXssMatchSet</a>), update an <code>XssMatchSet</code> (see <a>UpdateXssMatchSet</a>), insert an <code>XssMatchSet</code> into a <code>Rule</code> or delete one from a <code>Rule</code> (see <a>UpdateRule</a>), and delete an <code>XssMatchSet</code> from AWS WAF (see <a>DeleteXssMatchSet</a>).</p> <p> <code>XssMatchSetId</code> is returned by <a>CreateXssMatchSet</a> and by <a>ListXssMatchSets</a>.</p>',
    ),
  ),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name, if any, of the <code>XssMatchSet</code>.'),
  ),
  XssMatchTuples: type(XssMatchTuplesSchema).and(
    type('unknown').describe(
      'Specifies the parts of web requests that you want to inspect for cross-site scripting attacks.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A complex type that contains <code>XssMatchTuple</code> objects, which specify the parts of web requests that you want AWS WAF to inspect for cross-site scripting attacks and, if you want AWS WAF to inspect a header, the name of the header. If a <code>XssMatchSet</code> contains more than one <code>XssMatchTuple</code> object, a request needs to include cross-site scripting attacks in only one of the specified parts of the request to be considered a match.</p>',
)

export type XssMatchSet = typeof XssMatchSetSchema.infer

export const CreateXssMatchSetResponseSchema = type({
  'XssMatchSet?': type(XssMatchSetSchema).and(type('unknown').describe('An <a>XssMatchSet</a>.')),
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>CreateXssMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
}).describe('The response to a <code>CreateXssMatchSet</code> request.')

export type CreateXssMatchSetResponse = typeof CreateXssMatchSetResponseSchema.infer

export const CreateXssMatchSetRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description for the <a>XssMatchSet</a> that you're creating. You can't change <code>Name</code> after you create the <code>XssMatchSet</code>.",
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
}).describe('A request to create an <a>XssMatchSet</a>.')

export type CreateXssMatchSetRequest = typeof CreateXssMatchSetRequestSchema.infer

export const DeleteByteMatchSetResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>DeleteByteMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type DeleteByteMatchSetResponse = typeof DeleteByteMatchSetResponseSchema.infer

export const DeleteByteMatchSetRequestSchema = type({
  ByteMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>ByteMatchSetId</code> of the <a>ByteMatchSet</a> that you want to delete. <code>ByteMatchSetId</code> is returned by <a>CreateByteMatchSet</a> and by <a>ListByteMatchSets</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
})

export type DeleteByteMatchSetRequest = typeof DeleteByteMatchSetRequestSchema.infer

export const WAFReferencedItemExceptionSchema = type('unknown')

export type WAFReferencedItemException = typeof WAFReferencedItemExceptionSchema.infer

export const WAFNonEmptyEntityExceptionSchema = type('unknown')

export type WAFNonEmptyEntityException = typeof WAFNonEmptyEntityExceptionSchema.infer

export const DeleteGeoMatchSetResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>DeleteGeoMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type DeleteGeoMatchSetResponse = typeof DeleteGeoMatchSetResponseSchema.infer

export const DeleteGeoMatchSetRequestSchema = type({
  GeoMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>GeoMatchSetID</code> of the <a>GeoMatchSet</a> that you want to delete. <code>GeoMatchSetId</code> is returned by <a>CreateGeoMatchSet</a> and by <a>ListGeoMatchSets</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
})

export type DeleteGeoMatchSetRequest = typeof DeleteGeoMatchSetRequestSchema.infer

export const DeleteIPSetResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>DeleteIPSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type DeleteIPSetResponse = typeof DeleteIPSetResponseSchema.infer

export const DeleteIPSetRequestSchema = type({
  IPSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>IPSetId</code> of the <a>IPSet</a> that you want to delete. <code>IPSetId</code> is returned by <a>CreateIPSet</a> and by <a>ListIPSets</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
})

export type DeleteIPSetRequest = typeof DeleteIPSetRequestSchema.infer

export const DeleteLoggingConfigurationResponseSchema = type({})

export type DeleteLoggingConfigurationResponse =
  typeof DeleteLoggingConfigurationResponseSchema.infer

export const DeleteLoggingConfigurationRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the web ACL from which you want to delete the <a>LoggingConfiguration</a>.',
    ),
  ),
})

export type DeleteLoggingConfigurationRequest = typeof DeleteLoggingConfigurationRequestSchema.infer

export const DeletePermissionPolicyResponseSchema = type({})

export type DeletePermissionPolicyResponse = typeof DeletePermissionPolicyResponseSchema.infer

export const DeletePermissionPolicyRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the RuleGroup from which you want to delete the policy.</p> <p>The user making the request must be the owner of the RuleGroup.</p>',
    ),
  ),
})

export type DeletePermissionPolicyRequest = typeof DeletePermissionPolicyRequestSchema.infer

export const DeleteRateBasedRuleResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>DeleteRateBasedRule</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type DeleteRateBasedRuleResponse = typeof DeleteRateBasedRuleResponseSchema.infer

export const DeleteRateBasedRuleRequestSchema = type({
  RuleId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>RuleId</code> of the <a>RateBasedRule</a> that you want to delete. <code>RuleId</code> is returned by <a>CreateRateBasedRule</a> and by <a>ListRateBasedRules</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
})

export type DeleteRateBasedRuleRequest = typeof DeleteRateBasedRuleRequestSchema.infer

export const DeleteRegexMatchSetResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>DeleteRegexMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type DeleteRegexMatchSetResponse = typeof DeleteRegexMatchSetResponseSchema.infer

export const DeleteRegexMatchSetRequestSchema = type({
  RegexMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>RegexMatchSetId</code> of the <a>RegexMatchSet</a> that you want to delete. <code>RegexMatchSetId</code> is returned by <a>CreateRegexMatchSet</a> and by <a>ListRegexMatchSets</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
})

export type DeleteRegexMatchSetRequest = typeof DeleteRegexMatchSetRequestSchema.infer

export const DeleteRegexPatternSetResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>DeleteRegexPatternSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type DeleteRegexPatternSetResponse = typeof DeleteRegexPatternSetResponseSchema.infer

export const DeleteRegexPatternSetRequestSchema = type({
  RegexPatternSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>RegexPatternSetId</code> of the <a>RegexPatternSet</a> that you want to delete. <code>RegexPatternSetId</code> is returned by <a>CreateRegexPatternSet</a> and by <a>ListRegexPatternSets</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
})

export type DeleteRegexPatternSetRequest = typeof DeleteRegexPatternSetRequestSchema.infer

export const DeleteRuleResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>DeleteRule</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type DeleteRuleResponse = typeof DeleteRuleResponseSchema.infer

export const DeleteRuleRequestSchema = type({
  RuleId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>RuleId</code> of the <a>Rule</a> that you want to delete. <code>RuleId</code> is returned by <a>CreateRule</a> and by <a>ListRules</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
})

export type DeleteRuleRequest = typeof DeleteRuleRequestSchema.infer

export const DeleteRuleGroupResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>DeleteRuleGroup</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type DeleteRuleGroupResponse = typeof DeleteRuleGroupResponseSchema.infer

export const DeleteRuleGroupRequestSchema = type({
  RuleGroupId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>RuleGroupId</code> of the <a>RuleGroup</a> that you want to delete. <code>RuleGroupId</code> is returned by <a>CreateRuleGroup</a> and by <a>ListRuleGroups</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
})

export type DeleteRuleGroupRequest = typeof DeleteRuleGroupRequestSchema.infer

export const DeleteSizeConstraintSetResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>DeleteSizeConstraintSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type DeleteSizeConstraintSetResponse = typeof DeleteSizeConstraintSetResponseSchema.infer

export const DeleteSizeConstraintSetRequestSchema = type({
  SizeConstraintSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>SizeConstraintSetId</code> of the <a>SizeConstraintSet</a> that you want to delete. <code>SizeConstraintSetId</code> is returned by <a>CreateSizeConstraintSet</a> and by <a>ListSizeConstraintSets</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
})

export type DeleteSizeConstraintSetRequest = typeof DeleteSizeConstraintSetRequestSchema.infer

export const DeleteSqlInjectionMatchSetResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>DeleteSqlInjectionMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
}).describe('The response to a request to delete a <a>SqlInjectionMatchSet</a> from AWS WAF.')

export type DeleteSqlInjectionMatchSetResponse =
  typeof DeleteSqlInjectionMatchSetResponseSchema.infer

export const DeleteSqlInjectionMatchSetRequestSchema = type({
  SqlInjectionMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>SqlInjectionMatchSetId</code> of the <a>SqlInjectionMatchSet</a> that you want to delete. <code>SqlInjectionMatchSetId</code> is returned by <a>CreateSqlInjectionMatchSet</a> and by <a>ListSqlInjectionMatchSets</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
}).describe('A request to delete a <a>SqlInjectionMatchSet</a> from AWS WAF.')

export type DeleteSqlInjectionMatchSetRequest = typeof DeleteSqlInjectionMatchSetRequestSchema.infer

export const DeleteWebACLResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>DeleteWebACL</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type DeleteWebACLResponse = typeof DeleteWebACLResponseSchema.infer

export const DeleteWebACLRequestSchema = type({
  WebACLId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>WebACLId</code> of the <a>WebACL</a> that you want to delete. <code>WebACLId</code> is returned by <a>CreateWebACL</a> and by <a>ListWebACLs</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
})

export type DeleteWebACLRequest = typeof DeleteWebACLRequestSchema.infer

export const DeleteXssMatchSetResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>DeleteXssMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
}).describe('The response to a request to delete an <a>XssMatchSet</a> from AWS WAF.')

export type DeleteXssMatchSetResponse = typeof DeleteXssMatchSetResponseSchema.infer

export const DeleteXssMatchSetRequestSchema = type({
  XssMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>XssMatchSetId</code> of the <a>XssMatchSet</a> that you want to delete. <code>XssMatchSetId</code> is returned by <a>CreateXssMatchSet</a> and by <a>ListXssMatchSets</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
}).describe('A request to delete an <a>XssMatchSet</a> from AWS WAF.')

export type DeleteXssMatchSetRequest = typeof DeleteXssMatchSetRequestSchema.infer

export const DisassociateWebACLResponseSchema = type({})

export type DisassociateWebACLResponse = typeof DisassociateWebACLResponseSchema.infer

export const DisassociateWebACLRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The ARN (Amazon Resource Name) of the resource from which the web ACL is being removed, either an application load balancer or Amazon API Gateway stage.</p> <p>The ARN should be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:aws:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Amazon API Gateway stage: <code>arn:aws:apigateway:<i>region</i>::/restapis/<i>api-id</i>/stages/<i>stage-name</i> </code> </p> </li> </ul>',
    ),
  ),
})

export type DisassociateWebACLRequest = typeof DisassociateWebACLRequestSchema.infer

export const GetByteMatchSetResponseSchema = type({
  'ByteMatchSet?': type(ByteMatchSetSchema).and(
    type('unknown').describe(
      '<p>Information about the <a>ByteMatchSet</a> that you specified in the <code>GetByteMatchSet</code> request. For more information, see the following topics:</p> <ul> <li> <p> <a>ByteMatchSet</a>: Contains <code>ByteMatchSetId</code>, <code>ByteMatchTuples</code>, and <code>Name</code> </p> </li> <li> <p> <code>ByteMatchTuples</code>: Contains an array of <a>ByteMatchTuple</a> objects. Each <code>ByteMatchTuple</code> object contains <a>FieldToMatch</a>, <code>PositionalConstraint</code>, <code>TargetString</code>, and <code>TextTransformation</code> </p> </li> <li> <p> <a>FieldToMatch</a>: Contains <code>Data</code> and <code>Type</code> </p> </li> </ul>',
    ),
  ),
})

export type GetByteMatchSetResponse = typeof GetByteMatchSetResponseSchema.infer

export const GetByteMatchSetRequestSchema = type({
  ByteMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>ByteMatchSetId</code> of the <a>ByteMatchSet</a> that you want to get. <code>ByteMatchSetId</code> is returned by <a>CreateByteMatchSet</a> and by <a>ListByteMatchSets</a>.',
    ),
  ),
})

export type GetByteMatchSetRequest = typeof GetByteMatchSetRequestSchema.infer

export const GetChangeTokenResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used in the request. Use this value in a <code>GetChangeTokenStatus</code> request to get the current status of the request. ',
    ),
  ),
})

export type GetChangeTokenResponse = typeof GetChangeTokenResponseSchema.infer

export const GetChangeTokenRequestSchema = type({})

export type GetChangeTokenRequest = typeof GetChangeTokenRequestSchema.infer

export const ChangeTokenStatusSchema = type("'PROVISIONED' | 'PENDING' | 'INSYNC'")

export type ChangeTokenStatus = typeof ChangeTokenStatusSchema.infer

export const GetChangeTokenStatusResponseSchema = type({
  'ChangeTokenStatus?': type(ChangeTokenStatusSchema).and(
    type('unknown').describe('The status of the change token.'),
  ),
})

export type GetChangeTokenStatusResponse = typeof GetChangeTokenStatusResponseSchema.infer

export const GetChangeTokenStatusRequestSchema = type({
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The change token for which you want to get the status. This change token was previously returned in the <code>GetChangeToken</code> response.',
    ),
  ),
})

export type GetChangeTokenStatusRequest = typeof GetChangeTokenStatusRequestSchema.infer

export const GetGeoMatchSetResponseSchema = type({
  'GeoMatchSet?': type(GeoMatchSetSchema).and(
    type('unknown').describe(
      'Information about the <a>GeoMatchSet</a> that you specified in the <code>GetGeoMatchSet</code> request. This includes the <code>Type</code>, which for a <code>GeoMatchContraint</code> is always <code>Country</code>, as well as the <code>Value</code>, which is the identifier for a specific country.',
    ),
  ),
})

export type GetGeoMatchSetResponse = typeof GetGeoMatchSetResponseSchema.infer

export const GetGeoMatchSetRequestSchema = type({
  GeoMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>GeoMatchSetId</code> of the <a>GeoMatchSet</a> that you want to get. <code>GeoMatchSetId</code> is returned by <a>CreateGeoMatchSet</a> and by <a>ListGeoMatchSets</a>.',
    ),
  ),
})

export type GetGeoMatchSetRequest = typeof GetGeoMatchSetRequestSchema.infer

export const GetIPSetResponseSchema = type({
  'IPSet?': type(IPSetSchema).and(
    type('unknown').describe(
      '<p>Information about the <a>IPSet</a> that you specified in the <code>GetIPSet</code> request. For more information, see the following topics:</p> <ul> <li> <p> <a>IPSet</a>: Contains <code>IPSetDescriptors</code>, <code>IPSetId</code>, and <code>Name</code> </p> </li> <li> <p> <code>IPSetDescriptors</code>: Contains an array of <a>IPSetDescriptor</a> objects. Each <code>IPSetDescriptor</code> object contains <code>Type</code> and <code>Value</code> </p> </li> </ul>',
    ),
  ),
})

export type GetIPSetResponse = typeof GetIPSetResponseSchema.infer

export const GetIPSetRequestSchema = type({
  IPSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>IPSetId</code> of the <a>IPSet</a> that you want to get. <code>IPSetId</code> is returned by <a>CreateIPSet</a> and by <a>ListIPSets</a>.',
    ),
  ),
})

export type GetIPSetRequest = typeof GetIPSetRequestSchema.infer

export const LogDestinationConfigsSchema = type(type(ResourceArnSchema).array()).and(
  type('unknown[] == 1'),
)

export type LogDestinationConfigs = typeof LogDestinationConfigsSchema.infer

export const RedactedFieldsSchema = type(FieldToMatchSchema).array()

export type RedactedFields = typeof RedactedFieldsSchema.infer

export const LoggingConfigurationSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the web ACL that you want to associate with <code>LogDestinationConfigs</code>.',
    ),
  ),
  LogDestinationConfigs: type(LogDestinationConfigsSchema).and(
    type('unknown').describe('An array of Amazon Kinesis Data Firehose ARNs.'),
  ),
  'RedactedFields?': type(RedactedFieldsSchema).and(
    type('unknown').describe(
      'The parts of the request that you want redacted from the logs. For example, if you redact the cookie field, the cookie field in the firehose will be <code>xxx</code>. ',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The Amazon Kinesis Data Firehose, <code>RedactedFields</code> information, and the web ACL Amazon Resource Name (ARN).</p>',
)

export type LoggingConfiguration = typeof LoggingConfigurationSchema.infer

export const GetLoggingConfigurationResponseSchema = type({
  'LoggingConfiguration?': type(LoggingConfigurationSchema).and(
    type('unknown').describe('The <a>LoggingConfiguration</a> for the specified web ACL.'),
  ),
})

export type GetLoggingConfigurationResponse = typeof GetLoggingConfigurationResponseSchema.infer

export const GetLoggingConfigurationRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the web ACL for which you want to get the <a>LoggingConfiguration</a>.',
    ),
  ),
})

export type GetLoggingConfigurationRequest = typeof GetLoggingConfigurationRequestSchema.infer

export const PolicyStringSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 395000 || ctx.mustBe('at most 395000 characters'))

export type PolicyString = typeof PolicyStringSchema.infer

export const GetPermissionPolicyResponseSchema = type({
  'Policy?': type(PolicyStringSchema).and(
    type('unknown').describe('The IAM policy attached to the specified RuleGroup.'),
  ),
})

export type GetPermissionPolicyResponse = typeof GetPermissionPolicyResponseSchema.infer

export const GetPermissionPolicyRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the RuleGroup for which you want to get the policy.',
    ),
  ),
})

export type GetPermissionPolicyRequest = typeof GetPermissionPolicyRequestSchema.infer

export const GetRateBasedRuleResponseSchema = type({
  'Rule?': type(RateBasedRuleSchema).and(
    type('unknown').describe(
      'Information about the <a>RateBasedRule</a> that you specified in the <code>GetRateBasedRule</code> request.',
    ),
  ),
})

export type GetRateBasedRuleResponse = typeof GetRateBasedRuleResponseSchema.infer

export const GetRateBasedRuleRequestSchema = type({
  RuleId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>RuleId</code> of the <a>RateBasedRule</a> that you want to get. <code>RuleId</code> is returned by <a>CreateRateBasedRule</a> and by <a>ListRateBasedRules</a>.',
    ),
  ),
})

export type GetRateBasedRuleRequest = typeof GetRateBasedRuleRequestSchema.infer

export const ManagedKeySchema = type('string')

export type ManagedKey = typeof ManagedKeySchema.infer

export const ManagedKeysSchema = type(ManagedKeySchema).array()

export type ManagedKeys = typeof ManagedKeysSchema.infer

export const NextMarkerSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))

export type NextMarker = typeof NextMarkerSchema.infer

export const GetRateBasedRuleManagedKeysResponseSchema = type({
  'ManagedKeys?': type(ManagedKeysSchema).and(
    type('unknown').describe(
      'An array of IP addresses that currently are blocked by the specified <a>RateBasedRule</a>. ',
    ),
  ),
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe('A null value and not currently used.'),
  ),
})

export type GetRateBasedRuleManagedKeysResponse =
  typeof GetRateBasedRuleManagedKeysResponseSchema.infer

export const GetRateBasedRuleManagedKeysRequestSchema = type({
  RuleId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>RuleId</code> of the <a>RateBasedRule</a> for which you want to get a list of <code>ManagedKeys</code>. <code>RuleId</code> is returned by <a>CreateRateBasedRule</a> and by <a>ListRateBasedRules</a>.',
    ),
  ),
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'A null value and not currently used. Do not include this in your request.',
    ),
  ),
})

export type GetRateBasedRuleManagedKeysRequest =
  typeof GetRateBasedRuleManagedKeysRequestSchema.infer

export const GetRegexMatchSetResponseSchema = type({
  'RegexMatchSet?': type(RegexMatchSetSchema).and(
    type('unknown').describe(
      'Information about the <a>RegexMatchSet</a> that you specified in the <code>GetRegexMatchSet</code> request. For more information, see <a>RegexMatchTuple</a>.',
    ),
  ),
})

export type GetRegexMatchSetResponse = typeof GetRegexMatchSetResponseSchema.infer

export const GetRegexMatchSetRequestSchema = type({
  RegexMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>RegexMatchSetId</code> of the <a>RegexMatchSet</a> that you want to get. <code>RegexMatchSetId</code> is returned by <a>CreateRegexMatchSet</a> and by <a>ListRegexMatchSets</a>.',
    ),
  ),
})

export type GetRegexMatchSetRequest = typeof GetRegexMatchSetRequestSchema.infer

export const GetRegexPatternSetResponseSchema = type({
  'RegexPatternSet?': type(RegexPatternSetSchema).and(
    type('unknown').describe(
      'Information about the <a>RegexPatternSet</a> that you specified in the <code>GetRegexPatternSet</code> request, including the identifier of the pattern set and the regular expression patterns you want AWS WAF to search for. ',
    ),
  ),
})

export type GetRegexPatternSetResponse = typeof GetRegexPatternSetResponseSchema.infer

export const GetRegexPatternSetRequestSchema = type({
  RegexPatternSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>RegexPatternSetId</code> of the <a>RegexPatternSet</a> that you want to get. <code>RegexPatternSetId</code> is returned by <a>CreateRegexPatternSet</a> and by <a>ListRegexPatternSets</a>.',
    ),
  ),
})

export type GetRegexPatternSetRequest = typeof GetRegexPatternSetRequestSchema.infer

export const GetRuleResponseSchema = type({
  'Rule?': type(RuleSchema).and(
    type('unknown').describe(
      '<p>Information about the <a>Rule</a> that you specified in the <code>GetRule</code> request. For more information, see the following topics:</p> <ul> <li> <p> <a>Rule</a>: Contains <code>MetricName</code>, <code>Name</code>, an array of <code>Predicate</code> objects, and <code>RuleId</code> </p> </li> <li> <p> <a>Predicate</a>: Each <code>Predicate</code> object contains <code>DataId</code>, <code>Negated</code>, and <code>Type</code> </p> </li> </ul>',
    ),
  ),
})

export type GetRuleResponse = typeof GetRuleResponseSchema.infer

export const GetRuleRequestSchema = type({
  RuleId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>RuleId</code> of the <a>Rule</a> that you want to get. <code>RuleId</code> is returned by <a>CreateRule</a> and by <a>ListRules</a>.',
    ),
  ),
})

export type GetRuleRequest = typeof GetRuleRequestSchema.infer

export const GetRuleGroupResponseSchema = type({
  'RuleGroup?': type(RuleGroupSchema).and(
    type('unknown').describe(
      'Information about the <a>RuleGroup</a> that you specified in the <code>GetRuleGroup</code> request. ',
    ),
  ),
})

export type GetRuleGroupResponse = typeof GetRuleGroupResponseSchema.infer

export const GetRuleGroupRequestSchema = type({
  RuleGroupId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>RuleGroupId</code> of the <a>RuleGroup</a> that you want to get. <code>RuleGroupId</code> is returned by <a>CreateRuleGroup</a> and by <a>ListRuleGroups</a>.',
    ),
  ),
})

export type GetRuleGroupRequest = typeof GetRuleGroupRequestSchema.infer

export const IPStringSchema = type('string')

export type IPString = typeof IPStringSchema.infer

export const CountrySchema = type('string')

export type Country = typeof CountrySchema.infer

export const URIStringSchema = type('string')

export type URIString = typeof URIStringSchema.infer

export const HTTPMethodSchema = type('string')

export type HTTPMethod = typeof HTTPMethodSchema.infer

export const HTTPVersionSchema = type('string')

export type HTTPVersion = typeof HTTPVersionSchema.infer

export const HeaderNameSchema = type('string')

export type HeaderName = typeof HeaderNameSchema.infer

export const HeaderValueSchema = type('string')

export type HeaderValue = typeof HeaderValueSchema.infer

export const HTTPHeaderSchema = type({
  'Name?': type(HeaderNameSchema).and(
    type('unknown').describe('The name of one of the headers in the sampled web request.'),
  ),
  'Value?': type(HeaderValueSchema).and(
    type('unknown').describe('The value of one of the headers in the sampled web request.'),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The response from a <a>GetSampledRequests</a> request includes an <code>HTTPHeader</code> complex type that appears as <code>Headers</code> in the response syntax. <code>HTTPHeader</code> contains the names and values of all of the headers that appear in one of the web requests that were returned by <code>GetSampledRequests</code>. </p>',
)

export type HTTPHeader = typeof HTTPHeaderSchema.infer

export const HTTPHeadersSchema = type(HTTPHeaderSchema).array()

export type HTTPHeaders = typeof HTTPHeadersSchema.infer

export const HTTPRequestSchema = type({
  'ClientIP?': type(IPStringSchema).and(
    type('unknown').describe(
      '<p>The IP address that the request originated from. If the <code>WebACL</code> is associated with a CloudFront distribution, this is the value of one of the following fields in CloudFront access logs:</p> <ul> <li> <p> <code>c-ip</code>, if the viewer did not use an HTTP proxy or a load balancer to send the request</p> </li> <li> <p> <code>x-forwarded-for</code>, if the viewer did use an HTTP proxy or a load balancer to send the request</p> </li> </ul>',
    ),
  ),
  'Country?': type(CountrySchema).and(
    type('unknown').describe(
      'The two-letter country code for the country that the request originated from. For a current list of country codes, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2">ISO 3166-1 alpha-2</a>.',
    ),
  ),
  'URI?': type(URIStringSchema).and(
    type('unknown').describe(
      'The part of a web request that identifies the resource, for example, <code>/images/daily-ad.jpg</code>.',
    ),
  ),
  'Method?': type(HTTPMethodSchema).and(
    type('unknown').describe(
      'The HTTP method specified in the sampled web request. CloudFront supports the following methods: <code>DELETE</code>, <code>GET</code>, <code>HEAD</code>, <code>OPTIONS</code>, <code>PATCH</code>, <code>POST</code>, and <code>PUT</code>. ',
    ),
  ),
  'HTTPVersion?': type(HTTPVersionSchema).and(
    type('unknown').describe(
      'The HTTP version specified in the sampled web request, for example, <code>HTTP/1.1</code>.',
    ),
  ),
  'Headers?': type(HTTPHeadersSchema).and(
    type('unknown').describe(
      'A complex type that contains two values for each header in the sampled web request: the name of the header and the value of the header.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The response from a <a>GetSampledRequests</a> request includes an <code>HTTPRequest</code> complex type that appears as <code>Request</code> in the response syntax. <code>HTTPRequest</code> contains information about one of the web requests that were returned by <code>GetSampledRequests</code>. </p>',
)

export type HTTPRequest = typeof HTTPRequestSchema.infer

export const SampleWeightSchema = type('number.integer >= 0')

export type SampleWeight = typeof SampleWeightSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const ActionSchema = type('string')

export type Action = typeof ActionSchema.infer

export const SampledHTTPRequestSchema = type({
  Request: type(HTTPRequestSchema).and(
    type('unknown').describe(
      'A complex type that contains detailed information about the request.',
    ),
  ),
  Weight: type(SampleWeightSchema).and(
    type('unknown').describe(
      'A value that indicates how one result in the response relates proportionally to other results in the response. A result that has a weight of <code>2</code> represents roughly twice as many CloudFront web requests as a result that has a weight of <code>1</code>.',
    ),
  ),
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time at which AWS WAF received the request from your AWS resource, in Unix time format (in seconds).',
    ),
  ),
  'Action?': type(ActionSchema).and(
    type('unknown').describe(
      'The action for the <code>Rule</code> that the request matched: <code>ALLOW</code>, <code>BLOCK</code>, or <code>COUNT</code>.',
    ),
  ),
  'RuleWithinRuleGroup?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'This value is returned if the <code>GetSampledRequests</code> request specifies the ID of a <code>RuleGroup</code> rather than the ID of an individual rule. <code>RuleWithinRuleGroup</code> is the rule within the specified <code>RuleGroup</code> that matched the request listed in the response.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The response from a <a>GetSampledRequests</a> request includes a <code>SampledHTTPRequests</code> complex type that appears as <code>SampledRequests</code> in the response syntax. <code>SampledHTTPRequests</code> contains one <code>SampledHTTPRequest</code> object for each web request that is returned by <code>GetSampledRequests</code>.</p>',
)

export type SampledHTTPRequest = typeof SampledHTTPRequestSchema.infer

export const SampledHTTPRequestsSchema = type(SampledHTTPRequestSchema).array()

export type SampledHTTPRequests = typeof SampledHTTPRequestsSchema.infer

export const PopulationSizeSchema = type('number.integer')

export type PopulationSize = typeof PopulationSizeSchema.infer

export const TimeWindowSchema = type({
  StartTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The beginning of the time range from which you want <code>GetSampledRequests</code> to return a sample of the requests that your AWS resource received. You must specify the date and time in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours.',
    ),
  ),
  EndTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The end of the time range from which you want <code>GetSampledRequests</code> to return a sample of the requests that your AWS resource received. You must specify the date and time in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>In a <a>GetSampledRequests</a> request, the <code>StartTime</code> and <code>EndTime</code> objects specify the time range for which you want AWS WAF to return a sample of web requests.</p> <p>You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. </p> <p>In a <a>GetSampledRequests</a> response, the <code>StartTime</code> and <code>EndTime</code> objects specify the time range for which AWS WAF actually returned a sample of web requests. AWS WAF gets the specified number of requests from among the first 5,000 requests that your AWS resource receives during the specified time period. If your resource receives more than 5,000 requests during that period, AWS WAF stops sampling after the 5,000th request. In that case, <code>EndTime</code> is the time that AWS WAF received the 5,000th request. </p>',
)

export type TimeWindow = typeof TimeWindowSchema.infer

export const GetSampledRequestsResponseSchema = type({
  'SampledRequests?': type(SampledHTTPRequestsSchema).and(
    type('unknown').describe(
      'A complex type that contains detailed information about each of the requests in the sample.',
    ),
  ),
  'PopulationSize?': type(PopulationSizeSchema).and(
    type('unknown').describe(
      'The total number of requests from which <code>GetSampledRequests</code> got a sample of <code>MaxItems</code> requests. If <code>PopulationSize</code> is less than <code>MaxItems</code>, the sample includes every request that your AWS resource received during the specified time range.',
    ),
  ),
  'TimeWindow?': type(TimeWindowSchema).and(
    type('unknown').describe(
      'Usually, <code>TimeWindow</code> is the time range that you specified in the <code>GetSampledRequests</code> request. However, if your AWS resource received more than 5,000 requests during the time range that you specified in the request, <code>GetSampledRequests</code> returns the time range for the first 5,000 requests. Times are in Coordinated Universal Time (UTC) format.',
    ),
  ),
})

export type GetSampledRequestsResponse = typeof GetSampledRequestsResponseSchema.infer

export const GetSampledRequestsMaxItemsSchema = type('number.integer >= 1 & number.integer <= 500')

export type GetSampledRequestsMaxItems = typeof GetSampledRequestsMaxItemsSchema.infer

export const GetSampledRequestsRequestSchema = type({
  WebAclId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>WebACLId</code> of the <code>WebACL</code> for which you want <code>GetSampledRequests</code> to return a sample of requests.',
    ),
  ),
  RuleId: type(ResourceIdSchema).and(
    type('unknown').describe(
      "<p> <code>RuleId</code> is one of three values:</p> <ul> <li> <p>The <code>RuleId</code> of the <code>Rule</code> or the <code>RuleGroupId</code> of the <code>RuleGroup</code> for which you want <code>GetSampledRequests</code> to return a sample of requests.</p> </li> <li> <p> <code>Default_Action</code>, which causes <code>GetSampledRequests</code> to return a sample of the requests that didn't match any of the rules in the specified <code>WebACL</code>.</p> </li> </ul>",
    ),
  ),
  TimeWindow: type(TimeWindowSchema).and(
    type('unknown').describe(
      'The start date and time and the end date and time of the range for which you want <code>GetSampledRequests</code> to return a sample of requests. You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours.',
    ),
  ),
  MaxItems: type(GetSampledRequestsMaxItemsSchema).and(
    type('unknown').describe(
      'The number of requests that you want AWS WAF to return from among the first 5,000 requests that your AWS resource received during the time range. If your resource received fewer requests than the value of <code>MaxItems</code>, <code>GetSampledRequests</code> returns information about all of them. ',
    ),
  ),
})

export type GetSampledRequestsRequest = typeof GetSampledRequestsRequestSchema.infer

export const GetSizeConstraintSetResponseSchema = type({
  'SizeConstraintSet?': type(SizeConstraintSetSchema).and(
    type('unknown').describe(
      '<p>Information about the <a>SizeConstraintSet</a> that you specified in the <code>GetSizeConstraintSet</code> request. For more information, see the following topics:</p> <ul> <li> <p> <a>SizeConstraintSet</a>: Contains <code>SizeConstraintSetId</code>, <code>SizeConstraints</code>, and <code>Name</code> </p> </li> <li> <p> <code>SizeConstraints</code>: Contains an array of <a>SizeConstraint</a> objects. Each <code>SizeConstraint</code> object contains <a>FieldToMatch</a>, <code>TextTransformation</code>, <code>ComparisonOperator</code>, and <code>Size</code> </p> </li> <li> <p> <a>FieldToMatch</a>: Contains <code>Data</code> and <code>Type</code> </p> </li> </ul>',
    ),
  ),
})

export type GetSizeConstraintSetResponse = typeof GetSizeConstraintSetResponseSchema.infer

export const GetSizeConstraintSetRequestSchema = type({
  SizeConstraintSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>SizeConstraintSetId</code> of the <a>SizeConstraintSet</a> that you want to get. <code>SizeConstraintSetId</code> is returned by <a>CreateSizeConstraintSet</a> and by <a>ListSizeConstraintSets</a>.',
    ),
  ),
})

export type GetSizeConstraintSetRequest = typeof GetSizeConstraintSetRequestSchema.infer

export const GetSqlInjectionMatchSetResponseSchema = type({
  'SqlInjectionMatchSet?': type(SqlInjectionMatchSetSchema).and(
    type('unknown').describe(
      '<p>Information about the <a>SqlInjectionMatchSet</a> that you specified in the <code>GetSqlInjectionMatchSet</code> request. For more information, see the following topics:</p> <ul> <li> <p> <a>SqlInjectionMatchSet</a>: Contains <code>Name</code>, <code>SqlInjectionMatchSetId</code>, and an array of <code>SqlInjectionMatchTuple</code> objects</p> </li> <li> <p> <a>SqlInjectionMatchTuple</a>: Each <code>SqlInjectionMatchTuple</code> object contains <code>FieldToMatch</code> and <code>TextTransformation</code> </p> </li> <li> <p> <a>FieldToMatch</a>: Contains <code>Data</code> and <code>Type</code> </p> </li> </ul>',
    ),
  ),
}).describe('The response to a <a>GetSqlInjectionMatchSet</a> request.')

export type GetSqlInjectionMatchSetResponse = typeof GetSqlInjectionMatchSetResponseSchema.infer

export const GetSqlInjectionMatchSetRequestSchema = type({
  SqlInjectionMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>SqlInjectionMatchSetId</code> of the <a>SqlInjectionMatchSet</a> that you want to get. <code>SqlInjectionMatchSetId</code> is returned by <a>CreateSqlInjectionMatchSet</a> and by <a>ListSqlInjectionMatchSets</a>.',
    ),
  ),
}).describe('A request to get a <a>SqlInjectionMatchSet</a>.')

export type GetSqlInjectionMatchSetRequest = typeof GetSqlInjectionMatchSetRequestSchema.infer

export const GetWebACLResponseSchema = type({
  'WebACL?': type(WebACLSchema).and(
    type('unknown').describe(
      '<p>Information about the <a>WebACL</a> that you specified in the <code>GetWebACL</code> request. For more information, see the following topics:</p> <ul> <li> <p> <a>WebACL</a>: Contains <code>DefaultAction</code>, <code>MetricName</code>, <code>Name</code>, an array of <code>Rule</code> objects, and <code>WebACLId</code> </p> </li> <li> <p> <code>DefaultAction</code> (Data type is <a>WafAction</a>): Contains <code>Type</code> </p> </li> <li> <p> <code>Rules</code>: Contains an array of <code>ActivatedRule</code> objects, which contain <code>Action</code>, <code>Priority</code>, and <code>RuleId</code> </p> </li> <li> <p> <code>Action</code>: Contains <code>Type</code> </p> </li> </ul>',
    ),
  ),
})

export type GetWebACLResponse = typeof GetWebACLResponseSchema.infer

export const GetWebACLRequestSchema = type({
  WebACLId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>WebACLId</code> of the <a>WebACL</a> that you want to get. <code>WebACLId</code> is returned by <a>CreateWebACL</a> and by <a>ListWebACLs</a>.',
    ),
  ),
})

export type GetWebACLRequest = typeof GetWebACLRequestSchema.infer

export const WebACLSummarySchema = type({
  WebACLId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>A unique identifier for a <code>WebACL</code>. You use <code>WebACLId</code> to get information about a <code>WebACL</code> (see <a>GetWebACL</a>), update a <code>WebACL</code> (see <a>UpdateWebACL</a>), and delete a <code>WebACL</code> from AWS WAF (see <a>DeleteWebACL</a>).</p> <p> <code>WebACLId</code> is returned by <a>CreateWebACL</a> and by <a>ListWebACLs</a>.</p>',
    ),
  ),
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>WebACL</a>. You can't change the name of a <code>WebACL</code> after you create it.",
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains the identifier and the name or description of the <a>WebACL</a>.</p>',
)

export type WebACLSummary = typeof WebACLSummarySchema.infer

export const GetWebACLForResourceResponseSchema = type({
  'WebACLSummary?': type(WebACLSummarySchema).and(
    type('unknown').describe(
      'Information about the web ACL that you specified in the <code>GetWebACLForResource</code> request. If there is no associated resource, a null WebACLSummary is returned.',
    ),
  ),
})

export type GetWebACLForResourceResponse = typeof GetWebACLForResourceResponseSchema.infer

export const GetWebACLForResourceRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The ARN (Amazon Resource Name) of the resource for which to get the web ACL, either an application load balancer or Amazon API Gateway stage.</p> <p>The ARN should be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:aws:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Amazon API Gateway stage: <code>arn:aws:apigateway:<i>region</i>::/restapis/<i>api-id</i>/stages/<i>stage-name</i> </code> </p> </li> </ul>',
    ),
  ),
})

export type GetWebACLForResourceRequest = typeof GetWebACLForResourceRequestSchema.infer

export const GetXssMatchSetResponseSchema = type({
  'XssMatchSet?': type(XssMatchSetSchema).and(
    type('unknown').describe(
      '<p>Information about the <a>XssMatchSet</a> that you specified in the <code>GetXssMatchSet</code> request. For more information, see the following topics:</p> <ul> <li> <p> <a>XssMatchSet</a>: Contains <code>Name</code>, <code>XssMatchSetId</code>, and an array of <code>XssMatchTuple</code> objects</p> </li> <li> <p> <a>XssMatchTuple</a>: Each <code>XssMatchTuple</code> object contains <code>FieldToMatch</code> and <code>TextTransformation</code> </p> </li> <li> <p> <a>FieldToMatch</a>: Contains <code>Data</code> and <code>Type</code> </p> </li> </ul>',
    ),
  ),
}).describe('The response to a <a>GetXssMatchSet</a> request.')

export type GetXssMatchSetResponse = typeof GetXssMatchSetResponseSchema.infer

export const GetXssMatchSetRequestSchema = type({
  XssMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>XssMatchSetId</code> of the <a>XssMatchSet</a> that you want to get. <code>XssMatchSetId</code> is returned by <a>CreateXssMatchSet</a> and by <a>ListXssMatchSets</a>.',
    ),
  ),
}).describe('A request to get an <a>XssMatchSet</a>.')

export type GetXssMatchSetRequest = typeof GetXssMatchSetRequestSchema.infer

export const ListActivatedRulesInRuleGroupResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you have more <code>ActivatedRules</code> than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>ActivatedRules</code>, submit another <code>ListActivatedRulesInRuleGroup</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
    ),
  ),
  'ActivatedRules?': type(ActivatedRulesSchema).and(
    type('unknown').describe('An array of <code>ActivatedRules</code> objects.'),
  ),
})

export type ListActivatedRulesInRuleGroupResponse =
  typeof ListActivatedRulesInRuleGroupResponseSchema.infer

export const PaginationLimitSchema = type('number.integer >= 0 & number.integer <= 100')

export type PaginationLimit = typeof PaginationLimitSchema.infer

export const ListActivatedRulesInRuleGroupRequestSchema = type({
  'RuleGroupId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>RuleGroupId</code> of the <a>RuleGroup</a> for which you want to get a list of <a>ActivatedRule</a> objects.',
    ),
  ),
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>Limit</code> and you have more <code>ActivatedRules</code> than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>ActivatedRules</code>. For the second and subsequent <code>ListActivatedRulesInRuleGroup</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>ActivatedRules</code>.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'Specifies the number of <code>ActivatedRules</code> that you want AWS WAF to return for this request. If you have more <code>ActivatedRules</code> than the number that you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>ActivatedRules</code>.',
    ),
  ),
})

export type ListActivatedRulesInRuleGroupRequest =
  typeof ListActivatedRulesInRuleGroupRequestSchema.infer

export const ByteMatchSetSummarySchema = type({
  ByteMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>The <code>ByteMatchSetId</code> for a <code>ByteMatchSet</code>. You use <code>ByteMatchSetId</code> to get information about a <code>ByteMatchSet</code>, update a <code>ByteMatchSet</code>, remove a <code>ByteMatchSet</code> from a <code>Rule</code>, and delete a <code>ByteMatchSet</code> from AWS WAF.</p> <p> <code>ByteMatchSetId</code> is returned by <a>CreateByteMatchSet</a> and by <a>ListByteMatchSets</a>.</p>',
    ),
  ),
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>ByteMatchSet</a>. You can't change <code>Name</code> after you create a <code>ByteMatchSet</code>.",
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returned by <a>ListByteMatchSets</a>. Each <code>ByteMatchSetSummary</code> object includes the <code>Name</code> and <code>ByteMatchSetId</code> for one <a>ByteMatchSet</a>.</p>',
)

export type ByteMatchSetSummary = typeof ByteMatchSetSummarySchema.infer

export const ByteMatchSetSummariesSchema = type(ByteMatchSetSummarySchema).array()

export type ByteMatchSetSummaries = typeof ByteMatchSetSummariesSchema.infer

export const ListByteMatchSetsResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you have more <code>ByteMatchSet</code> objects than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>ByteMatchSet</code> objects, submit another <code>ListByteMatchSets</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
    ),
  ),
  'ByteMatchSets?': type(ByteMatchSetSummariesSchema).and(
    type('unknown').describe('An array of <a>ByteMatchSetSummary</a> objects.'),
  ),
})

export type ListByteMatchSetsResponse = typeof ListByteMatchSetsResponseSchema.infer

export const ListByteMatchSetsRequestSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>Limit</code> and you have more <code>ByteMatchSets</code> than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>ByteMatchSets</code>. For the second and subsequent <code>ListByteMatchSets</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>ByteMatchSets</code>.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'Specifies the number of <code>ByteMatchSet</code> objects that you want AWS WAF to return for this request. If you have more <code>ByteMatchSets</code> objects than the number you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>ByteMatchSet</code> objects.',
    ),
  ),
})

export type ListByteMatchSetsRequest = typeof ListByteMatchSetsRequestSchema.infer

export const GeoMatchSetSummarySchema = type({
  GeoMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>GeoMatchSetId</code> for an <a>GeoMatchSet</a>. You can use <code>GeoMatchSetId</code> in a <a>GetGeoMatchSet</a> request to get detailed information about an <a>GeoMatchSet</a>.',
    ),
  ),
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>GeoMatchSet</a>. You can't change the name of an <code>GeoMatchSet</code> after you create it.",
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains the identifier and the name of the <code>GeoMatchSet</code>.</p>',
)

export type GeoMatchSetSummary = typeof GeoMatchSetSummarySchema.infer

export const GeoMatchSetSummariesSchema = type(GeoMatchSetSummarySchema).array()

export type GeoMatchSetSummaries = typeof GeoMatchSetSummariesSchema.infer

export const ListGeoMatchSetsResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you have more <code>GeoMatchSet</code> objects than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>GeoMatchSet</code> objects, submit another <code>ListGeoMatchSets</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
    ),
  ),
  'GeoMatchSets?': type(GeoMatchSetSummariesSchema).and(
    type('unknown').describe('An array of <a>GeoMatchSetSummary</a> objects.'),
  ),
})

export type ListGeoMatchSetsResponse = typeof ListGeoMatchSetsResponseSchema.infer

export const ListGeoMatchSetsRequestSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>Limit</code> and you have more <code>GeoMatchSet</code>s than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>GeoMatchSet</code> objects. For the second and subsequent <code>ListGeoMatchSets</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>GeoMatchSet</code> objects.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'Specifies the number of <code>GeoMatchSet</code> objects that you want AWS WAF to return for this request. If you have more <code>GeoMatchSet</code> objects than the number you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>GeoMatchSet</code> objects.',
    ),
  ),
})

export type ListGeoMatchSetsRequest = typeof ListGeoMatchSetsRequestSchema.infer

export const IPSetSummarySchema = type({
  IPSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>IPSetId</code> for an <a>IPSet</a>. You can use <code>IPSetId</code> in a <a>GetIPSet</a> request to get detailed information about an <a>IPSet</a>.',
    ),
  ),
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>IPSet</a>. You can't change the name of an <code>IPSet</code> after you create it.",
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains the identifier and the name of the <code>IPSet</code>.</p>',
)

export type IPSetSummary = typeof IPSetSummarySchema.infer

export const IPSetSummariesSchema = type(IPSetSummarySchema).array()

export type IPSetSummaries = typeof IPSetSummariesSchema.infer

export const ListIPSetsResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'To list more <code>IPSet</code> objects, submit another <code>ListIPSets</code> request, and in the next request use the <code>NextMarker</code> response value as the <code>NextMarker</code> value.',
    ),
  ),
  'IPSets?': type(IPSetSummariesSchema).and(
    type('unknown').describe('An array of <a>IPSetSummary</a> objects.'),
  ),
})

export type ListIPSetsResponse = typeof ListIPSetsResponseSchema.infer

export const ListIPSetsRequestSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>IPSets</code>. For the second and subsequent <code>ListIPSets</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>IPSets</code>.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'Specifies the number of <code>IPSet</code> objects that you want AWS WAF to return for this request. If you have more <code>IPSet</code> objects than the number you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>IPSet</code> objects.',
    ),
  ),
})

export type ListIPSetsRequest = typeof ListIPSetsRequestSchema.infer

export const LoggingConfigurationsSchema = type(LoggingConfigurationSchema).array()

export type LoggingConfigurations = typeof LoggingConfigurationsSchema.infer

export const ListLoggingConfigurationsResponseSchema = type({
  'LoggingConfigurations?': type(LoggingConfigurationsSchema).and(
    type('unknown').describe('An array of <a>LoggingConfiguration</a> objects.'),
  ),
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you have more <code>LoggingConfigurations</code> than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>LoggingConfigurations</code>, submit another <code>ListLoggingConfigurations</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
    ),
  ),
})

export type ListLoggingConfigurationsResponse = typeof ListLoggingConfigurationsResponseSchema.infer

export const ListLoggingConfigurationsRequestSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>Limit</code> and you have more <code>LoggingConfigurations</code> than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>LoggingConfigurations</code>. For the second and subsequent <code>ListLoggingConfigurations</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>ListLoggingConfigurations</code>.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'Specifies the number of <code>LoggingConfigurations</code> that you want AWS WAF to return for this request. If you have more <code>LoggingConfigurations</code> than the number that you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>LoggingConfigurations</code>.',
    ),
  ),
})

export type ListLoggingConfigurationsRequest = typeof ListLoggingConfigurationsRequestSchema.infer

export const RuleSummarySchema = type({
  RuleId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>A unique identifier for a <code>Rule</code>. You use <code>RuleId</code> to get more information about a <code>Rule</code> (see <a>GetRule</a>), update a <code>Rule</code> (see <a>UpdateRule</a>), insert a <code>Rule</code> into a <code>WebACL</code> or delete one from a <code>WebACL</code> (see <a>UpdateWebACL</a>), or delete a <code>Rule</code> from AWS WAF (see <a>DeleteRule</a>).</p> <p> <code>RuleId</code> is returned by <a>CreateRule</a> and by <a>ListRules</a>.</p>',
    ),
  ),
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>Rule</a>. You can't change the name of a <code>Rule</code> after you create it.",
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains the identifier and the friendly name or description of the <code>Rule</code>.</p>',
)

export type RuleSummary = typeof RuleSummarySchema.infer

export const RuleSummariesSchema = type(RuleSummarySchema).array()

export type RuleSummaries = typeof RuleSummariesSchema.infer

export const ListRateBasedRulesResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you have more <code>Rules</code> than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>Rules</code>, submit another <code>ListRateBasedRules</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
    ),
  ),
  'Rules?': type(RuleSummariesSchema).and(
    type('unknown').describe('An array of <a>RuleSummary</a> objects.'),
  ),
})

export type ListRateBasedRulesResponse = typeof ListRateBasedRulesResponseSchema.infer

export const ListRateBasedRulesRequestSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>Limit</code> and you have more <code>Rules</code> than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>Rules</code>. For the second and subsequent <code>ListRateBasedRules</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>Rules</code>.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'Specifies the number of <code>Rules</code> that you want AWS WAF to return for this request. If you have more <code>Rules</code> than the number that you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>Rules</code>.',
    ),
  ),
})

export type ListRateBasedRulesRequest = typeof ListRateBasedRulesRequestSchema.infer

export const RegexMatchSetSummarySchema = type({
  RegexMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>The <code>RegexMatchSetId</code> for a <code>RegexMatchSet</code>. You use <code>RegexMatchSetId</code> to get information about a <code>RegexMatchSet</code>, update a <code>RegexMatchSet</code>, remove a <code>RegexMatchSet</code> from a <code>Rule</code>, and delete a <code>RegexMatchSet</code> from AWS WAF.</p> <p> <code>RegexMatchSetId</code> is returned by <a>CreateRegexMatchSet</a> and by <a>ListRegexMatchSets</a>.</p>',
    ),
  ),
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>RegexMatchSet</a>. You can't change <code>Name</code> after you create a <code>RegexMatchSet</code>.",
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returned by <a>ListRegexMatchSets</a>. Each <code>RegexMatchSetSummary</code> object includes the <code>Name</code> and <code>RegexMatchSetId</code> for one <a>RegexMatchSet</a>.</p>',
)

export type RegexMatchSetSummary = typeof RegexMatchSetSummarySchema.infer

export const RegexMatchSetSummariesSchema = type(RegexMatchSetSummarySchema).array()

export type RegexMatchSetSummaries = typeof RegexMatchSetSummariesSchema.infer

export const ListRegexMatchSetsResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you have more <code>RegexMatchSet</code> objects than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>RegexMatchSet</code> objects, submit another <code>ListRegexMatchSets</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
    ),
  ),
  'RegexMatchSets?': type(RegexMatchSetSummariesSchema).and(
    type('unknown').describe('An array of <a>RegexMatchSetSummary</a> objects.'),
  ),
})

export type ListRegexMatchSetsResponse = typeof ListRegexMatchSetsResponseSchema.infer

export const ListRegexMatchSetsRequestSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>Limit</code> and you have more <code>RegexMatchSet</code> objects than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>ByteMatchSets</code>. For the second and subsequent <code>ListRegexMatchSets</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>RegexMatchSet</code> objects.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'Specifies the number of <code>RegexMatchSet</code> objects that you want AWS WAF to return for this request. If you have more <code>RegexMatchSet</code> objects than the number you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>RegexMatchSet</code> objects.',
    ),
  ),
})

export type ListRegexMatchSetsRequest = typeof ListRegexMatchSetsRequestSchema.infer

export const RegexPatternSetSummarySchema = type({
  RegexPatternSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>The <code>RegexPatternSetId</code> for a <code>RegexPatternSet</code>. You use <code>RegexPatternSetId</code> to get information about a <code>RegexPatternSet</code>, update a <code>RegexPatternSet</code>, remove a <code>RegexPatternSet</code> from a <code>RegexMatchSet</code>, and delete a <code>RegexPatternSet</code> from AWS WAF.</p> <p> <code>RegexPatternSetId</code> is returned by <a>CreateRegexPatternSet</a> and by <a>ListRegexPatternSets</a>.</p>',
    ),
  ),
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>RegexPatternSet</a>. You can't change <code>Name</code> after you create a <code>RegexPatternSet</code>.",
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returned by <a>ListRegexPatternSets</a>. Each <code>RegexPatternSetSummary</code> object includes the <code>Name</code> and <code>RegexPatternSetId</code> for one <a>RegexPatternSet</a>.</p>',
)

export type RegexPatternSetSummary = typeof RegexPatternSetSummarySchema.infer

export const RegexPatternSetSummariesSchema = type(RegexPatternSetSummarySchema).array()

export type RegexPatternSetSummaries = typeof RegexPatternSetSummariesSchema.infer

export const ListRegexPatternSetsResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you have more <code>RegexPatternSet</code> objects than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>RegexPatternSet</code> objects, submit another <code>ListRegexPatternSets</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
    ),
  ),
  'RegexPatternSets?': type(RegexPatternSetSummariesSchema).and(
    type('unknown').describe('An array of <a>RegexPatternSetSummary</a> objects.'),
  ),
})

export type ListRegexPatternSetsResponse = typeof ListRegexPatternSetsResponseSchema.infer

export const ListRegexPatternSetsRequestSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>Limit</code> and you have more <code>RegexPatternSet</code> objects than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>RegexPatternSet</code> objects. For the second and subsequent <code>ListRegexPatternSets</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>RegexPatternSet</code> objects.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'Specifies the number of <code>RegexPatternSet</code> objects that you want AWS WAF to return for this request. If you have more <code>RegexPatternSet</code> objects than the number you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>RegexPatternSet</code> objects.',
    ),
  ),
})

export type ListRegexPatternSetsRequest = typeof ListRegexPatternSetsRequestSchema.infer

export const ResourceArnsSchema = type(ResourceArnSchema).array()

export type ResourceArns = typeof ResourceArnsSchema.infer

export const ListResourcesForWebACLResponseSchema = type({
  'ResourceArns?': type(ResourceArnsSchema).and(
    type('unknown').describe(
      'An array of ARNs (Amazon Resource Names) of the resources associated with the specified web ACL. An array with zero elements is returned if there are no resources associated with the web ACL.',
    ),
  ),
})

export type ListResourcesForWebACLResponse = typeof ListResourcesForWebACLResponseSchema.infer

export const ResourceTypeSchema = type("'APPLICATION_LOAD_BALANCER' | 'API_GATEWAY'")

export type ResourceType = typeof ResourceTypeSchema.infer

export const ListResourcesForWebACLRequestSchema = type({
  WebACLId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier (ID) of the web ACL for which to list the associated resources.',
    ),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The type of resource to list, either an application load balancer or Amazon API Gateway.',
    ),
  ),
})

export type ListResourcesForWebACLRequest = typeof ListResourcesForWebACLRequestSchema.infer

export const RuleGroupSummarySchema = type({
  RuleGroupId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>A unique identifier for a <code>RuleGroup</code>. You use <code>RuleGroupId</code> to get more information about a <code>RuleGroup</code> (see <a>GetRuleGroup</a>), update a <code>RuleGroup</code> (see <a>UpdateRuleGroup</a>), insert a <code>RuleGroup</code> into a <code>WebACL</code> or delete one from a <code>WebACL</code> (see <a>UpdateWebACL</a>), or delete a <code>RuleGroup</code> from AWS WAF (see <a>DeleteRuleGroup</a>).</p> <p> <code>RuleGroupId</code> is returned by <a>CreateRuleGroup</a> and by <a>ListRuleGroups</a>.</p>',
    ),
  ),
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <a>RuleGroup</a>. You can't change the name of a <code>RuleGroup</code> after you create it.",
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains the identifier and the friendly name or description of the <code>RuleGroup</code>.</p>',
)

export type RuleGroupSummary = typeof RuleGroupSummarySchema.infer

export const RuleGroupSummariesSchema = type(RuleGroupSummarySchema).array()

export type RuleGroupSummaries = typeof RuleGroupSummariesSchema.infer

export const ListRuleGroupsResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you have more <code>RuleGroups</code> than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>RuleGroups</code>, submit another <code>ListRuleGroups</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
    ),
  ),
  'RuleGroups?': type(RuleGroupSummariesSchema).and(
    type('unknown').describe('An array of <a>RuleGroup</a> objects.'),
  ),
})

export type ListRuleGroupsResponse = typeof ListRuleGroupsResponseSchema.infer

export const ListRuleGroupsRequestSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>Limit</code> and you have more <code>RuleGroups</code> than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>RuleGroups</code>. For the second and subsequent <code>ListRuleGroups</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>RuleGroups</code>.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'Specifies the number of <code>RuleGroups</code> that you want AWS WAF to return for this request. If you have more <code>RuleGroups</code> than the number that you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>RuleGroups</code>.',
    ),
  ),
})

export type ListRuleGroupsRequest = typeof ListRuleGroupsRequestSchema.infer

export const ListRulesResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you have more <code>Rules</code> than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>Rules</code>, submit another <code>ListRules</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
    ),
  ),
  'Rules?': type(RuleSummariesSchema).and(
    type('unknown').describe('An array of <a>RuleSummary</a> objects.'),
  ),
})

export type ListRulesResponse = typeof ListRulesResponseSchema.infer

export const ListRulesRequestSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>Limit</code> and you have more <code>Rules</code> than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>Rules</code>. For the second and subsequent <code>ListRules</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>Rules</code>.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'Specifies the number of <code>Rules</code> that you want AWS WAF to return for this request. If you have more <code>Rules</code> than the number that you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>Rules</code>.',
    ),
  ),
})

export type ListRulesRequest = typeof ListRulesRequestSchema.infer

export const SizeConstraintSetSummarySchema = type({
  SizeConstraintSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>A unique identifier for a <code>SizeConstraintSet</code>. You use <code>SizeConstraintSetId</code> to get information about a <code>SizeConstraintSet</code> (see <a>GetSizeConstraintSet</a>), update a <code>SizeConstraintSet</code> (see <a>UpdateSizeConstraintSet</a>), insert a <code>SizeConstraintSet</code> into a <code>Rule</code> or delete one from a <code>Rule</code> (see <a>UpdateRule</a>), and delete a <code>SizeConstraintSet</code> from AWS WAF (see <a>DeleteSizeConstraintSet</a>).</p> <p> <code>SizeConstraintSetId</code> is returned by <a>CreateSizeConstraintSet</a> and by <a>ListSizeConstraintSets</a>.</p>',
    ),
  ),
  Name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the <code>SizeConstraintSet</code>, if any.'),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The <code>Id</code> and <code>Name</code> of a <code>SizeConstraintSet</code>.</p>',
)

export type SizeConstraintSetSummary = typeof SizeConstraintSetSummarySchema.infer

export const SizeConstraintSetSummariesSchema = type(SizeConstraintSetSummarySchema).array()

export type SizeConstraintSetSummaries = typeof SizeConstraintSetSummariesSchema.infer

export const ListSizeConstraintSetsResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you have more <code>SizeConstraintSet</code> objects than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>SizeConstraintSet</code> objects, submit another <code>ListSizeConstraintSets</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
    ),
  ),
  'SizeConstraintSets?': type(SizeConstraintSetSummariesSchema).and(
    type('unknown').describe('An array of <a>SizeConstraintSetSummary</a> objects.'),
  ),
})

export type ListSizeConstraintSetsResponse = typeof ListSizeConstraintSetsResponseSchema.infer

export const ListSizeConstraintSetsRequestSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>Limit</code> and you have more <code>SizeConstraintSets</code> than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>SizeConstraintSets</code>. For the second and subsequent <code>ListSizeConstraintSets</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>SizeConstraintSets</code>.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'Specifies the number of <code>SizeConstraintSet</code> objects that you want AWS WAF to return for this request. If you have more <code>SizeConstraintSets</code> objects than the number you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>SizeConstraintSet</code> objects.',
    ),
  ),
})

export type ListSizeConstraintSetsRequest = typeof ListSizeConstraintSetsRequestSchema.infer

export const SqlInjectionMatchSetSummarySchema = type({
  SqlInjectionMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>A unique identifier for a <code>SqlInjectionMatchSet</code>. You use <code>SqlInjectionMatchSetId</code> to get information about a <code>SqlInjectionMatchSet</code> (see <a>GetSqlInjectionMatchSet</a>), update a <code>SqlInjectionMatchSet</code> (see <a>UpdateSqlInjectionMatchSet</a>), insert a <code>SqlInjectionMatchSet</code> into a <code>Rule</code> or delete one from a <code>Rule</code> (see <a>UpdateRule</a>), and delete a <code>SqlInjectionMatchSet</code> from AWS WAF (see <a>DeleteSqlInjectionMatchSet</a>).</p> <p> <code>SqlInjectionMatchSetId</code> is returned by <a>CreateSqlInjectionMatchSet</a> and by <a>ListSqlInjectionMatchSets</a>.</p>',
    ),
  ),
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the <code>SqlInjectionMatchSet</code>, if any, specified by <code>Id</code>.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The <code>Id</code> and <code>Name</code> of a <code>SqlInjectionMatchSet</code>.</p>',
)

export type SqlInjectionMatchSetSummary = typeof SqlInjectionMatchSetSummarySchema.infer

export const SqlInjectionMatchSetSummariesSchema = type(SqlInjectionMatchSetSummarySchema).array()

export type SqlInjectionMatchSetSummaries = typeof SqlInjectionMatchSetSummariesSchema.infer

export const ListSqlInjectionMatchSetsResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you have more <a>SqlInjectionMatchSet</a> objects than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>SqlInjectionMatchSet</code> objects, submit another <code>ListSqlInjectionMatchSets</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
    ),
  ),
  'SqlInjectionMatchSets?': type(SqlInjectionMatchSetSummariesSchema).and(
    type('unknown').describe('An array of <a>SqlInjectionMatchSetSummary</a> objects.'),
  ),
}).describe('The response to a <a>ListSqlInjectionMatchSets</a> request.')

export type ListSqlInjectionMatchSetsResponse = typeof ListSqlInjectionMatchSetsResponseSchema.infer

export const ListSqlInjectionMatchSetsRequestSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>Limit</code> and you have more <a>SqlInjectionMatchSet</a> objects than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>SqlInjectionMatchSets</code>. For the second and subsequent <code>ListSqlInjectionMatchSets</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>SqlInjectionMatchSets</code>.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'Specifies the number of <a>SqlInjectionMatchSet</a> objects that you want AWS WAF to return for this request. If you have more <code>SqlInjectionMatchSet</code> objects than the number you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>Rules</code>.',
    ),
  ),
}).describe(
  'A request to list the <a>SqlInjectionMatchSet</a> objects created by the current AWS account.',
)

export type ListSqlInjectionMatchSetsRequest = typeof ListSqlInjectionMatchSetsRequestSchema.infer

export const SubscribedRuleGroupSummarySchema = type({
  RuleGroupId: type(ResourceIdSchema).and(
    type('unknown').describe('A unique identifier for a <code>RuleGroup</code>.'),
  ),
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      "A friendly name or description of the <code>RuleGroup</code>. You can't change the name of a <code>RuleGroup</code> after you create it.",
    ),
  ),
  MetricName: type(MetricNameSchema).and(
    type('unknown').describe(
      'A friendly name or description for the metrics for this <code>RuleGroup</code>. The name can contain only alphanumeric characters (A-Z, a-z, 0-9), with maximum length 128 and minimum length one. It can\'t contain whitespace or metric names reserved for AWS WAF, including "All" and "Default_Action." You can\'t change the name of the metric after you create the <code>RuleGroup</code>.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A summary of the rule groups you are subscribed to.</p>',
)

export type SubscribedRuleGroupSummary = typeof SubscribedRuleGroupSummarySchema.infer

export const SubscribedRuleGroupSummariesSchema = type(SubscribedRuleGroupSummarySchema).array()

export type SubscribedRuleGroupSummaries = typeof SubscribedRuleGroupSummariesSchema.infer

export const ListSubscribedRuleGroupsResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you have more objects than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more objects, submit another <code>ListSubscribedRuleGroups</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
    ),
  ),
  'RuleGroups?': type(SubscribedRuleGroupSummariesSchema).and(
    type('unknown').describe('An array of <a>RuleGroup</a> objects.'),
  ),
})

export type ListSubscribedRuleGroupsResponse = typeof ListSubscribedRuleGroupsResponseSchema.infer

export const ListSubscribedRuleGroupsRequestSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>Limit</code> and you have more <code>ByteMatchSets</code>subscribed rule groups than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of subscribed rule groups. For the second and subsequent <code>ListSubscribedRuleGroupsRequest</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of subscribed rule groups.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'Specifies the number of subscribed rule groups that you want AWS WAF to return for this request. If you have more objects than the number you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of objects.',
    ),
  ),
})

export type ListSubscribedRuleGroupsRequest = typeof ListSubscribedRuleGroupsRequestSchema.infer

export const TagInfoForResourceSchema = type({
  'ResourceARN?': type(ResourceArnSchema).and(type('unknown').describe('<p/>')),
  'TagList?': type(TagListSchema).and(type('unknown').describe('<p/>')),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Information for a tag associated with an AWS resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each AWS resource, up to 50 tags for a resource.</p> <p>Tagging is only available through the API, SDKs, and CLI. You can\'t manage or view tags through the AWS WAF Classic console. You can tag the AWS resources that you manage through AWS WAF Classic: web ACLs, rule groups, and rules. </p>',
)

export type TagInfoForResource = typeof TagInfoForResourceSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(type('unknown').describe('<p/>')),
  'TagInfoForResource?': type(TagInfoForResourceSchema).and(type('unknown').describe('<p/>')),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(type('unknown').describe('<p/>')),
  'Limit?': type(PaginationLimitSchema).and(type('unknown').describe('<p/>')),
  ResourceARN: type(ResourceArnSchema).and(type('unknown').describe('<p/>')),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const WebACLSummariesSchema = type(WebACLSummarySchema).array()

export type WebACLSummaries = typeof WebACLSummariesSchema.infer

export const ListWebACLsResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you have more <code>WebACL</code> objects than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>WebACL</code> objects, submit another <code>ListWebACLs</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
    ),
  ),
  'WebACLs?': type(WebACLSummariesSchema).and(
    type('unknown').describe('An array of <a>WebACLSummary</a> objects.'),
  ),
})

export type ListWebACLsResponse = typeof ListWebACLsResponseSchema.infer

export const ListWebACLsRequestSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>Limit</code> and you have more <code>WebACL</code> objects than the number that you specify for <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>WebACL</code> objects. For the second and subsequent <code>ListWebACLs</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>WebACL</code> objects.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'Specifies the number of <code>WebACL</code> objects that you want AWS WAF to return for this request. If you have more <code>WebACL</code> objects than the number that you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>WebACL</code> objects.',
    ),
  ),
})

export type ListWebACLsRequest = typeof ListWebACLsRequestSchema.infer

export const XssMatchSetSummarySchema = type({
  XssMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>A unique identifier for an <code>XssMatchSet</code>. You use <code>XssMatchSetId</code> to get information about a <code>XssMatchSet</code> (see <a>GetXssMatchSet</a>), update an <code>XssMatchSet</code> (see <a>UpdateXssMatchSet</a>), insert an <code>XssMatchSet</code> into a <code>Rule</code> or delete one from a <code>Rule</code> (see <a>UpdateRule</a>), and delete an <code>XssMatchSet</code> from AWS WAF (see <a>DeleteXssMatchSet</a>).</p> <p> <code>XssMatchSetId</code> is returned by <a>CreateXssMatchSet</a> and by <a>ListXssMatchSets</a>.</p>',
    ),
  ),
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the <code>XssMatchSet</code>, if any, specified by <code>Id</code>.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The <code>Id</code> and <code>Name</code> of an <code>XssMatchSet</code>.</p>',
)

export type XssMatchSetSummary = typeof XssMatchSetSummarySchema.infer

export const XssMatchSetSummariesSchema = type(XssMatchSetSummarySchema).array()

export type XssMatchSetSummaries = typeof XssMatchSetSummariesSchema.infer

export const ListXssMatchSetsResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you have more <a>XssMatchSet</a> objects than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>XssMatchSet</code> objects, submit another <code>ListXssMatchSets</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
    ),
  ),
  'XssMatchSets?': type(XssMatchSetSummariesSchema).and(
    type('unknown').describe('An array of <a>XssMatchSetSummary</a> objects.'),
  ),
}).describe('The response to a <a>ListXssMatchSets</a> request.')

export type ListXssMatchSetsResponse = typeof ListXssMatchSetsResponseSchema.infer

export const ListXssMatchSetsRequestSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'If you specify a value for <code>Limit</code> and you have more <a>XssMatchSet</a> objects than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>XssMatchSets</code>. For the second and subsequent <code>ListXssMatchSets</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>XssMatchSets</code>.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'Specifies the number of <a>XssMatchSet</a> objects that you want AWS WAF to return for this request. If you have more <code>XssMatchSet</code> objects than the number you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>Rules</code>.',
    ),
  ),
}).describe('A request to list the <a>XssMatchSet</a> objects created by the current AWS account.')

export type ListXssMatchSetsRequest = typeof ListXssMatchSetsRequestSchema.infer

export const PutLoggingConfigurationResponseSchema = type({
  'LoggingConfiguration?': type(LoggingConfigurationSchema).and(
    type('unknown').describe('The <a>LoggingConfiguration</a> that you submitted in the request.'),
  ),
})

export type PutLoggingConfigurationResponse = typeof PutLoggingConfigurationResponseSchema.infer

export const PutLoggingConfigurationRequestSchema = type({
  LoggingConfiguration: type(LoggingConfigurationSchema).and(
    type('unknown').describe(
      '<p>The Amazon Kinesis Data Firehose that contains the inspected traffic information, the redacted fields details, and the Amazon Resource Name (ARN) of the web ACL to monitor.</p> <note> <p>When specifying <code>Type</code> in <code>RedactedFields</code>, you must use one of the following values: <code>URI</code>, <code>QUERY_STRING</code>, <code>HEADER</code>, or <code>METHOD</code>.</p> </note>',
    ),
  ),
})

export type PutLoggingConfigurationRequest = typeof PutLoggingConfigurationRequestSchema.infer

export const WAFServiceLinkedRoleErrorExceptionSchema = type('unknown')

export type WAFServiceLinkedRoleErrorException =
  typeof WAFServiceLinkedRoleErrorExceptionSchema.infer

export const PutPermissionPolicyResponseSchema = type({})

export type PutPermissionPolicyResponse = typeof PutPermissionPolicyResponseSchema.infer

export const PutPermissionPolicyRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the RuleGroup to which you want to attach the policy.',
    ),
  ),
  Policy: type(PolicyStringSchema).and(
    type('unknown').describe('The policy to attach to the specified RuleGroup.'),
  ),
})

export type PutPermissionPolicyRequest = typeof PutPermissionPolicyRequestSchema.infer

export const WAFInvalidPermissionPolicyExceptionSchema = type('unknown')

export type WAFInvalidPermissionPolicyException =
  typeof WAFInvalidPermissionPolicyExceptionSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(ResourceArnSchema).and(type('unknown').describe('<p/>')),
  Tags: type(TagListSchema).and(type('unknown').describe('<p/>')),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('unknown[] >= 1'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(ResourceArnSchema).and(type('unknown').describe('<p/>')),
  TagKeys: type(TagKeyListSchema).and(type('unknown').describe('<p/>')),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateByteMatchSetResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>UpdateByteMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type UpdateByteMatchSetResponse = typeof UpdateByteMatchSetResponseSchema.infer

export const ChangeActionSchema = type("'INSERT' | 'DELETE'")

export type ChangeAction = typeof ChangeActionSchema.infer

export const ByteMatchSetUpdateSchema = type({
  Action: type(ChangeActionSchema).and(
    type('unknown').describe('Specifies whether to insert or delete a <a>ByteMatchTuple</a>.'),
  ),
  ByteMatchTuple: type(ByteMatchTupleSchema).and(
    type('unknown').describe(
      'Information about the part of a web request that you want AWS WAF to inspect and the value that you want AWS WAF to search for. If you specify <code>DELETE</code> for the value of <code>Action</code>, the <code>ByteMatchTuple</code> values must exactly match the values in the <code>ByteMatchTuple</code> that you want to delete from the <code>ByteMatchSet</code>.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>In an <a>UpdateByteMatchSet</a> request, <code>ByteMatchSetUpdate</code> specifies whether to insert or delete a <a>ByteMatchTuple</a> and includes the settings for the <code>ByteMatchTuple</code>.</p>',
)

export type ByteMatchSetUpdate = typeof ByteMatchSetUpdateSchema.infer

export const ByteMatchSetUpdatesSchema = type(type(ByteMatchSetUpdateSchema).array()).and(
  type('unknown[] >= 1'),
)

export type ByteMatchSetUpdates = typeof ByteMatchSetUpdatesSchema.infer

export const UpdateByteMatchSetRequestSchema = type({
  ByteMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>ByteMatchSetId</code> of the <a>ByteMatchSet</a> that you want to update. <code>ByteMatchSetId</code> is returned by <a>CreateByteMatchSet</a> and by <a>ListByteMatchSets</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
  Updates: type(ByteMatchSetUpdatesSchema).and(
    type('unknown').describe(
      '<p>An array of <code>ByteMatchSetUpdate</code> objects that you want to insert into or delete from a <a>ByteMatchSet</a>. For more information, see the applicable data types:</p> <ul> <li> <p> <a>ByteMatchSetUpdate</a>: Contains <code>Action</code> and <code>ByteMatchTuple</code> </p> </li> <li> <p> <a>ByteMatchTuple</a>: Contains <code>FieldToMatch</code>, <code>PositionalConstraint</code>, <code>TargetString</code>, and <code>TextTransformation</code> </p> </li> <li> <p> <a>FieldToMatch</a>: Contains <code>Data</code> and <code>Type</code> </p> </li> </ul>',
    ),
  ),
})

export type UpdateByteMatchSetRequest = typeof UpdateByteMatchSetRequestSchema.infer

export const WAFNonexistentContainerExceptionSchema = type('unknown')

export type WAFNonexistentContainerException = typeof WAFNonexistentContainerExceptionSchema.infer

export const UpdateGeoMatchSetResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>UpdateGeoMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type UpdateGeoMatchSetResponse = typeof UpdateGeoMatchSetResponseSchema.infer

export const GeoMatchSetUpdateSchema = type({
  Action: type(ChangeActionSchema).and(
    type('unknown').describe(
      'Specifies whether to insert or delete a country with <a>UpdateGeoMatchSet</a>.',
    ),
  ),
  GeoMatchConstraint: type(GeoMatchConstraintSchema).and(
    type('unknown').describe(
      'The country from which web requests originate that you want AWS WAF to search for.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the type of update to perform to an <a>GeoMatchSet</a> with <a>UpdateGeoMatchSet</a>.</p>',
)

export type GeoMatchSetUpdate = typeof GeoMatchSetUpdateSchema.infer

export const GeoMatchSetUpdatesSchema = type(type(GeoMatchSetUpdateSchema).array()).and(
  type('unknown[] >= 1'),
)

export type GeoMatchSetUpdates = typeof GeoMatchSetUpdatesSchema.infer

export const UpdateGeoMatchSetRequestSchema = type({
  GeoMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>GeoMatchSetId</code> of the <a>GeoMatchSet</a> that you want to update. <code>GeoMatchSetId</code> is returned by <a>CreateGeoMatchSet</a> and by <a>ListGeoMatchSets</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
  Updates: type(GeoMatchSetUpdatesSchema).and(
    type('unknown').describe(
      '<p>An array of <code>GeoMatchSetUpdate</code> objects that you want to insert into or delete from an <a>GeoMatchSet</a>. For more information, see the applicable data types:</p> <ul> <li> <p> <a>GeoMatchSetUpdate</a>: Contains <code>Action</code> and <code>GeoMatchConstraint</code> </p> </li> <li> <p> <a>GeoMatchConstraint</a>: Contains <code>Type</code> and <code>Value</code> </p> <p>You can have only one <code>Type</code> and <code>Value</code> per <code>GeoMatchConstraint</code>. To add multiple countries, include multiple <code>GeoMatchSetUpdate</code> objects in your request.</p> </li> </ul>',
    ),
  ),
})

export type UpdateGeoMatchSetRequest = typeof UpdateGeoMatchSetRequestSchema.infer

export const UpdateIPSetResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>UpdateIPSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type UpdateIPSetResponse = typeof UpdateIPSetResponseSchema.infer

export const IPSetUpdateSchema = type({
  Action: type(ChangeActionSchema).and(
    type('unknown').describe(
      'Specifies whether to insert or delete an IP address with <a>UpdateIPSet</a>.',
    ),
  ),
  IPSetDescriptor: type(IPSetDescriptorSchema).and(
    type('unknown').describe(
      'The IP address type (<code>IPV4</code> or <code>IPV6</code>) and the IP address range (in CIDR notation) that web requests originate from.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the type of update to perform to an <a>IPSet</a> with <a>UpdateIPSet</a>.</p>',
)

export type IPSetUpdate = typeof IPSetUpdateSchema.infer

export const IPSetUpdatesSchema = type(type(IPSetUpdateSchema).array()).and(type('unknown[] >= 1'))

export type IPSetUpdates = typeof IPSetUpdatesSchema.infer

export const UpdateIPSetRequestSchema = type({
  IPSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>IPSetId</code> of the <a>IPSet</a> that you want to update. <code>IPSetId</code> is returned by <a>CreateIPSet</a> and by <a>ListIPSets</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
  Updates: type(IPSetUpdatesSchema).and(
    type('unknown').describe(
      '<p>An array of <code>IPSetUpdate</code> objects that you want to insert into or delete from an <a>IPSet</a>. For more information, see the applicable data types:</p> <ul> <li> <p> <a>IPSetUpdate</a>: Contains <code>Action</code> and <code>IPSetDescriptor</code> </p> </li> <li> <p> <a>IPSetDescriptor</a>: Contains <code>Type</code> and <code>Value</code> </p> </li> </ul> <p>You can insert a maximum of 1000 addresses in a single request.</p>',
    ),
  ),
})

export type UpdateIPSetRequest = typeof UpdateIPSetRequestSchema.infer

export const UpdateRateBasedRuleResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>UpdateRateBasedRule</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type UpdateRateBasedRuleResponse = typeof UpdateRateBasedRuleResponseSchema.infer

export const RuleUpdateSchema = type({
  Action: type(ChangeActionSchema).and(
    type('unknown').describe(
      'Specify <code>INSERT</code> to add a <code>Predicate</code> to a <code>Rule</code>. Use <code>DELETE</code> to remove a <code>Predicate</code> from a <code>Rule</code>.',
    ),
  ),
  Predicate: type(PredicateSchema).and(
    type('unknown').describe(
      'The ID of the <code>Predicate</code> (such as an <code>IPSet</code>) that you want to add to a <code>Rule</code>.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies a <code>Predicate</code> (such as an <code>IPSet</code>) and indicates whether you want to add it to a <code>Rule</code> or delete it from a <code>Rule</code>.</p>',
)

export type RuleUpdate = typeof RuleUpdateSchema.infer

export const RuleUpdatesSchema = type(RuleUpdateSchema).array()

export type RuleUpdates = typeof RuleUpdatesSchema.infer

export const UpdateRateBasedRuleRequestSchema = type({
  RuleId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>RuleId</code> of the <code>RateBasedRule</code> that you want to update. <code>RuleId</code> is returned by <code>CreateRateBasedRule</code> and by <a>ListRateBasedRules</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
  Updates: type(RuleUpdatesSchema).and(
    type('unknown').describe(
      'An array of <code>RuleUpdate</code> objects that you want to insert into or delete from a <a>RateBasedRule</a>. ',
    ),
  ),
  RateLimit: type(RateLimitSchema).and(
    type('unknown').describe(
      'The maximum number of requests, which have an identical value in the field specified by the <code>RateKey</code>, allowed in a five-minute period. If the number of requests exceeds the <code>RateLimit</code> and the other predicates specified in the rule are also met, AWS WAF triggers the action that is specified for this rule.',
    ),
  ),
})

export type UpdateRateBasedRuleRequest = typeof UpdateRateBasedRuleRequestSchema.infer

export const UpdateRegexMatchSetResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>UpdateRegexMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type UpdateRegexMatchSetResponse = typeof UpdateRegexMatchSetResponseSchema.infer

export const RegexMatchSetUpdateSchema = type({
  Action: type(ChangeActionSchema).and(
    type('unknown').describe('Specifies whether to insert or delete a <a>RegexMatchTuple</a>.'),
  ),
  RegexMatchTuple: type(RegexMatchTupleSchema).and(
    type('unknown').describe(
      'Information about the part of a web request that you want AWS WAF to inspect and the identifier of the regular expression (regex) pattern that you want AWS WAF to search for. If you specify <code>DELETE</code> for the value of <code>Action</code>, the <code>RegexMatchTuple</code> values must exactly match the values in the <code>RegexMatchTuple</code> that you want to delete from the <code>RegexMatchSet</code>.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>In an <a>UpdateRegexMatchSet</a> request, <code>RegexMatchSetUpdate</code> specifies whether to insert or delete a <a>RegexMatchTuple</a> and includes the settings for the <code>RegexMatchTuple</code>.</p>',
)

export type RegexMatchSetUpdate = typeof RegexMatchSetUpdateSchema.infer

export const RegexMatchSetUpdatesSchema = type(type(RegexMatchSetUpdateSchema).array()).and(
  type('unknown[] >= 1'),
)

export type RegexMatchSetUpdates = typeof RegexMatchSetUpdatesSchema.infer

export const UpdateRegexMatchSetRequestSchema = type({
  RegexMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>RegexMatchSetId</code> of the <a>RegexMatchSet</a> that you want to update. <code>RegexMatchSetId</code> is returned by <a>CreateRegexMatchSet</a> and by <a>ListRegexMatchSets</a>.',
    ),
  ),
  Updates: type(RegexMatchSetUpdatesSchema).and(
    type('unknown').describe(
      'An array of <code>RegexMatchSetUpdate</code> objects that you want to insert into or delete from a <a>RegexMatchSet</a>. For more information, see <a>RegexMatchTuple</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
})

export type UpdateRegexMatchSetRequest = typeof UpdateRegexMatchSetRequestSchema.infer

export const UpdateRegexPatternSetResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>UpdateRegexPatternSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type UpdateRegexPatternSetResponse = typeof UpdateRegexPatternSetResponseSchema.infer

export const RegexPatternSetUpdateSchema = type({
  Action: type(ChangeActionSchema).and(
    type('unknown').describe(
      'Specifies whether to insert or delete a <code>RegexPatternString</code>.',
    ),
  ),
  RegexPatternString: type(RegexPatternStringSchema).and(
    type('unknown').describe(
      'Specifies the regular expression (regex) pattern that you want AWS WAF to search for, such as <code>B[a@]dB[o0]t</code>.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>In an <a>UpdateRegexPatternSet</a> request, <code>RegexPatternSetUpdate</code> specifies whether to insert or delete a <code>RegexPatternString</code> and includes the settings for the <code>RegexPatternString</code>.</p>',
)

export type RegexPatternSetUpdate = typeof RegexPatternSetUpdateSchema.infer

export const RegexPatternSetUpdatesSchema = type(type(RegexPatternSetUpdateSchema).array()).and(
  type('unknown[] >= 1'),
)

export type RegexPatternSetUpdates = typeof RegexPatternSetUpdatesSchema.infer

export const UpdateRegexPatternSetRequestSchema = type({
  RegexPatternSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>RegexPatternSetId</code> of the <a>RegexPatternSet</a> that you want to update. <code>RegexPatternSetId</code> is returned by <a>CreateRegexPatternSet</a> and by <a>ListRegexPatternSets</a>.',
    ),
  ),
  Updates: type(RegexPatternSetUpdatesSchema).and(
    type('unknown').describe(
      'An array of <code>RegexPatternSetUpdate</code> objects that you want to insert into or delete from a <a>RegexPatternSet</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
})

export type UpdateRegexPatternSetRequest = typeof UpdateRegexPatternSetRequestSchema.infer

export const WAFInvalidRegexPatternExceptionSchema = type('unknown')

export type WAFInvalidRegexPatternException = typeof WAFInvalidRegexPatternExceptionSchema.infer

export const UpdateRuleResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>UpdateRule</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type UpdateRuleResponse = typeof UpdateRuleResponseSchema.infer

export const UpdateRuleRequestSchema = type({
  RuleId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>RuleId</code> of the <code>Rule</code> that you want to update. <code>RuleId</code> is returned by <code>CreateRule</code> and by <a>ListRules</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
  Updates: type(RuleUpdatesSchema).and(
    type('unknown').describe(
      '<p>An array of <code>RuleUpdate</code> objects that you want to insert into or delete from a <a>Rule</a>. For more information, see the applicable data types:</p> <ul> <li> <p> <a>RuleUpdate</a>: Contains <code>Action</code> and <code>Predicate</code> </p> </li> <li> <p> <a>Predicate</a>: Contains <code>DataId</code>, <code>Negated</code>, and <code>Type</code> </p> </li> <li> <p> <a>FieldToMatch</a>: Contains <code>Data</code> and <code>Type</code> </p> </li> </ul>',
    ),
  ),
})

export type UpdateRuleRequest = typeof UpdateRuleRequestSchema.infer

export const UpdateRuleGroupResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>UpdateRuleGroup</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type UpdateRuleGroupResponse = typeof UpdateRuleGroupResponseSchema.infer

export const RuleGroupUpdateSchema = type({
  Action: type(ChangeActionSchema).and(
    type('unknown').describe(
      'Specify <code>INSERT</code> to add an <code>ActivatedRule</code> to a <code>RuleGroup</code>. Use <code>DELETE</code> to remove an <code>ActivatedRule</code> from a <code>RuleGroup</code>.',
    ),
  ),
  ActivatedRule: type(ActivatedRuleSchema).and(
    type('unknown').describe(
      'The <code>ActivatedRule</code> object specifies a <code>Rule</code> that you want to insert or delete, the priority of the <code>Rule</code> in the <code>WebACL</code>, and the action that you want AWS WAF to take when a web request matches the <code>Rule</code> (<code>ALLOW</code>, <code>BLOCK</code>, or <code>COUNT</code>).',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies an <code>ActivatedRule</code> and indicates whether you want to add it to a <code>RuleGroup</code> or delete it from a <code>RuleGroup</code>.</p>',
)

export type RuleGroupUpdate = typeof RuleGroupUpdateSchema.infer

export const RuleGroupUpdatesSchema = type(type(RuleGroupUpdateSchema).array()).and(
  type('unknown[] >= 1'),
)

export type RuleGroupUpdates = typeof RuleGroupUpdatesSchema.infer

export const UpdateRuleGroupRequestSchema = type({
  RuleGroupId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>RuleGroupId</code> of the <a>RuleGroup</a> that you want to update. <code>RuleGroupId</code> is returned by <a>CreateRuleGroup</a> and by <a>ListRuleGroups</a>.',
    ),
  ),
  Updates: type(RuleGroupUpdatesSchema).and(
    type('unknown').describe(
      '<p>An array of <code>RuleGroupUpdate</code> objects that you want to insert into or delete from a <a>RuleGroup</a>.</p> <p>You can only insert <code>REGULAR</code> rules into a rule group.</p> <p> <code>ActivatedRule|OverrideAction</code> applies only when updating or adding a <code>RuleGroup</code> to a <code>WebACL</code>. In this case you do not use <code>ActivatedRule|Action</code>. For all other update requests, <code>ActivatedRule|Action</code> is used instead of <code>ActivatedRule|OverrideAction</code>.</p>',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
})

export type UpdateRuleGroupRequest = typeof UpdateRuleGroupRequestSchema.infer

export const UpdateSizeConstraintSetResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>UpdateSizeConstraintSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type UpdateSizeConstraintSetResponse = typeof UpdateSizeConstraintSetResponseSchema.infer

export const SizeConstraintSetUpdateSchema = type({
  Action: type(ChangeActionSchema).and(
    type('unknown').describe(
      'Specify <code>INSERT</code> to add a <a>SizeConstraintSetUpdate</a> to a <a>SizeConstraintSet</a>. Use <code>DELETE</code> to remove a <code>SizeConstraintSetUpdate</code> from a <code>SizeConstraintSet</code>.',
    ),
  ),
  SizeConstraint: type(SizeConstraintSchema).and(
    type('unknown').describe(
      'Specifies a constraint on the size of a part of the web request. AWS WAF uses the <code>Size</code>, <code>ComparisonOperator</code>, and <code>FieldToMatch</code> to build an expression in the form of "<code>Size</code> <code>ComparisonOperator</code> size in bytes of <code>FieldToMatch</code>". If that expression is true, the <code>SizeConstraint</code> is considered to match.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the part of a web request that you want to inspect the size of and indicates whether you want to add the specification to a <a>SizeConstraintSet</a> or delete it from a <code>SizeConstraintSet</code>.</p>',
)

export type SizeConstraintSetUpdate = typeof SizeConstraintSetUpdateSchema.infer

export const SizeConstraintSetUpdatesSchema = type(type(SizeConstraintSetUpdateSchema).array()).and(
  type('unknown[] >= 1'),
)

export type SizeConstraintSetUpdates = typeof SizeConstraintSetUpdatesSchema.infer

export const UpdateSizeConstraintSetRequestSchema = type({
  SizeConstraintSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>SizeConstraintSetId</code> of the <a>SizeConstraintSet</a> that you want to update. <code>SizeConstraintSetId</code> is returned by <a>CreateSizeConstraintSet</a> and by <a>ListSizeConstraintSets</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
  Updates: type(SizeConstraintSetUpdatesSchema).and(
    type('unknown').describe(
      '<p>An array of <code>SizeConstraintSetUpdate</code> objects that you want to insert into or delete from a <a>SizeConstraintSet</a>. For more information, see the applicable data types:</p> <ul> <li> <p> <a>SizeConstraintSetUpdate</a>: Contains <code>Action</code> and <code>SizeConstraint</code> </p> </li> <li> <p> <a>SizeConstraint</a>: Contains <code>FieldToMatch</code>, <code>TextTransformation</code>, <code>ComparisonOperator</code>, and <code>Size</code> </p> </li> <li> <p> <a>FieldToMatch</a>: Contains <code>Data</code> and <code>Type</code> </p> </li> </ul>',
    ),
  ),
})

export type UpdateSizeConstraintSetRequest = typeof UpdateSizeConstraintSetRequestSchema.infer

export const UpdateSqlInjectionMatchSetResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>UpdateSqlInjectionMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
}).describe('The response to an <a>UpdateSqlInjectionMatchSets</a> request.')

export type UpdateSqlInjectionMatchSetResponse =
  typeof UpdateSqlInjectionMatchSetResponseSchema.infer

export const SqlInjectionMatchSetUpdateSchema = type({
  Action: type(ChangeActionSchema).and(
    type('unknown').describe(
      'Specify <code>INSERT</code> to add a <a>SqlInjectionMatchSetUpdate</a> to a <a>SqlInjectionMatchSet</a>. Use <code>DELETE</code> to remove a <code>SqlInjectionMatchSetUpdate</code> from a <code>SqlInjectionMatchSet</code>.',
    ),
  ),
  SqlInjectionMatchTuple: type(SqlInjectionMatchTupleSchema).and(
    type('unknown').describe(
      'Specifies the part of a web request that you want AWS WAF to inspect for snippets of malicious SQL code and, if you want AWS WAF to inspect a header, the name of the header.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the part of a web request that you want to inspect for snippets of malicious SQL code and indicates whether you want to add the specification to a <a>SqlInjectionMatchSet</a> or delete it from a <code>SqlInjectionMatchSet</code>.</p>',
)

export type SqlInjectionMatchSetUpdate = typeof SqlInjectionMatchSetUpdateSchema.infer

export const SqlInjectionMatchSetUpdatesSchema = type(
  type(SqlInjectionMatchSetUpdateSchema).array(),
).and(type('unknown[] >= 1'))

export type SqlInjectionMatchSetUpdates = typeof SqlInjectionMatchSetUpdatesSchema.infer

export const UpdateSqlInjectionMatchSetRequestSchema = type({
  SqlInjectionMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>SqlInjectionMatchSetId</code> of the <code>SqlInjectionMatchSet</code> that you want to update. <code>SqlInjectionMatchSetId</code> is returned by <a>CreateSqlInjectionMatchSet</a> and by <a>ListSqlInjectionMatchSets</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
  Updates: type(SqlInjectionMatchSetUpdatesSchema).and(
    type('unknown').describe(
      '<p>An array of <code>SqlInjectionMatchSetUpdate</code> objects that you want to insert into or delete from a <a>SqlInjectionMatchSet</a>. For more information, see the applicable data types:</p> <ul> <li> <p> <a>SqlInjectionMatchSetUpdate</a>: Contains <code>Action</code> and <code>SqlInjectionMatchTuple</code> </p> </li> <li> <p> <a>SqlInjectionMatchTuple</a>: Contains <code>FieldToMatch</code> and <code>TextTransformation</code> </p> </li> <li> <p> <a>FieldToMatch</a>: Contains <code>Data</code> and <code>Type</code> </p> </li> </ul>',
    ),
  ),
}).describe('A request to update a <a>SqlInjectionMatchSet</a>.')

export type UpdateSqlInjectionMatchSetRequest = typeof UpdateSqlInjectionMatchSetRequestSchema.infer

export const UpdateWebACLResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>UpdateWebACL</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
})

export type UpdateWebACLResponse = typeof UpdateWebACLResponseSchema.infer

export const WebACLUpdateSchema = type({
  Action: type(ChangeActionSchema).and(
    type('unknown').describe(
      'Specifies whether to insert a <code>Rule</code> into or delete a <code>Rule</code> from a <code>WebACL</code>.',
    ),
  ),
  ActivatedRule: type(ActivatedRuleSchema).and(
    type('unknown').describe(
      'The <code>ActivatedRule</code> object in an <a>UpdateWebACL</a> request specifies a <code>Rule</code> that you want to insert or delete, the priority of the <code>Rule</code> in the <code>WebACL</code>, and the action that you want AWS WAF to take when a web request matches the <code>Rule</code> (<code>ALLOW</code>, <code>BLOCK</code>, or <code>COUNT</code>).',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies whether to insert a <code>Rule</code> into or delete a <code>Rule</code> from a <code>WebACL</code>.</p>',
)

export type WebACLUpdate = typeof WebACLUpdateSchema.infer

export const WebACLUpdatesSchema = type(WebACLUpdateSchema).array()

export type WebACLUpdates = typeof WebACLUpdatesSchema.infer

export const UpdateWebACLRequestSchema = type({
  WebACLId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>WebACLId</code> of the <a>WebACL</a> that you want to update. <code>WebACLId</code> is returned by <a>CreateWebACL</a> and by <a>ListWebACLs</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
  'Updates?': type(WebACLUpdatesSchema).and(
    type('unknown').describe(
      '<p>An array of updates to make to the <a>WebACL</a>.</p> <p>An array of <code>WebACLUpdate</code> objects that you want to insert into or delete from a <a>WebACL</a>. For more information, see the applicable data types:</p> <ul> <li> <p> <a>WebACLUpdate</a>: Contains <code>Action</code> and <code>ActivatedRule</code> </p> </li> <li> <p> <a>ActivatedRule</a>: Contains <code>Action</code>, <code>OverrideAction</code>, <code>Priority</code>, <code>RuleId</code>, and <code>Type</code>. <code>ActivatedRule|OverrideAction</code> applies only when updating or adding a <code>RuleGroup</code> to a <code>WebACL</code>. In this case, you do not use <code>ActivatedRule|Action</code>. For all other update requests, <code>ActivatedRule|Action</code> is used instead of <code>ActivatedRule|OverrideAction</code>. </p> </li> <li> <p> <a>WafAction</a>: Contains <code>Type</code> </p> </li> </ul>',
    ),
  ),
  'DefaultAction?': type(WafActionSchema).and(
    type('unknown').describe(
      "A default action for the web ACL, either ALLOW or BLOCK. AWS WAF performs the default action if a request doesn't match the criteria in any of the rules in a web ACL.",
    ),
  ),
})

export type UpdateWebACLRequest = typeof UpdateWebACLRequestSchema.infer

export const WAFSubscriptionNotFoundExceptionSchema = type('unknown')

export type WAFSubscriptionNotFoundException = typeof WAFSubscriptionNotFoundExceptionSchema.infer

export const UpdateXssMatchSetResponseSchema = type({
  'ChangeToken?': type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The <code>ChangeToken</code> that you used to submit the <code>UpdateXssMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
    ),
  ),
}).describe('The response to an <a>UpdateXssMatchSets</a> request.')

export type UpdateXssMatchSetResponse = typeof UpdateXssMatchSetResponseSchema.infer

export const XssMatchSetUpdateSchema = type({
  Action: type(ChangeActionSchema).and(
    type('unknown').describe(
      'Specify <code>INSERT</code> to add an <a>XssMatchSetUpdate</a> to an <a>XssMatchSet</a>. Use <code>DELETE</code> to remove an <code>XssMatchSetUpdate</code> from an <code>XssMatchSet</code>.',
    ),
  ),
  XssMatchTuple: type(XssMatchTupleSchema).and(
    type('unknown').describe(
      'Specifies the part of a web request that you want AWS WAF to inspect for cross-site scripting attacks and, if you want AWS WAF to inspect a header, the name of the header.',
    ),
  ),
}).describe(
  '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the part of a web request that you want to inspect for cross-site scripting attacks and indicates whether you want to add the specification to an <a>XssMatchSet</a> or delete it from an <code>XssMatchSet</code>.</p>',
)

export type XssMatchSetUpdate = typeof XssMatchSetUpdateSchema.infer

export const XssMatchSetUpdatesSchema = type(type(XssMatchSetUpdateSchema).array()).and(
  type('unknown[] >= 1'),
)

export type XssMatchSetUpdates = typeof XssMatchSetUpdatesSchema.infer

export const UpdateXssMatchSetRequestSchema = type({
  XssMatchSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The <code>XssMatchSetId</code> of the <code>XssMatchSet</code> that you want to update. <code>XssMatchSetId</code> is returned by <a>CreateXssMatchSet</a> and by <a>ListXssMatchSets</a>.',
    ),
  ),
  ChangeToken: type(ChangeTokenSchema).and(
    type('unknown').describe(
      'The value returned by the most recent call to <a>GetChangeToken</a>.',
    ),
  ),
  Updates: type(XssMatchSetUpdatesSchema).and(
    type('unknown').describe(
      '<p>An array of <code>XssMatchSetUpdate</code> objects that you want to insert into or delete from an <a>XssMatchSet</a>. For more information, see the applicable data types:</p> <ul> <li> <p> <a>XssMatchSetUpdate</a>: Contains <code>Action</code> and <code>XssMatchTuple</code> </p> </li> <li> <p> <a>XssMatchTuple</a>: Contains <code>FieldToMatch</code> and <code>TextTransformation</code> </p> </li> <li> <p> <a>FieldToMatch</a>: Contains <code>Data</code> and <code>Type</code> </p> </li> </ul>',
    ),
  ),
}).describe('A request to update an <a>XssMatchSet</a>.')

export type UpdateXssMatchSetRequest = typeof UpdateXssMatchSetRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSWAFRegional20161128AssociateWebACLHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.AssociateWebACL'",
    })['~standard'],
  },
  json: { '~standard': AssociateWebACLRequestSchema['~standard'] },
  response: { '~standard': AssociateWebACLResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128CreateByteMatchSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.CreateByteMatchSet'",
    })['~standard'],
  },
  json: { '~standard': CreateByteMatchSetRequestSchema['~standard'] },
  response: { '~standard': CreateByteMatchSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128CreateGeoMatchSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.CreateGeoMatchSet'",
    })['~standard'],
  },
  json: { '~standard': CreateGeoMatchSetRequestSchema['~standard'] },
  response: { '~standard': CreateGeoMatchSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128CreateIPSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.CreateIPSet'",
    })['~standard'],
  },
  json: { '~standard': CreateIPSetRequestSchema['~standard'] },
  response: { '~standard': CreateIPSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128CreateRateBasedRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.CreateRateBasedRule'",
    })['~standard'],
  },
  json: { '~standard': CreateRateBasedRuleRequestSchema['~standard'] },
  response: { '~standard': CreateRateBasedRuleResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128CreateRegexMatchSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.CreateRegexMatchSet'",
    })['~standard'],
  },
  json: { '~standard': CreateRegexMatchSetRequestSchema['~standard'] },
  response: { '~standard': CreateRegexMatchSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128CreateRegexPatternSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.CreateRegexPatternSet'",
    })['~standard'],
  },
  json: { '~standard': CreateRegexPatternSetRequestSchema['~standard'] },
  response: { '~standard': CreateRegexPatternSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128CreateRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.CreateRule'",
    })['~standard'],
  },
  json: { '~standard': CreateRuleRequestSchema['~standard'] },
  response: { '~standard': CreateRuleResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128CreateRuleGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.CreateRuleGroup'",
    })['~standard'],
  },
  json: { '~standard': CreateRuleGroupRequestSchema['~standard'] },
  response: { '~standard': CreateRuleGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128CreateSizeConstraintSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.CreateSizeConstraintSet'",
    })['~standard'],
  },
  json: { '~standard': CreateSizeConstraintSetRequestSchema['~standard'] },
  response: { '~standard': CreateSizeConstraintSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128CreateSqlInjectionMatchSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.CreateSqlInjectionMatchSet'",
    })['~standard'],
  },
  json: { '~standard': CreateSqlInjectionMatchSetRequestSchema['~standard'] },
  response: { '~standard': CreateSqlInjectionMatchSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128CreateWebACLHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.CreateWebACL'",
    })['~standard'],
  },
  json: { '~standard': CreateWebACLRequestSchema['~standard'] },
  response: { '~standard': CreateWebACLResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128CreateWebACLMigrationStackHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.CreateWebACLMigrationStack'",
    })['~standard'],
  },
  json: { '~standard': CreateWebACLMigrationStackRequestSchema['~standard'] },
  response: { '~standard': CreateWebACLMigrationStackResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128CreateXssMatchSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.CreateXssMatchSet'",
    })['~standard'],
  },
  json: { '~standard': CreateXssMatchSetRequestSchema['~standard'] },
  response: { '~standard': CreateXssMatchSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128DeleteByteMatchSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.DeleteByteMatchSet'",
    })['~standard'],
  },
  json: { '~standard': DeleteByteMatchSetRequestSchema['~standard'] },
  response: { '~standard': DeleteByteMatchSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128DeleteGeoMatchSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.DeleteGeoMatchSet'",
    })['~standard'],
  },
  json: { '~standard': DeleteGeoMatchSetRequestSchema['~standard'] },
  response: { '~standard': DeleteGeoMatchSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128DeleteIPSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.DeleteIPSet'",
    })['~standard'],
  },
  json: { '~standard': DeleteIPSetRequestSchema['~standard'] },
  response: { '~standard': DeleteIPSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128DeleteLoggingConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.DeleteLoggingConfiguration'",
    })['~standard'],
  },
  json: { '~standard': DeleteLoggingConfigurationRequestSchema['~standard'] },
  response: { '~standard': DeleteLoggingConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128DeletePermissionPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.DeletePermissionPolicy'",
    })['~standard'],
  },
  json: { '~standard': DeletePermissionPolicyRequestSchema['~standard'] },
  response: { '~standard': DeletePermissionPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128DeleteRateBasedRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.DeleteRateBasedRule'",
    })['~standard'],
  },
  json: { '~standard': DeleteRateBasedRuleRequestSchema['~standard'] },
  response: { '~standard': DeleteRateBasedRuleResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128DeleteRegexMatchSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.DeleteRegexMatchSet'",
    })['~standard'],
  },
  json: { '~standard': DeleteRegexMatchSetRequestSchema['~standard'] },
  response: { '~standard': DeleteRegexMatchSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128DeleteRegexPatternSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.DeleteRegexPatternSet'",
    })['~standard'],
  },
  json: { '~standard': DeleteRegexPatternSetRequestSchema['~standard'] },
  response: { '~standard': DeleteRegexPatternSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128DeleteRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.DeleteRule'",
    })['~standard'],
  },
  json: { '~standard': DeleteRuleRequestSchema['~standard'] },
  response: { '~standard': DeleteRuleResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128DeleteRuleGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.DeleteRuleGroup'",
    })['~standard'],
  },
  json: { '~standard': DeleteRuleGroupRequestSchema['~standard'] },
  response: { '~standard': DeleteRuleGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128DeleteSizeConstraintSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.DeleteSizeConstraintSet'",
    })['~standard'],
  },
  json: { '~standard': DeleteSizeConstraintSetRequestSchema['~standard'] },
  response: { '~standard': DeleteSizeConstraintSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128DeleteSqlInjectionMatchSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.DeleteSqlInjectionMatchSet'",
    })['~standard'],
  },
  json: { '~standard': DeleteSqlInjectionMatchSetRequestSchema['~standard'] },
  response: { '~standard': DeleteSqlInjectionMatchSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128DeleteWebACLHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.DeleteWebACL'",
    })['~standard'],
  },
  json: { '~standard': DeleteWebACLRequestSchema['~standard'] },
  response: { '~standard': DeleteWebACLResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128DeleteXssMatchSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.DeleteXssMatchSet'",
    })['~standard'],
  },
  json: { '~standard': DeleteXssMatchSetRequestSchema['~standard'] },
  response: { '~standard': DeleteXssMatchSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128DisassociateWebACLHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.DisassociateWebACL'",
    })['~standard'],
  },
  json: { '~standard': DisassociateWebACLRequestSchema['~standard'] },
  response: { '~standard': DisassociateWebACLResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128GetByteMatchSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.GetByteMatchSet'",
    })['~standard'],
  },
  json: { '~standard': GetByteMatchSetRequestSchema['~standard'] },
  response: { '~standard': GetByteMatchSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128GetChangeTokenHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.GetChangeToken'",
    })['~standard'],
  },
  json: { '~standard': GetChangeTokenRequestSchema['~standard'] },
  response: { '~standard': GetChangeTokenResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128GetChangeTokenStatusHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.GetChangeTokenStatus'",
    })['~standard'],
  },
  json: { '~standard': GetChangeTokenStatusRequestSchema['~standard'] },
  response: { '~standard': GetChangeTokenStatusResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128GetGeoMatchSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.GetGeoMatchSet'",
    })['~standard'],
  },
  json: { '~standard': GetGeoMatchSetRequestSchema['~standard'] },
  response: { '~standard': GetGeoMatchSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128GetIPSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.GetIPSet'",
    })['~standard'],
  },
  json: { '~standard': GetIPSetRequestSchema['~standard'] },
  response: { '~standard': GetIPSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128GetLoggingConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.GetLoggingConfiguration'",
    })['~standard'],
  },
  json: { '~standard': GetLoggingConfigurationRequestSchema['~standard'] },
  response: { '~standard': GetLoggingConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128GetPermissionPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.GetPermissionPolicy'",
    })['~standard'],
  },
  json: { '~standard': GetPermissionPolicyRequestSchema['~standard'] },
  response: { '~standard': GetPermissionPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128GetRateBasedRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.GetRateBasedRule'",
    })['~standard'],
  },
  json: { '~standard': GetRateBasedRuleRequestSchema['~standard'] },
  response: { '~standard': GetRateBasedRuleResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128GetRateBasedRuleManagedKeysHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSWAF_Regional_20161128.GetRateBasedRuleManagedKeys'",
      })['~standard'],
    },
    json: { '~standard': GetRateBasedRuleManagedKeysRequestSchema['~standard'] },
    response: { '~standard': GetRateBasedRuleManagedKeysResponseSchema['~standard'] },
  },
)

export const postXAmzTargetAWSWAFRegional20161128GetRegexMatchSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.GetRegexMatchSet'",
    })['~standard'],
  },
  json: { '~standard': GetRegexMatchSetRequestSchema['~standard'] },
  response: { '~standard': GetRegexMatchSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128GetRegexPatternSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.GetRegexPatternSet'",
    })['~standard'],
  },
  json: { '~standard': GetRegexPatternSetRequestSchema['~standard'] },
  response: { '~standard': GetRegexPatternSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128GetRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.GetRule'",
    })['~standard'],
  },
  json: { '~standard': GetRuleRequestSchema['~standard'] },
  response: { '~standard': GetRuleResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128GetRuleGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.GetRuleGroup'",
    })['~standard'],
  },
  json: { '~standard': GetRuleGroupRequestSchema['~standard'] },
  response: { '~standard': GetRuleGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128GetSampledRequestsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.GetSampledRequests'",
    })['~standard'],
  },
  json: { '~standard': GetSampledRequestsRequestSchema['~standard'] },
  response: { '~standard': GetSampledRequestsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128GetSizeConstraintSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.GetSizeConstraintSet'",
    })['~standard'],
  },
  json: { '~standard': GetSizeConstraintSetRequestSchema['~standard'] },
  response: { '~standard': GetSizeConstraintSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128GetSqlInjectionMatchSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.GetSqlInjectionMatchSet'",
    })['~standard'],
  },
  json: { '~standard': GetSqlInjectionMatchSetRequestSchema['~standard'] },
  response: { '~standard': GetSqlInjectionMatchSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128GetWebACLHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.GetWebACL'",
    })['~standard'],
  },
  json: { '~standard': GetWebACLRequestSchema['~standard'] },
  response: { '~standard': GetWebACLResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128GetWebACLForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.GetWebACLForResource'",
    })['~standard'],
  },
  json: { '~standard': GetWebACLForResourceRequestSchema['~standard'] },
  response: { '~standard': GetWebACLForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128GetXssMatchSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.GetXssMatchSet'",
    })['~standard'],
  },
  json: { '~standard': GetXssMatchSetRequestSchema['~standard'] },
  response: { '~standard': GetXssMatchSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128ListActivatedRulesInRuleGroupHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSWAF_Regional_20161128.ListActivatedRulesInRuleGroup'",
      })['~standard'],
    },
    json: { '~standard': ListActivatedRulesInRuleGroupRequestSchema['~standard'] },
    response: { '~standard': ListActivatedRulesInRuleGroupResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSWAFRegional20161128ListByteMatchSetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.ListByteMatchSets'",
    })['~standard'],
  },
  json: { '~standard': ListByteMatchSetsRequestSchema['~standard'] },
  response: { '~standard': ListByteMatchSetsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128ListGeoMatchSetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.ListGeoMatchSets'",
    })['~standard'],
  },
  json: { '~standard': ListGeoMatchSetsRequestSchema['~standard'] },
  response: { '~standard': ListGeoMatchSetsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128ListIPSetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.ListIPSets'",
    })['~standard'],
  },
  json: { '~standard': ListIPSetsRequestSchema['~standard'] },
  response: { '~standard': ListIPSetsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128ListLoggingConfigurationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.ListLoggingConfigurations'",
    })['~standard'],
  },
  json: { '~standard': ListLoggingConfigurationsRequestSchema['~standard'] },
  response: { '~standard': ListLoggingConfigurationsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128ListRateBasedRulesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.ListRateBasedRules'",
    })['~standard'],
  },
  json: { '~standard': ListRateBasedRulesRequestSchema['~standard'] },
  response: { '~standard': ListRateBasedRulesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128ListRegexMatchSetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.ListRegexMatchSets'",
    })['~standard'],
  },
  json: { '~standard': ListRegexMatchSetsRequestSchema['~standard'] },
  response: { '~standard': ListRegexMatchSetsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128ListRegexPatternSetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.ListRegexPatternSets'",
    })['~standard'],
  },
  json: { '~standard': ListRegexPatternSetsRequestSchema['~standard'] },
  response: { '~standard': ListRegexPatternSetsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128ListResourcesForWebACLHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.ListResourcesForWebACL'",
    })['~standard'],
  },
  json: { '~standard': ListResourcesForWebACLRequestSchema['~standard'] },
  response: { '~standard': ListResourcesForWebACLResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128ListRuleGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.ListRuleGroups'",
    })['~standard'],
  },
  json: { '~standard': ListRuleGroupsRequestSchema['~standard'] },
  response: { '~standard': ListRuleGroupsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128ListRulesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.ListRules'",
    })['~standard'],
  },
  json: { '~standard': ListRulesRequestSchema['~standard'] },
  response: { '~standard': ListRulesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128ListSizeConstraintSetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.ListSizeConstraintSets'",
    })['~standard'],
  },
  json: { '~standard': ListSizeConstraintSetsRequestSchema['~standard'] },
  response: { '~standard': ListSizeConstraintSetsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128ListSqlInjectionMatchSetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.ListSqlInjectionMatchSets'",
    })['~standard'],
  },
  json: { '~standard': ListSqlInjectionMatchSetsRequestSchema['~standard'] },
  response: { '~standard': ListSqlInjectionMatchSetsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128ListSubscribedRuleGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.ListSubscribedRuleGroups'",
    })['~standard'],
  },
  json: { '~standard': ListSubscribedRuleGroupsRequestSchema['~standard'] },
  response: { '~standard': ListSubscribedRuleGroupsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128ListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128ListWebACLsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.ListWebACLs'",
    })['~standard'],
  },
  json: { '~standard': ListWebACLsRequestSchema['~standard'] },
  response: { '~standard': ListWebACLsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128ListXssMatchSetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.ListXssMatchSets'",
    })['~standard'],
  },
  json: { '~standard': ListXssMatchSetsRequestSchema['~standard'] },
  response: { '~standard': ListXssMatchSetsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128PutLoggingConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.PutLoggingConfiguration'",
    })['~standard'],
  },
  json: { '~standard': PutLoggingConfigurationRequestSchema['~standard'] },
  response: { '~standard': PutLoggingConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128PutPermissionPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.PutPermissionPolicy'",
    })['~standard'],
  },
  json: { '~standard': PutPermissionPolicyRequestSchema['~standard'] },
  response: { '~standard': PutPermissionPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128UpdateByteMatchSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.UpdateByteMatchSet'",
    })['~standard'],
  },
  json: { '~standard': UpdateByteMatchSetRequestSchema['~standard'] },
  response: { '~standard': UpdateByteMatchSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128UpdateGeoMatchSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.UpdateGeoMatchSet'",
    })['~standard'],
  },
  json: { '~standard': UpdateGeoMatchSetRequestSchema['~standard'] },
  response: { '~standard': UpdateGeoMatchSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128UpdateIPSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.UpdateIPSet'",
    })['~standard'],
  },
  json: { '~standard': UpdateIPSetRequestSchema['~standard'] },
  response: { '~standard': UpdateIPSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128UpdateRateBasedRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.UpdateRateBasedRule'",
    })['~standard'],
  },
  json: { '~standard': UpdateRateBasedRuleRequestSchema['~standard'] },
  response: { '~standard': UpdateRateBasedRuleResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128UpdateRegexMatchSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.UpdateRegexMatchSet'",
    })['~standard'],
  },
  json: { '~standard': UpdateRegexMatchSetRequestSchema['~standard'] },
  response: { '~standard': UpdateRegexMatchSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128UpdateRegexPatternSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.UpdateRegexPatternSet'",
    })['~standard'],
  },
  json: { '~standard': UpdateRegexPatternSetRequestSchema['~standard'] },
  response: { '~standard': UpdateRegexPatternSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128UpdateRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.UpdateRule'",
    })['~standard'],
  },
  json: { '~standard': UpdateRuleRequestSchema['~standard'] },
  response: { '~standard': UpdateRuleResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128UpdateRuleGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.UpdateRuleGroup'",
    })['~standard'],
  },
  json: { '~standard': UpdateRuleGroupRequestSchema['~standard'] },
  response: { '~standard': UpdateRuleGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128UpdateSizeConstraintSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.UpdateSizeConstraintSet'",
    })['~standard'],
  },
  json: { '~standard': UpdateSizeConstraintSetRequestSchema['~standard'] },
  response: { '~standard': UpdateSizeConstraintSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128UpdateSqlInjectionMatchSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.UpdateSqlInjectionMatchSet'",
    })['~standard'],
  },
  json: { '~standard': UpdateSqlInjectionMatchSetRequestSchema['~standard'] },
  response: { '~standard': UpdateSqlInjectionMatchSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128UpdateWebACLHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.UpdateWebACL'",
    })['~standard'],
  },
  json: { '~standard': UpdateWebACLRequestSchema['~standard'] },
  response: { '~standard': UpdateWebACLResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAFRegional20161128UpdateXssMatchSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_Regional_20161128.UpdateXssMatchSet'",
    })['~standard'],
  },
  json: { '~standard': UpdateXssMatchSetRequestSchema['~standard'] },
  response: { '~standard': UpdateXssMatchSetResponseSchema['~standard'] },
})
