import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AssociateWebACLResponseSchema = z.object({})

export type AssociateWebACLResponse = z.infer<typeof AssociateWebACLResponseSchema>

export const ResourceIdSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(128)

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const ResourceArnSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(1224)

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const AssociateWebACLRequestSchema = z.object({
  WebACLId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'A unique identifier (ID) for the web ACL. ' }),
  ),
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN (Amazon Resource Name) of the resource to be protected, either an application load balancer or Amazon API Gateway stage. </p> <p>The ARN should be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:aws:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Amazon API Gateway stage: <code>arn:aws:apigateway:<i>region</i>::/restapis/<i>api-id</i>/stages/<i>stage-name</i> </code> </p> </li> </ul>',
      }),
  ),
})

export type AssociateWebACLRequest = z.infer<typeof AssociateWebACLRequestSchema>

export const WAFInternalErrorExceptionSchema = z.any()

export type WAFInternalErrorException = z.infer<typeof WAFInternalErrorExceptionSchema>

export const WAFInvalidAccountExceptionSchema = z.any()

export type WAFInvalidAccountException = z.infer<typeof WAFInvalidAccountExceptionSchema>

export const WAFInvalidParameterExceptionSchema = z.any()

export type WAFInvalidParameterException = z.infer<typeof WAFInvalidParameterExceptionSchema>

export const WAFNonexistentItemExceptionSchema = z.any()

export type WAFNonexistentItemException = z.infer<typeof WAFNonexistentItemExceptionSchema>

export const WAFUnavailableEntityExceptionSchema = z.any()

export type WAFUnavailableEntityException = z.infer<typeof WAFUnavailableEntityExceptionSchema>

export const ResourceNameSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(128)

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const MatchFieldTypeSchema = z.enum([
  'URI',
  'QUERY_STRING',
  'HEADER',
  'METHOD',
  'BODY',
  'SINGLE_QUERY_ARG',
  'ALL_QUERY_ARGS',
])

export type MatchFieldType = z.infer<typeof MatchFieldTypeSchema>

export const MatchFieldDataSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(128)

export type MatchFieldData = z.infer<typeof MatchFieldDataSchema>

export const FieldToMatchSchema = z
  .object({
    Type: z.intersection(
      MatchFieldTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The part of the web request that you want AWS WAF to search for a specified string. Parts of a request that you can search include the following:</p> <ul> <li> <p> <code>HEADER</code>: A specified request header, for example, the value of the <code>User-Agent</code> or <code>Referer</code> header. If you choose <code>HEADER</code> for the type, specify the name of the header in <code>Data</code>.</p> </li> <li> <p> <code>METHOD</code>: The HTTP method, which indicated the type of operation that the request is asking the origin to perform. Amazon CloudFront supports the following methods: <code>DELETE</code>, <code>GET</code>, <code>HEAD</code>, <code>OPTIONS</code>, <code>PATCH</code>, <code>POST</code>, and <code>PUT</code>.</p> </li> <li> <p> <code>QUERY_STRING</code>: A query string, which is the part of a URL that appears after a <code>?</code> character, if any.</p> </li> <li> <p> <code>URI</code>: The part of a web request that identifies a resource, for example, <code>/images/daily-ad.jpg</code>.</p> </li> <li> <p> <code>BODY</code>: The part of a request that contains any additional data that you want to send to your web server as the HTTP request body, such as data from a form. The request body immediately follows the request headers. Note that only the first <code>8192</code> bytes of the request body are forwarded to AWS WAF for inspection. To allow or block requests based on the length of the body, you can create a size constraint set. For more information, see <a>CreateSizeConstraintSet</a>. </p> </li> <li> <p> <code>SINGLE_QUERY_ARG</code>: The parameter in the query string that you will inspect, such as <i>UserName</i> or <i>SalesRegion</i>. The maximum length for <code>SINGLE_QUERY_ARG</code> is 30 characters.</p> </li> <li> <p> <code>ALL_QUERY_ARGS</code>: Similar to <code>SINGLE_QUERY_ARG</code>, but rather than inspecting a single parameter, AWS WAF will inspect all parameters within the query for the value or regex pattern that you specify in <code>TargetString</code>.</p> </li> </ul>',
        }),
    ),
    Data: z
      .intersection(
        MatchFieldDataSchema,
        z
          .any()
          .meta({
            description:
              '<p>When the value of <code>Type</code> is <code>HEADER</code>, enter the name of the header that you want AWS WAF to search, for example, <code>User-Agent</code> or <code>Referer</code>. The name of the header is not case sensitive.</p> <p>When the value of <code>Type</code> is <code>SINGLE_QUERY_ARG</code>, enter the name of the parameter that you want AWS WAF to search, for example, <code>UserName</code> or <code>SalesRegion</code>. The parameter name is not case sensitive.</p> <p>If the value of <code>Type</code> is any other value, omit <code>Data</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies where in a web request to look for <code>TargetString</code>.</p>',
  })

export type FieldToMatch = z.infer<typeof FieldToMatchSchema>

export const ByteMatchTargetStringSchema = z.string()

export type ByteMatchTargetString = z.infer<typeof ByteMatchTargetStringSchema>

export const TextTransformationSchema = z.enum([
  'NONE',
  'COMPRESS_WHITE_SPACE',
  'HTML_ENTITY_DECODE',
  'LOWERCASE',
  'CMD_LINE',
  'URL_DECODE',
])

export type TextTransformation = z.infer<typeof TextTransformationSchema>

export const PositionalConstraintSchema = z.enum([
  'EXACTLY',
  'STARTS_WITH',
  'ENDS_WITH',
  'CONTAINS',
  'CONTAINS_WORD',
])

export type PositionalConstraint = z.infer<typeof PositionalConstraintSchema>

export const ByteMatchTupleSchema = z
  .object({
    FieldToMatch: z.intersection(
      FieldToMatchSchema,
      z
        .any()
        .meta({
          description:
            'The part of a web request that you want AWS WAF to search, such as a specified header or a query string. For more information, see <a>FieldToMatch</a>.',
        }),
    ),
    TargetString: z.intersection(
      ByteMatchTargetStringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The value that you want AWS WAF to search for. AWS WAF searches for the specified string in the part of web requests that you specified in <code>FieldToMatch</code>. The maximum length of the value is 50 bytes.</p> <p>Valid values depend on the values that you specified for <code>FieldToMatch</code>:</p> <ul> <li> <p> <code>HEADER</code>: The value that you want AWS WAF to search for in the request header that you specified in <a>FieldToMatch</a>, for example, the value of the <code>User-Agent</code> or <code>Referer</code> header.</p> </li> <li> <p> <code>METHOD</code>: The HTTP method, which indicates the type of operation specified in the request. CloudFront supports the following methods: <code>DELETE</code>, <code>GET</code>, <code>HEAD</code>, <code>OPTIONS</code>, <code>PATCH</code>, <code>POST</code>, and <code>PUT</code>.</p> </li> <li> <p> <code>QUERY_STRING</code>: The value that you want AWS WAF to search for in the query string, which is the part of a URL that appears after a <code>?</code> character.</p> </li> <li> <p> <code>URI</code>: The value that you want AWS WAF to search for in the part of a URL that identifies a resource, for example, <code>/images/daily-ad.jpg</code>.</p> </li> <li> <p> <code>BODY</code>: The part of a request that contains any additional data that you want to send to your web server as the HTTP request body, such as data from a form. The request body immediately follows the request headers. Note that only the first <code>8192</code> bytes of the request body are forwarded to AWS WAF for inspection. To allow or block requests based on the length of the body, you can create a size constraint set. For more information, see <a>CreateSizeConstraintSet</a>. </p> </li> <li> <p> <code>SINGLE_QUERY_ARG</code>: The parameter in the query string that you will inspect, such as <i>UserName</i> or <i>SalesRegion</i>. The maximum length for <code>SINGLE_QUERY_ARG</code> is 30 characters.</p> </li> <li> <p> <code>ALL_QUERY_ARGS</code>: Similar to <code>SINGLE_QUERY_ARG</code>, but instead of inspecting a single parameter, AWS WAF inspects all parameters within the query string for the value or regex pattern that you specify in <code>TargetString</code>.</p> </li> </ul> <p>If <code>TargetString</code> includes alphabetic characters A-Z and a-z, note that the value is case sensitive.</p> <p> <b>If you're using the AWS WAF API</b> </p> <p>Specify a base64-encoded version of the value. The maximum length of the value before you base64-encode it is 50 bytes.</p> <p>For example, suppose the value of <code>Type</code> is <code>HEADER</code> and the value of <code>Data</code> is <code>User-Agent</code>. If you want to search the <code>User-Agent</code> header for the value <code>BadBot</code>, you base64-encode <code>BadBot</code> using MIME base64-encoding and include the resulting value, <code>QmFkQm90</code>, in the value of <code>TargetString</code>.</p> <p> <b>If you're using the AWS CLI or one of the AWS SDKs</b> </p> <p>The value that you want AWS WAF to search for. The SDK automatically base64 encodes the value.</p>",
        }),
    ),
    TextTransformation: z.intersection(
      TextTransformationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass AWS WAF. If you specify a transformation, AWS WAF performs the transformation on <code>FieldToMatch</code> before inspecting it for a match.</p> <p>You can only specify a single type of TextTransformation.</p> <p> <b>CMD_LINE</b> </p> <p>When you\'re concerned that attackers are injecting an operating system command line command and using unusual formatting to disguise some or all of the command, use this option to perform the following transformations:</p> <ul> <li> <p>Delete the following characters: \\ " \' ^</p> </li> <li> <p>Delete spaces before the following characters: / (</p> </li> <li> <p>Replace the following characters with a space: , ;</p> </li> <li> <p>Replace multiple spaces with one space</p> </li> <li> <p>Convert uppercase letters (A-Z) to lowercase (a-z)</p> </li> </ul> <p> <b>COMPRESS_WHITE_SPACE</b> </p> <p>Use this option to replace the following characters with a space character (decimal 32):</p> <ul> <li> <p>\\f, formfeed, decimal 12</p> </li> <li> <p>\\t, tab, decimal 9</p> </li> <li> <p>\\n, newline, decimal 10</p> </li> <li> <p>\\r, carriage return, decimal 13</p> </li> <li> <p>\\v, vertical tab, decimal 11</p> </li> <li> <p>non-breaking space, decimal 160</p> </li> </ul> <p> <code>COMPRESS_WHITE_SPACE</code> also replaces multiple spaces with one space.</p> <p> <b>HTML_ENTITY_DECODE</b> </p> <p>Use this option to replace HTML-encoded characters with unencoded characters. <code>HTML_ENTITY_DECODE</code> performs the following operations:</p> <ul> <li> <p>Replaces <code>(ampersand)quot;</code> with <code>"</code> </p> </li> <li> <p>Replaces <code>(ampersand)nbsp;</code> with a non-breaking space, decimal 160</p> </li> <li> <p>Replaces <code>(ampersand)lt;</code> with a "less than" symbol</p> </li> <li> <p>Replaces <code>(ampersand)gt;</code> with <code>&gt;</code> </p> </li> <li> <p>Replaces characters that are represented in hexadecimal format, <code>(ampersand)#xhhhh;</code>, with the corresponding characters</p> </li> <li> <p>Replaces characters that are represented in decimal format, <code>(ampersand)#nnnn;</code>, with the corresponding characters</p> </li> </ul> <p> <b>LOWERCASE</b> </p> <p>Use this option to convert uppercase letters (A-Z) to lowercase (a-z).</p> <p> <b>URL_DECODE</b> </p> <p>Use this option to decode a URL-encoded value.</p> <p> <b>NONE</b> </p> <p>Specify <code>NONE</code> if you don\'t want to perform any text transformations.</p>',
        }),
    ),
    PositionalConstraint: z.intersection(
      PositionalConstraintSchema,
      z
        .any()
        .meta({
          description:
            "<p>Within the portion of a web request that you want to search (for example, in the query string, if any), specify where you want AWS WAF to search. Valid values include the following:</p> <p> <b>CONTAINS</b> </p> <p>The specified part of the web request must include the value of <code>TargetString</code>, but the location doesn't matter.</p> <p> <b>CONTAINS_WORD</b> </p> <p>The specified part of the web request must include the value of <code>TargetString</code>, and <code>TargetString</code> must contain only alphanumeric characters or underscore (A-Z, a-z, 0-9, or _). In addition, <code>TargetString</code> must be a word, which means one of the following:</p> <ul> <li> <p> <code>TargetString</code> exactly matches the value of the specified part of the web request, such as the value of a header.</p> </li> <li> <p> <code>TargetString</code> is at the beginning of the specified part of the web request and is followed by a character other than an alphanumeric character or underscore (_), for example, <code>BadBot;</code>.</p> </li> <li> <p> <code>TargetString</code> is at the end of the specified part of the web request and is preceded by a character other than an alphanumeric character or underscore (_), for example, <code>;BadBot</code>.</p> </li> <li> <p> <code>TargetString</code> is in the middle of the specified part of the web request and is preceded and followed by characters other than alphanumeric characters or underscore (_), for example, <code>-BadBot;</code>.</p> </li> </ul> <p> <b>EXACTLY</b> </p> <p>The value of the specified part of the web request must exactly match the value of <code>TargetString</code>.</p> <p> <b>STARTS_WITH</b> </p> <p>The value of <code>TargetString</code> must appear at the beginning of the specified part of the web request.</p> <p> <b>ENDS_WITH</b> </p> <p>The value of <code>TargetString</code> must appear at the end of the specified part of the web request.</p>",
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The bytes (typically a string that corresponds with ASCII characters) that you want AWS WAF to search for in web requests, the location in requests that you want AWS WAF to search, and other settings.</p>',
  })

export type ByteMatchTuple = z.infer<typeof ByteMatchTupleSchema>

export const ByteMatchTuplesSchema = z.array(ByteMatchTupleSchema)

export type ByteMatchTuples = z.infer<typeof ByteMatchTuplesSchema>

export const ByteMatchSetSchema = z
  .object({
    ByteMatchSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The <code>ByteMatchSetId</code> for a <code>ByteMatchSet</code>. You use <code>ByteMatchSetId</code> to get information about a <code>ByteMatchSet</code> (see <a>GetByteMatchSet</a>), update a <code>ByteMatchSet</code> (see <a>UpdateByteMatchSet</a>), insert a <code>ByteMatchSet</code> into a <code>Rule</code> or delete one from a <code>Rule</code> (see <a>UpdateRule</a>), and delete a <code>ByteMatchSet</code> from AWS WAF (see <a>DeleteByteMatchSet</a>).</p> <p> <code>ByteMatchSetId</code> is returned by <a>CreateByteMatchSet</a> and by <a>ListByteMatchSets</a>.</p>',
        }),
    ),
    Name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              "A friendly name or description of the <a>ByteMatchSet</a>. You can't change <code>Name</code> after you create a <code>ByteMatchSet</code>.",
          }),
      )
      .exactOptional(),
    ByteMatchTuples: z.intersection(
      ByteMatchTuplesSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the bytes (typically a string that corresponds with ASCII characters) that you want AWS WAF to search for in web requests, the location in requests that you want AWS WAF to search, and other settings.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>In a <a>GetByteMatchSet</a> request, <code>ByteMatchSet</code> is a complex type that contains the <code>ByteMatchSetId</code> and <code>Name</code> of a <code>ByteMatchSet</code>, and the values that you specified when you updated the <code>ByteMatchSet</code>. </p> <p>A complex type that contains <code>ByteMatchTuple</code> objects, which specify the parts of web requests that you want AWS WAF to inspect and the values that you want AWS WAF to search for. If a <code>ByteMatchSet</code> contains more than one <code>ByteMatchTuple</code> object, a request needs to match the settings in only one <code>ByteMatchTuple</code> to be considered a match.</p>',
  })

export type ByteMatchSet = z.infer<typeof ByteMatchSetSchema>

export const ChangeTokenSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(128)

export type ChangeToken = z.infer<typeof ChangeTokenSchema>

export const CreateByteMatchSetResponseSchema = z.object({
  ByteMatchSet: z
    .intersection(
      ByteMatchSetSchema,
      z
        .any()
        .meta({
          description:
            'A <a>ByteMatchSet</a> that contains no <code>ByteMatchTuple</code> objects.',
        }),
    )
    .exactOptional(),
  ChangeToken: z
    .intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ChangeToken</code> that you used to submit the <code>CreateByteMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
        }),
    )
    .exactOptional(),
})

export type CreateByteMatchSetResponse = z.infer<typeof CreateByteMatchSetResponseSchema>

export const CreateByteMatchSetRequestSchema = z.object({
  Name: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          "A friendly name or description of the <a>ByteMatchSet</a>. You can't change <code>Name</code> after you create a <code>ByteMatchSet</code>.",
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
})

export type CreateByteMatchSetRequest = z.infer<typeof CreateByteMatchSetRequestSchema>

export const WAFDisallowedNameExceptionSchema = z.any()

export type WAFDisallowedNameException = z.infer<typeof WAFDisallowedNameExceptionSchema>

export const WAFStaleDataExceptionSchema = z.any()

export type WAFStaleDataException = z.infer<typeof WAFStaleDataExceptionSchema>

export const WAFLimitsExceededExceptionSchema = z.any()

export type WAFLimitsExceededException = z.infer<typeof WAFLimitsExceededExceptionSchema>

export const GeoMatchConstraintTypeSchema = z.literal('Country')

export type GeoMatchConstraintType = z.infer<typeof GeoMatchConstraintTypeSchema>

export const GeoMatchConstraintValueSchema = z.enum([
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
])

export type GeoMatchConstraintValue = z.infer<typeof GeoMatchConstraintValueSchema>

export const GeoMatchConstraintSchema = z
  .object({
    Type: z.intersection(
      GeoMatchConstraintTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of geographical area you want AWS WAF to search for. Currently <code>Country</code> is the only valid value.',
        }),
    ),
    Value: z.intersection(
      GeoMatchConstraintValueSchema,
      z.any().meta({ description: 'The country that you want AWS WAF to search for.' }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The country from which web requests originate that you want AWS WAF to search for.</p>',
  })

export type GeoMatchConstraint = z.infer<typeof GeoMatchConstraintSchema>

export const GeoMatchConstraintsSchema = z.array(GeoMatchConstraintSchema)

export type GeoMatchConstraints = z.infer<typeof GeoMatchConstraintsSchema>

export const GeoMatchSetSchema = z
  .object({
    GeoMatchSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The <code>GeoMatchSetId</code> for an <code>GeoMatchSet</code>. You use <code>GeoMatchSetId</code> to get information about a <code>GeoMatchSet</code> (see <a>GeoMatchSet</a>), update a <code>GeoMatchSet</code> (see <a>UpdateGeoMatchSet</a>), insert a <code>GeoMatchSet</code> into a <code>Rule</code> or delete one from a <code>Rule</code> (see <a>UpdateRule</a>), and delete a <code>GeoMatchSet</code> from AWS WAF (see <a>DeleteGeoMatchSet</a>).</p> <p> <code>GeoMatchSetId</code> is returned by <a>CreateGeoMatchSet</a> and by <a>ListGeoMatchSets</a>.</p>',
        }),
    ),
    Name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              "A friendly name or description of the <a>GeoMatchSet</a>. You can't change the name of an <code>GeoMatchSet</code> after you create it.",
          }),
      )
      .exactOptional(),
    GeoMatchConstraints: z.intersection(
      GeoMatchConstraintsSchema,
      z
        .any()
        .meta({
          description:
            'An array of <a>GeoMatchConstraint</a> objects, which contain the country that you want AWS WAF to search for.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains one or more countries that AWS WAF will search for.</p>',
  })

export type GeoMatchSet = z.infer<typeof GeoMatchSetSchema>

export const CreateGeoMatchSetResponseSchema = z.object({
  GeoMatchSet: z
    .intersection(
      GeoMatchSetSchema,
      z
        .any()
        .meta({
          description:
            'The <a>GeoMatchSet</a> returned in the <code>CreateGeoMatchSet</code> response. The <code>GeoMatchSet</code> contains no <code>GeoMatchConstraints</code>.',
        }),
    )
    .exactOptional(),
  ChangeToken: z
    .intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ChangeToken</code> that you used to submit the <code>CreateGeoMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
        }),
    )
    .exactOptional(),
})

export type CreateGeoMatchSetResponse = z.infer<typeof CreateGeoMatchSetResponseSchema>

export const CreateGeoMatchSetRequestSchema = z.object({
  Name: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          "A friendly name or description of the <a>GeoMatchSet</a>. You can't change <code>Name</code> after you create the <code>GeoMatchSet</code>.",
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
})

export type CreateGeoMatchSetRequest = z.infer<typeof CreateGeoMatchSetRequestSchema>

export const IPSetDescriptorTypeSchema = z.enum(['IPV4', 'IPV6'])

export type IPSetDescriptorType = z.infer<typeof IPSetDescriptorTypeSchema>

export const IPSetDescriptorValueSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(50)

export type IPSetDescriptorValue = z.infer<typeof IPSetDescriptorValueSchema>

export const IPSetDescriptorSchema = z
  .object({
    Type: z.intersection(
      IPSetDescriptorTypeSchema,
      z.any().meta({ description: 'Specify <code>IPV4</code> or <code>IPV6</code>.' }),
    ),
    Value: z.intersection(
      IPSetDescriptorValueSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specify an IPv4 address by using CIDR notation. For example:</p> <ul> <li> <p>To configure AWS WAF to allow, block, or count requests that originated from the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure AWS WAF to allow, block, or count requests that originated from IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p> <p>Specify an IPv6 address by using CIDR notation. For example:</p> <ul> <li> <p>To configure AWS WAF to allow, block, or count requests that originated from the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure AWS WAF to allow, block, or count requests that originated from IP addresses 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the IP address type (<code>IPV4</code> or <code>IPV6</code>) and the IP address range (in CIDR format) that web requests originate from.</p>',
  })

export type IPSetDescriptor = z.infer<typeof IPSetDescriptorSchema>

export const IPSetDescriptorsSchema = z.array(IPSetDescriptorSchema)

export type IPSetDescriptors = z.infer<typeof IPSetDescriptorsSchema>

export const IPSetSchema = z
  .object({
    IPSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The <code>IPSetId</code> for an <code>IPSet</code>. You use <code>IPSetId</code> to get information about an <code>IPSet</code> (see <a>GetIPSet</a>), update an <code>IPSet</code> (see <a>UpdateIPSet</a>), insert an <code>IPSet</code> into a <code>Rule</code> or delete one from a <code>Rule</code> (see <a>UpdateRule</a>), and delete an <code>IPSet</code> from AWS WAF (see <a>DeleteIPSet</a>).</p> <p> <code>IPSetId</code> is returned by <a>CreateIPSet</a> and by <a>ListIPSets</a>.</p>',
        }),
    ),
    Name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              "A friendly name or description of the <a>IPSet</a>. You can't change the name of an <code>IPSet</code> after you create it.",
          }),
      )
      .exactOptional(),
    IPSetDescriptors: z.intersection(
      IPSetDescriptorsSchema,
      z
        .any()
        .meta({
          description:
            'The IP address type (<code>IPV4</code> or <code>IPV6</code>) and the IP address range (in CIDR notation) that web requests originate from. If the <code>WebACL</code> is associated with a CloudFront distribution and the viewer did not use an HTTP proxy or a load balancer to send the request, this is the value of the c-ip field in the CloudFront access logs.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains one or more IP addresses or blocks of IP addresses specified in Classless Inter-Domain Routing (CIDR) notation. AWS WAF supports IPv4 address ranges: /8 and any range between /16 through /32. AWS WAF supports IPv6 address ranges: /24, /32, /48, /56, /64, and /128.</p> <p>To specify an individual IP address, you specify the four-part IP address followed by a <code>/32</code>, for example, 192.0.2.0/32. To block a range of IP addresses, you can specify /8 or any range between /16 through /32 (for IPv4) or /24, /32, /48, /56, /64, or /128 (for IPv6). For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>. </p>',
  })

export type IPSet = z.infer<typeof IPSetSchema>

export const CreateIPSetResponseSchema = z
  .object({
    IPSet: z
      .intersection(
        IPSetSchema,
        z
          .any()
          .meta({
            description: 'The <a>IPSet</a> returned in the <code>CreateIPSet</code> response.',
          }),
      )
      .exactOptional(),
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used to submit the <code>CreateIPSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f',
        IPSet: {
          IPSetDescriptors: [{ Type: 'IPV4', Value: '192.0.2.44/32' }],
          IPSetId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
          Name: 'MyIPSetFriendlyName',
        },
      },
    ],
  })

export type CreateIPSetResponse = z.infer<typeof CreateIPSetResponseSchema>

export const CreateIPSetRequestSchema = z.object({
  Name: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          "A friendly name or description of the <a>IPSet</a>. You can't change <code>Name</code> after you create the <code>IPSet</code>.",
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
})

export type CreateIPSetRequest = z.infer<typeof CreateIPSetRequestSchema>

export const MetricNameSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(128)

export type MetricName = z.infer<typeof MetricNameSchema>

export const NegatedSchema = z.boolean()

export type Negated = z.infer<typeof NegatedSchema>

export const PredicateTypeSchema = z.enum([
  'IPMatch',
  'ByteMatch',
  'SqlInjectionMatch',
  'GeoMatch',
  'SizeConstraint',
  'XssMatch',
  'RegexMatch',
])

export type PredicateType = z.infer<typeof PredicateTypeSchema>

export const PredicateSchema = z
  .object({
    Negated: z.intersection(
      NegatedSchema,
      z
        .any()
        .meta({
          description:
            '<p>Set <code>Negated</code> to <code>False</code> if you want AWS WAF to allow, block, or count requests based on the settings in the specified <a>ByteMatchSet</a>, <a>IPSet</a>, <a>SqlInjectionMatchSet</a>, <a>XssMatchSet</a>, <a>RegexMatchSet</a>, <a>GeoMatchSet</a>, or <a>SizeConstraintSet</a>. For example, if an <code>IPSet</code> includes the IP address <code>192.0.2.44</code>, AWS WAF will allow or block requests based on that IP address.</p> <p>Set <code>Negated</code> to <code>True</code> if you want AWS WAF to allow or block a request based on the negation of the settings in the <a>ByteMatchSet</a>, <a>IPSet</a>, <a>SqlInjectionMatchSet</a>, <a>XssMatchSet</a>, <a>RegexMatchSet</a>, <a>GeoMatchSet</a>, or <a>SizeConstraintSet</a>. For example, if an <code>IPSet</code> includes the IP address <code>192.0.2.44</code>, AWS WAF will allow, block, or count requests based on all IP addresses <i>except</i> <code>192.0.2.44</code>.</p>',
        }),
    ),
    Type: z.intersection(
      PredicateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of predicate in a <code>Rule</code>, such as <code>ByteMatch</code> or <code>IPSet</code>.',
        }),
    ),
    DataId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for a predicate in a <code>Rule</code>, such as <code>ByteMatchSetId</code> or <code>IPSetId</code>. The ID is returned by the corresponding <code>Create</code> or <code>List</code> command.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the <a>ByteMatchSet</a>, <a>IPSet</a>, <a>SqlInjectionMatchSet</a>, <a>XssMatchSet</a>, <a>RegexMatchSet</a>, <a>GeoMatchSet</a>, and <a>SizeConstraintSet</a> objects that you want to add to a <code>Rule</code> and, for each object, indicates whether you want to negate the settings, for example, requests that do NOT originate from the IP address 192.0.2.44. </p>',
  })

export type Predicate = z.infer<typeof PredicateSchema>

export const PredicatesSchema = z.array(PredicateSchema)

export type Predicates = z.infer<typeof PredicatesSchema>

export const RateKeySchema = z.literal('IP')

export type RateKey = z.infer<typeof RateKeySchema>

export const RateLimitSchema = z.int().min(100).max(2000000000)

export type RateLimit = z.infer<typeof RateLimitSchema>

export const RateBasedRuleSchema = z
  .object({
    RuleId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for a <code>RateBasedRule</code>. You use <code>RuleId</code> to get more information about a <code>RateBasedRule</code> (see <a>GetRateBasedRule</a>), update a <code>RateBasedRule</code> (see <a>UpdateRateBasedRule</a>), insert a <code>RateBasedRule</code> into a <code>WebACL</code> or delete one from a <code>WebACL</code> (see <a>UpdateWebACL</a>), or delete a <code>RateBasedRule</code> from AWS WAF (see <a>DeleteRateBasedRule</a>).',
        }),
    ),
    Name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              "A friendly name or description for a <code>RateBasedRule</code>. You can't change the name of a <code>RateBasedRule</code> after you create it.",
          }),
      )
      .exactOptional(),
    MetricName: z
      .intersection(
        MetricNameSchema,
        z
          .any()
          .meta({
            description:
              'A friendly name or description for the metrics for a <code>RateBasedRule</code>. The name can contain only alphanumeric characters (A-Z, a-z, 0-9), with maximum length 128 and minimum length one. It can\'t contain whitespace or metric names reserved for AWS WAF, including "All" and "Default_Action." You can\'t change the name of the metric after you create the <code>RateBasedRule</code>.',
          }),
      )
      .exactOptional(),
    MatchPredicates: z.intersection(
      PredicatesSchema,
      z
        .any()
        .meta({
          description:
            'The <code>Predicates</code> object contains one <code>Predicate</code> element for each <a>ByteMatchSet</a>, <a>IPSet</a>, or <a>SqlInjectionMatchSet</a> object that you want to include in a <code>RateBasedRule</code>.',
        }),
    ),
    RateKey: z.intersection(
      RateKeySchema,
      z
        .any()
        .meta({
          description:
            'The field that AWS WAF uses to determine if requests are likely arriving from single source and thus subject to rate monitoring. The only valid value for <code>RateKey</code> is <code>IP</code>. <code>IP</code> indicates that requests arriving from the same IP address are subject to the <code>RateLimit</code> that is specified in the <code>RateBasedRule</code>.',
        }),
    ),
    RateLimit: z.intersection(
      RateLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of requests, which have an identical value in the field specified by the <code>RateKey</code>, allowed in a five-minute period. If the number of requests exceeds the <code>RateLimit</code> and the other predicates specified in the rule are also met, AWS WAF triggers the action that is specified for this rule.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A <code>RateBasedRule</code> is identical to a regular <a>Rule</a>, with one addition: a <code>RateBasedRule</code> counts the number of requests that arrive from a specified IP address every five minutes. For example, based on recent requests that you\'ve seen from an attacker, you might create a <code>RateBasedRule</code> that includes the following conditions: </p> <ul> <li> <p>The requests come from 192.0.2.44.</p> </li> <li> <p>They contain the value <code>BadBot</code> in the <code>User-Agent</code> header.</p> </li> </ul> <p>In the rule, you also define the rate limit as 1,000.</p> <p>Requests that meet both of these conditions and exceed 1,000 requests every five minutes trigger the rule\'s action (block or count), which is defined in the web ACL.</p>',
  })

export type RateBasedRule = z.infer<typeof RateBasedRuleSchema>

export const CreateRateBasedRuleResponseSchema = z.object({
  Rule: z
    .intersection(
      RateBasedRuleSchema,
      z
        .any()
        .meta({
          description:
            'The <a>RateBasedRule</a> that is returned in the <code>CreateRateBasedRule</code> response.',
        }),
    )
    .exactOptional(),
  ChangeToken: z
    .intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ChangeToken</code> that you used to submit the <code>CreateRateBasedRule</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
        }),
    )
    .exactOptional(),
})

export type CreateRateBasedRuleResponse = z.infer<typeof CreateRateBasedRuleResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().regex(/.*/).min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: '<p/>' })),
    Value: z.intersection(TagValueSchema, z.any().meta({ description: '<p/>' })),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A tag associated with an AWS resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each AWS resource, up to 50 tags for a resource.</p> <p>Tagging is only available through the API, SDKs, and CLI. You can\'t manage or view tags through the AWS WAF Classic console. You can tag the AWS resources that you manage through AWS WAF Classic: web ACLs, rule groups, and rules. </p>',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(1)

export type TagList = z.infer<typeof TagListSchema>

export const CreateRateBasedRuleRequestSchema = z.object({
  Name: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          "A friendly name or description of the <a>RateBasedRule</a>. You can't change the name of a <code>RateBasedRule</code> after you create it.",
      }),
  ),
  MetricName: z.intersection(
    MetricNameSchema,
    z
      .any()
      .meta({
        description:
          'A friendly name or description for the metrics for this <code>RateBasedRule</code>. The name can contain only alphanumeric characters (A-Z, a-z, 0-9), with maximum length 128 and minimum length one. It can\'t contain whitespace or metric names reserved for AWS WAF, including "All" and "Default_Action." You can\'t change the name of the metric after you create the <code>RateBasedRule</code>.',
      }),
  ),
  RateKey: z.intersection(
    RateKeySchema,
    z
      .any()
      .meta({
        description:
          'The field that AWS WAF uses to determine if requests are likely arriving from a single source and thus subject to rate monitoring. The only valid value for <code>RateKey</code> is <code>IP</code>. <code>IP</code> indicates that requests that arrive from the same IP address are subject to the <code>RateLimit</code> that is specified in the <code>RateBasedRule</code>.',
      }),
  ),
  RateLimit: z.intersection(
    RateLimitSchema,
    z
      .any()
      .meta({
        description:
          'The maximum number of requests, which have an identical value in the field that is specified by <code>RateKey</code>, allowed in a five-minute period. If the number of requests exceeds the <code>RateLimit</code> and the other predicates specified in the rule are also met, AWS WAF triggers the action that is specified for this rule.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description:
          'The <code>ChangeToken</code> that you used to submit the <code>CreateRateBasedRule</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
      }),
  ),
  Tags: z.intersection(TagListSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
})

export type CreateRateBasedRuleRequest = z.infer<typeof CreateRateBasedRuleRequestSchema>

export const WAFTagOperationExceptionSchema = z.any()

export type WAFTagOperationException = z.infer<typeof WAFTagOperationExceptionSchema>

export const WAFTagOperationInternalErrorExceptionSchema = z.any()

export type WAFTagOperationInternalErrorException = z.infer<
  typeof WAFTagOperationInternalErrorExceptionSchema
>

export const WAFBadRequestExceptionSchema = z.any()

export type WAFBadRequestException = z.infer<typeof WAFBadRequestExceptionSchema>

export const RegexMatchTupleSchema = z
  .object({
    FieldToMatch: z.intersection(
      FieldToMatchSchema,
      z
        .any()
        .meta({
          description:
            'Specifies where in a web request to look for the <code>RegexPatternSet</code>.',
        }),
    ),
    TextTransformation: z.intersection(
      TextTransformationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass AWS WAF. If you specify a transformation, AWS WAF performs the transformation on <code>RegexPatternSet</code> before inspecting a request for a match.</p> <p>You can only specify a single type of TextTransformation.</p> <p> <b>CMD_LINE</b> </p> <p>When you\'re concerned that attackers are injecting an operating system commandline command and using unusual formatting to disguise some or all of the command, use this option to perform the following transformations:</p> <ul> <li> <p>Delete the following characters: \\ " \' ^</p> </li> <li> <p>Delete spaces before the following characters: / (</p> </li> <li> <p>Replace the following characters with a space: , ;</p> </li> <li> <p>Replace multiple spaces with one space</p> </li> <li> <p>Convert uppercase letters (A-Z) to lowercase (a-z)</p> </li> </ul> <p> <b>COMPRESS_WHITE_SPACE</b> </p> <p>Use this option to replace the following characters with a space character (decimal 32):</p> <ul> <li> <p>\\f, formfeed, decimal 12</p> </li> <li> <p>\\t, tab, decimal 9</p> </li> <li> <p>\\n, newline, decimal 10</p> </li> <li> <p>\\r, carriage return, decimal 13</p> </li> <li> <p>\\v, vertical tab, decimal 11</p> </li> <li> <p>non-breaking space, decimal 160</p> </li> </ul> <p> <code>COMPRESS_WHITE_SPACE</code> also replaces multiple spaces with one space.</p> <p> <b>HTML_ENTITY_DECODE</b> </p> <p>Use this option to replace HTML-encoded characters with unencoded characters. <code>HTML_ENTITY_DECODE</code> performs the following operations:</p> <ul> <li> <p>Replaces <code>(ampersand)quot;</code> with <code>"</code> </p> </li> <li> <p>Replaces <code>(ampersand)nbsp;</code> with a non-breaking space, decimal 160</p> </li> <li> <p>Replaces <code>(ampersand)lt;</code> with a "less than" symbol</p> </li> <li> <p>Replaces <code>(ampersand)gt;</code> with <code>&gt;</code> </p> </li> <li> <p>Replaces characters that are represented in hexadecimal format, <code>(ampersand)#xhhhh;</code>, with the corresponding characters</p> </li> <li> <p>Replaces characters that are represented in decimal format, <code>(ampersand)#nnnn;</code>, with the corresponding characters</p> </li> </ul> <p> <b>LOWERCASE</b> </p> <p>Use this option to convert uppercase letters (A-Z) to lowercase (a-z).</p> <p> <b>URL_DECODE</b> </p> <p>Use this option to decode a URL-encoded value.</p> <p> <b>NONE</b> </p> <p>Specify <code>NONE</code> if you don\'t want to perform any text transformations.</p>',
        }),
    ),
    RegexPatternSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The <code>RegexPatternSetId</code> for a <code>RegexPatternSet</code>. You use <code>RegexPatternSetId</code> to get information about a <code>RegexPatternSet</code> (see <a>GetRegexPatternSet</a>), update a <code>RegexPatternSet</code> (see <a>UpdateRegexPatternSet</a>), insert a <code>RegexPatternSet</code> into a <code>RegexMatchSet</code> or delete one from a <code>RegexMatchSet</code> (see <a>UpdateRegexMatchSet</a>), and delete an <code>RegexPatternSet</code> from AWS WAF (see <a>DeleteRegexPatternSet</a>).</p> <p> <code>RegexPatternSetId</code> is returned by <a>CreateRegexPatternSet</a> and by <a>ListRegexPatternSets</a>.</p>',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The regular expression pattern that you want AWS WAF to search for in web requests, the location in requests that you want AWS WAF to search, and other settings. Each <code>RegexMatchTuple</code> object contains: </p> <ul> <li> <p>The part of a web request that you want AWS WAF to inspect, such as a query string or the value of the <code>User-Agent</code> header. </p> </li> <li> <p>The identifier of the pattern (a regular expression) that you want AWS WAF to look for. For more information, see <a>RegexPatternSet</a>. </p> </li> <li> <p>Whether to perform any conversions on the request, such as converting it to lowercase, before inspecting it for the specified string.</p> </li> </ul>',
  })

export type RegexMatchTuple = z.infer<typeof RegexMatchTupleSchema>

export const RegexMatchTuplesSchema = z.array(RegexMatchTupleSchema)

export type RegexMatchTuples = z.infer<typeof RegexMatchTuplesSchema>

export const RegexMatchSetSchema = z
  .object({
    RegexMatchSetId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The <code>RegexMatchSetId</code> for a <code>RegexMatchSet</code>. You use <code>RegexMatchSetId</code> to get information about a <code>RegexMatchSet</code> (see <a>GetRegexMatchSet</a>), update a <code>RegexMatchSet</code> (see <a>UpdateRegexMatchSet</a>), insert a <code>RegexMatchSet</code> into a <code>Rule</code> or delete one from a <code>Rule</code> (see <a>UpdateRule</a>), and delete a <code>RegexMatchSet</code> from AWS WAF (see <a>DeleteRegexMatchSet</a>).</p> <p> <code>RegexMatchSetId</code> is returned by <a>CreateRegexMatchSet</a> and by <a>ListRegexMatchSets</a>.</p>',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              "A friendly name or description of the <a>RegexMatchSet</a>. You can't change <code>Name</code> after you create a <code>RegexMatchSet</code>.",
          }),
      )
      .exactOptional(),
    RegexMatchTuples: z
      .intersection(
        RegexMatchTuplesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Contains an array of <a>RegexMatchTuple</a> objects. Each <code>RegexMatchTuple</code> object contains: </p> <ul> <li> <p>The part of a web request that you want AWS WAF to inspect, such as a query string or the value of the <code>User-Agent</code> header. </p> </li> <li> <p>The identifier of the pattern (a regular expression) that you want AWS WAF to look for. For more information, see <a>RegexPatternSet</a>.</p> </li> <li> <p>Whether to perform any conversions on the request, such as converting it to lowercase, before inspecting it for the specified string.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>In a <a>GetRegexMatchSet</a> request, <code>RegexMatchSet</code> is a complex type that contains the <code>RegexMatchSetId</code> and <code>Name</code> of a <code>RegexMatchSet</code>, and the values that you specified when you updated the <code>RegexMatchSet</code>.</p> <p> The values are contained in a <code>RegexMatchTuple</code> object, which specify the parts of web requests that you want AWS WAF to inspect and the values that you want AWS WAF to search for. If a <code>RegexMatchSet</code> contains more than one <code>RegexMatchTuple</code> object, a request needs to match the settings in only one <code>ByteMatchTuple</code> to be considered a match.</p>',
  })

export type RegexMatchSet = z.infer<typeof RegexMatchSetSchema>

export const CreateRegexMatchSetResponseSchema = z.object({
  RegexMatchSet: z
    .intersection(
      RegexMatchSetSchema,
      z
        .any()
        .meta({
          description:
            'A <a>RegexMatchSet</a> that contains no <code>RegexMatchTuple</code> objects.',
        }),
    )
    .exactOptional(),
  ChangeToken: z
    .intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ChangeToken</code> that you used to submit the <code>CreateRegexMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
        }),
    )
    .exactOptional(),
})

export type CreateRegexMatchSetResponse = z.infer<typeof CreateRegexMatchSetResponseSchema>

export const CreateRegexMatchSetRequestSchema = z.object({
  Name: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          "A friendly name or description of the <a>RegexMatchSet</a>. You can't change <code>Name</code> after you create a <code>RegexMatchSet</code>.",
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
})

export type CreateRegexMatchSetRequest = z.infer<typeof CreateRegexMatchSetRequestSchema>

export const RegexPatternStringSchema = z.string().regex(/.*/).min(1).max(512)

export type RegexPatternString = z.infer<typeof RegexPatternStringSchema>

export const RegexPatternStringsSchema = z.array(RegexPatternStringSchema).max(10)

export type RegexPatternStrings = z.infer<typeof RegexPatternStringsSchema>

export const RegexPatternSetSchema = z
  .object({
    RegexPatternSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier for the <code>RegexPatternSet</code>. You use <code>RegexPatternSetId</code> to get information about a <code>RegexPatternSet</code>, update a <code>RegexPatternSet</code>, remove a <code>RegexPatternSet</code> from a <code>RegexMatchSet</code>, and delete a <code>RegexPatternSet</code> from AWS WAF.</p> <p> <code>RegexMatchSetId</code> is returned by <a>CreateRegexPatternSet</a> and by <a>ListRegexPatternSets</a>.</p>',
        }),
    ),
    Name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              "A friendly name or description of the <a>RegexPatternSet</a>. You can't change <code>Name</code> after you create a <code>RegexPatternSet</code>.",
          }),
      )
      .exactOptional(),
    RegexPatternStrings: z.intersection(
      RegexPatternStringsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the regular expression (regex) patterns that you want AWS WAF to search for, such as <code>B[a@]dB[o0]t</code>.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The <code>RegexPatternSet</code> specifies the regular expression (regex) pattern that you want AWS WAF to search for, such as <code>B[a@]dB[o0]t</code>. You can then configure AWS WAF to reject those requests.</p>',
  })

export type RegexPatternSet = z.infer<typeof RegexPatternSetSchema>

export const CreateRegexPatternSetResponseSchema = z.object({
  RegexPatternSet: z
    .intersection(
      RegexPatternSetSchema,
      z.any().meta({ description: 'A <a>RegexPatternSet</a> that contains no objects.' }),
    )
    .exactOptional(),
  ChangeToken: z
    .intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ChangeToken</code> that you used to submit the <code>CreateRegexPatternSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
        }),
    )
    .exactOptional(),
})

export type CreateRegexPatternSetResponse = z.infer<typeof CreateRegexPatternSetResponseSchema>

export const CreateRegexPatternSetRequestSchema = z.object({
  Name: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          "A friendly name or description of the <a>RegexPatternSet</a>. You can't change <code>Name</code> after you create a <code>RegexPatternSet</code>.",
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
})

export type CreateRegexPatternSetRequest = z.infer<typeof CreateRegexPatternSetRequestSchema>

export const RuleSchema = z
  .object({
    RuleId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique identifier for a <code>Rule</code>. You use <code>RuleId</code> to get more information about a <code>Rule</code> (see <a>GetRule</a>), update a <code>Rule</code> (see <a>UpdateRule</a>), insert a <code>Rule</code> into a <code>WebACL</code> or delete a one from a <code>WebACL</code> (see <a>UpdateWebACL</a>), or delete a <code>Rule</code> from AWS WAF (see <a>DeleteRule</a>).</p> <p> <code>RuleId</code> is returned by <a>CreateRule</a> and by <a>ListRules</a>.</p>',
        }),
    ),
    Name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              "The friendly name or description for the <code>Rule</code>. You can't change the name of a <code>Rule</code> after you create it.",
          }),
      )
      .exactOptional(),
    MetricName: z
      .intersection(
        MetricNameSchema,
        z
          .any()
          .meta({
            description:
              'A friendly name or description for the metrics for this <code>Rule</code>. The name can contain only alphanumeric characters (A-Z, a-z, 0-9), with maximum length 128 and minimum length one. It can\'t contain whitespace or metric names reserved for AWS WAF, including "All" and "Default_Action." You can\'t change <code>MetricName</code> after you create the <code>Rule</code>.',
          }),
      )
      .exactOptional(),
    Predicates: z.intersection(
      PredicatesSchema,
      z
        .any()
        .meta({
          description:
            'The <code>Predicates</code> object contains one <code>Predicate</code> element for each <a>ByteMatchSet</a>, <a>IPSet</a>, or <a>SqlInjectionMatchSet</a> object that you want to include in a <code>Rule</code>.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A combination of <a>ByteMatchSet</a>, <a>IPSet</a>, and/or <a>SqlInjectionMatchSet</a> objects that identify the web requests that you want to allow, block, or count. For example, you might create a <code>Rule</code> that includes the following predicates:</p> <ul> <li> <p>An <code>IPSet</code> that causes AWS WAF to search for web requests that originate from the IP address <code>192.0.2.44</code> </p> </li> <li> <p>A <code>ByteMatchSet</code> that causes AWS WAF to search for web requests for which the value of the <code>User-Agent</code> header is <code>BadBot</code>.</p> </li> </ul> <p>To match the settings in this <code>Rule</code>, a request must originate from <code>192.0.2.44</code> AND include a <code>User-Agent</code> header for which the value is <code>BadBot</code>.</p>',
  })

export type Rule = z.infer<typeof RuleSchema>

export const CreateRuleResponseSchema = z
  .object({
    Rule: z
      .intersection(
        RuleSchema,
        z
          .any()
          .meta({
            description: 'The <a>Rule</a> returned in the <code>CreateRule</code> response.',
          }),
      )
      .exactOptional(),
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used to submit the <code>CreateRule</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f',
        Rule: {
          MetricName: 'WAFByteHeaderRule',
          Name: 'WAFByteHeaderRule',
          Predicates: [{ DataId: 'MyByteMatchSetID', Negated: false, Type: 'ByteMatch' }],
          RuleId: 'WAFRule-1-Example',
        },
      },
    ],
  })

export type CreateRuleResponse = z.infer<typeof CreateRuleResponseSchema>

export const CreateRuleRequestSchema = z.object({
  Name: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          "A friendly name or description of the <a>Rule</a>. You can't change the name of a <code>Rule</code> after you create it.",
      }),
  ),
  MetricName: z.intersection(
    MetricNameSchema,
    z
      .any()
      .meta({
        description:
          'A friendly name or description for the metrics for this <code>Rule</code>. The name can contain only alphanumeric characters (A-Z, a-z, 0-9), with maximum length 128 and minimum length one. It can\'t contain whitespace or metric names reserved for AWS WAF, including "All" and "Default_Action." You can\'t change the name of the metric after you create the <code>Rule</code>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
  Tags: z.intersection(TagListSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
})

export type CreateRuleRequest = z.infer<typeof CreateRuleRequestSchema>

export const RuleGroupSchema = z
  .object({
    RuleGroupId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique identifier for a <code>RuleGroup</code>. You use <code>RuleGroupId</code> to get more information about a <code>RuleGroup</code> (see <a>GetRuleGroup</a>), update a <code>RuleGroup</code> (see <a>UpdateRuleGroup</a>), insert a <code>RuleGroup</code> into a <code>WebACL</code> or delete a one from a <code>WebACL</code> (see <a>UpdateWebACL</a>), or delete a <code>RuleGroup</code> from AWS WAF (see <a>DeleteRuleGroup</a>).</p> <p> <code>RuleGroupId</code> is returned by <a>CreateRuleGroup</a> and by <a>ListRuleGroups</a>.</p>',
        }),
    ),
    Name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              "The friendly name or description for the <code>RuleGroup</code>. You can't change the name of a <code>RuleGroup</code> after you create it.",
          }),
      )
      .exactOptional(),
    MetricName: z
      .intersection(
        MetricNameSchema,
        z
          .any()
          .meta({
            description:
              'A friendly name or description for the metrics for this <code>RuleGroup</code>. The name can contain only alphanumeric characters (A-Z, a-z, 0-9), with maximum length 128 and minimum length one. It can\'t contain whitespace or metric names reserved for AWS WAF, including "All" and "Default_Action." You can\'t change the name of the metric after you create the <code>RuleGroup</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A collection of predefined rules that you can add to a web ACL.</p> <p>Rule groups are subject to the following limits:</p> <ul> <li> <p>Three rule groups per account. You can request an increase to this limit by contacting customer support.</p> </li> <li> <p>One rule group per web ACL.</p> </li> <li> <p>Ten rules per rule group.</p> </li> </ul>',
  })

export type RuleGroup = z.infer<typeof RuleGroupSchema>

export const CreateRuleGroupResponseSchema = z.object({
  RuleGroup: z
    .intersection(RuleGroupSchema, z.any().meta({ description: 'An empty <a>RuleGroup</a>.' }))
    .exactOptional(),
  ChangeToken: z
    .intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ChangeToken</code> that you used to submit the <code>CreateRuleGroup</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
        }),
    )
    .exactOptional(),
})

export type CreateRuleGroupResponse = z.infer<typeof CreateRuleGroupResponseSchema>

export const CreateRuleGroupRequestSchema = z.object({
  Name: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          "A friendly name or description of the <a>RuleGroup</a>. You can't change <code>Name</code> after you create a <code>RuleGroup</code>.",
      }),
  ),
  MetricName: z.intersection(
    MetricNameSchema,
    z
      .any()
      .meta({
        description:
          'A friendly name or description for the metrics for this <code>RuleGroup</code>. The name can contain only alphanumeric characters (A-Z, a-z, 0-9), with maximum length 128 and minimum length one. It can\'t contain whitespace or metric names reserved for AWS WAF, including "All" and "Default_Action." You can\'t change the name of the metric after you create the <code>RuleGroup</code>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
  Tags: z.intersection(TagListSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
})

export type CreateRuleGroupRequest = z.infer<typeof CreateRuleGroupRequestSchema>

export const ComparisonOperatorSchema = z.enum(['EQ', 'NE', 'LE', 'LT', 'GE', 'GT'])

export type ComparisonOperator = z.infer<typeof ComparisonOperatorSchema>

export const SizeSchema = z.int().min(0).max(21474836480)

export type Size = z.infer<typeof SizeSchema>

export const SizeConstraintSchema = z
  .object({
    FieldToMatch: z.intersection(
      FieldToMatchSchema,
      z
        .any()
        .meta({ description: 'Specifies where in a web request to look for the size constraint.' }),
    ),
    TextTransformation: z.intersection(
      TextTransformationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass AWS WAF. If you specify a transformation, AWS WAF performs the transformation on <code>FieldToMatch</code> before inspecting it for a match.</p> <p>You can only specify a single type of TextTransformation.</p> <p>Note that if you choose <code>BODY</code> for the value of <code>Type</code>, you must choose <code>NONE</code> for <code>TextTransformation</code> because CloudFront forwards only the first 8192 bytes for inspection. </p> <p> <b>NONE</b> </p> <p>Specify <code>NONE</code> if you don\'t want to perform any text transformations.</p> <p> <b>CMD_LINE</b> </p> <p>When you\'re concerned that attackers are injecting an operating system command line command and using unusual formatting to disguise some or all of the command, use this option to perform the following transformations:</p> <ul> <li> <p>Delete the following characters: \\ " \' ^</p> </li> <li> <p>Delete spaces before the following characters: / (</p> </li> <li> <p>Replace the following characters with a space: , ;</p> </li> <li> <p>Replace multiple spaces with one space</p> </li> <li> <p>Convert uppercase letters (A-Z) to lowercase (a-z)</p> </li> </ul> <p> <b>COMPRESS_WHITE_SPACE</b> </p> <p>Use this option to replace the following characters with a space character (decimal 32):</p> <ul> <li> <p>\\f, formfeed, decimal 12</p> </li> <li> <p>\\t, tab, decimal 9</p> </li> <li> <p>\\n, newline, decimal 10</p> </li> <li> <p>\\r, carriage return, decimal 13</p> </li> <li> <p>\\v, vertical tab, decimal 11</p> </li> <li> <p>non-breaking space, decimal 160</p> </li> </ul> <p> <code>COMPRESS_WHITE_SPACE</code> also replaces multiple spaces with one space.</p> <p> <b>HTML_ENTITY_DECODE</b> </p> <p>Use this option to replace HTML-encoded characters with unencoded characters. <code>HTML_ENTITY_DECODE</code> performs the following operations:</p> <ul> <li> <p>Replaces <code>(ampersand)quot;</code> with <code>"</code> </p> </li> <li> <p>Replaces <code>(ampersand)nbsp;</code> with a non-breaking space, decimal 160</p> </li> <li> <p>Replaces <code>(ampersand)lt;</code> with a "less than" symbol</p> </li> <li> <p>Replaces <code>(ampersand)gt;</code> with <code>&gt;</code> </p> </li> <li> <p>Replaces characters that are represented in hexadecimal format, <code>(ampersand)#xhhhh;</code>, with the corresponding characters</p> </li> <li> <p>Replaces characters that are represented in decimal format, <code>(ampersand)#nnnn;</code>, with the corresponding characters</p> </li> </ul> <p> <b>LOWERCASE</b> </p> <p>Use this option to convert uppercase letters (A-Z) to lowercase (a-z).</p> <p> <b>URL_DECODE</b> </p> <p>Use this option to decode a URL-encoded value.</p>',
        }),
    ),
    ComparisonOperator: z.intersection(
      ComparisonOperatorSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of comparison you want AWS WAF to perform. AWS WAF uses this in combination with the provided <code>Size</code> and <code>FieldToMatch</code> to build an expression in the form of "<code>Size</code> <code>ComparisonOperator</code> size in bytes of <code>FieldToMatch</code>". If that expression is true, the <code>SizeConstraint</code> is considered to match.</p> <p> <b>EQ</b>: Used to test if the <code>Size</code> is equal to the size of the <code>FieldToMatch</code> </p> <p> <b>NE</b>: Used to test if the <code>Size</code> is not equal to the size of the <code>FieldToMatch</code> </p> <p> <b>LE</b>: Used to test if the <code>Size</code> is less than or equal to the size of the <code>FieldToMatch</code> </p> <p> <b>LT</b>: Used to test if the <code>Size</code> is strictly less than the size of the <code>FieldToMatch</code> </p> <p> <b>GE</b>: Used to test if the <code>Size</code> is greater than or equal to the size of the <code>FieldToMatch</code> </p> <p> <b>GT</b>: Used to test if the <code>Size</code> is strictly greater than the size of the <code>FieldToMatch</code> </p>',
        }),
    ),
    Size: z.intersection(
      SizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The size in bytes that you want AWS WAF to compare against the size of the specified <code>FieldToMatch</code>. AWS WAF uses this in combination with <code>ComparisonOperator</code> and <code>FieldToMatch</code> to build an expression in the form of "<code>Size</code> <code>ComparisonOperator</code> size in bytes of <code>FieldToMatch</code>". If that expression is true, the <code>SizeConstraint</code> is considered to match.</p> <p>Valid values for size are 0 - 21474836480 bytes (0 - 20 GB).</p> <p>If you specify <code>URI</code> for the value of <code>Type</code>, the / in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies a constraint on the size of a part of the web request. AWS WAF uses the <code>Size</code>, <code>ComparisonOperator</code>, and <code>FieldToMatch</code> to build an expression in the form of "<code>Size</code> <code>ComparisonOperator</code> size in bytes of <code>FieldToMatch</code>". If that expression is true, the <code>SizeConstraint</code> is considered to match.</p>',
  })

export type SizeConstraint = z.infer<typeof SizeConstraintSchema>

export const SizeConstraintsSchema = z.array(SizeConstraintSchema)

export type SizeConstraints = z.infer<typeof SizeConstraintsSchema>

export const SizeConstraintSetSchema = z
  .object({
    SizeConstraintSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique identifier for a <code>SizeConstraintSet</code>. You use <code>SizeConstraintSetId</code> to get information about a <code>SizeConstraintSet</code> (see <a>GetSizeConstraintSet</a>), update a <code>SizeConstraintSet</code> (see <a>UpdateSizeConstraintSet</a>), insert a <code>SizeConstraintSet</code> into a <code>Rule</code> or delete one from a <code>Rule</code> (see <a>UpdateRule</a>), and delete a <code>SizeConstraintSet</code> from AWS WAF (see <a>DeleteSizeConstraintSet</a>).</p> <p> <code>SizeConstraintSetId</code> is returned by <a>CreateSizeConstraintSet</a> and by <a>ListSizeConstraintSets</a>.</p>',
        }),
    ),
    Name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name, if any, of the <code>SizeConstraintSet</code>.' }),
      )
      .exactOptional(),
    SizeConstraints: z.intersection(
      SizeConstraintsSchema,
      z
        .any()
        .meta({
          description: 'Specifies the parts of web requests that you want to inspect the size of.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A complex type that contains <code>SizeConstraint</code> objects, which specify the parts of web requests that you want AWS WAF to inspect the size of. If a <code>SizeConstraintSet</code> contains more than one <code>SizeConstraint</code> object, a request only needs to match one constraint to be considered a match.</p>',
  })

export type SizeConstraintSet = z.infer<typeof SizeConstraintSetSchema>

export const CreateSizeConstraintSetResponseSchema = z
  .object({
    SizeConstraintSet: z
      .intersection(
        SizeConstraintSetSchema,
        z
          .any()
          .meta({
            description:
              'A <a>SizeConstraintSet</a> that contains no <code>SizeConstraint</code> objects.',
          }),
      )
      .exactOptional(),
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used to submit the <code>CreateSizeConstraintSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type CreateSizeConstraintSetResponse = z.infer<typeof CreateSizeConstraintSetResponseSchema>

export const CreateSizeConstraintSetRequestSchema = z.object({
  Name: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          "A friendly name or description of the <a>SizeConstraintSet</a>. You can't change <code>Name</code> after you create a <code>SizeConstraintSet</code>.",
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
})

export type CreateSizeConstraintSetRequest = z.infer<typeof CreateSizeConstraintSetRequestSchema>

export const SqlInjectionMatchTupleSchema = z
  .object({
    FieldToMatch: z.intersection(
      FieldToMatchSchema,
      z
        .any()
        .meta({
          description:
            'Specifies where in a web request to look for snippets of malicious SQL code.',
        }),
    ),
    TextTransformation: z.intersection(
      TextTransformationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass AWS WAF. If you specify a transformation, AWS WAF performs the transformation on <code>FieldToMatch</code> before inspecting it for a match.</p> <p>You can only specify a single type of TextTransformation.</p> <p> <b>CMD_LINE</b> </p> <p>When you\'re concerned that attackers are injecting an operating system command line command and using unusual formatting to disguise some or all of the command, use this option to perform the following transformations:</p> <ul> <li> <p>Delete the following characters: \\ " \' ^</p> </li> <li> <p>Delete spaces before the following characters: / (</p> </li> <li> <p>Replace the following characters with a space: , ;</p> </li> <li> <p>Replace multiple spaces with one space</p> </li> <li> <p>Convert uppercase letters (A-Z) to lowercase (a-z)</p> </li> </ul> <p> <b>COMPRESS_WHITE_SPACE</b> </p> <p>Use this option to replace the following characters with a space character (decimal 32):</p> <ul> <li> <p>\\f, formfeed, decimal 12</p> </li> <li> <p>\\t, tab, decimal 9</p> </li> <li> <p>\\n, newline, decimal 10</p> </li> <li> <p>\\r, carriage return, decimal 13</p> </li> <li> <p>\\v, vertical tab, decimal 11</p> </li> <li> <p>non-breaking space, decimal 160</p> </li> </ul> <p> <code>COMPRESS_WHITE_SPACE</code> also replaces multiple spaces with one space.</p> <p> <b>HTML_ENTITY_DECODE</b> </p> <p>Use this option to replace HTML-encoded characters with unencoded characters. <code>HTML_ENTITY_DECODE</code> performs the following operations:</p> <ul> <li> <p>Replaces <code>(ampersand)quot;</code> with <code>"</code> </p> </li> <li> <p>Replaces <code>(ampersand)nbsp;</code> with a non-breaking space, decimal 160</p> </li> <li> <p>Replaces <code>(ampersand)lt;</code> with a "less than" symbol</p> </li> <li> <p>Replaces <code>(ampersand)gt;</code> with <code>&gt;</code> </p> </li> <li> <p>Replaces characters that are represented in hexadecimal format, <code>(ampersand)#xhhhh;</code>, with the corresponding characters</p> </li> <li> <p>Replaces characters that are represented in decimal format, <code>(ampersand)#nnnn;</code>, with the corresponding characters</p> </li> </ul> <p> <b>LOWERCASE</b> </p> <p>Use this option to convert uppercase letters (A-Z) to lowercase (a-z).</p> <p> <b>URL_DECODE</b> </p> <p>Use this option to decode a URL-encoded value.</p> <p> <b>NONE</b> </p> <p>Specify <code>NONE</code> if you don\'t want to perform any text transformations.</p>',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the part of a web request that you want AWS WAF to inspect for snippets of malicious SQL code and, if you want AWS WAF to inspect a header, the name of the header.</p>',
  })

export type SqlInjectionMatchTuple = z.infer<typeof SqlInjectionMatchTupleSchema>

export const SqlInjectionMatchTuplesSchema = z.array(SqlInjectionMatchTupleSchema)

export type SqlInjectionMatchTuples = z.infer<typeof SqlInjectionMatchTuplesSchema>

export const SqlInjectionMatchSetSchema = z
  .object({
    SqlInjectionMatchSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique identifier for a <code>SqlInjectionMatchSet</code>. You use <code>SqlInjectionMatchSetId</code> to get information about a <code>SqlInjectionMatchSet</code> (see <a>GetSqlInjectionMatchSet</a>), update a <code>SqlInjectionMatchSet</code> (see <a>UpdateSqlInjectionMatchSet</a>), insert a <code>SqlInjectionMatchSet</code> into a <code>Rule</code> or delete one from a <code>Rule</code> (see <a>UpdateRule</a>), and delete a <code>SqlInjectionMatchSet</code> from AWS WAF (see <a>DeleteSqlInjectionMatchSet</a>).</p> <p> <code>SqlInjectionMatchSetId</code> is returned by <a>CreateSqlInjectionMatchSet</a> and by <a>ListSqlInjectionMatchSets</a>.</p>',
        }),
    ),
    Name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({ description: 'The name, if any, of the <code>SqlInjectionMatchSet</code>.' }),
      )
      .exactOptional(),
    SqlInjectionMatchTuples: z.intersection(
      SqlInjectionMatchTuplesSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the parts of web requests that you want to inspect for snippets of malicious SQL code.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A complex type that contains <code>SqlInjectionMatchTuple</code> objects, which specify the parts of web requests that you want AWS WAF to inspect for snippets of malicious SQL code and, if you want AWS WAF to inspect a header, the name of the header. If a <code>SqlInjectionMatchSet</code> contains more than one <code>SqlInjectionMatchTuple</code> object, a request needs to include snippets of SQL code in only one of the specified parts of the request to be considered a match.</p>',
  })

export type SqlInjectionMatchSet = z.infer<typeof SqlInjectionMatchSetSchema>

export const CreateSqlInjectionMatchSetResponseSchema = z
  .object({
    SqlInjectionMatchSet: z
      .intersection(
        SqlInjectionMatchSetSchema,
        z.any().meta({ description: 'A <a>SqlInjectionMatchSet</a>.' }),
      )
      .exactOptional(),
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used to submit the <code>CreateSqlInjectionMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The response to a <code>CreateSqlInjectionMatchSet</code> request.',
    examples: [
      {
        ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f',
        SqlInjectionMatchSet: {
          Name: 'MySQLInjectionMatchSet',
          SqlInjectionMatchSetId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
          SqlInjectionMatchTuples: [
            { FieldToMatch: { Type: 'QUERY_STRING' }, TextTransformation: 'URL_DECODE' },
          ],
        },
      },
    ],
  })

export type CreateSqlInjectionMatchSetResponse = z.infer<
  typeof CreateSqlInjectionMatchSetResponseSchema
>

export const CreateSqlInjectionMatchSetRequestSchema = z
  .object({
    Name: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "A friendly name or description for the <a>SqlInjectionMatchSet</a> that you're creating. You can't change <code>Name</code> after you create the <code>SqlInjectionMatchSet</code>.",
        }),
    ),
    ChangeToken: z.intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
        }),
    ),
  })
  .meta({ description: 'A request to create a <a>SqlInjectionMatchSet</a>.' })

export type CreateSqlInjectionMatchSetRequest = z.infer<
  typeof CreateSqlInjectionMatchSetRequestSchema
>

export const WafActionTypeSchema = z.enum(['BLOCK', 'ALLOW', 'COUNT'])

export type WafActionType = z.infer<typeof WafActionTypeSchema>

export const WafActionSchema = z
  .object({
    Type: z.intersection(
      WafActionTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies how you want AWS WAF to respond to requests that match the settings in a <code>Rule</code>. Valid settings include the following:</p> <ul> <li> <p> <code>ALLOW</code>: AWS WAF allows requests</p> </li> <li> <p> <code>BLOCK</code>: AWS WAF blocks requests</p> </li> <li> <p> <code>COUNT</code>: AWS WAF increments a counter of the requests that match all of the conditions in the rule. AWS WAF then continues to inspect the web request based on the remaining rules in the web ACL. You can't specify <code>COUNT</code> for the default action for a <code>WebACL</code>.</p> </li> </ul>",
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>For the action that is associated with a rule in a <code>WebACL</code>, specifies the action that you want AWS WAF to perform when a web request matches all of the conditions in a rule. For the default action in a <code>WebACL</code>, specifies the action that you want AWS WAF to take when a web request doesn\'t match all of the conditions in any of the rules in a <code>WebACL</code>. </p>',
  })

export type WafAction = z.infer<typeof WafActionSchema>

export const RulePrioritySchema = z.int()

export type RulePriority = z.infer<typeof RulePrioritySchema>

export const WafOverrideActionTypeSchema = z.enum(['NONE', 'COUNT'])

export type WafOverrideActionType = z.infer<typeof WafOverrideActionTypeSchema>

export const WafOverrideActionSchema = z
  .object({
    Type: z.intersection(
      WafOverrideActionTypeSchema,
      z
        .any()
        .meta({
          description:
            " <code>COUNT</code> overrides the action specified by the individual rule within a <code>RuleGroup</code> . If set to <code>NONE</code>, the rule's action will take place.",
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The action to take if any rule within the <code>RuleGroup</code> matches a request. </p>',
  })

export type WafOverrideAction = z.infer<typeof WafOverrideActionSchema>

export const WafRuleTypeSchema = z.enum(['REGULAR', 'RATE_BASED', 'GROUP'])

export type WafRuleType = z.infer<typeof WafRuleTypeSchema>

export const ExcludedRuleSchema = z
  .object({
    RuleId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier for the rule to exclude from the rule group.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The rule to exclude from a rule group. This is applicable only when the <code>ActivatedRule</code> refers to a <code>RuleGroup</code>. The rule must belong to the <code>RuleGroup</code> that is specified by the <code>ActivatedRule</code>. </p>',
  })

export type ExcludedRule = z.infer<typeof ExcludedRuleSchema>

export const ExcludedRulesSchema = z.array(ExcludedRuleSchema)

export type ExcludedRules = z.infer<typeof ExcludedRulesSchema>

export const ActivatedRuleSchema = z
  .object({
    Priority: z.intersection(
      RulePrioritySchema,
      z
        .any()
        .meta({
          description:
            "Specifies the order in which the <code>Rules</code> in a <code>WebACL</code> are evaluated. Rules with a lower value for <code>Priority</code> are evaluated before <code>Rules</code> with a higher value. The value must be a unique integer. If you add multiple <code>Rules</code> to a <code>WebACL</code>, the values don't need to be consecutive.",
        }),
    ),
    RuleId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The <code>RuleId</code> for a <code>Rule</code>. You use <code>RuleId</code> to get more information about a <code>Rule</code> (see <a>GetRule</a>), update a <code>Rule</code> (see <a>UpdateRule</a>), insert a <code>Rule</code> into a <code>WebACL</code> or delete a one from a <code>WebACL</code> (see <a>UpdateWebACL</a>), or delete a <code>Rule</code> from AWS WAF (see <a>DeleteRule</a>).</p> <p> <code>RuleId</code> is returned by <a>CreateRule</a> and by <a>ListRules</a>.</p>',
        }),
    ),
    Action: z
      .intersection(
        WafActionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the action that CloudFront or AWS WAF takes when a web request matches the conditions in the <code>Rule</code>. Valid values for <code>Action</code> include the following:</p> <ul> <li> <p> <code>ALLOW</code>: CloudFront responds with the requested object.</p> </li> <li> <p> <code>BLOCK</code>: CloudFront responds with an HTTP 403 (Forbidden) status code.</p> </li> <li> <p> <code>COUNT</code>: AWS WAF increments a counter of requests that match the conditions in the rule and then continues to inspect the web request based on the remaining rules in the web ACL. </p> </li> </ul> <p> <code>ActivatedRule|OverrideAction</code> applies only when updating or adding a <code>RuleGroup</code> to a <code>WebACL</code>. In this case, you do not use <code>ActivatedRule|Action</code>. For all other update requests, <code>ActivatedRule|Action</code> is used instead of <code>ActivatedRule|OverrideAction</code>.</p>',
          }),
      )
      .exactOptional(),
    OverrideAction: z
      .intersection(
        WafOverrideActionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Use the <code>OverrideAction</code> to test your <code>RuleGroup</code>.</p> <p>Any rule in a <code>RuleGroup</code> can potentially block a request. If you set the <code>OverrideAction</code> to <code>None</code>, the <code>RuleGroup</code> will block a request if any individual rule in the <code>RuleGroup</code> matches the request and is configured to block that request. However if you first want to test the <code>RuleGroup</code>, set the <code>OverrideAction</code> to <code>Count</code>. The <code>RuleGroup</code> will then override any block action specified by individual rules contained within the group. Instead of blocking matching requests, those requests will be counted. You can view a record of counted requests using <a>GetSampledRequests</a>. </p> <p> <code>ActivatedRule|OverrideAction</code> applies only when updating or adding a <code>RuleGroup</code> to a <code>WebACL</code>. In this case you do not use <code>ActivatedRule|Action</code>. For all other update requests, <code>ActivatedRule|Action</code> is used instead of <code>ActivatedRule|OverrideAction</code>.</p>',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        WafRuleTypeSchema,
        z
          .any()
          .meta({
            description:
              'The rule type, either <code>REGULAR</code>, as defined by <a>Rule</a>, <code>RATE_BASED</code>, as defined by <a>RateBasedRule</a>, or <code>GROUP</code>, as defined by <a>RuleGroup</a>. The default is REGULAR. Although this field is optional, be aware that if you try to add a RATE_BASED rule to a web ACL without setting the type, the <a>UpdateWebACL</a> request will fail because the request tries to add a REGULAR rule with the specified ID, which does not exist. ',
          }),
      )
      .exactOptional(),
    ExcludedRules: z
      .intersection(
        ExcludedRulesSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of rules to exclude from a rule group. This is applicable only when the <code>ActivatedRule</code> refers to a <code>RuleGroup</code>.</p> <p>Sometimes it is necessary to troubleshoot rule groups that are blocking traffic unexpectedly (false positives). One troubleshooting technique is to identify the specific rule within the rule group that is blocking the legitimate traffic and then disable (exclude) that particular rule. You can exclude rules from both your own rule groups and AWS Marketplace rule groups that have been associated with a web ACL.</p> <p>Specifying <code>ExcludedRules</code> does not remove those rules from the rule group. Rather, it changes the action for the rules to <code>COUNT</code>. Therefore, requests that match an <code>ExcludedRule</code> are counted but not blocked. The <code>RuleGroup</code> owner will receive COUNT metrics for each <code>ExcludedRule</code>.</p> <p>If you want to exclude rules from a rule group that is already associated with a web ACL, perform the following steps:</p> <ol> <li> <p>Use the AWS WAF logs to identify the IDs of the rules that you want to exclude. For more information about the logs, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/logging.html">Logging Web ACL Traffic Information</a>.</p> </li> <li> <p>Submit an <a>UpdateWebACL</a> request that has two actions:</p> <ul> <li> <p>The first action deletes the existing rule group from the web ACL. That is, in the <a>UpdateWebACL</a> request, the first <code>Updates:Action</code> should be <code>DELETE</code> and <code>Updates:ActivatedRule:RuleId</code> should be the rule group that contains the rules that you want to exclude.</p> </li> <li> <p>The second action inserts the same rule group back in, but specifying the rules to exclude. That is, the second <code>Updates:Action</code> should be <code>INSERT</code>, <code>Updates:ActivatedRule:RuleId</code> should be the rule group that you just removed, and <code>ExcludedRules</code> should contain the rules that you want to exclude.</p> </li> </ul> </li> </ol>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The <code>ActivatedRule</code> object in an <a>UpdateWebACL</a> request specifies a <code>Rule</code> that you want to insert or delete, the priority of the <code>Rule</code> in the <code>WebACL</code>, and the action that you want AWS WAF to take when a web request matches the <code>Rule</code> (<code>ALLOW</code>, <code>BLOCK</code>, or <code>COUNT</code>).</p> <p>To specify whether to insert or delete a <code>Rule</code>, use the <code>Action</code> parameter in the <a>WebACLUpdate</a> data type.</p>',
  })

export type ActivatedRule = z.infer<typeof ActivatedRuleSchema>

export const ActivatedRulesSchema = z.array(ActivatedRuleSchema)

export type ActivatedRules = z.infer<typeof ActivatedRulesSchema>

export const WebACLSchema = z
  .object({
    WebACLId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique identifier for a <code>WebACL</code>. You use <code>WebACLId</code> to get information about a <code>WebACL</code> (see <a>GetWebACL</a>), update a <code>WebACL</code> (see <a>UpdateWebACL</a>), and delete a <code>WebACL</code> from AWS WAF (see <a>DeleteWebACL</a>).</p> <p> <code>WebACLId</code> is returned by <a>CreateWebACL</a> and by <a>ListWebACLs</a>.</p>',
        }),
    ),
    Name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              "A friendly name or description of the <code>WebACL</code>. You can't change the name of a <code>WebACL</code> after you create it.",
          }),
      )
      .exactOptional(),
    MetricName: z
      .intersection(
        MetricNameSchema,
        z
          .any()
          .meta({
            description:
              'A friendly name or description for the metrics for this <code>WebACL</code>. The name can contain only alphanumeric characters (A-Z, a-z, 0-9), with maximum length 128 and minimum length one. It can\'t contain whitespace or metric names reserved for AWS WAF, including "All" and "Default_Action." You can\'t change <code>MetricName</code> after you create the <code>WebACL</code>.',
          }),
      )
      .exactOptional(),
    DefaultAction: z.intersection(
      WafActionSchema,
      z
        .any()
        .meta({
          description:
            'The action to perform if none of the <code>Rules</code> contained in the <code>WebACL</code> match. The action is specified by the <a>WafAction</a> object.',
        }),
    ),
    Rules: z.intersection(
      ActivatedRulesSchema,
      z
        .any()
        .meta({
          description:
            'An array that contains the action for each <code>Rule</code> in a <code>WebACL</code>, the priority of the <code>Rule</code>, and the ID of the <code>Rule</code>.',
        }),
    ),
    WebACLArn: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'Tha Amazon Resource Name (ARN) of the web ACL.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains the <code>Rules</code> that identify the requests that you want to allow, block, or count. In a <code>WebACL</code>, you also specify a default action (<code>ALLOW</code> or <code>BLOCK</code>), and the action for each <code>Rule</code> that you add to a <code>WebACL</code>, for example, block requests from specified IP addresses or block requests from specified referrers. You also associate the <code>WebACL</code> with a CloudFront distribution to identify the requests that you want AWS WAF to filter. If you add more than one <code>Rule</code> to a <code>WebACL</code>, a request needs to match only one of the specifications to be allowed, blocked, or counted. For more information, see <a>UpdateWebACL</a>.</p>',
  })

export type WebACL = z.infer<typeof WebACLSchema>

export const CreateWebACLResponseSchema = z
  .object({
    WebACL: z
      .intersection(
        WebACLSchema,
        z
          .any()
          .meta({
            description: 'The <a>WebACL</a> returned in the <code>CreateWebACL</code> response.',
          }),
      )
      .exactOptional(),
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used to submit the <code>CreateWebACL</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f',
        WebACL: {
          DefaultAction: { Type: 'ALLOW' },
          MetricName: 'CreateExample',
          Name: 'CreateExample',
          Rules: [{ Action: { Type: 'ALLOW' }, Priority: 1, RuleId: 'WAFRule-1-Example' }],
          WebACLId: 'example-46da-4444-5555-example',
        },
      },
    ],
  })

export type CreateWebACLResponse = z.infer<typeof CreateWebACLResponseSchema>

export const CreateWebACLRequestSchema = z.object({
  Name: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          "A friendly name or description of the <a>WebACL</a>. You can't change <code>Name</code> after you create the <code>WebACL</code>.",
      }),
  ),
  MetricName: z.intersection(
    MetricNameSchema,
    z
      .any()
      .meta({
        description:
          'A friendly name or description for the metrics for this <code>WebACL</code>.The name can contain only alphanumeric characters (A-Z, a-z, 0-9), with maximum length 128 and minimum length one. It can\'t contain whitespace or metric names reserved for AWS WAF, including "All" and "Default_Action." You can\'t change <code>MetricName</code> after you create the <code>WebACL</code>.',
      }),
  ),
  DefaultAction: z.intersection(
    WafActionSchema,
    z
      .any()
      .meta({
        description:
          "The action that you want AWS WAF to take when a request doesn't match the criteria specified in any of the <code>Rule</code> objects that are associated with the <code>WebACL</code>.",
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
  Tags: z.intersection(TagListSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
})

export type CreateWebACLRequest = z.infer<typeof CreateWebACLRequestSchema>

export const S3ObjectUrlSchema = z.string().min(1)

export type S3ObjectUrl = z.infer<typeof S3ObjectUrlSchema>

export const CreateWebACLMigrationStackResponseSchema = z.object({
  S3ObjectUrl: z.intersection(
    S3ObjectUrlSchema,
    z.any().meta({ description: 'The URL of the template created in Amazon S3. ' }),
  ),
})

export type CreateWebACLMigrationStackResponse = z.infer<
  typeof CreateWebACLMigrationStackResponseSchema
>

export const S3BucketNameSchema = z
  .string()
  .regex(/^aws-waf-migration-[0-9A-Za-z\.\-_]*/)
  .min(3)
  .max(63)

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const IgnoreUnsupportedTypeSchema = z.boolean()

export type IgnoreUnsupportedType = z.infer<typeof IgnoreUnsupportedTypeSchema>

export const CreateWebACLMigrationStackRequestSchema = z.object({
  WebACLId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description: 'The UUID of the WAF Classic web ACL that you want to migrate to WAF v2.',
      }),
  ),
  S3BucketName: z.intersection(
    S3BucketNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the Amazon S3 bucket to store the CloudFormation template in. The S3 bucket must be configured as follows for the migration: </p> <ul> <li> <p>The bucket name must start with <code>aws-waf-migration-</code>. For example, <code>aws-waf-migration-my-web-acl</code>.</p> </li> <li> <p>The bucket must be in the Region where you are deploying the template. For example, for a web ACL in us-west-2, you must use an Amazon S3 bucket in us-west-2 and you must deploy the template stack to us-west-2. </p> </li> <li> <p>The bucket policies must permit the migration process to write data. For listings of the bucket policies, see the Examples section. </p> </li> </ul>',
      }),
  ),
  IgnoreUnsupportedType: z.intersection(
    IgnoreUnsupportedTypeSchema,
    z
      .any()
      .meta({
        description:
          "Indicates whether to exclude entities that can't be migrated or to stop the migration. Set this to true to ignore unsupported entities in the web ACL during the migration. Otherwise, if AWS WAF encounters unsupported entities, it stops the process and throws an exception. ",
      }),
  ),
})

export type CreateWebACLMigrationStackRequest = z.infer<
  typeof CreateWebACLMigrationStackRequestSchema
>

export const WAFInvalidOperationExceptionSchema = z.any()

export type WAFInvalidOperationException = z.infer<typeof WAFInvalidOperationExceptionSchema>

export const WAFEntityMigrationExceptionSchema = z.any()

export type WAFEntityMigrationException = z.infer<typeof WAFEntityMigrationExceptionSchema>

export const XssMatchTupleSchema = z
  .object({
    FieldToMatch: z.intersection(
      FieldToMatchSchema,
      z
        .any()
        .meta({
          description: 'Specifies where in a web request to look for cross-site scripting attacks.',
        }),
    ),
    TextTransformation: z.intersection(
      TextTransformationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass AWS WAF. If you specify a transformation, AWS WAF performs the transformation on <code>FieldToMatch</code> before inspecting it for a match.</p> <p>You can only specify a single type of TextTransformation.</p> <p> <b>CMD_LINE</b> </p> <p>When you\'re concerned that attackers are injecting an operating system command line command and using unusual formatting to disguise some or all of the command, use this option to perform the following transformations:</p> <ul> <li> <p>Delete the following characters: \\ " \' ^</p> </li> <li> <p>Delete spaces before the following characters: / (</p> </li> <li> <p>Replace the following characters with a space: , ;</p> </li> <li> <p>Replace multiple spaces with one space</p> </li> <li> <p>Convert uppercase letters (A-Z) to lowercase (a-z)</p> </li> </ul> <p> <b>COMPRESS_WHITE_SPACE</b> </p> <p>Use this option to replace the following characters with a space character (decimal 32):</p> <ul> <li> <p>\\f, formfeed, decimal 12</p> </li> <li> <p>\\t, tab, decimal 9</p> </li> <li> <p>\\n, newline, decimal 10</p> </li> <li> <p>\\r, carriage return, decimal 13</p> </li> <li> <p>\\v, vertical tab, decimal 11</p> </li> <li> <p>non-breaking space, decimal 160</p> </li> </ul> <p> <code>COMPRESS_WHITE_SPACE</code> also replaces multiple spaces with one space.</p> <p> <b>HTML_ENTITY_DECODE</b> </p> <p>Use this option to replace HTML-encoded characters with unencoded characters. <code>HTML_ENTITY_DECODE</code> performs the following operations:</p> <ul> <li> <p>Replaces <code>(ampersand)quot;</code> with <code>"</code> </p> </li> <li> <p>Replaces <code>(ampersand)nbsp;</code> with a non-breaking space, decimal 160</p> </li> <li> <p>Replaces <code>(ampersand)lt;</code> with a "less than" symbol</p> </li> <li> <p>Replaces <code>(ampersand)gt;</code> with <code>&gt;</code> </p> </li> <li> <p>Replaces characters that are represented in hexadecimal format, <code>(ampersand)#xhhhh;</code>, with the corresponding characters</p> </li> <li> <p>Replaces characters that are represented in decimal format, <code>(ampersand)#nnnn;</code>, with the corresponding characters</p> </li> </ul> <p> <b>LOWERCASE</b> </p> <p>Use this option to convert uppercase letters (A-Z) to lowercase (a-z).</p> <p> <b>URL_DECODE</b> </p> <p>Use this option to decode a URL-encoded value.</p> <p> <b>NONE</b> </p> <p>Specify <code>NONE</code> if you don\'t want to perform any text transformations.</p>',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the part of a web request that you want AWS WAF to inspect for cross-site scripting attacks and, if you want AWS WAF to inspect a header, the name of the header.</p>',
  })

export type XssMatchTuple = z.infer<typeof XssMatchTupleSchema>

export const XssMatchTuplesSchema = z.array(XssMatchTupleSchema)

export type XssMatchTuples = z.infer<typeof XssMatchTuplesSchema>

export const XssMatchSetSchema = z
  .object({
    XssMatchSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique identifier for an <code>XssMatchSet</code>. You use <code>XssMatchSetId</code> to get information about an <code>XssMatchSet</code> (see <a>GetXssMatchSet</a>), update an <code>XssMatchSet</code> (see <a>UpdateXssMatchSet</a>), insert an <code>XssMatchSet</code> into a <code>Rule</code> or delete one from a <code>Rule</code> (see <a>UpdateRule</a>), and delete an <code>XssMatchSet</code> from AWS WAF (see <a>DeleteXssMatchSet</a>).</p> <p> <code>XssMatchSetId</code> is returned by <a>CreateXssMatchSet</a> and by <a>ListXssMatchSets</a>.</p>',
        }),
    ),
    Name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name, if any, of the <code>XssMatchSet</code>.' }),
      )
      .exactOptional(),
    XssMatchTuples: z.intersection(
      XssMatchTuplesSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the parts of web requests that you want to inspect for cross-site scripting attacks.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A complex type that contains <code>XssMatchTuple</code> objects, which specify the parts of web requests that you want AWS WAF to inspect for cross-site scripting attacks and, if you want AWS WAF to inspect a header, the name of the header. If a <code>XssMatchSet</code> contains more than one <code>XssMatchTuple</code> object, a request needs to include cross-site scripting attacks in only one of the specified parts of the request to be considered a match.</p>',
  })

export type XssMatchSet = z.infer<typeof XssMatchSetSchema>

export const CreateXssMatchSetResponseSchema = z
  .object({
    XssMatchSet: z
      .intersection(XssMatchSetSchema, z.any().meta({ description: 'An <a>XssMatchSet</a>.' }))
      .exactOptional(),
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used to submit the <code>CreateXssMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The response to a <code>CreateXssMatchSet</code> request.',
    examples: [
      {
        ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f',
        XssMatchSet: {
          Name: 'MySampleXssMatchSet',
          XssMatchSetId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
          XssMatchTuples: [
            { FieldToMatch: { Type: 'QUERY_STRING' }, TextTransformation: 'URL_DECODE' },
          ],
        },
      },
    ],
  })

export type CreateXssMatchSetResponse = z.infer<typeof CreateXssMatchSetResponseSchema>

export const CreateXssMatchSetRequestSchema = z
  .object({
    Name: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "A friendly name or description for the <a>XssMatchSet</a> that you're creating. You can't change <code>Name</code> after you create the <code>XssMatchSet</code>.",
        }),
    ),
    ChangeToken: z.intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
        }),
    ),
  })
  .meta({ description: 'A request to create an <a>XssMatchSet</a>.' })

export type CreateXssMatchSetRequest = z.infer<typeof CreateXssMatchSetRequestSchema>

export const DeleteByteMatchSetResponseSchema = z
  .object({
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used to submit the <code>DeleteByteMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' }] })

export type DeleteByteMatchSetResponse = z.infer<typeof DeleteByteMatchSetResponseSchema>

export const DeleteByteMatchSetRequestSchema = z.object({
  ByteMatchSetId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>ByteMatchSetId</code> of the <a>ByteMatchSet</a> that you want to delete. <code>ByteMatchSetId</code> is returned by <a>CreateByteMatchSet</a> and by <a>ListByteMatchSets</a>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
})

export type DeleteByteMatchSetRequest = z.infer<typeof DeleteByteMatchSetRequestSchema>

export const WAFReferencedItemExceptionSchema = z.any()

export type WAFReferencedItemException = z.infer<typeof WAFReferencedItemExceptionSchema>

export const WAFNonEmptyEntityExceptionSchema = z.any()

export type WAFNonEmptyEntityException = z.infer<typeof WAFNonEmptyEntityExceptionSchema>

export const DeleteGeoMatchSetResponseSchema = z.object({
  ChangeToken: z
    .intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ChangeToken</code> that you used to submit the <code>DeleteGeoMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
        }),
    )
    .exactOptional(),
})

export type DeleteGeoMatchSetResponse = z.infer<typeof DeleteGeoMatchSetResponseSchema>

export const DeleteGeoMatchSetRequestSchema = z.object({
  GeoMatchSetId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>GeoMatchSetID</code> of the <a>GeoMatchSet</a> that you want to delete. <code>GeoMatchSetId</code> is returned by <a>CreateGeoMatchSet</a> and by <a>ListGeoMatchSets</a>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
})

export type DeleteGeoMatchSetRequest = z.infer<typeof DeleteGeoMatchSetRequestSchema>

export const DeleteIPSetResponseSchema = z
  .object({
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used to submit the <code>DeleteIPSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' }] })

export type DeleteIPSetResponse = z.infer<typeof DeleteIPSetResponseSchema>

export const DeleteIPSetRequestSchema = z.object({
  IPSetId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>IPSetId</code> of the <a>IPSet</a> that you want to delete. <code>IPSetId</code> is returned by <a>CreateIPSet</a> and by <a>ListIPSets</a>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
})

export type DeleteIPSetRequest = z.infer<typeof DeleteIPSetRequestSchema>

export const DeleteLoggingConfigurationResponseSchema = z.object({})

export type DeleteLoggingConfigurationResponse = z.infer<
  typeof DeleteLoggingConfigurationResponseSchema
>

export const DeleteLoggingConfigurationRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the web ACL from which you want to delete the <a>LoggingConfiguration</a>.',
      }),
  ),
})

export type DeleteLoggingConfigurationRequest = z.infer<
  typeof DeleteLoggingConfigurationRequestSchema
>

export const DeletePermissionPolicyResponseSchema = z.object({})

export type DeletePermissionPolicyResponse = z.infer<typeof DeletePermissionPolicyResponseSchema>

export const DeletePermissionPolicyRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the RuleGroup from which you want to delete the policy.</p> <p>The user making the request must be the owner of the RuleGroup.</p>',
      }),
  ),
})

export type DeletePermissionPolicyRequest = z.infer<typeof DeletePermissionPolicyRequestSchema>

export const DeleteRateBasedRuleResponseSchema = z.object({
  ChangeToken: z
    .intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ChangeToken</code> that you used to submit the <code>DeleteRateBasedRule</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
        }),
    )
    .exactOptional(),
})

export type DeleteRateBasedRuleResponse = z.infer<typeof DeleteRateBasedRuleResponseSchema>

export const DeleteRateBasedRuleRequestSchema = z.object({
  RuleId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>RuleId</code> of the <a>RateBasedRule</a> that you want to delete. <code>RuleId</code> is returned by <a>CreateRateBasedRule</a> and by <a>ListRateBasedRules</a>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
})

export type DeleteRateBasedRuleRequest = z.infer<typeof DeleteRateBasedRuleRequestSchema>

export const DeleteRegexMatchSetResponseSchema = z.object({
  ChangeToken: z
    .intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ChangeToken</code> that you used to submit the <code>DeleteRegexMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
        }),
    )
    .exactOptional(),
})

export type DeleteRegexMatchSetResponse = z.infer<typeof DeleteRegexMatchSetResponseSchema>

export const DeleteRegexMatchSetRequestSchema = z.object({
  RegexMatchSetId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>RegexMatchSetId</code> of the <a>RegexMatchSet</a> that you want to delete. <code>RegexMatchSetId</code> is returned by <a>CreateRegexMatchSet</a> and by <a>ListRegexMatchSets</a>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
})

export type DeleteRegexMatchSetRequest = z.infer<typeof DeleteRegexMatchSetRequestSchema>

export const DeleteRegexPatternSetResponseSchema = z.object({
  ChangeToken: z
    .intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ChangeToken</code> that you used to submit the <code>DeleteRegexPatternSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
        }),
    )
    .exactOptional(),
})

export type DeleteRegexPatternSetResponse = z.infer<typeof DeleteRegexPatternSetResponseSchema>

export const DeleteRegexPatternSetRequestSchema = z.object({
  RegexPatternSetId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>RegexPatternSetId</code> of the <a>RegexPatternSet</a> that you want to delete. <code>RegexPatternSetId</code> is returned by <a>CreateRegexPatternSet</a> and by <a>ListRegexPatternSets</a>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
})

export type DeleteRegexPatternSetRequest = z.infer<typeof DeleteRegexPatternSetRequestSchema>

export const DeleteRuleResponseSchema = z
  .object({
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used to submit the <code>DeleteRule</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' }] })

export type DeleteRuleResponse = z.infer<typeof DeleteRuleResponseSchema>

export const DeleteRuleRequestSchema = z.object({
  RuleId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>RuleId</code> of the <a>Rule</a> that you want to delete. <code>RuleId</code> is returned by <a>CreateRule</a> and by <a>ListRules</a>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
})

export type DeleteRuleRequest = z.infer<typeof DeleteRuleRequestSchema>

export const DeleteRuleGroupResponseSchema = z.object({
  ChangeToken: z
    .intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ChangeToken</code> that you used to submit the <code>DeleteRuleGroup</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
        }),
    )
    .exactOptional(),
})

export type DeleteRuleGroupResponse = z.infer<typeof DeleteRuleGroupResponseSchema>

export const DeleteRuleGroupRequestSchema = z.object({
  RuleGroupId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>RuleGroupId</code> of the <a>RuleGroup</a> that you want to delete. <code>RuleGroupId</code> is returned by <a>CreateRuleGroup</a> and by <a>ListRuleGroups</a>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
})

export type DeleteRuleGroupRequest = z.infer<typeof DeleteRuleGroupRequestSchema>

export const DeleteSizeConstraintSetResponseSchema = z
  .object({
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used to submit the <code>DeleteSizeConstraintSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' }] })

export type DeleteSizeConstraintSetResponse = z.infer<typeof DeleteSizeConstraintSetResponseSchema>

export const DeleteSizeConstraintSetRequestSchema = z.object({
  SizeConstraintSetId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>SizeConstraintSetId</code> of the <a>SizeConstraintSet</a> that you want to delete. <code>SizeConstraintSetId</code> is returned by <a>CreateSizeConstraintSet</a> and by <a>ListSizeConstraintSets</a>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
})

export type DeleteSizeConstraintSetRequest = z.infer<typeof DeleteSizeConstraintSetRequestSchema>

export const DeleteSqlInjectionMatchSetResponseSchema = z
  .object({
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used to submit the <code>DeleteSqlInjectionMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The response to a request to delete a <a>SqlInjectionMatchSet</a> from AWS WAF.',
    examples: [{ ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' }],
  })

export type DeleteSqlInjectionMatchSetResponse = z.infer<
  typeof DeleteSqlInjectionMatchSetResponseSchema
>

export const DeleteSqlInjectionMatchSetRequestSchema = z
  .object({
    SqlInjectionMatchSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>SqlInjectionMatchSetId</code> of the <a>SqlInjectionMatchSet</a> that you want to delete. <code>SqlInjectionMatchSetId</code> is returned by <a>CreateSqlInjectionMatchSet</a> and by <a>ListSqlInjectionMatchSets</a>.',
        }),
    ),
    ChangeToken: z.intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
        }),
    ),
  })
  .meta({ description: 'A request to delete a <a>SqlInjectionMatchSet</a> from AWS WAF.' })

export type DeleteSqlInjectionMatchSetRequest = z.infer<
  typeof DeleteSqlInjectionMatchSetRequestSchema
>

export const DeleteWebACLResponseSchema = z
  .object({
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used to submit the <code>DeleteWebACL</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' }] })

export type DeleteWebACLResponse = z.infer<typeof DeleteWebACLResponseSchema>

export const DeleteWebACLRequestSchema = z.object({
  WebACLId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>WebACLId</code> of the <a>WebACL</a> that you want to delete. <code>WebACLId</code> is returned by <a>CreateWebACL</a> and by <a>ListWebACLs</a>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
})

export type DeleteWebACLRequest = z.infer<typeof DeleteWebACLRequestSchema>

export const DeleteXssMatchSetResponseSchema = z
  .object({
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used to submit the <code>DeleteXssMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The response to a request to delete an <a>XssMatchSet</a> from AWS WAF.',
    examples: [{ ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' }],
  })

export type DeleteXssMatchSetResponse = z.infer<typeof DeleteXssMatchSetResponseSchema>

export const DeleteXssMatchSetRequestSchema = z
  .object({
    XssMatchSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>XssMatchSetId</code> of the <a>XssMatchSet</a> that you want to delete. <code>XssMatchSetId</code> is returned by <a>CreateXssMatchSet</a> and by <a>ListXssMatchSets</a>.',
        }),
    ),
    ChangeToken: z.intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
        }),
    ),
  })
  .meta({ description: 'A request to delete an <a>XssMatchSet</a> from AWS WAF.' })

export type DeleteXssMatchSetRequest = z.infer<typeof DeleteXssMatchSetRequestSchema>

export const DisassociateWebACLResponseSchema = z.object({})

export type DisassociateWebACLResponse = z.infer<typeof DisassociateWebACLResponseSchema>

export const DisassociateWebACLRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN (Amazon Resource Name) of the resource from which the web ACL is being removed, either an application load balancer or Amazon API Gateway stage.</p> <p>The ARN should be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:aws:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Amazon API Gateway stage: <code>arn:aws:apigateway:<i>region</i>::/restapis/<i>api-id</i>/stages/<i>stage-name</i> </code> </p> </li> </ul>',
      }),
  ),
})

export type DisassociateWebACLRequest = z.infer<typeof DisassociateWebACLRequestSchema>

export const GetByteMatchSetResponseSchema = z
  .object({
    ByteMatchSet: z
      .intersection(
        ByteMatchSetSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about the <a>ByteMatchSet</a> that you specified in the <code>GetByteMatchSet</code> request. For more information, see the following topics:</p> <ul> <li> <p> <a>ByteMatchSet</a>: Contains <code>ByteMatchSetId</code>, <code>ByteMatchTuples</code>, and <code>Name</code> </p> </li> <li> <p> <code>ByteMatchTuples</code>: Contains an array of <a>ByteMatchTuple</a> objects. Each <code>ByteMatchTuple</code> object contains <a>FieldToMatch</a>, <code>PositionalConstraint</code>, <code>TargetString</code>, and <code>TextTransformation</code> </p> </li> <li> <p> <a>FieldToMatch</a>: Contains <code>Data</code> and <code>Type</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type GetByteMatchSetResponse = z.infer<typeof GetByteMatchSetResponseSchema>

export const GetByteMatchSetRequestSchema = z.object({
  ByteMatchSetId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>ByteMatchSetId</code> of the <a>ByteMatchSet</a> that you want to get. <code>ByteMatchSetId</code> is returned by <a>CreateByteMatchSet</a> and by <a>ListByteMatchSets</a>.',
      }),
  ),
})

export type GetByteMatchSetRequest = z.infer<typeof GetByteMatchSetRequestSchema>

export const GetChangeTokenResponseSchema = z
  .object({
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used in the request. Use this value in a <code>GetChangeTokenStatus</code> request to get the current status of the request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' }] })

export type GetChangeTokenResponse = z.infer<typeof GetChangeTokenResponseSchema>

export const GetChangeTokenRequestSchema = z.object({})

export type GetChangeTokenRequest = z.infer<typeof GetChangeTokenRequestSchema>

export const ChangeTokenStatusSchema = z.enum(['PROVISIONED', 'PENDING', 'INSYNC'])

export type ChangeTokenStatus = z.infer<typeof ChangeTokenStatusSchema>

export const GetChangeTokenStatusResponseSchema = z
  .object({
    ChangeTokenStatus: z
      .intersection(
        ChangeTokenStatusSchema,
        z.any().meta({ description: 'The status of the change token.' }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ ChangeTokenStatus: 'PENDING' }] })

export type GetChangeTokenStatusResponse = z.infer<typeof GetChangeTokenStatusResponseSchema>

export const GetChangeTokenStatusRequestSchema = z.object({
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description:
          'The change token for which you want to get the status. This change token was previously returned in the <code>GetChangeToken</code> response.',
      }),
  ),
})

export type GetChangeTokenStatusRequest = z.infer<typeof GetChangeTokenStatusRequestSchema>

export const GetGeoMatchSetResponseSchema = z.object({
  GeoMatchSet: z
    .intersection(
      GeoMatchSetSchema,
      z
        .any()
        .meta({
          description:
            'Information about the <a>GeoMatchSet</a> that you specified in the <code>GetGeoMatchSet</code> request. This includes the <code>Type</code>, which for a <code>GeoMatchContraint</code> is always <code>Country</code>, as well as the <code>Value</code>, which is the identifier for a specific country.',
        }),
    )
    .exactOptional(),
})

export type GetGeoMatchSetResponse = z.infer<typeof GetGeoMatchSetResponseSchema>

export const GetGeoMatchSetRequestSchema = z.object({
  GeoMatchSetId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>GeoMatchSetId</code> of the <a>GeoMatchSet</a> that you want to get. <code>GeoMatchSetId</code> is returned by <a>CreateGeoMatchSet</a> and by <a>ListGeoMatchSets</a>.',
      }),
  ),
})

export type GetGeoMatchSetRequest = z.infer<typeof GetGeoMatchSetRequestSchema>

export const GetIPSetResponseSchema = z
  .object({
    IPSet: z
      .intersection(
        IPSetSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about the <a>IPSet</a> that you specified in the <code>GetIPSet</code> request. For more information, see the following topics:</p> <ul> <li> <p> <a>IPSet</a>: Contains <code>IPSetDescriptors</code>, <code>IPSetId</code>, and <code>Name</code> </p> </li> <li> <p> <code>IPSetDescriptors</code>: Contains an array of <a>IPSetDescriptor</a> objects. Each <code>IPSetDescriptor</code> object contains <code>Type</code> and <code>Value</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        IPSet: {
          IPSetDescriptors: [{ Type: 'IPV4', Value: '192.0.2.44/32' }],
          IPSetId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
          Name: 'MyIPSetFriendlyName',
        },
      },
    ],
  })

export type GetIPSetResponse = z.infer<typeof GetIPSetResponseSchema>

export const GetIPSetRequestSchema = z.object({
  IPSetId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>IPSetId</code> of the <a>IPSet</a> that you want to get. <code>IPSetId</code> is returned by <a>CreateIPSet</a> and by <a>ListIPSets</a>.',
      }),
  ),
})

export type GetIPSetRequest = z.infer<typeof GetIPSetRequestSchema>

export const LogDestinationConfigsSchema = z.array(ResourceArnSchema).length(1)

export type LogDestinationConfigs = z.infer<typeof LogDestinationConfigsSchema>

export const RedactedFieldsSchema = z.array(FieldToMatchSchema)

export type RedactedFields = z.infer<typeof RedactedFieldsSchema>

export const LoggingConfigurationSchema = z
  .object({
    ResourceArn: z.intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the web ACL that you want to associate with <code>LogDestinationConfigs</code>.',
        }),
    ),
    LogDestinationConfigs: z.intersection(
      LogDestinationConfigsSchema,
      z.any().meta({ description: 'An array of Amazon Kinesis Data Firehose ARNs.' }),
    ),
    RedactedFields: z
      .intersection(
        RedactedFieldsSchema,
        z
          .any()
          .meta({
            description:
              'The parts of the request that you want redacted from the logs. For example, if you redact the cookie field, the cookie field in the firehose will be <code>xxx</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The Amazon Kinesis Data Firehose, <code>RedactedFields</code> information, and the web ACL Amazon Resource Name (ARN).</p>',
  })

export type LoggingConfiguration = z.infer<typeof LoggingConfigurationSchema>

export const GetLoggingConfigurationResponseSchema = z.object({
  LoggingConfiguration: z
    .intersection(
      LoggingConfigurationSchema,
      z.any().meta({ description: 'The <a>LoggingConfiguration</a> for the specified web ACL.' }),
    )
    .exactOptional(),
})

export type GetLoggingConfigurationResponse = z.infer<typeof GetLoggingConfigurationResponseSchema>

export const GetLoggingConfigurationRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the web ACL for which you want to get the <a>LoggingConfiguration</a>.',
      }),
  ),
})

export type GetLoggingConfigurationRequest = z.infer<typeof GetLoggingConfigurationRequestSchema>

export const PolicyStringSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(395000)

export type PolicyString = z.infer<typeof PolicyStringSchema>

export const GetPermissionPolicyResponseSchema = z.object({
  Policy: z
    .intersection(
      PolicyStringSchema,
      z.any().meta({ description: 'The IAM policy attached to the specified RuleGroup.' }),
    )
    .exactOptional(),
})

export type GetPermissionPolicyResponse = z.infer<typeof GetPermissionPolicyResponseSchema>

export const GetPermissionPolicyRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the RuleGroup for which you want to get the policy.',
      }),
  ),
})

export type GetPermissionPolicyRequest = z.infer<typeof GetPermissionPolicyRequestSchema>

export const GetRateBasedRuleResponseSchema = z.object({
  Rule: z
    .intersection(
      RateBasedRuleSchema,
      z
        .any()
        .meta({
          description:
            'Information about the <a>RateBasedRule</a> that you specified in the <code>GetRateBasedRule</code> request.',
        }),
    )
    .exactOptional(),
})

export type GetRateBasedRuleResponse = z.infer<typeof GetRateBasedRuleResponseSchema>

export const GetRateBasedRuleRequestSchema = z.object({
  RuleId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>RuleId</code> of the <a>RateBasedRule</a> that you want to get. <code>RuleId</code> is returned by <a>CreateRateBasedRule</a> and by <a>ListRateBasedRules</a>.',
      }),
  ),
})

export type GetRateBasedRuleRequest = z.infer<typeof GetRateBasedRuleRequestSchema>

export const ManagedKeySchema = z.string()

export type ManagedKey = z.infer<typeof ManagedKeySchema>

export const ManagedKeysSchema = z.array(ManagedKeySchema)

export type ManagedKeys = z.infer<typeof ManagedKeysSchema>

export const NextMarkerSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(1224)

export type NextMarker = z.infer<typeof NextMarkerSchema>

export const GetRateBasedRuleManagedKeysResponseSchema = z.object({
  ManagedKeys: z
    .intersection(
      ManagedKeysSchema,
      z
        .any()
        .meta({
          description:
            'An array of IP addresses that currently are blocked by the specified <a>RateBasedRule</a>. ',
        }),
    )
    .exactOptional(),
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z.any().meta({ description: 'A null value and not currently used.' }),
    )
    .exactOptional(),
})

export type GetRateBasedRuleManagedKeysResponse = z.infer<
  typeof GetRateBasedRuleManagedKeysResponseSchema
>

export const GetRateBasedRuleManagedKeysRequestSchema = z.object({
  RuleId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>RuleId</code> of the <a>RateBasedRule</a> for which you want to get a list of <code>ManagedKeys</code>. <code>RuleId</code> is returned by <a>CreateRateBasedRule</a> and by <a>ListRateBasedRules</a>.',
      }),
  ),
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description: 'A null value and not currently used. Do not include this in your request.',
        }),
    )
    .exactOptional(),
})

export type GetRateBasedRuleManagedKeysRequest = z.infer<
  typeof GetRateBasedRuleManagedKeysRequestSchema
>

export const GetRegexMatchSetResponseSchema = z.object({
  RegexMatchSet: z
    .intersection(
      RegexMatchSetSchema,
      z
        .any()
        .meta({
          description:
            'Information about the <a>RegexMatchSet</a> that you specified in the <code>GetRegexMatchSet</code> request. For more information, see <a>RegexMatchTuple</a>.',
        }),
    )
    .exactOptional(),
})

export type GetRegexMatchSetResponse = z.infer<typeof GetRegexMatchSetResponseSchema>

export const GetRegexMatchSetRequestSchema = z.object({
  RegexMatchSetId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>RegexMatchSetId</code> of the <a>RegexMatchSet</a> that you want to get. <code>RegexMatchSetId</code> is returned by <a>CreateRegexMatchSet</a> and by <a>ListRegexMatchSets</a>.',
      }),
  ),
})

export type GetRegexMatchSetRequest = z.infer<typeof GetRegexMatchSetRequestSchema>

export const GetRegexPatternSetResponseSchema = z.object({
  RegexPatternSet: z
    .intersection(
      RegexPatternSetSchema,
      z
        .any()
        .meta({
          description:
            'Information about the <a>RegexPatternSet</a> that you specified in the <code>GetRegexPatternSet</code> request, including the identifier of the pattern set and the regular expression patterns you want AWS WAF to search for. ',
        }),
    )
    .exactOptional(),
})

export type GetRegexPatternSetResponse = z.infer<typeof GetRegexPatternSetResponseSchema>

export const GetRegexPatternSetRequestSchema = z.object({
  RegexPatternSetId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>RegexPatternSetId</code> of the <a>RegexPatternSet</a> that you want to get. <code>RegexPatternSetId</code> is returned by <a>CreateRegexPatternSet</a> and by <a>ListRegexPatternSets</a>.',
      }),
  ),
})

export type GetRegexPatternSetRequest = z.infer<typeof GetRegexPatternSetRequestSchema>

export const GetRuleResponseSchema = z
  .object({
    Rule: z
      .intersection(
        RuleSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about the <a>Rule</a> that you specified in the <code>GetRule</code> request. For more information, see the following topics:</p> <ul> <li> <p> <a>Rule</a>: Contains <code>MetricName</code>, <code>Name</code>, an array of <code>Predicate</code> objects, and <code>RuleId</code> </p> </li> <li> <p> <a>Predicate</a>: Each <code>Predicate</code> object contains <code>DataId</code>, <code>Negated</code>, and <code>Type</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Rule: {
          MetricName: 'WAFByteHeaderRule',
          Name: 'WAFByteHeaderRule',
          Predicates: [{ DataId: 'MyByteMatchSetID', Negated: false, Type: 'ByteMatch' }],
          RuleId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
        },
      },
    ],
  })

export type GetRuleResponse = z.infer<typeof GetRuleResponseSchema>

export const GetRuleRequestSchema = z.object({
  RuleId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>RuleId</code> of the <a>Rule</a> that you want to get. <code>RuleId</code> is returned by <a>CreateRule</a> and by <a>ListRules</a>.',
      }),
  ),
})

export type GetRuleRequest = z.infer<typeof GetRuleRequestSchema>

export const GetRuleGroupResponseSchema = z.object({
  RuleGroup: z
    .intersection(
      RuleGroupSchema,
      z
        .any()
        .meta({
          description:
            'Information about the <a>RuleGroup</a> that you specified in the <code>GetRuleGroup</code> request. ',
        }),
    )
    .exactOptional(),
})

export type GetRuleGroupResponse = z.infer<typeof GetRuleGroupResponseSchema>

export const GetRuleGroupRequestSchema = z.object({
  RuleGroupId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>RuleGroupId</code> of the <a>RuleGroup</a> that you want to get. <code>RuleGroupId</code> is returned by <a>CreateRuleGroup</a> and by <a>ListRuleGroups</a>.',
      }),
  ),
})

export type GetRuleGroupRequest = z.infer<typeof GetRuleGroupRequestSchema>

export const IPStringSchema = z.string()

export type IPString = z.infer<typeof IPStringSchema>

export const CountrySchema = z.string()

export type Country = z.infer<typeof CountrySchema>

export const URIStringSchema = z.string()

export type URIString = z.infer<typeof URIStringSchema>

export const HTTPMethodSchema = z.string()

export type HTTPMethod = z.infer<typeof HTTPMethodSchema>

export const HTTPVersionSchema = z.string()

export type HTTPVersion = z.infer<typeof HTTPVersionSchema>

export const HeaderNameSchema = z.string()

export type HeaderName = z.infer<typeof HeaderNameSchema>

export const HeaderValueSchema = z.string()

export type HeaderValue = z.infer<typeof HeaderValueSchema>

export const HTTPHeaderSchema = z
  .object({
    Name: z
      .intersection(
        HeaderNameSchema,
        z.any().meta({ description: 'The name of one of the headers in the sampled web request.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        HeaderValueSchema,
        z
          .any()
          .meta({ description: 'The value of one of the headers in the sampled web request.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The response from a <a>GetSampledRequests</a> request includes an <code>HTTPHeader</code> complex type that appears as <code>Headers</code> in the response syntax. <code>HTTPHeader</code> contains the names and values of all of the headers that appear in one of the web requests that were returned by <code>GetSampledRequests</code>. </p>',
  })

export type HTTPHeader = z.infer<typeof HTTPHeaderSchema>

export const HTTPHeadersSchema = z.array(HTTPHeaderSchema)

export type HTTPHeaders = z.infer<typeof HTTPHeadersSchema>

export const HTTPRequestSchema = z
  .object({
    ClientIP: z
      .intersection(
        IPStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IP address that the request originated from. If the <code>WebACL</code> is associated with a CloudFront distribution, this is the value of one of the following fields in CloudFront access logs:</p> <ul> <li> <p> <code>c-ip</code>, if the viewer did not use an HTTP proxy or a load balancer to send the request</p> </li> <li> <p> <code>x-forwarded-for</code>, if the viewer did use an HTTP proxy or a load balancer to send the request</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Country: z
      .intersection(
        CountrySchema,
        z
          .any()
          .meta({
            description:
              'The two-letter country code for the country that the request originated from. For a current list of country codes, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2">ISO 3166-1 alpha-2</a>.',
          }),
      )
      .exactOptional(),
    URI: z
      .intersection(
        URIStringSchema,
        z
          .any()
          .meta({
            description:
              'The part of a web request that identifies the resource, for example, <code>/images/daily-ad.jpg</code>.',
          }),
      )
      .exactOptional(),
    Method: z
      .intersection(
        HTTPMethodSchema,
        z
          .any()
          .meta({
            description:
              'The HTTP method specified in the sampled web request. CloudFront supports the following methods: <code>DELETE</code>, <code>GET</code>, <code>HEAD</code>, <code>OPTIONS</code>, <code>PATCH</code>, <code>POST</code>, and <code>PUT</code>. ',
          }),
      )
      .exactOptional(),
    HTTPVersion: z
      .intersection(
        HTTPVersionSchema,
        z
          .any()
          .meta({
            description:
              'The HTTP version specified in the sampled web request, for example, <code>HTTP/1.1</code>.',
          }),
      )
      .exactOptional(),
    Headers: z
      .intersection(
        HTTPHeadersSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains two values for each header in the sampled web request: the name of the header and the value of the header.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The response from a <a>GetSampledRequests</a> request includes an <code>HTTPRequest</code> complex type that appears as <code>Request</code> in the response syntax. <code>HTTPRequest</code> contains information about one of the web requests that were returned by <code>GetSampledRequests</code>. </p>',
  })

export type HTTPRequest = z.infer<typeof HTTPRequestSchema>

export const SampleWeightSchema = z.int().min(0)

export type SampleWeight = z.infer<typeof SampleWeightSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ActionSchema = z.string()

export type Action = z.infer<typeof ActionSchema>

export const SampledHTTPRequestSchema = z
  .object({
    Request: z.intersection(
      HTTPRequestSchema,
      z
        .any()
        .meta({
          description: 'A complex type that contains detailed information about the request.',
        }),
    ),
    Weight: z.intersection(
      SampleWeightSchema,
      z
        .any()
        .meta({
          description:
            'A value that indicates how one result in the response relates proportionally to other results in the response. A result that has a weight of <code>2</code> represents roughly twice as many CloudFront web requests as a result that has a weight of <code>1</code>.',
        }),
    ),
    Timestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time at which AWS WAF received the request from your AWS resource, in Unix time format (in seconds).',
          }),
      )
      .exactOptional(),
    Action: z
      .intersection(
        ActionSchema,
        z
          .any()
          .meta({
            description:
              'The action for the <code>Rule</code> that the request matched: <code>ALLOW</code>, <code>BLOCK</code>, or <code>COUNT</code>.',
          }),
      )
      .exactOptional(),
    RuleWithinRuleGroup: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'This value is returned if the <code>GetSampledRequests</code> request specifies the ID of a <code>RuleGroup</code> rather than the ID of an individual rule. <code>RuleWithinRuleGroup</code> is the rule within the specified <code>RuleGroup</code> that matched the request listed in the response.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The response from a <a>GetSampledRequests</a> request includes a <code>SampledHTTPRequests</code> complex type that appears as <code>SampledRequests</code> in the response syntax. <code>SampledHTTPRequests</code> contains one <code>SampledHTTPRequest</code> object for each web request that is returned by <code>GetSampledRequests</code>.</p>',
  })

export type SampledHTTPRequest = z.infer<typeof SampledHTTPRequestSchema>

export const SampledHTTPRequestsSchema = z.array(SampledHTTPRequestSchema)

export type SampledHTTPRequests = z.infer<typeof SampledHTTPRequestsSchema>

export const PopulationSizeSchema = z.int()

export type PopulationSize = z.infer<typeof PopulationSizeSchema>

export const TimeWindowSchema = z
  .object({
    StartTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The beginning of the time range from which you want <code>GetSampledRequests</code> to return a sample of the requests that your AWS resource received. You must specify the date and time in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours.',
        }),
    ),
    EndTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The end of the time range from which you want <code>GetSampledRequests</code> to return a sample of the requests that your AWS resource received. You must specify the date and time in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>In a <a>GetSampledRequests</a> request, the <code>StartTime</code> and <code>EndTime</code> objects specify the time range for which you want AWS WAF to return a sample of web requests.</p> <p>You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. </p> <p>In a <a>GetSampledRequests</a> response, the <code>StartTime</code> and <code>EndTime</code> objects specify the time range for which AWS WAF actually returned a sample of web requests. AWS WAF gets the specified number of requests from among the first 5,000 requests that your AWS resource receives during the specified time period. If your resource receives more than 5,000 requests during that period, AWS WAF stops sampling after the 5,000th request. In that case, <code>EndTime</code> is the time that AWS WAF received the 5,000th request. </p>',
  })

export type TimeWindow = z.infer<typeof TimeWindowSchema>

export const GetSampledRequestsResponseSchema = z
  .object({
    SampledRequests: z
      .intersection(
        SampledHTTPRequestsSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains detailed information about each of the requests in the sample.',
          }),
      )
      .exactOptional(),
    PopulationSize: z
      .intersection(
        PopulationSizeSchema,
        z
          .any()
          .meta({
            description:
              'The total number of requests from which <code>GetSampledRequests</code> got a sample of <code>MaxItems</code> requests. If <code>PopulationSize</code> is less than <code>MaxItems</code>, the sample includes every request that your AWS resource received during the specified time range.',
          }),
      )
      .exactOptional(),
    TimeWindow: z
      .intersection(
        TimeWindowSchema,
        z
          .any()
          .meta({
            description:
              'Usually, <code>TimeWindow</code> is the time range that you specified in the <code>GetSampledRequests</code> request. However, if your AWS resource received more than 5,000 requests during the time range that you specified in the request, <code>GetSampledRequests</code> returns the time range for the first 5,000 requests. Times are in Coordinated Universal Time (UTC) format.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type GetSampledRequestsResponse = z.infer<typeof GetSampledRequestsResponseSchema>

export const GetSampledRequestsMaxItemsSchema = z.int().min(1).max(500)

export type GetSampledRequestsMaxItems = z.infer<typeof GetSampledRequestsMaxItemsSchema>

export const GetSampledRequestsRequestSchema = z.object({
  WebAclId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>WebACLId</code> of the <code>WebACL</code> for which you want <code>GetSampledRequests</code> to return a sample of requests.',
      }),
  ),
  RuleId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          "<p> <code>RuleId</code> is one of three values:</p> <ul> <li> <p>The <code>RuleId</code> of the <code>Rule</code> or the <code>RuleGroupId</code> of the <code>RuleGroup</code> for which you want <code>GetSampledRequests</code> to return a sample of requests.</p> </li> <li> <p> <code>Default_Action</code>, which causes <code>GetSampledRequests</code> to return a sample of the requests that didn't match any of the rules in the specified <code>WebACL</code>.</p> </li> </ul>",
      }),
  ),
  TimeWindow: z.intersection(
    TimeWindowSchema,
    z
      .any()
      .meta({
        description:
          'The start date and time and the end date and time of the range for which you want <code>GetSampledRequests</code> to return a sample of requests. You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours.',
      }),
  ),
  MaxItems: z.intersection(
    GetSampledRequestsMaxItemsSchema,
    z
      .any()
      .meta({
        description:
          'The number of requests that you want AWS WAF to return from among the first 5,000 requests that your AWS resource received during the time range. If your resource received fewer requests than the value of <code>MaxItems</code>, <code>GetSampledRequests</code> returns information about all of them. ',
      }),
  ),
})

export type GetSampledRequestsRequest = z.infer<typeof GetSampledRequestsRequestSchema>

export const GetSizeConstraintSetResponseSchema = z
  .object({
    SizeConstraintSet: z
      .intersection(
        SizeConstraintSetSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about the <a>SizeConstraintSet</a> that you specified in the <code>GetSizeConstraintSet</code> request. For more information, see the following topics:</p> <ul> <li> <p> <a>SizeConstraintSet</a>: Contains <code>SizeConstraintSetId</code>, <code>SizeConstraints</code>, and <code>Name</code> </p> </li> <li> <p> <code>SizeConstraints</code>: Contains an array of <a>SizeConstraint</a> objects. Each <code>SizeConstraint</code> object contains <a>FieldToMatch</a>, <code>TextTransformation</code>, <code>ComparisonOperator</code>, and <code>Size</code> </p> </li> <li> <p> <a>FieldToMatch</a>: Contains <code>Data</code> and <code>Type</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type GetSizeConstraintSetResponse = z.infer<typeof GetSizeConstraintSetResponseSchema>

export const GetSizeConstraintSetRequestSchema = z.object({
  SizeConstraintSetId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>SizeConstraintSetId</code> of the <a>SizeConstraintSet</a> that you want to get. <code>SizeConstraintSetId</code> is returned by <a>CreateSizeConstraintSet</a> and by <a>ListSizeConstraintSets</a>.',
      }),
  ),
})

export type GetSizeConstraintSetRequest = z.infer<typeof GetSizeConstraintSetRequestSchema>

export const GetSqlInjectionMatchSetResponseSchema = z
  .object({
    SqlInjectionMatchSet: z
      .intersection(
        SqlInjectionMatchSetSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about the <a>SqlInjectionMatchSet</a> that you specified in the <code>GetSqlInjectionMatchSet</code> request. For more information, see the following topics:</p> <ul> <li> <p> <a>SqlInjectionMatchSet</a>: Contains <code>Name</code>, <code>SqlInjectionMatchSetId</code>, and an array of <code>SqlInjectionMatchTuple</code> objects</p> </li> <li> <p> <a>SqlInjectionMatchTuple</a>: Each <code>SqlInjectionMatchTuple</code> object contains <code>FieldToMatch</code> and <code>TextTransformation</code> </p> </li> <li> <p> <a>FieldToMatch</a>: Contains <code>Data</code> and <code>Type</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The response to a <a>GetSqlInjectionMatchSet</a> request.',
    examples: [
      {
        SqlInjectionMatchSet: {
          Name: 'MySQLInjectionMatchSet',
          SqlInjectionMatchSetId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
          SqlInjectionMatchTuples: [
            { FieldToMatch: { Type: 'QUERY_STRING' }, TextTransformation: 'URL_DECODE' },
          ],
        },
      },
    ],
  })

export type GetSqlInjectionMatchSetResponse = z.infer<typeof GetSqlInjectionMatchSetResponseSchema>

export const GetSqlInjectionMatchSetRequestSchema = z
  .object({
    SqlInjectionMatchSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>SqlInjectionMatchSetId</code> of the <a>SqlInjectionMatchSet</a> that you want to get. <code>SqlInjectionMatchSetId</code> is returned by <a>CreateSqlInjectionMatchSet</a> and by <a>ListSqlInjectionMatchSets</a>.',
        }),
    ),
  })
  .meta({ description: 'A request to get a <a>SqlInjectionMatchSet</a>.' })

export type GetSqlInjectionMatchSetRequest = z.infer<typeof GetSqlInjectionMatchSetRequestSchema>

export const GetWebACLResponseSchema = z
  .object({
    WebACL: z
      .intersection(
        WebACLSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about the <a>WebACL</a> that you specified in the <code>GetWebACL</code> request. For more information, see the following topics:</p> <ul> <li> <p> <a>WebACL</a>: Contains <code>DefaultAction</code>, <code>MetricName</code>, <code>Name</code>, an array of <code>Rule</code> objects, and <code>WebACLId</code> </p> </li> <li> <p> <code>DefaultAction</code> (Data type is <a>WafAction</a>): Contains <code>Type</code> </p> </li> <li> <p> <code>Rules</code>: Contains an array of <code>ActivatedRule</code> objects, which contain <code>Action</code>, <code>Priority</code>, and <code>RuleId</code> </p> </li> <li> <p> <code>Action</code>: Contains <code>Type</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        WebACL: {
          DefaultAction: { Type: 'ALLOW' },
          MetricName: 'CreateExample',
          Name: 'CreateExample',
          Rules: [{ Action: { Type: 'ALLOW' }, Priority: 1, RuleId: 'WAFRule-1-Example' }],
          WebACLId: 'createwebacl-1472061481310',
        },
      },
    ],
  })

export type GetWebACLResponse = z.infer<typeof GetWebACLResponseSchema>

export const GetWebACLRequestSchema = z.object({
  WebACLId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>WebACLId</code> of the <a>WebACL</a> that you want to get. <code>WebACLId</code> is returned by <a>CreateWebACL</a> and by <a>ListWebACLs</a>.',
      }),
  ),
})

export type GetWebACLRequest = z.infer<typeof GetWebACLRequestSchema>

export const WebACLSummarySchema = z
  .object({
    WebACLId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique identifier for a <code>WebACL</code>. You use <code>WebACLId</code> to get information about a <code>WebACL</code> (see <a>GetWebACL</a>), update a <code>WebACL</code> (see <a>UpdateWebACL</a>), and delete a <code>WebACL</code> from AWS WAF (see <a>DeleteWebACL</a>).</p> <p> <code>WebACLId</code> is returned by <a>CreateWebACL</a> and by <a>ListWebACLs</a>.</p>',
        }),
    ),
    Name: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "A friendly name or description of the <a>WebACL</a>. You can't change the name of a <code>WebACL</code> after you create it.",
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains the identifier and the name or description of the <a>WebACL</a>.</p>',
  })

export type WebACLSummary = z.infer<typeof WebACLSummarySchema>

export const GetWebACLForResourceResponseSchema = z.object({
  WebACLSummary: z
    .intersection(
      WebACLSummarySchema,
      z
        .any()
        .meta({
          description:
            'Information about the web ACL that you specified in the <code>GetWebACLForResource</code> request. If there is no associated resource, a null WebACLSummary is returned.',
        }),
    )
    .exactOptional(),
})

export type GetWebACLForResourceResponse = z.infer<typeof GetWebACLForResourceResponseSchema>

export const GetWebACLForResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN (Amazon Resource Name) of the resource for which to get the web ACL, either an application load balancer or Amazon API Gateway stage.</p> <p>The ARN should be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:aws:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Amazon API Gateway stage: <code>arn:aws:apigateway:<i>region</i>::/restapis/<i>api-id</i>/stages/<i>stage-name</i> </code> </p> </li> </ul>',
      }),
  ),
})

export type GetWebACLForResourceRequest = z.infer<typeof GetWebACLForResourceRequestSchema>

export const GetXssMatchSetResponseSchema = z
  .object({
    XssMatchSet: z
      .intersection(
        XssMatchSetSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information about the <a>XssMatchSet</a> that you specified in the <code>GetXssMatchSet</code> request. For more information, see the following topics:</p> <ul> <li> <p> <a>XssMatchSet</a>: Contains <code>Name</code>, <code>XssMatchSetId</code>, and an array of <code>XssMatchTuple</code> objects</p> </li> <li> <p> <a>XssMatchTuple</a>: Each <code>XssMatchTuple</code> object contains <code>FieldToMatch</code> and <code>TextTransformation</code> </p> </li> <li> <p> <a>FieldToMatch</a>: Contains <code>Data</code> and <code>Type</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The response to a <a>GetXssMatchSet</a> request.',
    examples: [
      {
        XssMatchSet: {
          Name: 'MySampleXssMatchSet',
          XssMatchSetId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
          XssMatchTuples: [
            { FieldToMatch: { Type: 'QUERY_STRING' }, TextTransformation: 'URL_DECODE' },
          ],
        },
      },
    ],
  })

export type GetXssMatchSetResponse = z.infer<typeof GetXssMatchSetResponseSchema>

export const GetXssMatchSetRequestSchema = z
  .object({
    XssMatchSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>XssMatchSetId</code> of the <a>XssMatchSet</a> that you want to get. <code>XssMatchSetId</code> is returned by <a>CreateXssMatchSet</a> and by <a>ListXssMatchSets</a>.',
        }),
    ),
  })
  .meta({ description: 'A request to get an <a>XssMatchSet</a>.' })

export type GetXssMatchSetRequest = z.infer<typeof GetXssMatchSetRequestSchema>

export const ListActivatedRulesInRuleGroupResponseSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you have more <code>ActivatedRules</code> than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>ActivatedRules</code>, submit another <code>ListActivatedRulesInRuleGroup</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
        }),
    )
    .exactOptional(),
  ActivatedRules: z
    .intersection(
      ActivatedRulesSchema,
      z.any().meta({ description: 'An array of <code>ActivatedRules</code> objects.' }),
    )
    .exactOptional(),
})

export type ListActivatedRulesInRuleGroupResponse = z.infer<
  typeof ListActivatedRulesInRuleGroupResponseSchema
>

export const PaginationLimitSchema = z.int().min(0).max(100)

export type PaginationLimit = z.infer<typeof PaginationLimitSchema>

export const ListActivatedRulesInRuleGroupRequestSchema = z.object({
  RuleGroupId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>RuleGroupId</code> of the <a>RuleGroup</a> for which you want to get a list of <a>ActivatedRule</a> objects.',
        }),
    )
    .exactOptional(),
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you specify a value for <code>Limit</code> and you have more <code>ActivatedRules</code> than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>ActivatedRules</code>. For the second and subsequent <code>ListActivatedRulesInRuleGroup</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>ActivatedRules</code>.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PaginationLimitSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of <code>ActivatedRules</code> that you want AWS WAF to return for this request. If you have more <code>ActivatedRules</code> than the number that you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>ActivatedRules</code>.',
        }),
    )
    .exactOptional(),
})

export type ListActivatedRulesInRuleGroupRequest = z.infer<
  typeof ListActivatedRulesInRuleGroupRequestSchema
>

export const ByteMatchSetSummarySchema = z
  .object({
    ByteMatchSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The <code>ByteMatchSetId</code> for a <code>ByteMatchSet</code>. You use <code>ByteMatchSetId</code> to get information about a <code>ByteMatchSet</code>, update a <code>ByteMatchSet</code>, remove a <code>ByteMatchSet</code> from a <code>Rule</code>, and delete a <code>ByteMatchSet</code> from AWS WAF.</p> <p> <code>ByteMatchSetId</code> is returned by <a>CreateByteMatchSet</a> and by <a>ListByteMatchSets</a>.</p>',
        }),
    ),
    Name: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "A friendly name or description of the <a>ByteMatchSet</a>. You can't change <code>Name</code> after you create a <code>ByteMatchSet</code>.",
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returned by <a>ListByteMatchSets</a>. Each <code>ByteMatchSetSummary</code> object includes the <code>Name</code> and <code>ByteMatchSetId</code> for one <a>ByteMatchSet</a>.</p>',
  })

export type ByteMatchSetSummary = z.infer<typeof ByteMatchSetSummarySchema>

export const ByteMatchSetSummariesSchema = z.array(ByteMatchSetSummarySchema)

export type ByteMatchSetSummaries = z.infer<typeof ByteMatchSetSummariesSchema>

export const ListByteMatchSetsResponseSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you have more <code>ByteMatchSet</code> objects than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>ByteMatchSet</code> objects, submit another <code>ListByteMatchSets</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
        }),
    )
    .exactOptional(),
  ByteMatchSets: z
    .intersection(
      ByteMatchSetSummariesSchema,
      z.any().meta({ description: 'An array of <a>ByteMatchSetSummary</a> objects.' }),
    )
    .exactOptional(),
})

export type ListByteMatchSetsResponse = z.infer<typeof ListByteMatchSetsResponseSchema>

export const ListByteMatchSetsRequestSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you specify a value for <code>Limit</code> and you have more <code>ByteMatchSets</code> than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>ByteMatchSets</code>. For the second and subsequent <code>ListByteMatchSets</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>ByteMatchSets</code>.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PaginationLimitSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of <code>ByteMatchSet</code> objects that you want AWS WAF to return for this request. If you have more <code>ByteMatchSets</code> objects than the number you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>ByteMatchSet</code> objects.',
        }),
    )
    .exactOptional(),
})

export type ListByteMatchSetsRequest = z.infer<typeof ListByteMatchSetsRequestSchema>

export const GeoMatchSetSummarySchema = z
  .object({
    GeoMatchSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>GeoMatchSetId</code> for an <a>GeoMatchSet</a>. You can use <code>GeoMatchSetId</code> in a <a>GetGeoMatchSet</a> request to get detailed information about an <a>GeoMatchSet</a>.',
        }),
    ),
    Name: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "A friendly name or description of the <a>GeoMatchSet</a>. You can't change the name of an <code>GeoMatchSet</code> after you create it.",
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains the identifier and the name of the <code>GeoMatchSet</code>.</p>',
  })

export type GeoMatchSetSummary = z.infer<typeof GeoMatchSetSummarySchema>

export const GeoMatchSetSummariesSchema = z.array(GeoMatchSetSummarySchema)

export type GeoMatchSetSummaries = z.infer<typeof GeoMatchSetSummariesSchema>

export const ListGeoMatchSetsResponseSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you have more <code>GeoMatchSet</code> objects than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>GeoMatchSet</code> objects, submit another <code>ListGeoMatchSets</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
        }),
    )
    .exactOptional(),
  GeoMatchSets: z
    .intersection(
      GeoMatchSetSummariesSchema,
      z.any().meta({ description: 'An array of <a>GeoMatchSetSummary</a> objects.' }),
    )
    .exactOptional(),
})

export type ListGeoMatchSetsResponse = z.infer<typeof ListGeoMatchSetsResponseSchema>

export const ListGeoMatchSetsRequestSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you specify a value for <code>Limit</code> and you have more <code>GeoMatchSet</code>s than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>GeoMatchSet</code> objects. For the second and subsequent <code>ListGeoMatchSets</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>GeoMatchSet</code> objects.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PaginationLimitSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of <code>GeoMatchSet</code> objects that you want AWS WAF to return for this request. If you have more <code>GeoMatchSet</code> objects than the number you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>GeoMatchSet</code> objects.',
        }),
    )
    .exactOptional(),
})

export type ListGeoMatchSetsRequest = z.infer<typeof ListGeoMatchSetsRequestSchema>

export const IPSetSummarySchema = z
  .object({
    IPSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>IPSetId</code> for an <a>IPSet</a>. You can use <code>IPSetId</code> in a <a>GetIPSet</a> request to get detailed information about an <a>IPSet</a>.',
        }),
    ),
    Name: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "A friendly name or description of the <a>IPSet</a>. You can't change the name of an <code>IPSet</code> after you create it.",
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains the identifier and the name of the <code>IPSet</code>.</p>',
  })

export type IPSetSummary = z.infer<typeof IPSetSummarySchema>

export const IPSetSummariesSchema = z.array(IPSetSummarySchema)

export type IPSetSummaries = z.infer<typeof IPSetSummariesSchema>

export const ListIPSetsResponseSchema = z
  .object({
    NextMarker: z
      .intersection(
        NextMarkerSchema,
        z
          .any()
          .meta({
            description:
              'To list more <code>IPSet</code> objects, submit another <code>ListIPSets</code> request, and in the next request use the <code>NextMarker</code> response value as the <code>NextMarker</code> value.',
          }),
      )
      .exactOptional(),
    IPSets: z
      .intersection(
        IPSetSummariesSchema,
        z.any().meta({ description: 'An array of <a>IPSetSummary</a> objects.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        IPSets: [{ IPSetId: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f', Name: 'MyIPSetFriendlyName' }],
      },
    ],
  })

export type ListIPSetsResponse = z.infer<typeof ListIPSetsResponseSchema>

export const ListIPSetsRequestSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>IPSets</code>. For the second and subsequent <code>ListIPSets</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>IPSets</code>.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PaginationLimitSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of <code>IPSet</code> objects that you want AWS WAF to return for this request. If you have more <code>IPSet</code> objects than the number you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>IPSet</code> objects.',
        }),
    )
    .exactOptional(),
})

export type ListIPSetsRequest = z.infer<typeof ListIPSetsRequestSchema>

export const LoggingConfigurationsSchema = z.array(LoggingConfigurationSchema)

export type LoggingConfigurations = z.infer<typeof LoggingConfigurationsSchema>

export const ListLoggingConfigurationsResponseSchema = z.object({
  LoggingConfigurations: z
    .intersection(
      LoggingConfigurationsSchema,
      z.any().meta({ description: 'An array of <a>LoggingConfiguration</a> objects.' }),
    )
    .exactOptional(),
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you have more <code>LoggingConfigurations</code> than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>LoggingConfigurations</code>, submit another <code>ListLoggingConfigurations</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
        }),
    )
    .exactOptional(),
})

export type ListLoggingConfigurationsResponse = z.infer<
  typeof ListLoggingConfigurationsResponseSchema
>

export const ListLoggingConfigurationsRequestSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you specify a value for <code>Limit</code> and you have more <code>LoggingConfigurations</code> than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>LoggingConfigurations</code>. For the second and subsequent <code>ListLoggingConfigurations</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>ListLoggingConfigurations</code>.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PaginationLimitSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of <code>LoggingConfigurations</code> that you want AWS WAF to return for this request. If you have more <code>LoggingConfigurations</code> than the number that you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>LoggingConfigurations</code>.',
        }),
    )
    .exactOptional(),
})

export type ListLoggingConfigurationsRequest = z.infer<
  typeof ListLoggingConfigurationsRequestSchema
>

export const RuleSummarySchema = z
  .object({
    RuleId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique identifier for a <code>Rule</code>. You use <code>RuleId</code> to get more information about a <code>Rule</code> (see <a>GetRule</a>), update a <code>Rule</code> (see <a>UpdateRule</a>), insert a <code>Rule</code> into a <code>WebACL</code> or delete one from a <code>WebACL</code> (see <a>UpdateWebACL</a>), or delete a <code>Rule</code> from AWS WAF (see <a>DeleteRule</a>).</p> <p> <code>RuleId</code> is returned by <a>CreateRule</a> and by <a>ListRules</a>.</p>',
        }),
    ),
    Name: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "A friendly name or description of the <a>Rule</a>. You can't change the name of a <code>Rule</code> after you create it.",
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains the identifier and the friendly name or description of the <code>Rule</code>.</p>',
  })

export type RuleSummary = z.infer<typeof RuleSummarySchema>

export const RuleSummariesSchema = z.array(RuleSummarySchema)

export type RuleSummaries = z.infer<typeof RuleSummariesSchema>

export const ListRateBasedRulesResponseSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you have more <code>Rules</code> than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>Rules</code>, submit another <code>ListRateBasedRules</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
        }),
    )
    .exactOptional(),
  Rules: z
    .intersection(
      RuleSummariesSchema,
      z.any().meta({ description: 'An array of <a>RuleSummary</a> objects.' }),
    )
    .exactOptional(),
})

export type ListRateBasedRulesResponse = z.infer<typeof ListRateBasedRulesResponseSchema>

export const ListRateBasedRulesRequestSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you specify a value for <code>Limit</code> and you have more <code>Rules</code> than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>Rules</code>. For the second and subsequent <code>ListRateBasedRules</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>Rules</code>.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PaginationLimitSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of <code>Rules</code> that you want AWS WAF to return for this request. If you have more <code>Rules</code> than the number that you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>Rules</code>.',
        }),
    )
    .exactOptional(),
})

export type ListRateBasedRulesRequest = z.infer<typeof ListRateBasedRulesRequestSchema>

export const RegexMatchSetSummarySchema = z
  .object({
    RegexMatchSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The <code>RegexMatchSetId</code> for a <code>RegexMatchSet</code>. You use <code>RegexMatchSetId</code> to get information about a <code>RegexMatchSet</code>, update a <code>RegexMatchSet</code>, remove a <code>RegexMatchSet</code> from a <code>Rule</code>, and delete a <code>RegexMatchSet</code> from AWS WAF.</p> <p> <code>RegexMatchSetId</code> is returned by <a>CreateRegexMatchSet</a> and by <a>ListRegexMatchSets</a>.</p>',
        }),
    ),
    Name: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "A friendly name or description of the <a>RegexMatchSet</a>. You can't change <code>Name</code> after you create a <code>RegexMatchSet</code>.",
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returned by <a>ListRegexMatchSets</a>. Each <code>RegexMatchSetSummary</code> object includes the <code>Name</code> and <code>RegexMatchSetId</code> for one <a>RegexMatchSet</a>.</p>',
  })

export type RegexMatchSetSummary = z.infer<typeof RegexMatchSetSummarySchema>

export const RegexMatchSetSummariesSchema = z.array(RegexMatchSetSummarySchema)

export type RegexMatchSetSummaries = z.infer<typeof RegexMatchSetSummariesSchema>

export const ListRegexMatchSetsResponseSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you have more <code>RegexMatchSet</code> objects than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>RegexMatchSet</code> objects, submit another <code>ListRegexMatchSets</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
        }),
    )
    .exactOptional(),
  RegexMatchSets: z
    .intersection(
      RegexMatchSetSummariesSchema,
      z.any().meta({ description: 'An array of <a>RegexMatchSetSummary</a> objects.' }),
    )
    .exactOptional(),
})

export type ListRegexMatchSetsResponse = z.infer<typeof ListRegexMatchSetsResponseSchema>

export const ListRegexMatchSetsRequestSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you specify a value for <code>Limit</code> and you have more <code>RegexMatchSet</code> objects than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>ByteMatchSets</code>. For the second and subsequent <code>ListRegexMatchSets</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>RegexMatchSet</code> objects.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PaginationLimitSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of <code>RegexMatchSet</code> objects that you want AWS WAF to return for this request. If you have more <code>RegexMatchSet</code> objects than the number you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>RegexMatchSet</code> objects.',
        }),
    )
    .exactOptional(),
})

export type ListRegexMatchSetsRequest = z.infer<typeof ListRegexMatchSetsRequestSchema>

export const RegexPatternSetSummarySchema = z
  .object({
    RegexPatternSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The <code>RegexPatternSetId</code> for a <code>RegexPatternSet</code>. You use <code>RegexPatternSetId</code> to get information about a <code>RegexPatternSet</code>, update a <code>RegexPatternSet</code>, remove a <code>RegexPatternSet</code> from a <code>RegexMatchSet</code>, and delete a <code>RegexPatternSet</code> from AWS WAF.</p> <p> <code>RegexPatternSetId</code> is returned by <a>CreateRegexPatternSet</a> and by <a>ListRegexPatternSets</a>.</p>',
        }),
    ),
    Name: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "A friendly name or description of the <a>RegexPatternSet</a>. You can't change <code>Name</code> after you create a <code>RegexPatternSet</code>.",
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returned by <a>ListRegexPatternSets</a>. Each <code>RegexPatternSetSummary</code> object includes the <code>Name</code> and <code>RegexPatternSetId</code> for one <a>RegexPatternSet</a>.</p>',
  })

export type RegexPatternSetSummary = z.infer<typeof RegexPatternSetSummarySchema>

export const RegexPatternSetSummariesSchema = z.array(RegexPatternSetSummarySchema)

export type RegexPatternSetSummaries = z.infer<typeof RegexPatternSetSummariesSchema>

export const ListRegexPatternSetsResponseSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you have more <code>RegexPatternSet</code> objects than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>RegexPatternSet</code> objects, submit another <code>ListRegexPatternSets</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
        }),
    )
    .exactOptional(),
  RegexPatternSets: z
    .intersection(
      RegexPatternSetSummariesSchema,
      z.any().meta({ description: 'An array of <a>RegexPatternSetSummary</a> objects.' }),
    )
    .exactOptional(),
})

export type ListRegexPatternSetsResponse = z.infer<typeof ListRegexPatternSetsResponseSchema>

export const ListRegexPatternSetsRequestSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you specify a value for <code>Limit</code> and you have more <code>RegexPatternSet</code> objects than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>RegexPatternSet</code> objects. For the second and subsequent <code>ListRegexPatternSets</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>RegexPatternSet</code> objects.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PaginationLimitSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of <code>RegexPatternSet</code> objects that you want AWS WAF to return for this request. If you have more <code>RegexPatternSet</code> objects than the number you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>RegexPatternSet</code> objects.',
        }),
    )
    .exactOptional(),
})

export type ListRegexPatternSetsRequest = z.infer<typeof ListRegexPatternSetsRequestSchema>

export const ResourceArnsSchema = z.array(ResourceArnSchema)

export type ResourceArns = z.infer<typeof ResourceArnsSchema>

export const ListResourcesForWebACLResponseSchema = z.object({
  ResourceArns: z
    .intersection(
      ResourceArnsSchema,
      z
        .any()
        .meta({
          description:
            'An array of ARNs (Amazon Resource Names) of the resources associated with the specified web ACL. An array with zero elements is returned if there are no resources associated with the web ACL.',
        }),
    )
    .exactOptional(),
})

export type ListResourcesForWebACLResponse = z.infer<typeof ListResourcesForWebACLResponseSchema>

export const ResourceTypeSchema = z.enum(['APPLICATION_LOAD_BALANCER', 'API_GATEWAY'])

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const ListResourcesForWebACLRequestSchema = z.object({
  WebACLId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier (ID) of the web ACL for which to list the associated resources.',
      }),
  ),
  ResourceType: z
    .intersection(
      ResourceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of resource to list, either an application load balancer or Amazon API Gateway.',
        }),
    )
    .exactOptional(),
})

export type ListResourcesForWebACLRequest = z.infer<typeof ListResourcesForWebACLRequestSchema>

export const RuleGroupSummarySchema = z
  .object({
    RuleGroupId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique identifier for a <code>RuleGroup</code>. You use <code>RuleGroupId</code> to get more information about a <code>RuleGroup</code> (see <a>GetRuleGroup</a>), update a <code>RuleGroup</code> (see <a>UpdateRuleGroup</a>), insert a <code>RuleGroup</code> into a <code>WebACL</code> or delete one from a <code>WebACL</code> (see <a>UpdateWebACL</a>), or delete a <code>RuleGroup</code> from AWS WAF (see <a>DeleteRuleGroup</a>).</p> <p> <code>RuleGroupId</code> is returned by <a>CreateRuleGroup</a> and by <a>ListRuleGroups</a>.</p>',
        }),
    ),
    Name: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "A friendly name or description of the <a>RuleGroup</a>. You can't change the name of a <code>RuleGroup</code> after you create it.",
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Contains the identifier and the friendly name or description of the <code>RuleGroup</code>.</p>',
  })

export type RuleGroupSummary = z.infer<typeof RuleGroupSummarySchema>

export const RuleGroupSummariesSchema = z.array(RuleGroupSummarySchema)

export type RuleGroupSummaries = z.infer<typeof RuleGroupSummariesSchema>

export const ListRuleGroupsResponseSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you have more <code>RuleGroups</code> than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>RuleGroups</code>, submit another <code>ListRuleGroups</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
        }),
    )
    .exactOptional(),
  RuleGroups: z
    .intersection(
      RuleGroupSummariesSchema,
      z.any().meta({ description: 'An array of <a>RuleGroup</a> objects.' }),
    )
    .exactOptional(),
})

export type ListRuleGroupsResponse = z.infer<typeof ListRuleGroupsResponseSchema>

export const ListRuleGroupsRequestSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you specify a value for <code>Limit</code> and you have more <code>RuleGroups</code> than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>RuleGroups</code>. For the second and subsequent <code>ListRuleGroups</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>RuleGroups</code>.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PaginationLimitSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of <code>RuleGroups</code> that you want AWS WAF to return for this request. If you have more <code>RuleGroups</code> than the number that you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>RuleGroups</code>.',
        }),
    )
    .exactOptional(),
})

export type ListRuleGroupsRequest = z.infer<typeof ListRuleGroupsRequestSchema>

export const ListRulesResponseSchema = z
  .object({
    NextMarker: z
      .intersection(
        NextMarkerSchema,
        z
          .any()
          .meta({
            description:
              'If you have more <code>Rules</code> than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>Rules</code>, submit another <code>ListRules</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
          }),
      )
      .exactOptional(),
    Rules: z
      .intersection(
        RuleSummariesSchema,
        z.any().meta({ description: 'An array of <a>RuleSummary</a> objects.' }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ Rules: [{ Name: 'WAFByteHeaderRule', RuleId: 'WAFRule-1-Example' }] }] })

export type ListRulesResponse = z.infer<typeof ListRulesResponseSchema>

export const ListRulesRequestSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you specify a value for <code>Limit</code> and you have more <code>Rules</code> than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>Rules</code>. For the second and subsequent <code>ListRules</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>Rules</code>.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PaginationLimitSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of <code>Rules</code> that you want AWS WAF to return for this request. If you have more <code>Rules</code> than the number that you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>Rules</code>.',
        }),
    )
    .exactOptional(),
})

export type ListRulesRequest = z.infer<typeof ListRulesRequestSchema>

export const SizeConstraintSetSummarySchema = z
  .object({
    SizeConstraintSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique identifier for a <code>SizeConstraintSet</code>. You use <code>SizeConstraintSetId</code> to get information about a <code>SizeConstraintSet</code> (see <a>GetSizeConstraintSet</a>), update a <code>SizeConstraintSet</code> (see <a>UpdateSizeConstraintSet</a>), insert a <code>SizeConstraintSet</code> into a <code>Rule</code> or delete one from a <code>Rule</code> (see <a>UpdateRule</a>), and delete a <code>SizeConstraintSet</code> from AWS WAF (see <a>DeleteSizeConstraintSet</a>).</p> <p> <code>SizeConstraintSetId</code> is returned by <a>CreateSizeConstraintSet</a> and by <a>ListSizeConstraintSets</a>.</p>',
        }),
    ),
    Name: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the <code>SizeConstraintSet</code>, if any.' }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The <code>Id</code> and <code>Name</code> of a <code>SizeConstraintSet</code>.</p>',
  })

export type SizeConstraintSetSummary = z.infer<typeof SizeConstraintSetSummarySchema>

export const SizeConstraintSetSummariesSchema = z.array(SizeConstraintSetSummarySchema)

export type SizeConstraintSetSummaries = z.infer<typeof SizeConstraintSetSummariesSchema>

export const ListSizeConstraintSetsResponseSchema = z
  .object({
    NextMarker: z
      .intersection(
        NextMarkerSchema,
        z
          .any()
          .meta({
            description:
              'If you have more <code>SizeConstraintSet</code> objects than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>SizeConstraintSet</code> objects, submit another <code>ListSizeConstraintSets</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
          }),
      )
      .exactOptional(),
    SizeConstraintSets: z
      .intersection(
        SizeConstraintSetSummariesSchema,
        z.any().meta({ description: 'An array of <a>SizeConstraintSetSummary</a> objects.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        SizeConstraintSets: [
          {
            Name: 'MySampleSizeConstraintSet',
            SizeConstraintSetId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
          },
        ],
      },
    ],
  })

export type ListSizeConstraintSetsResponse = z.infer<typeof ListSizeConstraintSetsResponseSchema>

export const ListSizeConstraintSetsRequestSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you specify a value for <code>Limit</code> and you have more <code>SizeConstraintSets</code> than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>SizeConstraintSets</code>. For the second and subsequent <code>ListSizeConstraintSets</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>SizeConstraintSets</code>.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PaginationLimitSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of <code>SizeConstraintSet</code> objects that you want AWS WAF to return for this request. If you have more <code>SizeConstraintSets</code> objects than the number you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>SizeConstraintSet</code> objects.',
        }),
    )
    .exactOptional(),
})

export type ListSizeConstraintSetsRequest = z.infer<typeof ListSizeConstraintSetsRequestSchema>

export const SqlInjectionMatchSetSummarySchema = z
  .object({
    SqlInjectionMatchSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique identifier for a <code>SqlInjectionMatchSet</code>. You use <code>SqlInjectionMatchSetId</code> to get information about a <code>SqlInjectionMatchSet</code> (see <a>GetSqlInjectionMatchSet</a>), update a <code>SqlInjectionMatchSet</code> (see <a>UpdateSqlInjectionMatchSet</a>), insert a <code>SqlInjectionMatchSet</code> into a <code>Rule</code> or delete one from a <code>Rule</code> (see <a>UpdateRule</a>), and delete a <code>SqlInjectionMatchSet</code> from AWS WAF (see <a>DeleteSqlInjectionMatchSet</a>).</p> <p> <code>SqlInjectionMatchSetId</code> is returned by <a>CreateSqlInjectionMatchSet</a> and by <a>ListSqlInjectionMatchSets</a>.</p>',
        }),
    ),
    Name: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the <code>SqlInjectionMatchSet</code>, if any, specified by <code>Id</code>.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The <code>Id</code> and <code>Name</code> of a <code>SqlInjectionMatchSet</code>.</p>',
  })

export type SqlInjectionMatchSetSummary = z.infer<typeof SqlInjectionMatchSetSummarySchema>

export const SqlInjectionMatchSetSummariesSchema = z.array(SqlInjectionMatchSetSummarySchema)

export type SqlInjectionMatchSetSummaries = z.infer<typeof SqlInjectionMatchSetSummariesSchema>

export const ListSqlInjectionMatchSetsResponseSchema = z
  .object({
    NextMarker: z
      .intersection(
        NextMarkerSchema,
        z
          .any()
          .meta({
            description:
              'If you have more <a>SqlInjectionMatchSet</a> objects than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>SqlInjectionMatchSet</code> objects, submit another <code>ListSqlInjectionMatchSets</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
          }),
      )
      .exactOptional(),
    SqlInjectionMatchSets: z
      .intersection(
        SqlInjectionMatchSetSummariesSchema,
        z.any().meta({ description: 'An array of <a>SqlInjectionMatchSetSummary</a> objects.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The response to a <a>ListSqlInjectionMatchSets</a> request.',
    examples: [
      {
        SqlInjectionMatchSets: [
          {
            Name: 'MySQLInjectionMatchSet',
            SqlInjectionMatchSetId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
          },
        ],
      },
    ],
  })

export type ListSqlInjectionMatchSetsResponse = z.infer<
  typeof ListSqlInjectionMatchSetsResponseSchema
>

export const ListSqlInjectionMatchSetsRequestSchema = z
  .object({
    NextMarker: z
      .intersection(
        NextMarkerSchema,
        z
          .any()
          .meta({
            description:
              'If you specify a value for <code>Limit</code> and you have more <a>SqlInjectionMatchSet</a> objects than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>SqlInjectionMatchSets</code>. For the second and subsequent <code>ListSqlInjectionMatchSets</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>SqlInjectionMatchSets</code>.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        PaginationLimitSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the number of <a>SqlInjectionMatchSet</a> objects that you want AWS WAF to return for this request. If you have more <code>SqlInjectionMatchSet</code> objects than the number you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>Rules</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A request to list the <a>SqlInjectionMatchSet</a> objects created by the current AWS account.',
  })

export type ListSqlInjectionMatchSetsRequest = z.infer<
  typeof ListSqlInjectionMatchSetsRequestSchema
>

export const SubscribedRuleGroupSummarySchema = z
  .object({
    RuleGroupId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'A unique identifier for a <code>RuleGroup</code>.' }),
    ),
    Name: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "A friendly name or description of the <code>RuleGroup</code>. You can't change the name of a <code>RuleGroup</code> after you create it.",
        }),
    ),
    MetricName: z.intersection(
      MetricNameSchema,
      z
        .any()
        .meta({
          description:
            'A friendly name or description for the metrics for this <code>RuleGroup</code>. The name can contain only alphanumeric characters (A-Z, a-z, 0-9), with maximum length 128 and minimum length one. It can\'t contain whitespace or metric names reserved for AWS WAF, including "All" and "Default_Action." You can\'t change the name of the metric after you create the <code>RuleGroup</code>.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>A summary of the rule groups you are subscribed to.</p>',
  })

export type SubscribedRuleGroupSummary = z.infer<typeof SubscribedRuleGroupSummarySchema>

export const SubscribedRuleGroupSummariesSchema = z.array(SubscribedRuleGroupSummarySchema)

export type SubscribedRuleGroupSummaries = z.infer<typeof SubscribedRuleGroupSummariesSchema>

export const ListSubscribedRuleGroupsResponseSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you have more objects than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more objects, submit another <code>ListSubscribedRuleGroups</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
        }),
    )
    .exactOptional(),
  RuleGroups: z
    .intersection(
      SubscribedRuleGroupSummariesSchema,
      z.any().meta({ description: 'An array of <a>RuleGroup</a> objects.' }),
    )
    .exactOptional(),
})

export type ListSubscribedRuleGroupsResponse = z.infer<
  typeof ListSubscribedRuleGroupsResponseSchema
>

export const ListSubscribedRuleGroupsRequestSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you specify a value for <code>Limit</code> and you have more <code>ByteMatchSets</code>subscribed rule groups than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of subscribed rule groups. For the second and subsequent <code>ListSubscribedRuleGroupsRequest</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of subscribed rule groups.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PaginationLimitSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of subscribed rule groups that you want AWS WAF to return for this request. If you have more objects than the number you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of objects.',
        }),
    )
    .exactOptional(),
})

export type ListSubscribedRuleGroupsRequest = z.infer<typeof ListSubscribedRuleGroupsRequestSchema>

export const TagInfoForResourceSchema = z
  .object({
    ResourceARN: z
      .intersection(ResourceArnSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    TagList: z.intersection(TagListSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Information for a tag associated with an AWS resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each AWS resource, up to 50 tags for a resource.</p> <p>Tagging is only available through the API, SDKs, and CLI. You can\'t manage or view tags through the AWS WAF Classic console. You can tag the AWS resources that you manage through AWS WAF Classic: web ACLs, rule groups, and rules. </p>',
  })

export type TagInfoForResource = z.infer<typeof TagInfoForResourceSchema>

export const ListTagsForResourceResponseSchema = z.object({
  NextMarker: z
    .intersection(NextMarkerSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
  TagInfoForResource: z
    .intersection(TagInfoForResourceSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z.object({
  NextMarker: z
    .intersection(NextMarkerSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
  Limit: z
    .intersection(PaginationLimitSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
  ResourceARN: z.intersection(ResourceArnSchema, z.any().meta({ description: '<p/>' })),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const WebACLSummariesSchema = z.array(WebACLSummarySchema)

export type WebACLSummaries = z.infer<typeof WebACLSummariesSchema>

export const ListWebACLsResponseSchema = z
  .object({
    NextMarker: z
      .intersection(
        NextMarkerSchema,
        z
          .any()
          .meta({
            description:
              'If you have more <code>WebACL</code> objects than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>WebACL</code> objects, submit another <code>ListWebACLs</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
          }),
      )
      .exactOptional(),
    WebACLs: z
      .intersection(
        WebACLSummariesSchema,
        z.any().meta({ description: 'An array of <a>WebACLSummary</a> objects.' }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ WebACLs: [{ Name: 'WebACLexample', WebACLId: 'webacl-1472061481310' }] }] })

export type ListWebACLsResponse = z.infer<typeof ListWebACLsResponseSchema>

export const ListWebACLsRequestSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'If you specify a value for <code>Limit</code> and you have more <code>WebACL</code> objects than the number that you specify for <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>WebACL</code> objects. For the second and subsequent <code>ListWebACLs</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>WebACL</code> objects.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PaginationLimitSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of <code>WebACL</code> objects that you want AWS WAF to return for this request. If you have more <code>WebACL</code> objects than the number that you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>WebACL</code> objects.',
        }),
    )
    .exactOptional(),
})

export type ListWebACLsRequest = z.infer<typeof ListWebACLsRequestSchema>

export const XssMatchSetSummarySchema = z
  .object({
    XssMatchSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique identifier for an <code>XssMatchSet</code>. You use <code>XssMatchSetId</code> to get information about a <code>XssMatchSet</code> (see <a>GetXssMatchSet</a>), update an <code>XssMatchSet</code> (see <a>UpdateXssMatchSet</a>), insert an <code>XssMatchSet</code> into a <code>Rule</code> or delete one from a <code>Rule</code> (see <a>UpdateRule</a>), and delete an <code>XssMatchSet</code> from AWS WAF (see <a>DeleteXssMatchSet</a>).</p> <p> <code>XssMatchSetId</code> is returned by <a>CreateXssMatchSet</a> and by <a>ListXssMatchSets</a>.</p>',
        }),
    ),
    Name: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the <code>XssMatchSet</code>, if any, specified by <code>Id</code>.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>The <code>Id</code> and <code>Name</code> of an <code>XssMatchSet</code>.</p>',
  })

export type XssMatchSetSummary = z.infer<typeof XssMatchSetSummarySchema>

export const XssMatchSetSummariesSchema = z.array(XssMatchSetSummarySchema)

export type XssMatchSetSummaries = z.infer<typeof XssMatchSetSummariesSchema>

export const ListXssMatchSetsResponseSchema = z
  .object({
    NextMarker: z
      .intersection(
        NextMarkerSchema,
        z
          .any()
          .meta({
            description:
              'If you have more <a>XssMatchSet</a> objects than the number that you specified for <code>Limit</code> in the request, the response includes a <code>NextMarker</code> value. To list more <code>XssMatchSet</code> objects, submit another <code>ListXssMatchSets</code> request, and specify the <code>NextMarker</code> value from the response in the <code>NextMarker</code> value in the next request.',
          }),
      )
      .exactOptional(),
    XssMatchSets: z
      .intersection(
        XssMatchSetSummariesSchema,
        z.any().meta({ description: 'An array of <a>XssMatchSetSummary</a> objects.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The response to a <a>ListXssMatchSets</a> request.',
    examples: [
      {
        XssMatchSets: [
          {
            Name: 'MySampleXssMatchSet',
            XssMatchSetId: 'example1ds3t-46da-4fdb-b8d5-abc321j569j5',
          },
        ],
      },
    ],
  })

export type ListXssMatchSetsResponse = z.infer<typeof ListXssMatchSetsResponseSchema>

export const ListXssMatchSetsRequestSchema = z
  .object({
    NextMarker: z
      .intersection(
        NextMarkerSchema,
        z
          .any()
          .meta({
            description:
              'If you specify a value for <code>Limit</code> and you have more <a>XssMatchSet</a> objects than the value of <code>Limit</code>, AWS WAF returns a <code>NextMarker</code> value in the response that allows you to list another group of <code>XssMatchSets</code>. For the second and subsequent <code>ListXssMatchSets</code> requests, specify the value of <code>NextMarker</code> from the previous response to get information about another batch of <code>XssMatchSets</code>.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        PaginationLimitSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the number of <a>XssMatchSet</a> objects that you want AWS WAF to return for this request. If you have more <code>XssMatchSet</code> objects than the number you specify for <code>Limit</code>, the response includes a <code>NextMarker</code> value that you can use to get another batch of <code>Rules</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A request to list the <a>XssMatchSet</a> objects created by the current AWS account.',
  })

export type ListXssMatchSetsRequest = z.infer<typeof ListXssMatchSetsRequestSchema>

export const PutLoggingConfigurationResponseSchema = z.object({
  LoggingConfiguration: z
    .intersection(
      LoggingConfigurationSchema,
      z
        .any()
        .meta({
          description: 'The <a>LoggingConfiguration</a> that you submitted in the request.',
        }),
    )
    .exactOptional(),
})

export type PutLoggingConfigurationResponse = z.infer<typeof PutLoggingConfigurationResponseSchema>

export const PutLoggingConfigurationRequestSchema = z.object({
  LoggingConfiguration: z.intersection(
    LoggingConfigurationSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Kinesis Data Firehose that contains the inspected traffic information, the redacted fields details, and the Amazon Resource Name (ARN) of the web ACL to monitor.</p> <note> <p>When specifying <code>Type</code> in <code>RedactedFields</code>, you must use one of the following values: <code>URI</code>, <code>QUERY_STRING</code>, <code>HEADER</code>, or <code>METHOD</code>.</p> </note>',
      }),
  ),
})

export type PutLoggingConfigurationRequest = z.infer<typeof PutLoggingConfigurationRequestSchema>

export const WAFServiceLinkedRoleErrorExceptionSchema = z.any()

export type WAFServiceLinkedRoleErrorException = z.infer<
  typeof WAFServiceLinkedRoleErrorExceptionSchema
>

export const PutPermissionPolicyResponseSchema = z.object({})

export type PutPermissionPolicyResponse = z.infer<typeof PutPermissionPolicyResponseSchema>

export const PutPermissionPolicyRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the RuleGroup to which you want to attach the policy.',
      }),
  ),
  Policy: z.intersection(
    PolicyStringSchema,
    z.any().meta({ description: 'The policy to attach to the specified RuleGroup.' }),
  ),
})

export type PutPermissionPolicyRequest = z.infer<typeof PutPermissionPolicyRequestSchema>

export const WAFInvalidPermissionPolicyExceptionSchema = z.any()

export type WAFInvalidPermissionPolicyException = z.infer<
  typeof WAFInvalidPermissionPolicyExceptionSchema
>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(ResourceArnSchema, z.any().meta({ description: '<p/>' })),
  Tags: z.intersection(TagListSchema, z.any().meta({ description: '<p/>' })),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(ResourceArnSchema, z.any().meta({ description: '<p/>' })),
  TagKeys: z.intersection(TagKeyListSchema, z.any().meta({ description: '<p/>' })),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateByteMatchSetResponseSchema = z
  .object({
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used to submit the <code>UpdateByteMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' }] })

export type UpdateByteMatchSetResponse = z.infer<typeof UpdateByteMatchSetResponseSchema>

export const ChangeActionSchema = z.enum(['INSERT', 'DELETE'])

export type ChangeAction = z.infer<typeof ChangeActionSchema>

export const ByteMatchSetUpdateSchema = z
  .object({
    Action: z.intersection(
      ChangeActionSchema,
      z
        .any()
        .meta({ description: 'Specifies whether to insert or delete a <a>ByteMatchTuple</a>.' }),
    ),
    ByteMatchTuple: z.intersection(
      ByteMatchTupleSchema,
      z
        .any()
        .meta({
          description:
            'Information about the part of a web request that you want AWS WAF to inspect and the value that you want AWS WAF to search for. If you specify <code>DELETE</code> for the value of <code>Action</code>, the <code>ByteMatchTuple</code> values must exactly match the values in the <code>ByteMatchTuple</code> that you want to delete from the <code>ByteMatchSet</code>.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>In an <a>UpdateByteMatchSet</a> request, <code>ByteMatchSetUpdate</code> specifies whether to insert or delete a <a>ByteMatchTuple</a> and includes the settings for the <code>ByteMatchTuple</code>.</p>',
  })

export type ByteMatchSetUpdate = z.infer<typeof ByteMatchSetUpdateSchema>

export const ByteMatchSetUpdatesSchema = z.array(ByteMatchSetUpdateSchema).min(1)

export type ByteMatchSetUpdates = z.infer<typeof ByteMatchSetUpdatesSchema>

export const UpdateByteMatchSetRequestSchema = z.object({
  ByteMatchSetId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>ByteMatchSetId</code> of the <a>ByteMatchSet</a> that you want to update. <code>ByteMatchSetId</code> is returned by <a>CreateByteMatchSet</a> and by <a>ListByteMatchSets</a>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
  Updates: z.intersection(
    ByteMatchSetUpdatesSchema,
    z
      .any()
      .meta({
        description:
          '<p>An array of <code>ByteMatchSetUpdate</code> objects that you want to insert into or delete from a <a>ByteMatchSet</a>. For more information, see the applicable data types:</p> <ul> <li> <p> <a>ByteMatchSetUpdate</a>: Contains <code>Action</code> and <code>ByteMatchTuple</code> </p> </li> <li> <p> <a>ByteMatchTuple</a>: Contains <code>FieldToMatch</code>, <code>PositionalConstraint</code>, <code>TargetString</code>, and <code>TextTransformation</code> </p> </li> <li> <p> <a>FieldToMatch</a>: Contains <code>Data</code> and <code>Type</code> </p> </li> </ul>',
      }),
  ),
})

export type UpdateByteMatchSetRequest = z.infer<typeof UpdateByteMatchSetRequestSchema>

export const WAFNonexistentContainerExceptionSchema = z.any()

export type WAFNonexistentContainerException = z.infer<
  typeof WAFNonexistentContainerExceptionSchema
>

export const UpdateGeoMatchSetResponseSchema = z.object({
  ChangeToken: z
    .intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ChangeToken</code> that you used to submit the <code>UpdateGeoMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
        }),
    )
    .exactOptional(),
})

export type UpdateGeoMatchSetResponse = z.infer<typeof UpdateGeoMatchSetResponseSchema>

export const GeoMatchSetUpdateSchema = z
  .object({
    Action: z.intersection(
      ChangeActionSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether to insert or delete a country with <a>UpdateGeoMatchSet</a>.',
        }),
    ),
    GeoMatchConstraint: z.intersection(
      GeoMatchConstraintSchema,
      z
        .any()
        .meta({
          description:
            'The country from which web requests originate that you want AWS WAF to search for.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the type of update to perform to an <a>GeoMatchSet</a> with <a>UpdateGeoMatchSet</a>.</p>',
  })

export type GeoMatchSetUpdate = z.infer<typeof GeoMatchSetUpdateSchema>

export const GeoMatchSetUpdatesSchema = z.array(GeoMatchSetUpdateSchema).min(1)

export type GeoMatchSetUpdates = z.infer<typeof GeoMatchSetUpdatesSchema>

export const UpdateGeoMatchSetRequestSchema = z.object({
  GeoMatchSetId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>GeoMatchSetId</code> of the <a>GeoMatchSet</a> that you want to update. <code>GeoMatchSetId</code> is returned by <a>CreateGeoMatchSet</a> and by <a>ListGeoMatchSets</a>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
  Updates: z.intersection(
    GeoMatchSetUpdatesSchema,
    z
      .any()
      .meta({
        description:
          '<p>An array of <code>GeoMatchSetUpdate</code> objects that you want to insert into or delete from an <a>GeoMatchSet</a>. For more information, see the applicable data types:</p> <ul> <li> <p> <a>GeoMatchSetUpdate</a>: Contains <code>Action</code> and <code>GeoMatchConstraint</code> </p> </li> <li> <p> <a>GeoMatchConstraint</a>: Contains <code>Type</code> and <code>Value</code> </p> <p>You can have only one <code>Type</code> and <code>Value</code> per <code>GeoMatchConstraint</code>. To add multiple countries, include multiple <code>GeoMatchSetUpdate</code> objects in your request.</p> </li> </ul>',
      }),
  ),
})

export type UpdateGeoMatchSetRequest = z.infer<typeof UpdateGeoMatchSetRequestSchema>

export const UpdateIPSetResponseSchema = z
  .object({
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used to submit the <code>UpdateIPSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' }] })

export type UpdateIPSetResponse = z.infer<typeof UpdateIPSetResponseSchema>

export const IPSetUpdateSchema = z
  .object({
    Action: z.intersection(
      ChangeActionSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether to insert or delete an IP address with <a>UpdateIPSet</a>.',
        }),
    ),
    IPSetDescriptor: z.intersection(
      IPSetDescriptorSchema,
      z
        .any()
        .meta({
          description:
            'The IP address type (<code>IPV4</code> or <code>IPV6</code>) and the IP address range (in CIDR notation) that web requests originate from.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the type of update to perform to an <a>IPSet</a> with <a>UpdateIPSet</a>.</p>',
  })

export type IPSetUpdate = z.infer<typeof IPSetUpdateSchema>

export const IPSetUpdatesSchema = z.array(IPSetUpdateSchema).min(1)

export type IPSetUpdates = z.infer<typeof IPSetUpdatesSchema>

export const UpdateIPSetRequestSchema = z.object({
  IPSetId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>IPSetId</code> of the <a>IPSet</a> that you want to update. <code>IPSetId</code> is returned by <a>CreateIPSet</a> and by <a>ListIPSets</a>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
  Updates: z.intersection(
    IPSetUpdatesSchema,
    z
      .any()
      .meta({
        description:
          '<p>An array of <code>IPSetUpdate</code> objects that you want to insert into or delete from an <a>IPSet</a>. For more information, see the applicable data types:</p> <ul> <li> <p> <a>IPSetUpdate</a>: Contains <code>Action</code> and <code>IPSetDescriptor</code> </p> </li> <li> <p> <a>IPSetDescriptor</a>: Contains <code>Type</code> and <code>Value</code> </p> </li> </ul> <p>You can insert a maximum of 1000 addresses in a single request.</p>',
      }),
  ),
})

export type UpdateIPSetRequest = z.infer<typeof UpdateIPSetRequestSchema>

export const UpdateRateBasedRuleResponseSchema = z.object({
  ChangeToken: z
    .intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ChangeToken</code> that you used to submit the <code>UpdateRateBasedRule</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
        }),
    )
    .exactOptional(),
})

export type UpdateRateBasedRuleResponse = z.infer<typeof UpdateRateBasedRuleResponseSchema>

export const RuleUpdateSchema = z
  .object({
    Action: z.intersection(
      ChangeActionSchema,
      z
        .any()
        .meta({
          description:
            'Specify <code>INSERT</code> to add a <code>Predicate</code> to a <code>Rule</code>. Use <code>DELETE</code> to remove a <code>Predicate</code> from a <code>Rule</code>.',
        }),
    ),
    Predicate: z.intersection(
      PredicateSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the <code>Predicate</code> (such as an <code>IPSet</code>) that you want to add to a <code>Rule</code>.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies a <code>Predicate</code> (such as an <code>IPSet</code>) and indicates whether you want to add it to a <code>Rule</code> or delete it from a <code>Rule</code>.</p>',
  })

export type RuleUpdate = z.infer<typeof RuleUpdateSchema>

export const RuleUpdatesSchema = z.array(RuleUpdateSchema)

export type RuleUpdates = z.infer<typeof RuleUpdatesSchema>

export const UpdateRateBasedRuleRequestSchema = z.object({
  RuleId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>RuleId</code> of the <code>RateBasedRule</code> that you want to update. <code>RuleId</code> is returned by <code>CreateRateBasedRule</code> and by <a>ListRateBasedRules</a>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
  Updates: z.intersection(
    RuleUpdatesSchema,
    z
      .any()
      .meta({
        description:
          'An array of <code>RuleUpdate</code> objects that you want to insert into or delete from a <a>RateBasedRule</a>. ',
      }),
  ),
  RateLimit: z.intersection(
    RateLimitSchema,
    z
      .any()
      .meta({
        description:
          'The maximum number of requests, which have an identical value in the field specified by the <code>RateKey</code>, allowed in a five-minute period. If the number of requests exceeds the <code>RateLimit</code> and the other predicates specified in the rule are also met, AWS WAF triggers the action that is specified for this rule.',
      }),
  ),
})

export type UpdateRateBasedRuleRequest = z.infer<typeof UpdateRateBasedRuleRequestSchema>

export const UpdateRegexMatchSetResponseSchema = z.object({
  ChangeToken: z
    .intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ChangeToken</code> that you used to submit the <code>UpdateRegexMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
        }),
    )
    .exactOptional(),
})

export type UpdateRegexMatchSetResponse = z.infer<typeof UpdateRegexMatchSetResponseSchema>

export const RegexMatchSetUpdateSchema = z
  .object({
    Action: z.intersection(
      ChangeActionSchema,
      z
        .any()
        .meta({ description: 'Specifies whether to insert or delete a <a>RegexMatchTuple</a>.' }),
    ),
    RegexMatchTuple: z.intersection(
      RegexMatchTupleSchema,
      z
        .any()
        .meta({
          description:
            'Information about the part of a web request that you want AWS WAF to inspect and the identifier of the regular expression (regex) pattern that you want AWS WAF to search for. If you specify <code>DELETE</code> for the value of <code>Action</code>, the <code>RegexMatchTuple</code> values must exactly match the values in the <code>RegexMatchTuple</code> that you want to delete from the <code>RegexMatchSet</code>.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>In an <a>UpdateRegexMatchSet</a> request, <code>RegexMatchSetUpdate</code> specifies whether to insert or delete a <a>RegexMatchTuple</a> and includes the settings for the <code>RegexMatchTuple</code>.</p>',
  })

export type RegexMatchSetUpdate = z.infer<typeof RegexMatchSetUpdateSchema>

export const RegexMatchSetUpdatesSchema = z.array(RegexMatchSetUpdateSchema).min(1)

export type RegexMatchSetUpdates = z.infer<typeof RegexMatchSetUpdatesSchema>

export const UpdateRegexMatchSetRequestSchema = z.object({
  RegexMatchSetId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>RegexMatchSetId</code> of the <a>RegexMatchSet</a> that you want to update. <code>RegexMatchSetId</code> is returned by <a>CreateRegexMatchSet</a> and by <a>ListRegexMatchSets</a>.',
      }),
  ),
  Updates: z.intersection(
    RegexMatchSetUpdatesSchema,
    z
      .any()
      .meta({
        description:
          'An array of <code>RegexMatchSetUpdate</code> objects that you want to insert into or delete from a <a>RegexMatchSet</a>. For more information, see <a>RegexMatchTuple</a>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
})

export type UpdateRegexMatchSetRequest = z.infer<typeof UpdateRegexMatchSetRequestSchema>

export const UpdateRegexPatternSetResponseSchema = z.object({
  ChangeToken: z
    .intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ChangeToken</code> that you used to submit the <code>UpdateRegexPatternSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
        }),
    )
    .exactOptional(),
})

export type UpdateRegexPatternSetResponse = z.infer<typeof UpdateRegexPatternSetResponseSchema>

export const RegexPatternSetUpdateSchema = z
  .object({
    Action: z.intersection(
      ChangeActionSchema,
      z
        .any()
        .meta({
          description: 'Specifies whether to insert or delete a <code>RegexPatternString</code>.',
        }),
    ),
    RegexPatternString: z.intersection(
      RegexPatternStringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the regular expression (regex) pattern that you want AWS WAF to search for, such as <code>B[a@]dB[o0]t</code>.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>In an <a>UpdateRegexPatternSet</a> request, <code>RegexPatternSetUpdate</code> specifies whether to insert or delete a <code>RegexPatternString</code> and includes the settings for the <code>RegexPatternString</code>.</p>',
  })

export type RegexPatternSetUpdate = z.infer<typeof RegexPatternSetUpdateSchema>

export const RegexPatternSetUpdatesSchema = z.array(RegexPatternSetUpdateSchema).min(1)

export type RegexPatternSetUpdates = z.infer<typeof RegexPatternSetUpdatesSchema>

export const UpdateRegexPatternSetRequestSchema = z.object({
  RegexPatternSetId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>RegexPatternSetId</code> of the <a>RegexPatternSet</a> that you want to update. <code>RegexPatternSetId</code> is returned by <a>CreateRegexPatternSet</a> and by <a>ListRegexPatternSets</a>.',
      }),
  ),
  Updates: z.intersection(
    RegexPatternSetUpdatesSchema,
    z
      .any()
      .meta({
        description:
          'An array of <code>RegexPatternSetUpdate</code> objects that you want to insert into or delete from a <a>RegexPatternSet</a>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
})

export type UpdateRegexPatternSetRequest = z.infer<typeof UpdateRegexPatternSetRequestSchema>

export const WAFInvalidRegexPatternExceptionSchema = z.any()

export type WAFInvalidRegexPatternException = z.infer<typeof WAFInvalidRegexPatternExceptionSchema>

export const UpdateRuleResponseSchema = z
  .object({
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used to submit the <code>UpdateRule</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' }] })

export type UpdateRuleResponse = z.infer<typeof UpdateRuleResponseSchema>

export const UpdateRuleRequestSchema = z.object({
  RuleId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>RuleId</code> of the <code>Rule</code> that you want to update. <code>RuleId</code> is returned by <code>CreateRule</code> and by <a>ListRules</a>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
  Updates: z.intersection(
    RuleUpdatesSchema,
    z
      .any()
      .meta({
        description:
          '<p>An array of <code>RuleUpdate</code> objects that you want to insert into or delete from a <a>Rule</a>. For more information, see the applicable data types:</p> <ul> <li> <p> <a>RuleUpdate</a>: Contains <code>Action</code> and <code>Predicate</code> </p> </li> <li> <p> <a>Predicate</a>: Contains <code>DataId</code>, <code>Negated</code>, and <code>Type</code> </p> </li> <li> <p> <a>FieldToMatch</a>: Contains <code>Data</code> and <code>Type</code> </p> </li> </ul>',
      }),
  ),
})

export type UpdateRuleRequest = z.infer<typeof UpdateRuleRequestSchema>

export const UpdateRuleGroupResponseSchema = z.object({
  ChangeToken: z
    .intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ChangeToken</code> that you used to submit the <code>UpdateRuleGroup</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
        }),
    )
    .exactOptional(),
})

export type UpdateRuleGroupResponse = z.infer<typeof UpdateRuleGroupResponseSchema>

export const RuleGroupUpdateSchema = z
  .object({
    Action: z.intersection(
      ChangeActionSchema,
      z
        .any()
        .meta({
          description:
            'Specify <code>INSERT</code> to add an <code>ActivatedRule</code> to a <code>RuleGroup</code>. Use <code>DELETE</code> to remove an <code>ActivatedRule</code> from a <code>RuleGroup</code>.',
        }),
    ),
    ActivatedRule: z.intersection(
      ActivatedRuleSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ActivatedRule</code> object specifies a <code>Rule</code> that you want to insert or delete, the priority of the <code>Rule</code> in the <code>WebACL</code>, and the action that you want AWS WAF to take when a web request matches the <code>Rule</code> (<code>ALLOW</code>, <code>BLOCK</code>, or <code>COUNT</code>).',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies an <code>ActivatedRule</code> and indicates whether you want to add it to a <code>RuleGroup</code> or delete it from a <code>RuleGroup</code>.</p>',
  })

export type RuleGroupUpdate = z.infer<typeof RuleGroupUpdateSchema>

export const RuleGroupUpdatesSchema = z.array(RuleGroupUpdateSchema).min(1)

export type RuleGroupUpdates = z.infer<typeof RuleGroupUpdatesSchema>

export const UpdateRuleGroupRequestSchema = z.object({
  RuleGroupId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>RuleGroupId</code> of the <a>RuleGroup</a> that you want to update. <code>RuleGroupId</code> is returned by <a>CreateRuleGroup</a> and by <a>ListRuleGroups</a>.',
      }),
  ),
  Updates: z.intersection(
    RuleGroupUpdatesSchema,
    z
      .any()
      .meta({
        description:
          '<p>An array of <code>RuleGroupUpdate</code> objects that you want to insert into or delete from a <a>RuleGroup</a>.</p> <p>You can only insert <code>REGULAR</code> rules into a rule group.</p> <p> <code>ActivatedRule|OverrideAction</code> applies only when updating or adding a <code>RuleGroup</code> to a <code>WebACL</code>. In this case you do not use <code>ActivatedRule|Action</code>. For all other update requests, <code>ActivatedRule|Action</code> is used instead of <code>ActivatedRule|OverrideAction</code>.</p>',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
})

export type UpdateRuleGroupRequest = z.infer<typeof UpdateRuleGroupRequestSchema>

export const UpdateSizeConstraintSetResponseSchema = z
  .object({
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used to submit the <code>UpdateSizeConstraintSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' }] })

export type UpdateSizeConstraintSetResponse = z.infer<typeof UpdateSizeConstraintSetResponseSchema>

export const SizeConstraintSetUpdateSchema = z
  .object({
    Action: z.intersection(
      ChangeActionSchema,
      z
        .any()
        .meta({
          description:
            'Specify <code>INSERT</code> to add a <a>SizeConstraintSetUpdate</a> to a <a>SizeConstraintSet</a>. Use <code>DELETE</code> to remove a <code>SizeConstraintSetUpdate</code> from a <code>SizeConstraintSet</code>.',
        }),
    ),
    SizeConstraint: z.intersection(
      SizeConstraintSchema,
      z
        .any()
        .meta({
          description:
            'Specifies a constraint on the size of a part of the web request. AWS WAF uses the <code>Size</code>, <code>ComparisonOperator</code>, and <code>FieldToMatch</code> to build an expression in the form of "<code>Size</code> <code>ComparisonOperator</code> size in bytes of <code>FieldToMatch</code>". If that expression is true, the <code>SizeConstraint</code> is considered to match.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the part of a web request that you want to inspect the size of and indicates whether you want to add the specification to a <a>SizeConstraintSet</a> or delete it from a <code>SizeConstraintSet</code>.</p>',
  })

export type SizeConstraintSetUpdate = z.infer<typeof SizeConstraintSetUpdateSchema>

export const SizeConstraintSetUpdatesSchema = z.array(SizeConstraintSetUpdateSchema).min(1)

export type SizeConstraintSetUpdates = z.infer<typeof SizeConstraintSetUpdatesSchema>

export const UpdateSizeConstraintSetRequestSchema = z.object({
  SizeConstraintSetId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>SizeConstraintSetId</code> of the <a>SizeConstraintSet</a> that you want to update. <code>SizeConstraintSetId</code> is returned by <a>CreateSizeConstraintSet</a> and by <a>ListSizeConstraintSets</a>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
  Updates: z.intersection(
    SizeConstraintSetUpdatesSchema,
    z
      .any()
      .meta({
        description:
          '<p>An array of <code>SizeConstraintSetUpdate</code> objects that you want to insert into or delete from a <a>SizeConstraintSet</a>. For more information, see the applicable data types:</p> <ul> <li> <p> <a>SizeConstraintSetUpdate</a>: Contains <code>Action</code> and <code>SizeConstraint</code> </p> </li> <li> <p> <a>SizeConstraint</a>: Contains <code>FieldToMatch</code>, <code>TextTransformation</code>, <code>ComparisonOperator</code>, and <code>Size</code> </p> </li> <li> <p> <a>FieldToMatch</a>: Contains <code>Data</code> and <code>Type</code> </p> </li> </ul>',
      }),
  ),
})

export type UpdateSizeConstraintSetRequest = z.infer<typeof UpdateSizeConstraintSetRequestSchema>

export const UpdateSqlInjectionMatchSetResponseSchema = z
  .object({
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used to submit the <code>UpdateSqlInjectionMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The response to an <a>UpdateSqlInjectionMatchSets</a> request.',
    examples: [{ ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' }],
  })

export type UpdateSqlInjectionMatchSetResponse = z.infer<
  typeof UpdateSqlInjectionMatchSetResponseSchema
>

export const SqlInjectionMatchSetUpdateSchema = z
  .object({
    Action: z.intersection(
      ChangeActionSchema,
      z
        .any()
        .meta({
          description:
            'Specify <code>INSERT</code> to add a <a>SqlInjectionMatchSetUpdate</a> to a <a>SqlInjectionMatchSet</a>. Use <code>DELETE</code> to remove a <code>SqlInjectionMatchSetUpdate</code> from a <code>SqlInjectionMatchSet</code>.',
        }),
    ),
    SqlInjectionMatchTuple: z.intersection(
      SqlInjectionMatchTupleSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the part of a web request that you want AWS WAF to inspect for snippets of malicious SQL code and, if you want AWS WAF to inspect a header, the name of the header.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the part of a web request that you want to inspect for snippets of malicious SQL code and indicates whether you want to add the specification to a <a>SqlInjectionMatchSet</a> or delete it from a <code>SqlInjectionMatchSet</code>.</p>',
  })

export type SqlInjectionMatchSetUpdate = z.infer<typeof SqlInjectionMatchSetUpdateSchema>

export const SqlInjectionMatchSetUpdatesSchema = z.array(SqlInjectionMatchSetUpdateSchema).min(1)

export type SqlInjectionMatchSetUpdates = z.infer<typeof SqlInjectionMatchSetUpdatesSchema>

export const UpdateSqlInjectionMatchSetRequestSchema = z
  .object({
    SqlInjectionMatchSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>SqlInjectionMatchSetId</code> of the <code>SqlInjectionMatchSet</code> that you want to update. <code>SqlInjectionMatchSetId</code> is returned by <a>CreateSqlInjectionMatchSet</a> and by <a>ListSqlInjectionMatchSets</a>.',
        }),
    ),
    ChangeToken: z.intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
        }),
    ),
    Updates: z.intersection(
      SqlInjectionMatchSetUpdatesSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of <code>SqlInjectionMatchSetUpdate</code> objects that you want to insert into or delete from a <a>SqlInjectionMatchSet</a>. For more information, see the applicable data types:</p> <ul> <li> <p> <a>SqlInjectionMatchSetUpdate</a>: Contains <code>Action</code> and <code>SqlInjectionMatchTuple</code> </p> </li> <li> <p> <a>SqlInjectionMatchTuple</a>: Contains <code>FieldToMatch</code> and <code>TextTransformation</code> </p> </li> <li> <p> <a>FieldToMatch</a>: Contains <code>Data</code> and <code>Type</code> </p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'A request to update a <a>SqlInjectionMatchSet</a>.' })

export type UpdateSqlInjectionMatchSetRequest = z.infer<
  typeof UpdateSqlInjectionMatchSetRequestSchema
>

export const UpdateWebACLResponseSchema = z
  .object({
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used to submit the <code>UpdateWebACL</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' }] })

export type UpdateWebACLResponse = z.infer<typeof UpdateWebACLResponseSchema>

export const WebACLUpdateSchema = z
  .object({
    Action: z.intersection(
      ChangeActionSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether to insert a <code>Rule</code> into or delete a <code>Rule</code> from a <code>WebACL</code>.',
        }),
    ),
    ActivatedRule: z.intersection(
      ActivatedRuleSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ActivatedRule</code> object in an <a>UpdateWebACL</a> request specifies a <code>Rule</code> that you want to insert or delete, the priority of the <code>Rule</code> in the <code>WebACL</code>, and the action that you want AWS WAF to take when a web request matches the <code>Rule</code> (<code>ALLOW</code>, <code>BLOCK</code>, or <code>COUNT</code>).',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies whether to insert a <code>Rule</code> into or delete a <code>Rule</code> from a <code>WebACL</code>.</p>',
  })

export type WebACLUpdate = z.infer<typeof WebACLUpdateSchema>

export const WebACLUpdatesSchema = z.array(WebACLUpdateSchema)

export type WebACLUpdates = z.infer<typeof WebACLUpdatesSchema>

export const UpdateWebACLRequestSchema = z.object({
  WebACLId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>WebACLId</code> of the <a>WebACL</a> that you want to update. <code>WebACLId</code> is returned by <a>CreateWebACL</a> and by <a>ListWebACLs</a>.',
      }),
  ),
  ChangeToken: z.intersection(
    ChangeTokenSchema,
    z
      .any()
      .meta({
        description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
      }),
  ),
  Updates: z
    .intersection(
      WebACLUpdatesSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of updates to make to the <a>WebACL</a>.</p> <p>An array of <code>WebACLUpdate</code> objects that you want to insert into or delete from a <a>WebACL</a>. For more information, see the applicable data types:</p> <ul> <li> <p> <a>WebACLUpdate</a>: Contains <code>Action</code> and <code>ActivatedRule</code> </p> </li> <li> <p> <a>ActivatedRule</a>: Contains <code>Action</code>, <code>OverrideAction</code>, <code>Priority</code>, <code>RuleId</code>, and <code>Type</code>. <code>ActivatedRule|OverrideAction</code> applies only when updating or adding a <code>RuleGroup</code> to a <code>WebACL</code>. In this case, you do not use <code>ActivatedRule|Action</code>. For all other update requests, <code>ActivatedRule|Action</code> is used instead of <code>ActivatedRule|OverrideAction</code>. </p> </li> <li> <p> <a>WafAction</a>: Contains <code>Type</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  DefaultAction: z
    .intersection(
      WafActionSchema,
      z
        .any()
        .meta({
          description:
            "A default action for the web ACL, either ALLOW or BLOCK. AWS WAF performs the default action if a request doesn't match the criteria in any of the rules in a web ACL.",
        }),
    )
    .exactOptional(),
})

export type UpdateWebACLRequest = z.infer<typeof UpdateWebACLRequestSchema>

export const WAFSubscriptionNotFoundExceptionSchema = z.any()

export type WAFSubscriptionNotFoundException = z.infer<
  typeof WAFSubscriptionNotFoundExceptionSchema
>

export const UpdateXssMatchSetResponseSchema = z
  .object({
    ChangeToken: z
      .intersection(
        ChangeTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>ChangeToken</code> that you used to submit the <code>UpdateXssMatchSet</code> request. You can also use this value to query the status of the request. For more information, see <a>GetChangeTokenStatus</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The response to an <a>UpdateXssMatchSets</a> request.',
    examples: [{ ChangeToken: 'abcd12f2-46da-4fdb-b8d5-fbd4c466928f' }],
  })

export type UpdateXssMatchSetResponse = z.infer<typeof UpdateXssMatchSetResponseSchema>

export const XssMatchSetUpdateSchema = z
  .object({
    Action: z.intersection(
      ChangeActionSchema,
      z
        .any()
        .meta({
          description:
            'Specify <code>INSERT</code> to add an <a>XssMatchSetUpdate</a> to an <a>XssMatchSet</a>. Use <code>DELETE</code> to remove an <code>XssMatchSetUpdate</code> from an <code>XssMatchSet</code>.',
        }),
    ),
    XssMatchTuple: z.intersection(
      XssMatchTupleSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the part of a web request that you want AWS WAF to inspect for cross-site scripting attacks and, if you want AWS WAF to inspect a header, the name of the header.',
        }),
    ),
  })
  .meta({
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Specifies the part of a web request that you want to inspect for cross-site scripting attacks and indicates whether you want to add the specification to an <a>XssMatchSet</a> or delete it from an <code>XssMatchSet</code>.</p>',
  })

export type XssMatchSetUpdate = z.infer<typeof XssMatchSetUpdateSchema>

export const XssMatchSetUpdatesSchema = z.array(XssMatchSetUpdateSchema).min(1)

export type XssMatchSetUpdates = z.infer<typeof XssMatchSetUpdatesSchema>

export const UpdateXssMatchSetRequestSchema = z
  .object({
    XssMatchSetId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>XssMatchSetId</code> of the <code>XssMatchSet</code> that you want to update. <code>XssMatchSetId</code> is returned by <a>CreateXssMatchSet</a> and by <a>ListXssMatchSets</a>.',
        }),
    ),
    ChangeToken: z.intersection(
      ChangeTokenSchema,
      z
        .any()
        .meta({
          description: 'The value returned by the most recent call to <a>GetChangeToken</a>.',
        }),
    ),
    Updates: z.intersection(
      XssMatchSetUpdatesSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of <code>XssMatchSetUpdate</code> objects that you want to insert into or delete from an <a>XssMatchSet</a>. For more information, see the applicable data types:</p> <ul> <li> <p> <a>XssMatchSetUpdate</a>: Contains <code>Action</code> and <code>XssMatchTuple</code> </p> </li> <li> <p> <a>XssMatchTuple</a>: Contains <code>FieldToMatch</code> and <code>TextTransformation</code> </p> </li> <li> <p> <a>FieldToMatch</a>: Contains <code>Data</code> and <code>Type</code> </p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'A request to update an <a>XssMatchSet</a>.' })

export type UpdateXssMatchSetRequest = z.infer<typeof UpdateXssMatchSetRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSWAFRegional20161128AssociateWebACLHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.AssociateWebACL'),
  }),
  json: AssociateWebACLRequestSchema,
  response: AssociateWebACLResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128CreateByteMatchSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.CreateByteMatchSet'),
  }),
  json: CreateByteMatchSetRequestSchema,
  response: CreateByteMatchSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128CreateGeoMatchSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.CreateGeoMatchSet'),
  }),
  json: CreateGeoMatchSetRequestSchema,
  response: CreateGeoMatchSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128CreateIPSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.CreateIPSet'),
  }),
  json: CreateIPSetRequestSchema,
  response: CreateIPSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128CreateRateBasedRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.CreateRateBasedRule'),
  }),
  json: CreateRateBasedRuleRequestSchema,
  response: CreateRateBasedRuleResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128CreateRegexMatchSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.CreateRegexMatchSet'),
  }),
  json: CreateRegexMatchSetRequestSchema,
  response: CreateRegexMatchSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128CreateRegexPatternSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.CreateRegexPatternSet'),
  }),
  json: CreateRegexPatternSetRequestSchema,
  response: CreateRegexPatternSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128CreateRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.CreateRule'),
  }),
  json: CreateRuleRequestSchema,
  response: CreateRuleResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128CreateRuleGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.CreateRuleGroup'),
  }),
  json: CreateRuleGroupRequestSchema,
  response: CreateRuleGroupResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128CreateSizeConstraintSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.CreateSizeConstraintSet'),
  }),
  json: CreateSizeConstraintSetRequestSchema,
  response: CreateSizeConstraintSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128CreateSqlInjectionMatchSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.CreateSqlInjectionMatchSet'),
  }),
  json: CreateSqlInjectionMatchSetRequestSchema,
  response: CreateSqlInjectionMatchSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128CreateWebACLHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.CreateWebACL'),
  }),
  json: CreateWebACLRequestSchema,
  response: CreateWebACLResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128CreateWebACLMigrationStackHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.CreateWebACLMigrationStack'),
  }),
  json: CreateWebACLMigrationStackRequestSchema,
  response: CreateWebACLMigrationStackResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128CreateXssMatchSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.CreateXssMatchSet'),
  }),
  json: CreateXssMatchSetRequestSchema,
  response: CreateXssMatchSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128DeleteByteMatchSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.DeleteByteMatchSet'),
  }),
  json: DeleteByteMatchSetRequestSchema,
  response: DeleteByteMatchSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128DeleteGeoMatchSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.DeleteGeoMatchSet'),
  }),
  json: DeleteGeoMatchSetRequestSchema,
  response: DeleteGeoMatchSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128DeleteIPSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.DeleteIPSet'),
  }),
  json: DeleteIPSetRequestSchema,
  response: DeleteIPSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128DeleteLoggingConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.DeleteLoggingConfiguration'),
  }),
  json: DeleteLoggingConfigurationRequestSchema,
  response: DeleteLoggingConfigurationResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128DeletePermissionPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.DeletePermissionPolicy'),
  }),
  json: DeletePermissionPolicyRequestSchema,
  response: DeletePermissionPolicyResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128DeleteRateBasedRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.DeleteRateBasedRule'),
  }),
  json: DeleteRateBasedRuleRequestSchema,
  response: DeleteRateBasedRuleResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128DeleteRegexMatchSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.DeleteRegexMatchSet'),
  }),
  json: DeleteRegexMatchSetRequestSchema,
  response: DeleteRegexMatchSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128DeleteRegexPatternSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.DeleteRegexPatternSet'),
  }),
  json: DeleteRegexPatternSetRequestSchema,
  response: DeleteRegexPatternSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128DeleteRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.DeleteRule'),
  }),
  json: DeleteRuleRequestSchema,
  response: DeleteRuleResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128DeleteRuleGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.DeleteRuleGroup'),
  }),
  json: DeleteRuleGroupRequestSchema,
  response: DeleteRuleGroupResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128DeleteSizeConstraintSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.DeleteSizeConstraintSet'),
  }),
  json: DeleteSizeConstraintSetRequestSchema,
  response: DeleteSizeConstraintSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128DeleteSqlInjectionMatchSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.DeleteSqlInjectionMatchSet'),
  }),
  json: DeleteSqlInjectionMatchSetRequestSchema,
  response: DeleteSqlInjectionMatchSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128DeleteWebACLHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.DeleteWebACL'),
  }),
  json: DeleteWebACLRequestSchema,
  response: DeleteWebACLResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128DeleteXssMatchSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.DeleteXssMatchSet'),
  }),
  json: DeleteXssMatchSetRequestSchema,
  response: DeleteXssMatchSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128DisassociateWebACLHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.DisassociateWebACL'),
  }),
  json: DisassociateWebACLRequestSchema,
  response: DisassociateWebACLResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128GetByteMatchSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetByteMatchSet'),
  }),
  json: GetByteMatchSetRequestSchema,
  response: GetByteMatchSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128GetChangeTokenHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetChangeToken'),
  }),
  json: GetChangeTokenRequestSchema,
  response: GetChangeTokenResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128GetChangeTokenStatusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetChangeTokenStatus'),
  }),
  json: GetChangeTokenStatusRequestSchema,
  response: GetChangeTokenStatusResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128GetGeoMatchSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetGeoMatchSet'),
  }),
  json: GetGeoMatchSetRequestSchema,
  response: GetGeoMatchSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128GetIPSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetIPSet'),
  }),
  json: GetIPSetRequestSchema,
  response: GetIPSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128GetLoggingConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetLoggingConfiguration'),
  }),
  json: GetLoggingConfigurationRequestSchema,
  response: GetLoggingConfigurationResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128GetPermissionPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetPermissionPolicy'),
  }),
  json: GetPermissionPolicyRequestSchema,
  response: GetPermissionPolicyResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128GetRateBasedRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetRateBasedRule'),
  }),
  json: GetRateBasedRuleRequestSchema,
  response: GetRateBasedRuleResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128GetRateBasedRuleManagedKeysHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetRateBasedRuleManagedKeys'),
    }),
    json: GetRateBasedRuleManagedKeysRequestSchema,
    response: GetRateBasedRuleManagedKeysResponseSchema,
  },
)

export const postXAmzTargetAWSWAFRegional20161128GetRegexMatchSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetRegexMatchSet'),
  }),
  json: GetRegexMatchSetRequestSchema,
  response: GetRegexMatchSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128GetRegexPatternSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetRegexPatternSet'),
  }),
  json: GetRegexPatternSetRequestSchema,
  response: GetRegexPatternSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128GetRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetRule'),
  }),
  json: GetRuleRequestSchema,
  response: GetRuleResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128GetRuleGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetRuleGroup'),
  }),
  json: GetRuleGroupRequestSchema,
  response: GetRuleGroupResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128GetSampledRequestsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetSampledRequests'),
  }),
  json: GetSampledRequestsRequestSchema,
  response: GetSampledRequestsResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128GetSizeConstraintSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetSizeConstraintSet'),
  }),
  json: GetSizeConstraintSetRequestSchema,
  response: GetSizeConstraintSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128GetSqlInjectionMatchSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetSqlInjectionMatchSet'),
  }),
  json: GetSqlInjectionMatchSetRequestSchema,
  response: GetSqlInjectionMatchSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128GetWebACLHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetWebACL'),
  }),
  json: GetWebACLRequestSchema,
  response: GetWebACLResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128GetWebACLForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetWebACLForResource'),
  }),
  json: GetWebACLForResourceRequestSchema,
  response: GetWebACLForResourceResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128GetXssMatchSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.GetXssMatchSet'),
  }),
  json: GetXssMatchSetRequestSchema,
  response: GetXssMatchSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128ListActivatedRulesInRuleGroupHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSWAF_Regional_20161128.ListActivatedRulesInRuleGroup'),
    }),
    json: ListActivatedRulesInRuleGroupRequestSchema,
    response: ListActivatedRulesInRuleGroupResponseSchema,
  })

export const postXAmzTargetAWSWAFRegional20161128ListByteMatchSetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.ListByteMatchSets'),
  }),
  json: ListByteMatchSetsRequestSchema,
  response: ListByteMatchSetsResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128ListGeoMatchSetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.ListGeoMatchSets'),
  }),
  json: ListGeoMatchSetsRequestSchema,
  response: ListGeoMatchSetsResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128ListIPSetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.ListIPSets'),
  }),
  json: ListIPSetsRequestSchema,
  response: ListIPSetsResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128ListLoggingConfigurationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.ListLoggingConfigurations'),
  }),
  json: ListLoggingConfigurationsRequestSchema,
  response: ListLoggingConfigurationsResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128ListRateBasedRulesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.ListRateBasedRules'),
  }),
  json: ListRateBasedRulesRequestSchema,
  response: ListRateBasedRulesResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128ListRegexMatchSetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.ListRegexMatchSets'),
  }),
  json: ListRegexMatchSetsRequestSchema,
  response: ListRegexMatchSetsResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128ListRegexPatternSetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.ListRegexPatternSets'),
  }),
  json: ListRegexPatternSetsRequestSchema,
  response: ListRegexPatternSetsResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128ListResourcesForWebACLHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.ListResourcesForWebACL'),
  }),
  json: ListResourcesForWebACLRequestSchema,
  response: ListResourcesForWebACLResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128ListRuleGroupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.ListRuleGroups'),
  }),
  json: ListRuleGroupsRequestSchema,
  response: ListRuleGroupsResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128ListRulesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.ListRules'),
  }),
  json: ListRulesRequestSchema,
  response: ListRulesResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128ListSizeConstraintSetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.ListSizeConstraintSets'),
  }),
  json: ListSizeConstraintSetsRequestSchema,
  response: ListSizeConstraintSetsResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128ListSqlInjectionMatchSetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.ListSqlInjectionMatchSets'),
  }),
  json: ListSqlInjectionMatchSetsRequestSchema,
  response: ListSqlInjectionMatchSetsResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128ListSubscribedRuleGroupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.ListSubscribedRuleGroups'),
  }),
  json: ListSubscribedRuleGroupsRequestSchema,
  response: ListSubscribedRuleGroupsResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128ListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128ListWebACLsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.ListWebACLs'),
  }),
  json: ListWebACLsRequestSchema,
  response: ListWebACLsResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128ListXssMatchSetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.ListXssMatchSets'),
  }),
  json: ListXssMatchSetsRequestSchema,
  response: ListXssMatchSetsResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128PutLoggingConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.PutLoggingConfiguration'),
  }),
  json: PutLoggingConfigurationRequestSchema,
  response: PutLoggingConfigurationResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128PutPermissionPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.PutPermissionPolicy'),
  }),
  json: PutPermissionPolicyRequestSchema,
  response: PutPermissionPolicyResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128UpdateByteMatchSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.UpdateByteMatchSet'),
  }),
  json: UpdateByteMatchSetRequestSchema,
  response: UpdateByteMatchSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128UpdateGeoMatchSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.UpdateGeoMatchSet'),
  }),
  json: UpdateGeoMatchSetRequestSchema,
  response: UpdateGeoMatchSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128UpdateIPSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.UpdateIPSet'),
  }),
  json: UpdateIPSetRequestSchema,
  response: UpdateIPSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128UpdateRateBasedRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.UpdateRateBasedRule'),
  }),
  json: UpdateRateBasedRuleRequestSchema,
  response: UpdateRateBasedRuleResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128UpdateRegexMatchSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.UpdateRegexMatchSet'),
  }),
  json: UpdateRegexMatchSetRequestSchema,
  response: UpdateRegexMatchSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128UpdateRegexPatternSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.UpdateRegexPatternSet'),
  }),
  json: UpdateRegexPatternSetRequestSchema,
  response: UpdateRegexPatternSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128UpdateRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.UpdateRule'),
  }),
  json: UpdateRuleRequestSchema,
  response: UpdateRuleResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128UpdateRuleGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.UpdateRuleGroup'),
  }),
  json: UpdateRuleGroupRequestSchema,
  response: UpdateRuleGroupResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128UpdateSizeConstraintSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.UpdateSizeConstraintSet'),
  }),
  json: UpdateSizeConstraintSetRequestSchema,
  response: UpdateSizeConstraintSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128UpdateSqlInjectionMatchSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.UpdateSqlInjectionMatchSet'),
  }),
  json: UpdateSqlInjectionMatchSetRequestSchema,
  response: UpdateSqlInjectionMatchSetResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128UpdateWebACLHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.UpdateWebACL'),
  }),
  json: UpdateWebACLRequestSchema,
  response: UpdateWebACLResponseSchema,
})

export const postXAmzTargetAWSWAFRegional20161128UpdateXssMatchSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_Regional_20161128.UpdateXssMatchSet'),
  }),
  json: UpdateXssMatchSetRequestSchema,
  response: UpdateXssMatchSetResponseSchema,
})
