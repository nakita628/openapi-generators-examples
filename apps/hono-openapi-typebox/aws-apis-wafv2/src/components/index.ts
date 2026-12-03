import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AssociateWebACLResponseSchema = Type.Object({}, { ref: 'AssociateWebACLResponse' })

export type AssociateWebACLResponse = Static<typeof AssociateWebACLResponseSchema>

export const ResourceArnSchema = Type.String({
  ref: 'ResourceArn',
  pattern: '.*\\S.*',
  minLength: 20,
  maxLength: 2048,
})

export type ResourceArn = Static<typeof ResourceArnSchema>

export const AssociateWebACLRequestSchema = Type.Object(
  {
    WebACLArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the web ACL that you want to associate with the resource.',
      }),
    ]),
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the resource to associate with the web ACL. </p> <p>The ARN must be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:<i>partition</i>:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Amazon API Gateway REST API: <code>arn:<i>partition</i>:apigateway:<i>region</i>::/restapis/<i>api-id</i>/stages/<i>stage-name</i> </code> </p> </li> <li> <p>For an AppSync GraphQL API: <code>arn:<i>partition</i>:appsync:<i>region</i>:<i>account-id</i>:apis/<i>GraphQLApiId</i> </code> </p> </li> <li> <p>For an Amazon Cognito user pool: <code>arn:<i>partition</i>:cognito-idp:<i>region</i>:<i>account-id</i>:userpool/<i>user-pool-id</i> </code> </p> </li> <li> <p>For an App Runner service: <code>arn:<i>partition</i>:apprunner:<i>region</i>:<i>account-id</i>:service/<i>apprunner-service-name</i>/<i>apprunner-service-id</i> </code> </p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'AssociateWebACLRequest' },
)

export type AssociateWebACLRequest = Static<typeof AssociateWebACLRequestSchema>

export const WAFInternalErrorExceptionSchema = Type.Any({ ref: 'WAFInternalErrorException' })

export type WAFInternalErrorException = Static<typeof WAFInternalErrorExceptionSchema>

export const WAFInvalidParameterExceptionSchema = Type.Any({ ref: 'WAFInvalidParameterException' })

export type WAFInvalidParameterException = Static<typeof WAFInvalidParameterExceptionSchema>

export const WAFNonexistentItemExceptionSchema = Type.Any({ ref: 'WAFNonexistentItemException' })

export type WAFNonexistentItemException = Static<typeof WAFNonexistentItemExceptionSchema>

export const WAFUnavailableEntityExceptionSchema = Type.Any({
  ref: 'WAFUnavailableEntityException',
})

export type WAFUnavailableEntityException = Static<typeof WAFUnavailableEntityExceptionSchema>

export const WAFInvalidOperationExceptionSchema = Type.Any({ ref: 'WAFInvalidOperationException' })

export type WAFInvalidOperationException = Static<typeof WAFInvalidOperationExceptionSchema>

export const ConsumedCapacitySchema = Type.Integer({ ref: 'ConsumedCapacity', minimum: 0 })

export type ConsumedCapacity = Static<typeof ConsumedCapacitySchema>

export const CheckCapacityResponseSchema = Type.Object(
  {
    Capacity: Type.Optional(
      Type.Intersect([
        ConsumedCapacitySchema,
        Type.Any({ description: 'The capacity required by the rules and scope.' }),
      ]),
    ),
  },
  { ref: 'CheckCapacityResponse' },
)

export type CheckCapacityResponse = Static<typeof CheckCapacityResponseSchema>

export const ScopeSchema = Type.Union([Type.Literal('CLOUDFRONT'), Type.Literal('REGIONAL')], {
  ref: 'Scope',
})

export type Scope = Static<typeof ScopeSchema>

export const EntityNameSchema = Type.String({
  ref: 'EntityName',
  pattern: '^[\\w\\-]+$',
  minLength: 1,
  maxLength: 128,
})

export type EntityName = Static<typeof EntityNameSchema>

export const RulePrioritySchema = Type.Integer({ ref: 'RulePriority', minimum: 0 })

export type RulePriority = Static<typeof RulePrioritySchema>

export const SearchStringSchema = Type.String({ ref: 'SearchString' })

export type SearchString = Static<typeof SearchStringSchema>

export const FieldToMatchDataSchema = Type.String({
  ref: 'FieldToMatchData',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 64,
})

export type FieldToMatchData = Static<typeof FieldToMatchDataSchema>

export const SingleHeaderSchema = Type.Object(
  {
    Name: Type.Intersect([
      FieldToMatchDataSchema,
      Type.Any({ description: 'The name of the query header to inspect.' }),
    ]),
  },
  {
    ref: 'SingleHeader',
    description:
      '<p>Inspect one of the headers in the web request, identified by name, for example, <code>User-Agent</code> or <code>Referer</code>. The name isn\'t case sensitive.</p> <p>You can filter and inspect all headers with the <code>FieldToMatch</code> setting <code>Headers</code>.</p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>Example JSON: <code>"SingleHeader": { "Name": "haystack" }</code> </p>',
  },
)

export type SingleHeader = Static<typeof SingleHeaderSchema>

export const SingleQueryArgumentSchema = Type.Object(
  {
    Name: Type.Intersect([
      FieldToMatchDataSchema,
      Type.Any({ description: 'The name of the query argument to inspect.' }),
    ]),
  },
  {
    ref: 'SingleQueryArgument',
    description:
      '<p>Inspect one query argument in the web request, identified by name, for example <i>UserName</i> or <i>SalesRegion</i>. The name isn\'t case sensitive. </p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>Example JSON: <code>"SingleQueryArgument": { "Name": "myArgument" }</code> </p>',
  },
)

export type SingleQueryArgument = Static<typeof SingleQueryArgumentSchema>

export const AllQueryArgumentsSchema = Type.Object(
  {},
  {
    ref: 'AllQueryArguments',
    description:
      '<p>Inspect all query arguments of the web request. </p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"AllQueryArguments": {}</code> </p>',
  },
)

export type AllQueryArguments = Static<typeof AllQueryArgumentsSchema>

export const UriPathSchema = Type.Object(
  {},
  {
    ref: 'UriPath',
    description:
      '<p>Inspect the path component of the URI of the web request. This is the part of the web request that identifies a resource. For example, <code>/images/daily-ad.jpg</code>.</p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"UriPath": {}</code> </p>',
  },
)

export type UriPath = Static<typeof UriPathSchema>

export const QueryStringSchema = Type.Object(
  {},
  {
    ref: 'QueryString',
    description:
      '<p>Inspect the query string of the web request. This is the part of a URL that appears after a <code>?</code> character, if any.</p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"QueryString": {}</code> </p>',
  },
)

export type QueryString = Static<typeof QueryStringSchema>

export const OversizeHandlingSchema = Type.Union(
  [Type.Literal('CONTINUE'), Type.Literal('MATCH'), Type.Literal('NO_MATCH')],
  { ref: 'OversizeHandling' },
)

export type OversizeHandling = Static<typeof OversizeHandlingSchema>

export const BodySchema = Type.Object(
  {
    OversizeHandling: Type.Optional(
      Type.Intersect([
        OversizeHandlingSchema,
        Type.Any({
          description:
            '<p>What WAF should do if the body is larger than WAF can inspect. WAF does not support inspecting the entire contents of the web request body if the body exceeds the limit for the resource type. If the body is larger than the limit, the underlying host service only forwards the contents that are below the limit to WAF for inspection. </p> <p>The default limit is 8 KB (8,192 kilobytes) for regional resources and 16 KB (16,384 kilobytes) for CloudFront distributions. For CloudFront distributions, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional processing fees. </p> <p>The options for oversize handling are the following:</p> <ul> <li> <p> <code>CONTINUE</code> - Inspect the body normally, according to the rule inspection criteria. </p> </li> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul> <p>You can combine the <code>MATCH</code> or <code>NO_MATCH</code> settings for oversize handling with your rule and web ACL action settings, so that you block any request whose body is over the limit. </p> <p>Default: <code>CONTINUE</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Body',
    description:
      '<p>Inspect the body of the web request. The body immediately follows the request headers.</p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p>',
  },
)

export type Body = Static<typeof BodySchema>

export const MethodSchema = Type.Object(
  {},
  {
    ref: 'Method',
    description:
      '<p>Inspect the HTTP method of the web request. The method indicates the type of operation that the request is asking the origin to perform. </p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"Method": {}</code> </p>',
  },
)

export type Method = Static<typeof MethodSchema>

export const AllSchema = Type.Object(
  {},
  {
    ref: 'All',
    description:
      '<p>Inspect all of the elements that WAF has parsed and extracted from the web request component that you\'ve identified in your <a>FieldToMatch</a> specifications. </p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"All": {}</code> </p>',
  },
)

export type All = Static<typeof AllSchema>

export const JsonPointerPathSchema = Type.String({
  ref: 'JsonPointerPath',
  pattern: '([/])|([/](([^~])|(~[01]))+)',
  minLength: 1,
  maxLength: 512,
})

export type JsonPointerPath = Static<typeof JsonPointerPathSchema>

export const JsonPointerPathsSchema = Type.Array(JsonPointerPathSchema, {
  ref: 'JsonPointerPaths',
  minItems: 1,
})

export type JsonPointerPaths = Static<typeof JsonPointerPathsSchema>

export const JsonMatchPatternSchema = Type.Object(
  {
    All: Type.Optional(
      Type.Intersect([
        AllSchema,
        Type.Any({
          description:
            '<p>Match all of the elements. See also <code>MatchScope</code> in <a>JsonBody</a>. </p> <p>You must specify either this setting or the <code>IncludedPaths</code> setting, but not both.</p>',
        }),
      ]),
    ),
    IncludedPaths: Type.Optional(
      Type.Intersect([
        JsonPointerPathsSchema,
        Type.Any({
          description:
            '<p>Match only the specified include paths. See also <code>MatchScope</code> in <a>JsonBody</a>. </p> <p>Provide the include paths using JSON Pointer syntax. For example, <code>"IncludedPaths": ["/dogs/0/name", "/dogs/1/name"]</code>. For information about this syntax, see the Internet Engineering Task Force (IETF) documentation <a href="https://tools.ietf.org/html/rfc6901">JavaScript Object Notation (JSON) Pointer</a>. </p> <p>You must specify either this setting or the <code>All</code> setting, but not both.</p> <note> <p>Don\'t use this option to include all paths. Instead, use the <code>All</code> setting. </p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'JsonMatchPattern',
    description:
      'The patterns to look for in the JSON body. WAF inspects the results of these pattern matches against the rule inspection criteria. This is used with the <a>FieldToMatch</a> option <code>JsonBody</code>. ',
  },
)

export type JsonMatchPattern = Static<typeof JsonMatchPatternSchema>

export const JsonMatchScopeSchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('KEY'), Type.Literal('VALUE')],
  { ref: 'JsonMatchScope' },
)

export type JsonMatchScope = Static<typeof JsonMatchScopeSchema>

export const BodyParsingFallbackBehaviorSchema = Type.Union(
  [Type.Literal('MATCH'), Type.Literal('NO_MATCH'), Type.Literal('EVALUATE_AS_STRING')],
  { ref: 'BodyParsingFallbackBehavior' },
)

export type BodyParsingFallbackBehavior = Static<typeof BodyParsingFallbackBehaviorSchema>

export const JsonBodySchema = Type.Object(
  {
    MatchPattern: Type.Intersect([
      JsonMatchPatternSchema,
      Type.Any({
        description:
          'The patterns to look for in the JSON body. WAF inspects the results of these pattern matches against the rule inspection criteria. ',
      }),
    ]),
    MatchScope: Type.Intersect([
      JsonMatchScopeSchema,
      Type.Any({
        description:
          'The parts of the JSON to match against using the <code>MatchPattern</code>. If you specify <code>All</code>, WAF matches against keys and values. ',
      }),
    ]),
    InvalidFallbackBehavior: Type.Optional(
      Type.Intersect([
        BodyParsingFallbackBehaviorSchema,
        Type.Any({
          description:
            '<p>What WAF should do if it fails to completely parse the JSON body. The options are the following:</p> <ul> <li> <p> <code>EVALUATE_AS_STRING</code> - Inspect the body as plain text. WAF applies the text transformations and inspection criteria that you defined for the JSON inspection to the body text string.</p> </li> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul> <p>If you don\'t provide this setting, WAF parses and evaluates the content only up to the first parsing failure that it encounters. </p> <p>WAF does its best to parse the entire JSON body, but might be forced to stop for reasons such as invalid characters, duplicate keys, truncation, and any content whose root node isn\'t an object or an array. </p> <p>WAF parses the JSON in the following examples as two valid key, value pairs: </p> <ul> <li> <p>Missing comma: <code>{"key1":"value1""key2":"value2"}</code> </p> </li> <li> <p>Missing colon: <code>{"key1":"value1","key2""value2"}</code> </p> </li> <li> <p>Extra colons: <code>{"key1"::"value1","key2""value2"}</code> </p> </li> </ul>',
        }),
      ]),
    ),
    OversizeHandling: Type.Optional(
      Type.Intersect([
        OversizeHandlingSchema,
        Type.Any({
          description:
            '<p>What WAF should do if the body is larger than WAF can inspect. WAF does not support inspecting the entire contents of the web request body if the body exceeds the limit for the resource type. If the body is larger than the limit, the underlying host service only forwards the contents that are below the limit to WAF for inspection. </p> <p>The default limit is 8 KB (8,192 kilobytes) for regional resources and 16 KB (16,384 kilobytes) for CloudFront distributions. For CloudFront distributions, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional processing fees. </p> <p>The options for oversize handling are the following:</p> <ul> <li> <p> <code>CONTINUE</code> - Inspect the body normally, according to the rule inspection criteria. </p> </li> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul> <p>You can combine the <code>MATCH</code> or <code>NO_MATCH</code> settings for oversize handling with your rule and web ACL action settings, so that you block any request whose body is over the limit. </p> <p>Default: <code>CONTINUE</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'JsonBody',
    description:
      '<p>Inspect the body of the web request as JSON. The body immediately follows the request headers. </p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>Use the specifications in this object to indicate which parts of the JSON body to inspect using the rule\'s inspection criteria. WAF inspects only the parts of the JSON that result from the matches that you indicate. </p> <p>Example JSON: <code>"JsonBody": { "MatchPattern": { "All": {} }, "MatchScope": "ALL" }</code> </p>',
  },
)

export type JsonBody = Static<typeof JsonBodySchema>

export const HeaderNamesSchema = Type.Array(FieldToMatchDataSchema, {
  ref: 'HeaderNames',
  minItems: 1,
  maxItems: 199,
})

export type HeaderNames = Static<typeof HeaderNamesSchema>

export const HeaderMatchPatternSchema = Type.Object(
  {
    All: Type.Optional(
      Type.Intersect([AllSchema, Type.Any({ description: 'Inspect all headers. ' })]),
    ),
    IncludedHeaders: Type.Optional(
      Type.Intersect([
        HeaderNamesSchema,
        Type.Any({
          description:
            'Inspect only the headers that have a key that matches one of the strings specified here. ',
        }),
      ]),
    ),
    ExcludedHeaders: Type.Optional(
      Type.Intersect([
        HeaderNamesSchema,
        Type.Any({
          description:
            "Inspect only the headers whose keys don't match any of the strings specified here. ",
        }),
      ]),
    ),
  },
  {
    ref: 'HeaderMatchPattern',
    description:
      '<p>The filter to use to identify the subset of headers to inspect in a web request. </p> <p>You must specify exactly one setting: either <code>All</code>, <code>IncludedHeaders</code>, or <code>ExcludedHeaders</code>.</p> <p>Example JSON: <code>"MatchPattern": { "ExcludedHeaders": {"KeyToExclude1", "KeyToExclude2"} }</code> </p>',
  },
)

export type HeaderMatchPattern = Static<typeof HeaderMatchPatternSchema>

export const MapMatchScopeSchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('KEY'), Type.Literal('VALUE')],
  { ref: 'MapMatchScope' },
)

export type MapMatchScope = Static<typeof MapMatchScopeSchema>

export const HeadersSchema = Type.Object(
  {
    MatchPattern: Type.Intersect([
      HeaderMatchPatternSchema,
      Type.Any({
        description:
          '<p>The filter to use to identify the subset of headers to inspect in a web request. </p> <p>You must specify exactly one setting: either <code>All</code>, <code>IncludedHeaders</code>, or <code>ExcludedHeaders</code>.</p> <p>Example JSON: <code>"MatchPattern": { "ExcludedHeaders": {"KeyToExclude1", "KeyToExclude2"} }</code> </p>',
      }),
    ]),
    MatchScope: Type.Intersect([
      MapMatchScopeSchema,
      Type.Any({
        description:
          'The parts of the headers to match with the rule inspection criteria. If you specify <code>All</code>, WAF inspects both keys and values. ',
      }),
    ]),
    OversizeHandling: Type.Intersect([
      OversizeHandlingSchema,
      Type.Any({
        description:
          '<p>What WAF should do if the headers of the request are larger than WAF can inspect. WAF does not support inspecting the entire contents of request headers when they exceed 8 KB (8192 bytes) or 200 total headers. The underlying host service forwards a maximum of 200 headers and at most 8 KB of header contents to WAF. </p> <p>The options for oversize handling are the following:</p> <ul> <li> <p> <code>CONTINUE</code> - Inspect the headers normally, according to the rule inspection criteria. </p> </li> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'Headers',
    description:
      '<p>Inspect all headers in the web request. You can specify the parts of the headers to inspect and you can narrow the set of headers to inspect by including or excluding specific keys.</p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>If you want to inspect just the value of a single header, use the <code>SingleHeader</code> <code>FieldToMatch</code> setting instead.</p> <p>Example JSON: <code>"Headers": { "MatchPattern": { "All": {} }, "MatchScope": "KEY", "OversizeHandling": "MATCH" }</code> </p>',
  },
)

export type Headers = Static<typeof HeadersSchema>

export const SingleCookieNameSchema = Type.String({
  ref: 'SingleCookieName',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 60,
})

export type SingleCookieName = Static<typeof SingleCookieNameSchema>

export const CookieNamesSchema = Type.Array(SingleCookieNameSchema, {
  ref: 'CookieNames',
  minItems: 1,
  maxItems: 199,
})

export type CookieNames = Static<typeof CookieNamesSchema>

export const CookieMatchPatternSchema = Type.Object(
  {
    All: Type.Optional(
      Type.Intersect([AllSchema, Type.Any({ description: 'Inspect all cookies. ' })]),
    ),
    IncludedCookies: Type.Optional(
      Type.Intersect([
        CookieNamesSchema,
        Type.Any({
          description:
            'Inspect only the cookies that have a key that matches one of the strings specified here. ',
        }),
      ]),
    ),
    ExcludedCookies: Type.Optional(
      Type.Intersect([
        CookieNamesSchema,
        Type.Any({
          description:
            "Inspect only the cookies whose keys don't match any of the strings specified here. ",
        }),
      ]),
    ),
  },
  {
    ref: 'CookieMatchPattern',
    description:
      '<p>The filter to use to identify the subset of cookies to inspect in a web request. </p> <p>You must specify exactly one setting: either <code>All</code>, <code>IncludedCookies</code>, or <code>ExcludedCookies</code>.</p> <p>Example JSON: <code>"MatchPattern": { "IncludedCookies": {"KeyToInclude1", "KeyToInclude2", "KeyToInclude3"} }</code> </p>',
  },
)

export type CookieMatchPattern = Static<typeof CookieMatchPatternSchema>

export const CookiesSchema = Type.Object(
  {
    MatchPattern: Type.Intersect([
      CookieMatchPatternSchema,
      Type.Any({
        description:
          '<p>The filter to use to identify the subset of cookies to inspect in a web request. </p> <p>You must specify exactly one setting: either <code>All</code>, <code>IncludedCookies</code>, or <code>ExcludedCookies</code>.</p> <p>Example JSON: <code>"MatchPattern": { "IncludedCookies": {"KeyToInclude1", "KeyToInclude2", "KeyToInclude3"} }</code> </p>',
      }),
    ]),
    MatchScope: Type.Intersect([
      MapMatchScopeSchema,
      Type.Any({
        description:
          'The parts of the cookies to inspect with the rule inspection criteria. If you specify <code>All</code>, WAF inspects both keys and values. ',
      }),
    ]),
    OversizeHandling: Type.Intersect([
      OversizeHandlingSchema,
      Type.Any({
        description:
          '<p>What WAF should do if the cookies of the request are larger than WAF can inspect. WAF does not support inspecting the entire contents of request cookies when they exceed 8 KB (8192 bytes) or 200 total cookies. The underlying host service forwards a maximum of 200 cookies and at most 8 KB of cookie contents to WAF. </p> <p>The options for oversize handling are the following:</p> <ul> <li> <p> <code>CONTINUE</code> - Inspect the cookies normally, according to the rule inspection criteria. </p> </li> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'Cookies',
    description:
      '<p>Inspect the cookies in the web request. You can specify the parts of the cookies to inspect and you can narrow the set of cookies to inspect by including or excluding specific keys.</p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>Example JSON: <code>"Cookies": { "MatchPattern": { "All": {} }, "MatchScope": "KEY", "OversizeHandling": "MATCH" }</code> </p>',
  },
)

export type Cookies = Static<typeof CookiesSchema>

export const FieldToMatchSchema = Type.Object(
  {
    SingleHeader: Type.Optional(
      Type.Intersect([
        SingleHeaderSchema,
        Type.Any({
          description:
            '<p>Inspect a single header. Provide the name of the header to inspect, for example, <code>User-Agent</code> or <code>Referer</code>. This setting isn\'t case sensitive.</p> <p>Example JSON: <code>"SingleHeader": { "Name": "haystack" }</code> </p> <p>Alternately, you can filter and inspect all headers with the <code>Headers</code> <code>FieldToMatch</code> setting. </p>',
        }),
      ]),
    ),
    SingleQueryArgument: Type.Optional(
      Type.Intersect([
        SingleQueryArgumentSchema,
        Type.Any({
          description:
            '<p>Inspect a single query argument. Provide the name of the query argument to inspect, such as <i>UserName</i> or <i>SalesRegion</i>. The name can be up to 30 characters long and isn\'t case sensitive. </p> <p>Example JSON: <code>"SingleQueryArgument": { "Name": "myArgument" }</code> </p>',
        }),
      ]),
    ),
    AllQueryArguments: Type.Optional(
      Type.Intersect([
        AllQueryArgumentsSchema,
        Type.Any({ description: 'Inspect all query arguments. ' }),
      ]),
    ),
    UriPath: Type.Optional(
      Type.Intersect([
        UriPathSchema,
        Type.Any({
          description:
            'Inspect the request URI path. This is the part of the web request that identifies a resource, for example, <code>/images/daily-ad.jpg</code>.',
        }),
      ]),
    ),
    QueryString: Type.Optional(
      Type.Intersect([
        QueryStringSchema,
        Type.Any({
          description:
            'Inspect the query string. This is the part of a URL that appears after a <code>?</code> character, if any.',
        }),
      ]),
    ),
    Body: Type.Optional(
      Type.Intersect([
        BodySchema,
        Type.Any({
          description:
            "<p>Inspect the request body as plain text. The request body immediately follows the request headers. This is the part of a request that contains any additional data that you want to send to your web server as the HTTP request body, such as data from a form. </p> <p>A limited amount of the request body is forwarded to WAF for inspection by the underlying host service. For regional resources, the limit is 8 KB (8,192 kilobytes) and for CloudFront distributions, the limit is 16 KB (16,384 kilobytes). For CloudFront distributions, you can increase the limit in the web ACL's <code>AssociationConfig</code>, for additional processing fees. </p> <p>For information about how to handle oversized request bodies, see the <code>Body</code> object configuration. </p>",
        }),
      ]),
    ),
    Method: Type.Optional(
      Type.Intersect([
        MethodSchema,
        Type.Any({
          description:
            'Inspect the HTTP method. The method indicates the type of operation that the request is asking the origin to perform. ',
        }),
      ]),
    ),
    JsonBody: Type.Optional(
      Type.Intersect([
        JsonBodySchema,
        Type.Any({
          description:
            "<p>Inspect the request body as JSON. The request body immediately follows the request headers. This is the part of a request that contains any additional data that you want to send to your web server as the HTTP request body, such as data from a form. </p> <p>A limited amount of the request body is forwarded to WAF for inspection by the underlying host service. For regional resources, the limit is 8 KB (8,192 kilobytes) and for CloudFront distributions, the limit is 16 KB (16,384 kilobytes). For CloudFront distributions, you can increase the limit in the web ACL's <code>AssociationConfig</code>, for additional processing fees. </p> <p>For information about how to handle oversized request bodies, see the <code>JsonBody</code> object configuration. </p>",
        }),
      ]),
    ),
    Headers: Type.Optional(
      Type.Intersect([
        HeadersSchema,
        Type.Any({
          description:
            "<p>Inspect the request headers. You must configure scope and pattern matching filters in the <code>Headers</code> object, to define the set of headers to and the parts of the headers that WAF inspects. </p> <p>Only the first 8 KB (8192 bytes) of a request's headers and only the first 200 headers are forwarded to WAF for inspection by the underlying host service. You must configure how to handle any oversize header content in the <code>Headers</code> object. WAF applies the pattern matching filters to the headers that it receives from the underlying host service. </p>",
        }),
      ]),
    ),
    Cookies: Type.Optional(
      Type.Intersect([
        CookiesSchema,
        Type.Any({
          description:
            "<p>Inspect the request cookies. You must configure scope and pattern matching filters in the <code>Cookies</code> object, to define the set of cookies and the parts of the cookies that WAF inspects. </p> <p>Only the first 8 KB (8192 bytes) of a request's cookies and only the first 200 cookies are forwarded to WAF for inspection by the underlying host service. You must configure how to handle any oversize cookie content in the <code>Cookies</code> object. WAF applies the pattern matching filters to the cookies that it receives from the underlying host service. </p>",
        }),
      ]),
    ),
  },
  {
    ref: 'FieldToMatch',
    description:
      '<p>The part of the web request that you want WAF to inspect. Include the single <code>FieldToMatch</code> type that you want to inspect, with additional specifications as needed, according to the type. You specify a single request component in <code>FieldToMatch</code> for each rule statement that requires it. To inspect more than one component of the web request, create a separate rule statement for each component.</p> <p>Example JSON for a <code>QueryString</code> field to match: </p> <p> <code> "FieldToMatch": { "QueryString": {} }</code> </p> <p>Example JSON for a <code>Method</code> field to match specification:</p> <p> <code> "FieldToMatch": { "Method": { "Name": "DELETE" } }</code> </p>',
  },
)

export type FieldToMatch = Static<typeof FieldToMatchSchema>

export const TextTransformationPrioritySchema = Type.Integer({
  ref: 'TextTransformationPriority',
  minimum: 0,
})

export type TextTransformationPriority = Static<typeof TextTransformationPrioritySchema>

export const TextTransformationTypeSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('COMPRESS_WHITE_SPACE'),
    Type.Literal('HTML_ENTITY_DECODE'),
    Type.Literal('LOWERCASE'),
    Type.Literal('CMD_LINE'),
    Type.Literal('URL_DECODE'),
    Type.Literal('BASE64_DECODE'),
    Type.Literal('HEX_DECODE'),
    Type.Literal('MD5'),
    Type.Literal('REPLACE_COMMENTS'),
    Type.Literal('ESCAPE_SEQ_DECODE'),
    Type.Literal('SQL_HEX_DECODE'),
    Type.Literal('CSS_DECODE'),
    Type.Literal('JS_DECODE'),
    Type.Literal('NORMALIZE_PATH'),
    Type.Literal('NORMALIZE_PATH_WIN'),
    Type.Literal('REMOVE_NULLS'),
    Type.Literal('REPLACE_NULLS'),
    Type.Literal('BASE64_DECODE_EXT'),
    Type.Literal('URL_DECODE_UNI'),
    Type.Literal('UTF8_TO_UNICODE'),
  ],
  { ref: 'TextTransformationType' },
)

export type TextTransformationType = Static<typeof TextTransformationTypeSchema>

export const TextTransformationSchema = Type.Object(
  {
    Priority: Type.Intersect([
      TextTransformationPrioritySchema,
      Type.Any({
        description:
          "Sets the relative processing order for multiple transformations that are defined for a rule statement. WAF processes all transformations, from lowest priority to highest, before inspecting the transformed content. The priorities don't need to be consecutive, but they must all be different. ",
      }),
    ]),
    Type: Type.Intersect([
      TextTransformationTypeSchema,
      Type.Any({
        description:
          "<p>You can specify the following transformation types:</p> <p> <b>BASE64_DECODE</b> - Decode a <code>Base64</code>-encoded string.</p> <p> <b>BASE64_DECODE_EXT</b> - Decode a <code>Base64</code>-encoded string, but use a forgiving implementation that ignores characters that aren't valid.</p> <p> <b>CMD_LINE</b> - Command-line transformations. These are helpful in reducing effectiveness of attackers who inject an operating system command-line command and use unusual formatting to disguise some or all of the command. </p> <ul> <li> <p>Delete the following characters: <code>\\ \" ' ^</code> </p> </li> <li> <p>Delete spaces before the following characters: <code>/ (</code> </p> </li> <li> <p>Replace the following characters with a space: <code>, ;</code> </p> </li> <li> <p>Replace multiple spaces with one space</p> </li> <li> <p>Convert uppercase letters (A-Z) to lowercase (a-z)</p> </li> </ul> <p> <b>COMPRESS_WHITE_SPACE</b> - Replace these characters with a space character (decimal 32): </p> <ul> <li> <p> <code>\\f</code>, formfeed, decimal 12</p> </li> <li> <p> <code>\\t</code>, tab, decimal 9</p> </li> <li> <p> <code>\\n</code>, newline, decimal 10</p> </li> <li> <p> <code>\\r</code>, carriage return, decimal 13</p> </li> <li> <p> <code>\\v</code>, vertical tab, decimal 11</p> </li> <li> <p>Non-breaking space, decimal 160</p> </li> </ul> <p> <code>COMPRESS_WHITE_SPACE</code> also replaces multiple spaces with one space.</p> <p> <b>CSS_DECODE</b> - Decode characters that were encoded using CSS 2.x escape rules <code>syndata.html#characters</code>. This function uses up to two bytes in the decoding process, so it can help to uncover ASCII characters that were encoded using CSS encoding that wouldn’t typically be encoded. It's also useful in countering evasion, which is a combination of a backslash and non-hexadecimal characters. For example, <code>ja\\vascript</code> for javascript. </p> <p> <b>ESCAPE_SEQ_DECODE</b> - Decode the following ANSI C escape sequences: <code>\\a</code>, <code>\\b</code>, <code>\\f</code>, <code>\\n</code>, <code>\\r</code>, <code>\\t</code>, <code>\\v</code>, <code>\\\\</code>, <code>\\?</code>, <code>\\'</code>, <code>\\\"</code>, <code>\\xHH</code> (hexadecimal), <code>\\0OOO</code> (octal). Encodings that aren't valid remain in the output. </p> <p> <b>HEX_DECODE</b> - Decode a string of hexadecimal characters into a binary.</p> <p> <b>HTML_ENTITY_DECODE</b> - Replace HTML-encoded characters with unencoded characters. <code>HTML_ENTITY_DECODE</code> performs these operations: </p> <ul> <li> <p>Replaces <code>(ampersand)quot;</code> with <code>\"</code> </p> </li> <li> <p>Replaces <code>(ampersand)nbsp;</code> with a non-breaking space, decimal 160</p> </li> <li> <p>Replaces <code>(ampersand)lt;</code> with a \"less than\" symbol</p> </li> <li> <p>Replaces <code>(ampersand)gt;</code> with <code>&gt;</code> </p> </li> <li> <p>Replaces characters that are represented in hexadecimal format, <code>(ampersand)#xhhhh;</code>, with the corresponding characters</p> </li> <li> <p>Replaces characters that are represented in decimal format, <code>(ampersand)#nnnn;</code>, with the corresponding characters</p> </li> </ul> <p> <b>JS_DECODE</b> - Decode JavaScript escape sequences. If a <code>\\</code> <code>u</code> <code>HHHH</code> code is in the full-width ASCII code range of <code>FF01-FF5E</code>, then the higher byte is used to detect and adjust the lower byte. If not, only the lower byte is used and the higher byte is zeroed, causing a possible loss of information. </p> <p> <b>LOWERCASE</b> - Convert uppercase letters (A-Z) to lowercase (a-z). </p> <p> <b>MD5</b> - Calculate an MD5 hash from the data in the input. The computed hash is in a raw binary form. </p> <p> <b>NONE</b> - Specify <code>NONE</code> if you don't want any text transformations. </p> <p> <b>NORMALIZE_PATH</b> - Remove multiple slashes, directory self-references, and directory back-references that are not at the beginning of the input from an input string. </p> <p> <b>NORMALIZE_PATH_WIN</b> - This is the same as <code>NORMALIZE_PATH</code>, but first converts backslash characters to forward slashes. </p> <p> <b>REMOVE_NULLS</b> - Remove all <code>NULL</code> bytes from the input. </p> <p> <b>REPLACE_COMMENTS</b> - Replace each occurrence of a C-style comment (<code>/* ... */</code>) with a single space. Multiple consecutive occurrences are not compressed. Unterminated comments are also replaced with a space (ASCII 0x20). However, a standalone termination of a comment (<code>*/</code>) is not acted upon. </p> <p> <b>REPLACE_NULLS</b> - Replace NULL bytes in the input with space characters (ASCII <code>0x20</code>). </p> <p> <b>SQL_HEX_DECODE</b> - Decode SQL hex data. Example (<code>0x414243</code>) will be decoded to (<code>ABC</code>).</p> <p> <b>URL_DECODE</b> - Decode a URL-encoded value. </p> <p> <b>URL_DECODE_UNI</b> - Like <code>URL_DECODE</code>, but with support for Microsoft-specific <code>%u</code> encoding. If the code is in the full-width ASCII code range of <code>FF01-FF5E</code>, the higher byte is used to detect and adjust the lower byte. Otherwise, only the lower byte is used and the higher byte is zeroed. </p> <p> <b>UTF8_TO_UNICODE</b> - Convert all UTF-8 character sequences to Unicode. This helps input normalization, and minimizing false-positives and false-negatives for non-English languages.</p>",
      }),
    ]),
  },
  {
    ref: 'TextTransformation',
    description:
      'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. ',
  },
)

export type TextTransformation = Static<typeof TextTransformationSchema>

export const TextTransformationsSchema = Type.Array(TextTransformationSchema, {
  ref: 'TextTransformations',
  minItems: 1,
})

export type TextTransformations = Static<typeof TextTransformationsSchema>

export const PositionalConstraintSchema = Type.Union(
  [
    Type.Literal('EXACTLY'),
    Type.Literal('STARTS_WITH'),
    Type.Literal('ENDS_WITH'),
    Type.Literal('CONTAINS'),
    Type.Literal('CONTAINS_WORD'),
  ],
  { ref: 'PositionalConstraint' },
)

export type PositionalConstraint = Static<typeof PositionalConstraintSchema>

export const ByteMatchStatementSchema = Type.Object(
  {
    SearchString: Type.Intersect([
      SearchStringSchema,
      Type.Any({
        description:
          "<p>A string value that you want WAF to search for. WAF searches only in the part of web requests that you designate for inspection in <a>FieldToMatch</a>. The maximum length of the value is 200 bytes.</p> <p>Valid values depend on the component that you specify for inspection in <code>FieldToMatch</code>:</p> <ul> <li> <p> <code>Method</code>: The HTTP method that you want WAF to search for. This indicates the type of operation specified in the request. </p> </li> <li> <p> <code>UriPath</code>: The value that you want WAF to search for in the URI path, for example, <code>/images/daily-ad.jpg</code>. </p> </li> </ul> <p>If <code>SearchString</code> includes alphabetic characters A-Z and a-z, note that the value is case sensitive.</p> <p> <b>If you're using the WAF API</b> </p> <p>Specify a base64-encoded version of the value. The maximum length of the value before you base64-encode it is 200 bytes.</p> <p>For example, suppose the value of <code>Type</code> is <code>HEADER</code> and the value of <code>Data</code> is <code>User-Agent</code>. If you want to search the <code>User-Agent</code> header for the value <code>BadBot</code>, you base64-encode <code>BadBot</code> using MIME base64-encoding and include the resulting value, <code>QmFkQm90</code>, in the value of <code>SearchString</code>.</p> <p> <b>If you're using the CLI or one of the Amazon Web Services SDKs</b> </p> <p>The value that you want WAF to search for. The SDK automatically base64 encodes the value.</p>",
      }),
    ]),
    FieldToMatch: Type.Intersect([
      FieldToMatchSchema,
      Type.Any({ description: 'The part of the web request that you want WAF to inspect. ' }),
    ]),
    TextTransformations: Type.Intersect([
      TextTransformationsSchema,
      Type.Any({
        description:
          'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
      }),
    ]),
    PositionalConstraint: Type.Intersect([
      PositionalConstraintSchema,
      Type.Any({
        description:
          "<p>The area within the portion of the web request that you want WAF to search for <code>SearchString</code>. Valid values include the following:</p> <p> <b>CONTAINS</b> </p> <p>The specified part of the web request must include the value of <code>SearchString</code>, but the location doesn't matter.</p> <p> <b>CONTAINS_WORD</b> </p> <p>The specified part of the web request must include the value of <code>SearchString</code>, and <code>SearchString</code> must contain only alphanumeric characters or underscore (A-Z, a-z, 0-9, or _). In addition, <code>SearchString</code> must be a word, which means that both of the following are true:</p> <ul> <li> <p> <code>SearchString</code> is at the beginning of the specified part of the web request or is preceded by a character other than an alphanumeric character or underscore (_). Examples include the value of a header and <code>;BadBot</code>.</p> </li> <li> <p> <code>SearchString</code> is at the end of the specified part of the web request or is followed by a character other than an alphanumeric character or underscore (_), for example, <code>BadBot;</code> and <code>-BadBot;</code>.</p> </li> </ul> <p> <b>EXACTLY</b> </p> <p>The value of the specified part of the web request must exactly match the value of <code>SearchString</code>.</p> <p> <b>STARTS_WITH</b> </p> <p>The value of <code>SearchString</code> must appear at the beginning of the specified part of the web request.</p> <p> <b>ENDS_WITH</b> </p> <p>The value of <code>SearchString</code> must appear at the end of the specified part of the web request.</p>",
      }),
    ]),
  },
  {
    ref: 'ByteMatchStatement',
    description:
      'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
  },
)

export type ByteMatchStatement = Static<typeof ByteMatchStatementSchema>

export const SensitivityLevelSchema = Type.Union([Type.Literal('LOW'), Type.Literal('HIGH')], {
  ref: 'SensitivityLevel',
})

export type SensitivityLevel = Static<typeof SensitivityLevelSchema>

export const SqliMatchStatementSchema = Type.Object(
  {
    FieldToMatch: Type.Intersect([
      FieldToMatchSchema,
      Type.Any({ description: 'The part of the web request that you want WAF to inspect. ' }),
    ]),
    TextTransformations: Type.Intersect([
      TextTransformationsSchema,
      Type.Any({
        description:
          'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
      }),
    ]),
    SensitivityLevel: Type.Optional(
      Type.Intersect([
        SensitivityLevelSchema,
        Type.Any({
          description:
            '<p>The sensitivity that you want WAF to use to inspect for SQL injection attacks. </p> <p> <code>HIGH</code> detects more attacks, but might generate more false positives, especially if your web requests frequently contain unusual strings. For information about identifying and mitigating false positives, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-testing.html">Testing and tuning</a> in the <i>WAF Developer Guide</i>.</p> <p> <code>LOW</code> is generally a better choice for resources that already have other protections against SQL injection attacks or that have a low tolerance for false positives. </p> <p>Default: <code>LOW</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'SqliMatchStatement',
    description:
      'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
  },
)

export type SqliMatchStatement = Static<typeof SqliMatchStatementSchema>

export const XssMatchStatementSchema = Type.Object(
  {
    FieldToMatch: Type.Intersect([
      FieldToMatchSchema,
      Type.Any({ description: 'The part of the web request that you want WAF to inspect. ' }),
    ]),
    TextTransformations: Type.Intersect([
      TextTransformationsSchema,
      Type.Any({
        description:
          'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
      }),
    ]),
  },
  {
    ref: 'XssMatchStatement',
    description:
      'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
  },
)

export type XssMatchStatement = Static<typeof XssMatchStatementSchema>

export const ComparisonOperatorSchema = Type.Union(
  [
    Type.Literal('EQ'),
    Type.Literal('NE'),
    Type.Literal('LE'),
    Type.Literal('LT'),
    Type.Literal('GE'),
    Type.Literal('GT'),
  ],
  { ref: 'ComparisonOperator' },
)

export type ComparisonOperator = Static<typeof ComparisonOperatorSchema>

export const SizeSchema = Type.Integer({ ref: 'Size', minimum: 0, maximum: 21474836480 })

export type Size = Static<typeof SizeSchema>

export const SizeConstraintStatementSchema = Type.Object(
  {
    FieldToMatch: Type.Intersect([
      FieldToMatchSchema,
      Type.Any({ description: 'The part of the web request that you want WAF to inspect. ' }),
    ]),
    ComparisonOperator: Type.Intersect([
      ComparisonOperatorSchema,
      Type.Any({
        description: 'The operator to use to compare the request part to the size setting. ',
      }),
    ]),
    Size: Type.Intersect([
      SizeSchema,
      Type.Any({
        description:
          'The size, in byte, to compare to the request part, after any transformations.',
      }),
    ]),
    TextTransformations: Type.Intersect([
      TextTransformationsSchema,
      Type.Any({
        description:
          'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
      }),
    ]),
  },
  {
    ref: 'SizeConstraintStatement',
    description:
      '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
  },
)

export type SizeConstraintStatement = Static<typeof SizeConstraintStatementSchema>

export const CountryCodeSchema = Type.Union(
  [
    Type.Literal('AF'),
    Type.Literal('AX'),
    Type.Literal('AL'),
    Type.Literal('DZ'),
    Type.Literal('AS'),
    Type.Literal('AD'),
    Type.Literal('AO'),
    Type.Literal('AI'),
    Type.Literal('AQ'),
    Type.Literal('AG'),
    Type.Literal('AR'),
    Type.Literal('AM'),
    Type.Literal('AW'),
    Type.Literal('AU'),
    Type.Literal('AT'),
    Type.Literal('AZ'),
    Type.Literal('BS'),
    Type.Literal('BH'),
    Type.Literal('BD'),
    Type.Literal('BB'),
    Type.Literal('BY'),
    Type.Literal('BE'),
    Type.Literal('BZ'),
    Type.Literal('BJ'),
    Type.Literal('BM'),
    Type.Literal('BT'),
    Type.Literal('BO'),
    Type.Literal('BQ'),
    Type.Literal('BA'),
    Type.Literal('BW'),
    Type.Literal('BV'),
    Type.Literal('BR'),
    Type.Literal('IO'),
    Type.Literal('BN'),
    Type.Literal('BG'),
    Type.Literal('BF'),
    Type.Literal('BI'),
    Type.Literal('KH'),
    Type.Literal('CM'),
    Type.Literal('CA'),
    Type.Literal('CV'),
    Type.Literal('KY'),
    Type.Literal('CF'),
    Type.Literal('TD'),
    Type.Literal('CL'),
    Type.Literal('CN'),
    Type.Literal('CX'),
    Type.Literal('CC'),
    Type.Literal('CO'),
    Type.Literal('KM'),
    Type.Literal('CG'),
    Type.Literal('CD'),
    Type.Literal('CK'),
    Type.Literal('CR'),
    Type.Literal('CI'),
    Type.Literal('HR'),
    Type.Literal('CU'),
    Type.Literal('CW'),
    Type.Literal('CY'),
    Type.Literal('CZ'),
    Type.Literal('DK'),
    Type.Literal('DJ'),
    Type.Literal('DM'),
    Type.Literal('DO'),
    Type.Literal('EC'),
    Type.Literal('EG'),
    Type.Literal('SV'),
    Type.Literal('GQ'),
    Type.Literal('ER'),
    Type.Literal('EE'),
    Type.Literal('ET'),
    Type.Literal('FK'),
    Type.Literal('FO'),
    Type.Literal('FJ'),
    Type.Literal('FI'),
    Type.Literal('FR'),
    Type.Literal('GF'),
    Type.Literal('PF'),
    Type.Literal('TF'),
    Type.Literal('GA'),
    Type.Literal('GM'),
    Type.Literal('GE'),
    Type.Literal('DE'),
    Type.Literal('GH'),
    Type.Literal('GI'),
    Type.Literal('GR'),
    Type.Literal('GL'),
    Type.Literal('GD'),
    Type.Literal('GP'),
    Type.Literal('GU'),
    Type.Literal('GT'),
    Type.Literal('GG'),
    Type.Literal('GN'),
    Type.Literal('GW'),
    Type.Literal('GY'),
    Type.Literal('HT'),
    Type.Literal('HM'),
    Type.Literal('VA'),
    Type.Literal('HN'),
    Type.Literal('HK'),
    Type.Literal('HU'),
    Type.Literal('IS'),
    Type.Literal('IN'),
    Type.Literal('ID'),
    Type.Literal('IR'),
    Type.Literal('IQ'),
    Type.Literal('IE'),
    Type.Literal('IM'),
    Type.Literal('IL'),
    Type.Literal('IT'),
    Type.Literal('JM'),
    Type.Literal('JP'),
    Type.Literal('JE'),
    Type.Literal('JO'),
    Type.Literal('KZ'),
    Type.Literal('KE'),
    Type.Literal('KI'),
    Type.Literal('KP'),
    Type.Literal('KR'),
    Type.Literal('KW'),
    Type.Literal('KG'),
    Type.Literal('LA'),
    Type.Literal('LV'),
    Type.Literal('LB'),
    Type.Literal('LS'),
    Type.Literal('LR'),
    Type.Literal('LY'),
    Type.Literal('LI'),
    Type.Literal('LT'),
    Type.Literal('LU'),
    Type.Literal('MO'),
    Type.Literal('MK'),
    Type.Literal('MG'),
    Type.Literal('MW'),
    Type.Literal('MY'),
    Type.Literal('MV'),
    Type.Literal('ML'),
    Type.Literal('MT'),
    Type.Literal('MH'),
    Type.Literal('MQ'),
    Type.Literal('MR'),
    Type.Literal('MU'),
    Type.Literal('YT'),
    Type.Literal('MX'),
    Type.Literal('FM'),
    Type.Literal('MD'),
    Type.Literal('MC'),
    Type.Literal('MN'),
    Type.Literal('ME'),
    Type.Literal('MS'),
    Type.Literal('MA'),
    Type.Literal('MZ'),
    Type.Literal('MM'),
    Type.Literal('NA'),
    Type.Literal('NR'),
    Type.Literal('NP'),
    Type.Literal('NL'),
    Type.Literal('NC'),
    Type.Literal('NZ'),
    Type.Literal('NI'),
    Type.Literal('NE'),
    Type.Literal('NG'),
    Type.Literal('NU'),
    Type.Literal('NF'),
    Type.Literal('MP'),
    Type.Literal('NO'),
    Type.Literal('OM'),
    Type.Literal('PK'),
    Type.Literal('PW'),
    Type.Literal('PS'),
    Type.Literal('PA'),
    Type.Literal('PG'),
    Type.Literal('PY'),
    Type.Literal('PE'),
    Type.Literal('PH'),
    Type.Literal('PN'),
    Type.Literal('PL'),
    Type.Literal('PT'),
    Type.Literal('PR'),
    Type.Literal('QA'),
    Type.Literal('RE'),
    Type.Literal('RO'),
    Type.Literal('RU'),
    Type.Literal('RW'),
    Type.Literal('BL'),
    Type.Literal('SH'),
    Type.Literal('KN'),
    Type.Literal('LC'),
    Type.Literal('MF'),
    Type.Literal('PM'),
    Type.Literal('VC'),
    Type.Literal('WS'),
    Type.Literal('SM'),
    Type.Literal('ST'),
    Type.Literal('SA'),
    Type.Literal('SN'),
    Type.Literal('RS'),
    Type.Literal('SC'),
    Type.Literal('SL'),
    Type.Literal('SG'),
    Type.Literal('SX'),
    Type.Literal('SK'),
    Type.Literal('SI'),
    Type.Literal('SB'),
    Type.Literal('SO'),
    Type.Literal('ZA'),
    Type.Literal('GS'),
    Type.Literal('SS'),
    Type.Literal('ES'),
    Type.Literal('LK'),
    Type.Literal('SD'),
    Type.Literal('SR'),
    Type.Literal('SJ'),
    Type.Literal('SZ'),
    Type.Literal('SE'),
    Type.Literal('CH'),
    Type.Literal('SY'),
    Type.Literal('TW'),
    Type.Literal('TJ'),
    Type.Literal('TZ'),
    Type.Literal('TH'),
    Type.Literal('TL'),
    Type.Literal('TG'),
    Type.Literal('TK'),
    Type.Literal('TO'),
    Type.Literal('TT'),
    Type.Literal('TN'),
    Type.Literal('TR'),
    Type.Literal('TM'),
    Type.Literal('TC'),
    Type.Literal('TV'),
    Type.Literal('UG'),
    Type.Literal('UA'),
    Type.Literal('AE'),
    Type.Literal('GB'),
    Type.Literal('US'),
    Type.Literal('UM'),
    Type.Literal('UY'),
    Type.Literal('UZ'),
    Type.Literal('VU'),
    Type.Literal('VE'),
    Type.Literal('VN'),
    Type.Literal('VG'),
    Type.Literal('VI'),
    Type.Literal('WF'),
    Type.Literal('EH'),
    Type.Literal('YE'),
    Type.Literal('ZM'),
    Type.Literal('ZW'),
    Type.Literal('XK'),
  ],
  { ref: 'CountryCode' },
)

export type CountryCode = Static<typeof CountryCodeSchema>

export const CountryCodesSchema = Type.Array(CountryCodeSchema, {
  ref: 'CountryCodes',
  minItems: 1,
})

export type CountryCodes = Static<typeof CountryCodesSchema>

export const ForwardedIPHeaderNameSchema = Type.String({
  ref: 'ForwardedIPHeaderName',
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 255,
})

export type ForwardedIPHeaderName = Static<typeof ForwardedIPHeaderNameSchema>

export const FallbackBehaviorSchema = Type.Union(
  [Type.Literal('MATCH'), Type.Literal('NO_MATCH')],
  { ref: 'FallbackBehavior' },
)

export type FallbackBehavior = Static<typeof FallbackBehaviorSchema>

export const ForwardedIPConfigSchema = Type.Object(
  {
    HeaderName: Type.Intersect([
      ForwardedIPHeaderNameSchema,
      Type.Any({
        description:
          "<p>The name of the HTTP header to use for the IP address. For example, to use the X-Forwarded-For (XFF) header, set this to <code>X-Forwarded-For</code>.</p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note>",
      }),
    ]),
    FallbackBehavior: Type.Intersect([
      FallbackBehaviorSchema,
      Type.Any({
        description:
          "<p>The match status to assign to the web request if the request doesn't have a valid IP address in the specified position.</p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>You can specify the following fallback behaviors:</p> <ul> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul>",
      }),
    ]),
  },
  {
    ref: 'ForwardedIPConfig',
    description:
      "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This configuration is used for <a>GeoMatchStatement</a> and <a>RateBasedStatement</a>. For <a>IPSetReferenceStatement</a>, use <a>IPSetForwardedIPConfig</a> instead. </p> <p>WAF only evaluates the first IP address found in the specified HTTP header. </p>",
  },
)

export type ForwardedIPConfig = Static<typeof ForwardedIPConfigSchema>

export const GeoMatchStatementSchema = Type.Object(
  {
    CountryCodes: Type.Optional(
      Type.Intersect([
        CountryCodesSchema,
        Type.Any({
          description:
            '<p>An array of two-character country codes that you want to match against, for example, <code>[ "US", "CN" ]</code>, from the alpha-2 country ISO codes of the ISO 3166 international standard. </p> <p>When you use a geo match statement just for the region and country labels that it adds to requests, you still have to supply a country code for the rule to evaluate. In this case, you configure the rule to only count matching requests, but it will still generate logging and count metrics for any matches. You can reduce the logging and metrics that the rule produces by specifying a country that\'s unlikely to be a source of traffic to your site.</p>',
        }),
      ]),
    ),
    ForwardedIPConfig: Type.Optional(
      Type.Intersect([
        ForwardedIPConfigSchema,
        Type.Any({
          description:
            "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'GeoMatchStatement',
    description:
      '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
  },
)

export type GeoMatchStatement = Static<typeof GeoMatchStatementSchema>

export const ExcludedRuleSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'The name of the rule whose action you want to override to <code>Count</code>.',
      }),
    ]),
  },
  {
    ref: 'ExcludedRule',
    description:
      '<p>Specifies a single rule in a rule group whose action you want to override to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
  },
)

export type ExcludedRule = Static<typeof ExcludedRuleSchema>

export const ExcludedRulesSchema = Type.Array(ExcludedRuleSchema, {
  ref: 'ExcludedRules',
  maxItems: 100,
})

export type ExcludedRules = Static<typeof ExcludedRulesSchema>

export const ResponseStatusCodeSchema = Type.Integer({
  ref: 'ResponseStatusCode',
  minimum: 200,
  maximum: 599,
})

export type ResponseStatusCode = Static<typeof ResponseStatusCodeSchema>

export const CustomHTTPHeaderNameSchema = Type.String({
  ref: 'CustomHTTPHeaderName',
  pattern: '^[a-zA-Z0-9._$-]+$',
  minLength: 1,
  maxLength: 64,
})

export type CustomHTTPHeaderName = Static<typeof CustomHTTPHeaderNameSchema>

export const CustomHTTPHeaderValueSchema = Type.String({
  ref: 'CustomHTTPHeaderValue',
  pattern: '.*',
  minLength: 1,
  maxLength: 255,
})

export type CustomHTTPHeaderValue = Static<typeof CustomHTTPHeaderValueSchema>

export const CustomHTTPHeaderSchema = Type.Object(
  {
    Name: Type.Intersect([
      CustomHTTPHeaderNameSchema,
      Type.Any({
        description:
          '<p>The name of the custom header. </p> <p>For custom request header insertion, when WAF inserts the header into the request, it prefixes this name <code>x-amzn-waf-</code>, to avoid confusion with the headers that are already in the request. For example, for the header name <code>sample</code>, WAF inserts the header <code>x-amzn-waf-sample</code>.</p>',
      }),
    ]),
    Value: Type.Intersect([
      CustomHTTPHeaderValueSchema,
      Type.Any({ description: 'The value of the custom header.' }),
    ]),
  },
  {
    ref: 'CustomHTTPHeader',
    description:
      'A custom header for custom request and response handling. This is used in <a>CustomResponse</a> and <a>CustomRequestHandling</a>.',
  },
)

export type CustomHTTPHeader = Static<typeof CustomHTTPHeaderSchema>

export const CustomHTTPHeadersSchema = Type.Array(CustomHTTPHeaderSchema, {
  ref: 'CustomHTTPHeaders',
  minItems: 1,
})

export type CustomHTTPHeaders = Static<typeof CustomHTTPHeadersSchema>

export const CustomResponseSchema = Type.Object(
  {
    ResponseCode: Type.Intersect([
      ResponseStatusCodeSchema,
      Type.Any({
        description:
          '<p>The HTTP status code to return to the client. </p> <p>For a list of status codes that you can use in your custom responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/customizing-the-response-status-codes.html">Supported status codes for custom response</a> in the <i>WAF Developer Guide</i>. </p>',
      }),
    ]),
    CustomResponseBodyKey: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description:
            'References the response body that you want WAF to return to the web request client. You can define a custom response for a rule action or a default web ACL action that is set to block. To do this, you first define the response body key and value in the <code>CustomResponseBodies</code> setting for the <a>WebACL</a> or <a>RuleGroup</a> where you want to use it. Then, in the rule action or web ACL default action <code>BlockAction</code> setting, you reference the response body using this key. ',
        }),
      ]),
    ),
    ResponseHeaders: Type.Optional(
      Type.Intersect([
        CustomHTTPHeadersSchema,
        Type.Any({
          description:
            '<p>The HTTP headers to use in the response. Duplicate header names are not allowed. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomResponse',
    description:
      '<p>A custom response to send to the client. You can define a custom response for rule actions and default web ACL actions that are set to <a>BlockAction</a>. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
  },
)

export type CustomResponse = Static<typeof CustomResponseSchema>

export const BlockActionSchema = Type.Object(
  {
    CustomResponse: Type.Optional(
      Type.Intersect([
        CustomResponseSchema,
        Type.Any({
          description:
            '<p>Defines a custom response for the web request.</p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'BlockAction',
    description:
      '<p>Specifies that WAF should block the request and optionally defines additional custom handling for the response to the web request.</p> <p>This is used in the context of other settings, for example to specify values for <a>RuleAction</a> and web ACL <a>DefaultAction</a>. </p>',
  },
)

export type BlockAction = Static<typeof BlockActionSchema>

export const CustomRequestHandlingSchema = Type.Object(
  {
    InsertHeaders: Type.Intersect([
      CustomHTTPHeadersSchema,
      Type.Any({
        description:
          '<p>The HTTP headers to insert into the request. Duplicate header names are not allowed. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
      }),
    ]),
  },
  {
    ref: 'CustomRequestHandling',
    description:
      '<p>Custom request handling behavior that inserts custom headers into a web request. You can add custom request handling for WAF to use when the rule action doesn\'t block the request. For example, <code>CaptchaAction</code> for requests with valid t okens, and <code>AllowAction</code>. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
  },
)

export type CustomRequestHandling = Static<typeof CustomRequestHandlingSchema>

export const AllowActionSchema = Type.Object(
  {
    CustomRequestHandling: Type.Optional(
      Type.Intersect([
        CustomRequestHandlingSchema,
        Type.Any({
          description:
            '<p>Defines custom handling for the web request.</p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'AllowAction',
    description:
      '<p>Specifies that WAF should allow the request and optionally defines additional custom handling for the request.</p> <p>This is used in the context of other settings, for example to specify values for <a>RuleAction</a> and web ACL <a>DefaultAction</a>. </p>',
  },
)

export type AllowAction = Static<typeof AllowActionSchema>

export const CountActionSchema = Type.Object(
  {
    CustomRequestHandling: Type.Optional(
      Type.Intersect([
        CustomRequestHandlingSchema,
        Type.Any({
          description:
            '<p>Defines custom handling for the web request.</p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CountAction',
    description:
      '<p>Specifies that WAF should count the request. Optionally defines additional custom handling for the request.</p> <p>This is used in the context of other settings, for example to specify values for <a>RuleAction</a> and web ACL <a>DefaultAction</a>. </p>',
  },
)

export type CountAction = Static<typeof CountActionSchema>

export const CaptchaActionSchema = Type.Object(
  {
    CustomRequestHandling: Type.Optional(
      Type.Intersect([
        CustomRequestHandlingSchema,
        Type.Any({
          description:
            '<p>Defines custom handling for the web request, used when the <code>CAPTCHA</code> inspection determines that the request\'s token is valid and unexpired.</p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CaptchaAction',
    description:
      "<p>Specifies that WAF should run a <code>CAPTCHA</code> check against the request: </p> <ul> <li> <p>If the request includes a valid, unexpired <code>CAPTCHA</code> token, WAF applies any custom request handling and labels that you've configured and then allows the web request inspection to proceed to the next rule, similar to a <code>CountAction</code>. </p> </li> <li> <p>If the request doesn't include a valid, unexpired token, WAF discontinues the web ACL evaluation of the request and blocks it from going to its intended destination.</p> <p>WAF generates a response that it sends back to the client, which includes the following: </p> <ul> <li> <p>The header <code>x-amzn-waf-action</code> with a value of <code>captcha</code>. </p> </li> <li> <p>The HTTP status code <code>405 Method Not Allowed</code>. </p> </li> <li> <p>If the request contains an <code>Accept</code> header with a value of <code>text/html</code>, the response includes a <code>CAPTCHA</code> JavaScript page interstitial. </p> </li> </ul> </li> </ul> <p>You can configure the expiration time in the <code>CaptchaConfig</code> <code>ImmunityTimeProperty</code> setting at the rule and web ACL level. The rule setting overrides the web ACL setting. </p> <p>This action option is available for rules. It isn't available for web ACL default actions. </p>",
  },
)

export type CaptchaAction = Static<typeof CaptchaActionSchema>

export const ChallengeActionSchema = Type.Object(
  {
    CustomRequestHandling: Type.Optional(
      Type.Intersect([
        CustomRequestHandlingSchema,
        Type.Any({
          description:
            '<p>Defines custom handling for the web request, used when the challenge inspection determines that the request\'s token is valid and unexpired.</p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ChallengeAction',
    description:
      "<p>Specifies that WAF should run a <code>Challenge</code> check against the request to verify that the request is coming from a legitimate client session: </p> <ul> <li> <p>If the request includes a valid, unexpired challenge token, WAF applies any custom request handling and labels that you've configured and then allows the web request inspection to proceed to the next rule, similar to a <code>CountAction</code>. </p> </li> <li> <p>If the request doesn't include a valid, unexpired challenge token, WAF discontinues the web ACL evaluation of the request and blocks it from going to its intended destination.</p> <p>WAF then generates a challenge response that it sends back to the client, which includes the following: </p> <ul> <li> <p>The header <code>x-amzn-waf-action</code> with a value of <code>challenge</code>. </p> </li> <li> <p>The HTTP status code <code>202 Request Accepted</code>. </p> </li> <li> <p>If the request contains an <code>Accept</code> header with a value of <code>text/html</code>, the response includes a JavaScript page interstitial with a challenge script. </p> </li> </ul> <p>Challenges run silent browser interrogations in the background, and don't generally affect the end user experience. </p> <p>A challenge enforces token acquisition using an interstitial JavaScript challenge that inspects the client session for legitimate behavior. The challenge blocks bots or at least increases the cost of operating sophisticated bots. </p> <p>After the client session successfully responds to the challenge, it receives a new token from WAF, which the challenge script uses to resubmit the original request. </p> </li> </ul> <p>You can configure the expiration time in the <code>ChallengeConfig</code> <code>ImmunityTimeProperty</code> setting at the rule and web ACL level. The rule setting overrides the web ACL setting. </p> <p>This action option is available for rules. It isn't available for web ACL default actions. </p>",
  },
)

export type ChallengeAction = Static<typeof ChallengeActionSchema>

export const RuleActionSchema = Type.Object(
  {
    Block: Type.Optional(
      Type.Intersect([
        BlockActionSchema,
        Type.Any({ description: 'Instructs WAF to block the web request.' }),
      ]),
    ),
    Allow: Type.Optional(
      Type.Intersect([
        AllowActionSchema,
        Type.Any({ description: 'Instructs WAF to allow the web request.' }),
      ]),
    ),
    Count: Type.Optional(
      Type.Intersect([
        CountActionSchema,
        Type.Any({
          description:
            'Instructs WAF to count the web request and then continue evaluating the request using the remaining rules in the web ACL.',
        }),
      ]),
    ),
    Captcha: Type.Optional(
      Type.Intersect([
        CaptchaActionSchema,
        Type.Any({
          description: 'Instructs WAF to run a <code>CAPTCHA</code> check against the web request.',
        }),
      ]),
    ),
    Challenge: Type.Optional(
      Type.Intersect([
        ChallengeActionSchema,
        Type.Any({
          description:
            'Instructs WAF to run a <code>Challenge</code> check against the web request.',
        }),
      ]),
    ),
  },
  {
    ref: 'RuleAction',
    description:
      "The action that WAF should take on a web request when it matches a rule's statement. Settings at the web ACL level can override the rule action setting. ",
  },
)

export type RuleAction = Static<typeof RuleActionSchema>

export const RuleActionOverrideSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({ description: 'The name of the rule to override.' }),
    ]),
    ActionToUse: Type.Intersect([
      RuleActionSchema,
      Type.Any({
        description:
          'The override action to use, in place of the configured action of the rule in the rule group. ',
      }),
    ]),
  },
  {
    ref: 'RuleActionOverride',
    description:
      '<p>Action setting to use in the place of a rule action that is configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
  },
)

export type RuleActionOverride = Static<typeof RuleActionOverrideSchema>

export const RuleActionOverridesSchema = Type.Array(RuleActionOverrideSchema, {
  ref: 'RuleActionOverrides',
  minItems: 1,
  maxItems: 100,
})

export type RuleActionOverrides = Static<typeof RuleActionOverridesSchema>

export const RuleGroupReferenceStatementSchema = Type.Object(
  {
    ARN: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
    ]),
    ExcludedRules: Type.Optional(
      Type.Intersect([
        ExcludedRulesSchema,
        Type.Any({
          description:
            '<p>Rules in the referenced rule group whose actions are set to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
        }),
      ]),
    ),
    RuleActionOverrides: Type.Optional(
      Type.Intersect([
        RuleActionOverridesSchema,
        Type.Any({
          description:
            '<p>Action settings to use in the place of the rule actions that are configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'RuleGroupReferenceStatement',
    description:
      '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
  },
)

export type RuleGroupReferenceStatement = Static<typeof RuleGroupReferenceStatementSchema>

export const ForwardedIPPositionSchema = Type.Union(
  [Type.Literal('FIRST'), Type.Literal('LAST'), Type.Literal('ANY')],
  { ref: 'ForwardedIPPosition' },
)

export type ForwardedIPPosition = Static<typeof ForwardedIPPositionSchema>

export const IPSetForwardedIPConfigSchema = Type.Object(
  {
    HeaderName: Type.Intersect([
      ForwardedIPHeaderNameSchema,
      Type.Any({
        description:
          "<p>The name of the HTTP header to use for the IP address. For example, to use the X-Forwarded-For (XFF) header, set this to <code>X-Forwarded-For</code>.</p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note>",
      }),
    ]),
    FallbackBehavior: Type.Intersect([
      FallbackBehaviorSchema,
      Type.Any({
        description:
          "<p>The match status to assign to the web request if the request doesn't have a valid IP address in the specified position.</p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>You can specify the following fallback behaviors:</p> <ul> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul>",
      }),
    ]),
    Position: Type.Intersect([
      ForwardedIPPositionSchema,
      Type.Any({
        description:
          "<p>The position in the header to search for the IP address. The header can contain IP addresses of the original client and also of proxies. For example, the header value could be <code>10.1.1.1, 127.0.0.0, 10.10.10.10</code> where the first IP address identifies the original client and the rest identify proxies that the request went through. </p> <p>The options for this setting are the following: </p> <ul> <li> <p>FIRST - Inspect the first IP address in the list of IP addresses in the header. This is usually the client's original IP.</p> </li> <li> <p>LAST - Inspect the last IP address in the list of IP addresses in the header.</p> </li> <li> <p>ANY - Inspect all IP addresses in the header for a match. If the header contains more than 10 IP addresses, WAF inspects the last 10.</p> </li> </ul>",
      }),
    ]),
  },
  {
    ref: 'IPSetForwardedIPConfig',
    description:
      "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This configuration is used only for <a>IPSetReferenceStatement</a>. For <a>GeoMatchStatement</a> and <a>RateBasedStatement</a>, use <a>ForwardedIPConfig</a> instead. </p>",
  },
)

export type IPSetForwardedIPConfig = Static<typeof IPSetForwardedIPConfigSchema>

export const IPSetReferenceStatementSchema = Type.Object(
  {
    ARN: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the <a>IPSet</a> that this statement references.',
      }),
    ]),
    IPSetForwardedIPConfig: Type.Optional(
      Type.Intersect([
        IPSetForwardedIPConfigSchema,
        Type.Any({
          description:
            "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'IPSetReferenceStatement',
    description:
      '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
  },
)

export type IPSetReferenceStatement = Static<typeof IPSetReferenceStatementSchema>

export const RegexPatternSetReferenceStatementSchema = Type.Object(
  {
    ARN: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the <a>RegexPatternSet</a> that this statement references.',
      }),
    ]),
    FieldToMatch: Type.Intersect([
      FieldToMatchSchema,
      Type.Any({ description: 'The part of the web request that you want WAF to inspect. ' }),
    ]),
    TextTransformations: Type.Intersect([
      TextTransformationsSchema,
      Type.Any({
        description:
          'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
      }),
    ]),
  },
  {
    ref: 'RegexPatternSetReferenceStatement',
    description:
      '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
  },
)

export type RegexPatternSetReferenceStatement = Static<
  typeof RegexPatternSetReferenceStatementSchema
>

export const RateLimitSchema = Type.Integer({ ref: 'RateLimit', minimum: 100, maximum: 2000000000 })

export type RateLimit = Static<typeof RateLimitSchema>

export const RateBasedStatementAggregateKeyTypeSchema = Type.Union(
  [Type.Literal('IP'), Type.Literal('FORWARDED_IP')],
  { ref: 'RateBasedStatementAggregateKeyType' },
)

export type RateBasedStatementAggregateKeyType = Static<
  typeof RateBasedStatementAggregateKeyTypeSchema
>

export const VendorNameSchema = Type.String({
  ref: 'VendorName',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 128,
})

export type VendorName = Static<typeof VendorNameSchema>

export const VersionKeyStringSchema = Type.String({
  ref: 'VersionKeyString',
  pattern: '^[\\w#:\\.\\-/]+$',
  minLength: 1,
  maxLength: 64,
})

export type VersionKeyString = Static<typeof VersionKeyStringSchema>

export const LoginPathStringSchema = Type.String({
  ref: 'LoginPathString',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 256,
})

export type LoginPathString = Static<typeof LoginPathStringSchema>

export const PayloadTypeSchema = Type.Union([Type.Literal('JSON'), Type.Literal('FORM_ENCODED')], {
  ref: 'PayloadType',
})

export type PayloadType = Static<typeof PayloadTypeSchema>

export const FieldIdentifierSchema = Type.String({
  ref: 'FieldIdentifier',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 512,
})

export type FieldIdentifier = Static<typeof FieldIdentifierSchema>

export const UsernameFieldSchema = Type.Object(
  {
    Identifier: Type.Intersect([
      FieldIdentifierSchema,
      Type.Any({
        description: 'The name of the username field. For example <code>/form/username</code>.',
      }),
    ]),
  },
  {
    ref: 'UsernameField',
    description:
      'Details about your login page username field for request inspection, used in the <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code> configuration.',
  },
)

export type UsernameField = Static<typeof UsernameFieldSchema>

export const PasswordFieldSchema = Type.Object(
  {
    Identifier: Type.Intersect([
      FieldIdentifierSchema,
      Type.Any({
        description: 'The name of the password field. For example <code>/form/password</code>.',
      }),
    ]),
  },
  {
    ref: 'PasswordField',
    description:
      'Details about your login page password field for request inspection, used in the <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code> configuration.',
  },
)

export type PasswordField = Static<typeof PasswordFieldSchema>

export const InspectionLevelSchema = Type.Union(
  [Type.Literal('COMMON'), Type.Literal('TARGETED')],
  { ref: 'InspectionLevel' },
)

export type InspectionLevel = Static<typeof InspectionLevelSchema>

export const AWSManagedRulesBotControlRuleSetSchema = Type.Object(
  {
    InspectionLevel: Type.Intersect([
      InspectionLevelSchema,
      Type.Any({
        description:
          'The inspection level to use for the Bot Control rule group. The common level is the least expensive. The targeted level includes all common level rules and adds rules with more advanced inspection criteria. For details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-managed-rule-groups-bot.html">WAF Bot Control rule group</a> in the <i>WAF Developer Guide</i>.',
      }),
    ]),
  },
  {
    ref: 'AWSManagedRulesBotControlRuleSet',
    description:
      'Details for your use of the Bot Control managed rule group, <code>AWSManagedRulesBotControlRuleSet</code>. This configuration is used in <code>ManagedRuleGroupConfig</code>. ',
  },
)

export type AWSManagedRulesBotControlRuleSet = Static<typeof AWSManagedRulesBotControlRuleSetSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const RequestInspectionSchema = Type.Object(
  {
    PayloadType: Type.Intersect([
      PayloadTypeSchema,
      Type.Any({
        description: 'The payload type for your login endpoint, either JSON or form encoded.',
      }),
    ]),
    UsernameField: Type.Intersect([
      UsernameFieldSchema,
      Type.Any({
        description:
          '<p>Details about your login page username field. </p> <p>How you specify this depends on the payload type.</p> <ul> <li> <p>For JSON payloads, specify the field name in JSON pointer syntax. For information about the JSON Pointer syntax, see the Internet Engineering Task Force (IETF) documentation <a href="https://tools.ietf.org/html/rfc6901">JavaScript Object Notation (JSON) Pointer</a>. </p> <p>For example, for the JSON payload <code>{ "login": { "username": "THE_USERNAME", "password": "THE_PASSWORD" } }</code>, the username field specification is <code>/login/username</code> and the password field specification is <code>/login/password</code>.</p> </li> <li> <p>For form encoded payload types, use the HTML form names.</p> <p>For example, for an HTML form with input elements named <code>username1</code> and <code>password1</code>, the username field specification is <code>username1</code> and the password field specification is <code>password1</code>.</p> </li> </ul>',
      }),
    ]),
    PasswordField: Type.Intersect([
      PasswordFieldSchema,
      Type.Any({
        description:
          '<p>Details about your login page password field. </p> <p>How you specify this depends on the payload type.</p> <ul> <li> <p>For JSON payloads, specify the field name in JSON pointer syntax. For information about the JSON Pointer syntax, see the Internet Engineering Task Force (IETF) documentation <a href="https://tools.ietf.org/html/rfc6901">JavaScript Object Notation (JSON) Pointer</a>. </p> <p>For example, for the JSON payload <code>{ "login": { "username": "THE_USERNAME", "password": "THE_PASSWORD" } }</code>, the username field specification is <code>/login/username</code> and the password field specification is <code>/login/password</code>.</p> </li> <li> <p>For form encoded payload types, use the HTML form names.</p> <p>For example, for an HTML form with input elements named <code>username1</code> and <code>password1</code>, the username field specification is <code>username1</code> and the password field specification is <code>password1</code>.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'RequestInspection',
    description:
      '<p>The criteria for inspecting login requests, used by the ATP rule group to validate credentials usage. </p> <p>This is part of the <code>AWSManagedRulesATPRuleSet</code> configuration in <code>ManagedRuleGroupConfig</code>.</p> <p>In these settings, you specify how your application accepts login attempts by providing the request payload type and the names of the fields within the request body where the username and password are provided. </p>',
  },
)

export type RequestInspection = Static<typeof RequestInspectionSchema>

export const SuccessCodeSchema = Type.Integer({ ref: 'SuccessCode', minimum: 0, maximum: 999 })

export type SuccessCode = Static<typeof SuccessCodeSchema>

export const ResponseInspectionStatusCodeSuccessCodesSchema = Type.Array(SuccessCodeSchema, {
  ref: 'ResponseInspectionStatusCodeSuccessCodes',
  minItems: 1,
  maxItems: 10,
})

export type ResponseInspectionStatusCodeSuccessCodes = Static<
  typeof ResponseInspectionStatusCodeSuccessCodesSchema
>

export const FailureCodeSchema = Type.Integer({ ref: 'FailureCode', minimum: 0, maximum: 999 })

export type FailureCode = Static<typeof FailureCodeSchema>

export const ResponseInspectionStatusCodeFailureCodesSchema = Type.Array(FailureCodeSchema, {
  ref: 'ResponseInspectionStatusCodeFailureCodes',
  minItems: 1,
  maxItems: 10,
})

export type ResponseInspectionStatusCodeFailureCodes = Static<
  typeof ResponseInspectionStatusCodeFailureCodesSchema
>

export const ResponseInspectionStatusCodeSchema = Type.Object(
  {
    SuccessCodes: Type.Intersect([
      ResponseInspectionStatusCodeSuccessCodesSchema,
      Type.Any({
        description:
          '<p>Status codes in the response that indicate a successful login attempt. To be counted as a successful login, the response status code must match one of these. Each code must be unique among the success and failure status codes. </p> <p>JSON example: <code>"SuccessCodes": [ 200, 201 ]</code> </p>',
      }),
    ]),
    FailureCodes: Type.Intersect([
      ResponseInspectionStatusCodeFailureCodesSchema,
      Type.Any({
        description:
          '<p>Status codes in the response that indicate a failed login attempt. To be counted as a failed login, the response status code must match one of these. Each code must be unique among the success and failure status codes. </p> <p>JSON example: <code>"FailureCodes": [ 400, 404 ]</code> </p>',
      }),
    ]),
  },
  {
    ref: 'ResponseInspectionStatusCode',
    description:
      '<p>Configures inspection of the response status code. This is part of the <code>ResponseInspection</code> configuration for <code>AWSManagedRulesATPRuleSet</code>. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
  },
)

export type ResponseInspectionStatusCode = Static<typeof ResponseInspectionStatusCodeSchema>

export const ResponseInspectionHeaderNameSchema = Type.String({
  ref: 'ResponseInspectionHeaderName',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 200,
})

export type ResponseInspectionHeaderName = Static<typeof ResponseInspectionHeaderNameSchema>

export const SuccessValueSchema = Type.String({
  ref: 'SuccessValue',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 100,
})

export type SuccessValue = Static<typeof SuccessValueSchema>

export const ResponseInspectionHeaderSuccessValuesSchema = Type.Array(SuccessValueSchema, {
  ref: 'ResponseInspectionHeaderSuccessValues',
  minItems: 1,
  maxItems: 3,
})

export type ResponseInspectionHeaderSuccessValues = Static<
  typeof ResponseInspectionHeaderSuccessValuesSchema
>

export const FailureValueSchema = Type.String({
  ref: 'FailureValue',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 100,
})

export type FailureValue = Static<typeof FailureValueSchema>

export const ResponseInspectionHeaderFailureValuesSchema = Type.Array(FailureValueSchema, {
  ref: 'ResponseInspectionHeaderFailureValues',
  minItems: 1,
  maxItems: 3,
})

export type ResponseInspectionHeaderFailureValues = Static<
  typeof ResponseInspectionHeaderFailureValuesSchema
>

export const ResponseInspectionHeaderSchema = Type.Object(
  {
    Name: Type.Intersect([
      ResponseInspectionHeaderNameSchema,
      Type.Any({
        description:
          '<p>The name of the header to match against. The name must be an exact match, including case.</p> <p>JSON example: <code>"Name": [ "LoginResult" ]</code> </p>',
      }),
    ]),
    SuccessValues: Type.Intersect([
      ResponseInspectionHeaderSuccessValuesSchema,
      Type.Any({
        description:
          '<p>Values in the response header with the specified name that indicate a successful login attempt. To be counted as a successful login, the value must be an exact match, including case. Each value must be unique among the success and failure values. </p> <p>JSON example: <code>"SuccessValues": [ "LoginPassed", "Successful login" ]</code> </p>',
      }),
    ]),
    FailureValues: Type.Intersect([
      ResponseInspectionHeaderFailureValuesSchema,
      Type.Any({
        description:
          '<p>Values in the response header with the specified name that indicate a failed login attempt. To be counted as a failed login, the value must be an exact match, including case. Each value must be unique among the success and failure values. </p> <p>JSON example: <code>"FailureValues": [ "LoginFailed", "Failed login" ]</code> </p>',
      }),
    ]),
  },
  {
    ref: 'ResponseInspectionHeader',
    description:
      '<p>Configures inspection of the response header. This is part of the <code>ResponseInspection</code> configuration for <code>AWSManagedRulesATPRuleSet</code>. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
  },
)

export type ResponseInspectionHeader = Static<typeof ResponseInspectionHeaderSchema>

export const ResponseInspectionBodyContainsSuccessStringsSchema = Type.Array(SuccessValueSchema, {
  ref: 'ResponseInspectionBodyContainsSuccessStrings',
  minItems: 1,
  maxItems: 5,
})

export type ResponseInspectionBodyContainsSuccessStrings = Static<
  typeof ResponseInspectionBodyContainsSuccessStringsSchema
>

export const ResponseInspectionBodyContainsFailureStringsSchema = Type.Array(FailureValueSchema, {
  ref: 'ResponseInspectionBodyContainsFailureStrings',
  minItems: 1,
  maxItems: 5,
})

export type ResponseInspectionBodyContainsFailureStrings = Static<
  typeof ResponseInspectionBodyContainsFailureStringsSchema
>

export const ResponseInspectionBodyContainsSchema = Type.Object(
  {
    SuccessStrings: Type.Intersect([
      ResponseInspectionBodyContainsSuccessStringsSchema,
      Type.Any({
        description:
          '<p>Strings in the body of the response that indicate a successful login attempt. To be counted as a successful login, the string can be anywhere in the body and must be an exact match, including case. Each string must be unique among the success and failure strings. </p> <p>JSON example: <code>"SuccessStrings": [ "Login successful", "Welcome to our site!" ]</code> </p>',
      }),
    ]),
    FailureStrings: Type.Intersect([
      ResponseInspectionBodyContainsFailureStringsSchema,
      Type.Any({
        description:
          '<p>Strings in the body of the response that indicate a failed login attempt. To be counted as a failed login, the string can be anywhere in the body and must be an exact match, including case. Each string must be unique among the success and failure strings. </p> <p>JSON example: <code>"FailureStrings": [ "Login failed" ]</code> </p>',
      }),
    ]),
  },
  {
    ref: 'ResponseInspectionBodyContains',
    description:
      '<p>Configures inspection of the response body. WAF can inspect the first 65,536 bytes (64 KB) of the response body. This is part of the <code>ResponseInspection</code> configuration for <code>AWSManagedRulesATPRuleSet</code>. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
  },
)

export type ResponseInspectionBodyContains = Static<typeof ResponseInspectionBodyContainsSchema>

export const ResponseInspectionJsonSuccessValuesSchema = Type.Array(SuccessValueSchema, {
  ref: 'ResponseInspectionJsonSuccessValues',
  minItems: 1,
  maxItems: 5,
})

export type ResponseInspectionJsonSuccessValues = Static<
  typeof ResponseInspectionJsonSuccessValuesSchema
>

export const ResponseInspectionJsonFailureValuesSchema = Type.Array(FailureValueSchema, {
  ref: 'ResponseInspectionJsonFailureValues',
  minItems: 1,
  maxItems: 5,
})

export type ResponseInspectionJsonFailureValues = Static<
  typeof ResponseInspectionJsonFailureValuesSchema
>

export const ResponseInspectionJsonSchema = Type.Object(
  {
    Identifier: Type.Intersect([
      FieldIdentifierSchema,
      Type.Any({
        description:
          '<p>The identifier for the value to match against in the JSON. The identifier must be an exact match, including case.</p> <p>JSON example: <code>"Identifier": [ "/login/success" ]</code> </p>',
      }),
    ]),
    SuccessValues: Type.Intersect([
      ResponseInspectionJsonSuccessValuesSchema,
      Type.Any({
        description:
          '<p>Values for the specified identifier in the response JSON that indicate a successful login attempt. To be counted as a successful login, the value must be an exact match, including case. Each value must be unique among the success and failure values. </p> <p>JSON example: <code>"SuccessValues": [ "True", "Succeeded" ]</code> </p>',
      }),
    ]),
    FailureValues: Type.Intersect([
      ResponseInspectionJsonFailureValuesSchema,
      Type.Any({
        description:
          '<p>Values for the specified identifier in the response JSON that indicate a failed login attempt. To be counted as a failed login, the value must be an exact match, including case. Each value must be unique among the success and failure values. </p> <p>JSON example: <code>"FailureValues": [ "False", "Failed" ]</code> </p>',
      }),
    ]),
  },
  {
    ref: 'ResponseInspectionJson',
    description:
      '<p>Configures inspection of the response JSON. WAF can inspect the first 65,536 bytes (64 KB) of the response JSON. This is part of the <code>ResponseInspection</code> configuration for <code>AWSManagedRulesATPRuleSet</code>. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
  },
)

export type ResponseInspectionJson = Static<typeof ResponseInspectionJsonSchema>

export const ResponseInspectionSchema = Type.Object(
  {
    StatusCode: Type.Optional(
      Type.Intersect([
        ResponseInspectionStatusCodeSchema,
        Type.Any({ description: 'Configures inspection of the response status code. ' }),
      ]),
    ),
    Header: Type.Optional(
      Type.Intersect([
        ResponseInspectionHeaderSchema,
        Type.Any({ description: 'Configures inspection of the response header. ' }),
      ]),
    ),
    BodyContains: Type.Optional(
      Type.Intersect([
        ResponseInspectionBodyContainsSchema,
        Type.Any({
          description:
            'Configures inspection of the response body. WAF can inspect the first 65,536 bytes (64 KB) of the response body. ',
        }),
      ]),
    ),
    Json: Type.Optional(
      Type.Intersect([
        ResponseInspectionJsonSchema,
        Type.Any({
          description:
            'Configures inspection of the response JSON. WAF can inspect the first 65,536 bytes (64 KB) of the response JSON. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ResponseInspection',
    description:
      "<p>The criteria for inspecting responses to login requests, used by the ATP rule group to track login failure rates. </p> <p>The ATP rule group evaluates the responses that your protected resources send back to client login attempts, keeping count of successful and failed attempts from each IP address and client session. Using this information, the rule group labels and mitigates requests from client sessions and IP addresses that submit too many failed login attempts in a short amount of time. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note> <p>This is part of the <code>AWSManagedRulesATPRuleSet</code> configuration in <code>ManagedRuleGroupConfig</code>.</p> <p>Enable login response inspection by configuring exactly one component of the response to inspect. You can't configure more than one. If you don't configure any of the response inspection options, response inspection is disabled. </p>",
  },
)

export type ResponseInspection = Static<typeof ResponseInspectionSchema>

export const AWSManagedRulesATPRuleSetSchema = Type.Object(
  {
    LoginPath: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The path of the login endpoint for your application. For example, for the URL <code>https://example.com/web/login</code>, you would provide the path <code>/web/login</code>.</p> <p>The rule group inspects only HTTP <code>POST</code> requests to your specified login endpoint.</p>',
      }),
    ]),
    RequestInspection: Type.Optional(
      Type.Intersect([
        RequestInspectionSchema,
        Type.Any({
          description:
            'The criteria for inspecting login requests, used by the ATP rule group to validate credentials usage. ',
        }),
      ]),
    ),
    ResponseInspection: Type.Optional(
      Type.Intersect([
        ResponseInspectionSchema,
        Type.Any({
          description:
            '<p>The criteria for inspecting responses to login requests, used by the ATP rule group to track login failure rates. </p> <p>The ATP rule group evaluates the responses that your protected resources send back to client login attempts, keeping count of successful and failed attempts from each IP address and client session. Using this information, the rule group labels and mitigates requests from client sessions and IP addresses that submit too many failed login attempts in a short amount of time. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'AWSManagedRulesATPRuleSet',
    description:
      'Details for your use of the account takeover prevention managed rule group, <code>AWSManagedRulesATPRuleSet</code>. This configuration is used in <code>ManagedRuleGroupConfig</code>. ',
  },
)

export type AWSManagedRulesATPRuleSet = Static<typeof AWSManagedRulesATPRuleSetSchema>

export const ManagedRuleGroupConfigSchema = Type.Object(
  {
    LoginPath: Type.Optional(
      Type.Intersect([
        LoginPathStringSchema,
        Type.Any({
          description:
            '<note> <p>Instead of this setting, provide your configuration under <code>AWSManagedRulesATPRuleSet</code>. </p> </note>Deprecated. Use AWSManagedRulesATPRuleSet LoginPath',
          deprecated: true,
        }),
      ]),
    ),
    PayloadType: Type.Optional(
      Type.Intersect([
        PayloadTypeSchema,
        Type.Any({
          description:
            '<note> <p>Instead of this setting, provide your configuration under <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code>. </p> </note>Deprecated. Use AWSManagedRulesATPRuleSet RequestInspection PayloadType',
          deprecated: true,
        }),
      ]),
    ),
    UsernameField: Type.Optional(
      Type.Intersect([
        UsernameFieldSchema,
        Type.Any({
          description:
            '<note> <p>Instead of this setting, provide your configuration under <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code>. </p> </note>Deprecated. Use AWSManagedRulesATPRuleSet RequestInspection UsernameField',
          deprecated: true,
        }),
      ]),
    ),
    PasswordField: Type.Optional(
      Type.Intersect([
        PasswordFieldSchema,
        Type.Any({
          description:
            '<note> <p>Instead of this setting, provide your configuration under <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code>. </p> </note>Deprecated. Use AWSManagedRulesATPRuleSet RequestInspection PasswordField',
          deprecated: true,
        }),
      ]),
    ),
    AWSManagedRulesBotControlRuleSet: Type.Optional(
      Type.Intersect([
        AWSManagedRulesBotControlRuleSetSchema,
        Type.Any({
          description:
            'Additional configuration for using the Bot Control managed rule group. Use this to specify the inspection level that you want to use. For information about using the Bot Control managed rule group, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-managed-rule-groups-bot.html">WAF Bot Control rule group</a> and <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-bot-control.html">WAF Bot Control</a> in the <i>WAF Developer Guide</i>.',
        }),
      ]),
    ),
    AWSManagedRulesATPRuleSet: Type.Optional(
      Type.Intersect([
        AWSManagedRulesATPRuleSetSchema,
        Type.Any({
          description:
            '<p>Additional configuration for using the account takeover prevention (ATP) managed rule group, <code>AWSManagedRulesATPRuleSet</code>. Use this to provide login request information to the rule group. For web ACLs that protect CloudFront distributions, use this to also provide the information about how your distribution responds to login requests. </p> <p>This configuration replaces the individual configuration fields in <code>ManagedRuleGroupConfig</code> and provides additional feature configuration. </p> <p>For information about using the ATP managed rule group, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-managed-rule-groups-atp.html">WAF Fraud Control account takeover prevention (ATP) rule group</a> and <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-atp.html">WAF Fraud Control account takeover prevention (ATP)</a> in the <i>WAF Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ManagedRuleGroupConfig',
    description:
      "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>",
  },
)

export type ManagedRuleGroupConfig = Static<typeof ManagedRuleGroupConfigSchema>

export const ManagedRuleGroupConfigsSchema = Type.Array(ManagedRuleGroupConfigSchema, {
  ref: 'ManagedRuleGroupConfigs',
})

export type ManagedRuleGroupConfigs = Static<typeof ManagedRuleGroupConfigsSchema>

export const LabelMatchScopeSchema = Type.Union(
  [Type.Literal('LABEL'), Type.Literal('NAMESPACE')],
  { ref: 'LabelMatchScope' },
)

export type LabelMatchScope = Static<typeof LabelMatchScopeSchema>

export const LabelMatchKeySchema = Type.String({
  ref: 'LabelMatchKey',
  pattern: '^[0-9A-Za-z_\\-:]+$',
  minLength: 1,
  maxLength: 1024,
})

export type LabelMatchKey = Static<typeof LabelMatchKeySchema>

export const LabelMatchStatementSchema = Type.Object(
  {
    Scope: Type.Intersect([
      LabelMatchScopeSchema,
      Type.Any({
        description:
          'Specify whether you want to match using the label name or just the namespace. ',
      }),
    ]),
    Key: Type.Intersect([
      LabelMatchKeySchema,
      Type.Any({
        description:
          "<p>The string to match against. The setting you provide for this depends on the match statement's <code>Scope</code> setting: </p> <ul> <li> <p>If the <code>Scope</code> indicates <code>LABEL</code>, then this specification must include the name and can include any number of preceding namespace specifications and prefix up to providing the fully qualified label name. </p> </li> <li> <p>If the <code>Scope</code> indicates <code>NAMESPACE</code>, then this specification can include any number of contiguous namespace strings, and can include the entire label namespace prefix from the rule group or web ACL where the label originates.</p> </li> </ul> <p>Labels are case sensitive and components of a label must be separated by colon, for example <code>NS1:NS2:name</code>.</p>",
      }),
    ]),
  },
  {
    ref: 'LabelMatchStatement',
    description:
      '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
  },
)

export type LabelMatchStatement = Static<typeof LabelMatchStatementSchema>

export const RegexPatternStringSchema = Type.String({
  ref: 'RegexPatternString',
  pattern: '.*',
  minLength: 1,
  maxLength: 512,
})

export type RegexPatternString = Static<typeof RegexPatternStringSchema>

export const RegexMatchStatementSchema = Type.Object(
  {
    RegexString: Type.Intersect([
      RegexPatternStringSchema,
      Type.Any({ description: 'The string representing the regular expression.' }),
    ]),
    FieldToMatch: Type.Intersect([
      FieldToMatchSchema,
      Type.Any({ description: 'The part of the web request that you want WAF to inspect. ' }),
    ]),
    TextTransformations: Type.Intersect([
      TextTransformationsSchema,
      Type.Any({
        description:
          'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
      }),
    ]),
  },
  {
    ref: 'RegexMatchStatement',
    description:
      'A rule statement used to search web request components for a match against a single regular expression. ',
  },
)

export type RegexMatchStatement = Static<typeof RegexMatchStatementSchema>

export const StatementSchema = Type.Cyclic(
  {
    ManagedRuleGroupStatementSchema: Type.Object(
      {
        VendorName: Type.Intersect([
          VendorNameSchema,
          Type.Any({
            description:
              'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
          }),
        ]),
        Name: Type.Intersect([
          EntityNameSchema,
          Type.Any({
            description:
              'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
          }),
        ]),
        Version: Type.Optional(
          Type.Intersect([
            VersionKeyStringSchema,
            Type.Any({
              description:
                "The version of the managed rule group to use. If you specify this, the version setting is fixed until you change it. If you don't specify this, WAF uses the vendor's default version, and then keeps the version at the vendor's default when the vendor updates the managed rule group settings. ",
            }),
          ]),
        ),
        ExcludedRules: Type.Optional(
          Type.Intersect([
            ExcludedRulesSchema,
            Type.Any({
              description:
                '<p>Rules in the referenced rule group whose actions are set to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
            }),
          ]),
        ),
        ScopeDownStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('StatementSchema'),
            Type.Any({
              description:
                'An optional nested statement that narrows the scope of the web requests that are evaluated by the managed rule group. Requests are only evaluated by the rule group if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
            }),
          ]),
        ),
        ManagedRuleGroupConfigs: Type.Optional(
          Type.Intersect([
            ManagedRuleGroupConfigsSchema,
            Type.Any({
              description:
                "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p>",
            }),
          ]),
        ),
        RuleActionOverrides: Type.Optional(
          Type.Intersect([
            RuleActionOverridesSchema,
            Type.Any({
              description:
                '<p>Action settings to use in the place of the rule actions that are configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
      },
    ),
    NotStatementSchema: Type.Object(
      {
        Statement: Type.Intersect([
          Type.Ref('StatementSchema'),
          Type.Any({
            description: 'The statement to negate. You can use any statement that can be nested.',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
      },
    ),
    OrStatementSchema: Type.Object(
      {
        Statements: Type.Intersect([
          Type.Ref('StatementsSchema'),
          Type.Any({
            description:
              'The statements to combine with OR logic. You can use any statements that can be nested.',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
      },
    ),
    RateBasedStatementSchema: Type.Object(
      {
        Limit: Type.Intersect([
          RateLimitSchema,
          Type.Any({
            description:
              'The limit on requests per 5-minute period for a single originating IP address. If the statement includes a <code>ScopeDownStatement</code>, this limit is applied only to the requests that match the statement.',
          }),
        ]),
        AggregateKeyType: Type.Intersect([
          RateBasedStatementAggregateKeyTypeSchema,
          Type.Any({
            description:
              '<p>Setting that indicates how to aggregate the request counts. The options are the following:</p> <ul> <li> <p>IP - Aggregate the request counts on the IP address from the web request origin.</p> </li> <li> <p>FORWARDED_IP - Aggregate the request counts on the first IP address in an HTTP header. If you use this, configure the <code>ForwardedIPConfig</code>, to specify the header to use. </p> </li> </ul>',
          }),
        ]),
        ScopeDownStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('StatementSchema'),
            Type.Any({
              description:
                'An optional nested statement that narrows the scope of the web requests that are evaluated by the rate-based statement. Requests are only tracked by the rate-based statement if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
            }),
          ]),
        ),
        ForwardedIPConfig: Type.Optional(
          Type.Intersect([
            ForwardedIPConfigSchema,
            Type.Any({
              description:
                "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This is required if <code>AggregateKeyType</code> is set to <code>FORWARDED_IP</code>.</p>",
            }),
          ]),
        ),
      },
      {
        description:
          '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
      },
    ),
    StatementsSchema: Type.Array(Type.Ref('StatementSchema')),
    AndStatementSchema: Type.Object(
      {
        Statements: Type.Intersect([
          Type.Ref('StatementsSchema'),
          Type.Any({
            description:
              'The statements to combine with AND logic. You can use any statements that can be nested. ',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
      },
    ),
    StatementSchema: Type.Object(
      {
        ByteMatchStatement: Type.Optional(
          Type.Intersect([
            ByteMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
            }),
          ]),
        ),
        SqliMatchStatement: Type.Optional(
          Type.Intersect([
            SqliMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
            }),
          ]),
        ),
        XssMatchStatement: Type.Optional(
          Type.Intersect([
            XssMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
            }),
          ]),
        ),
        SizeConstraintStatement: Type.Optional(
          Type.Intersect([
            SizeConstraintStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
            }),
          ]),
        ),
        GeoMatchStatement: Type.Optional(
          Type.Intersect([
            GeoMatchStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
            }),
          ]),
        ),
        RuleGroupReferenceStatement: Type.Optional(
          Type.Intersect([
            RuleGroupReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
            }),
          ]),
        ),
        IPSetReferenceStatement: Type.Optional(
          Type.Intersect([
            IPSetReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
            }),
          ]),
        ),
        RegexPatternSetReferenceStatement: Type.Optional(
          Type.Intersect([
            RegexPatternSetReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
            }),
          ]),
        ),
        RateBasedStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('RateBasedStatementSchema'),
            Type.Any({
              description:
                '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
            }),
          ]),
        ),
        AndStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('AndStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
            }),
          ]),
        ),
        OrStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('OrStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
            }),
          ]),
        ),
        NotStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('NotStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
            }),
          ]),
        ),
        ManagedRuleGroupStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('ManagedRuleGroupStatementSchema'),
            Type.Any({
              description:
                '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
            }),
          ]),
        ),
        LabelMatchStatement: Type.Optional(
          Type.Intersect([
            LabelMatchStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
            }),
          ]),
        ),
        RegexMatchStatement: Type.Optional(
          Type.Intersect([
            RegexMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement used to search web request components for a match against a single regular expression. ',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>The processing guidance for a <a>Rule</a>, used by WAF to determine whether a web request matches the rule. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>',
      },
    ),
  },
  'StatementSchema',
  { ref: 'Statement' },
)

export type Statement = Static<typeof StatementSchema>

export const RateBasedStatementSchema = Type.Cyclic(
  {
    ManagedRuleGroupStatementSchema: Type.Object(
      {
        VendorName: Type.Intersect([
          VendorNameSchema,
          Type.Any({
            description:
              'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
          }),
        ]),
        Name: Type.Intersect([
          EntityNameSchema,
          Type.Any({
            description:
              'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
          }),
        ]),
        Version: Type.Optional(
          Type.Intersect([
            VersionKeyStringSchema,
            Type.Any({
              description:
                "The version of the managed rule group to use. If you specify this, the version setting is fixed until you change it. If you don't specify this, WAF uses the vendor's default version, and then keeps the version at the vendor's default when the vendor updates the managed rule group settings. ",
            }),
          ]),
        ),
        ExcludedRules: Type.Optional(
          Type.Intersect([
            ExcludedRulesSchema,
            Type.Any({
              description:
                '<p>Rules in the referenced rule group whose actions are set to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
            }),
          ]),
        ),
        ScopeDownStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('StatementSchema'),
            Type.Any({
              description:
                'An optional nested statement that narrows the scope of the web requests that are evaluated by the managed rule group. Requests are only evaluated by the rule group if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
            }),
          ]),
        ),
        ManagedRuleGroupConfigs: Type.Optional(
          Type.Intersect([
            ManagedRuleGroupConfigsSchema,
            Type.Any({
              description:
                "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p>",
            }),
          ]),
        ),
        RuleActionOverrides: Type.Optional(
          Type.Intersect([
            RuleActionOverridesSchema,
            Type.Any({
              description:
                '<p>Action settings to use in the place of the rule actions that are configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
      },
    ),
    NotStatementSchema: Type.Object(
      {
        Statement: Type.Intersect([
          Type.Ref('StatementSchema'),
          Type.Any({
            description: 'The statement to negate. You can use any statement that can be nested.',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
      },
    ),
    OrStatementSchema: Type.Object(
      {
        Statements: Type.Intersect([
          Type.Ref('StatementsSchema'),
          Type.Any({
            description:
              'The statements to combine with OR logic. You can use any statements that can be nested.',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
      },
    ),
    StatementSchema: Type.Object(
      {
        ByteMatchStatement: Type.Optional(
          Type.Intersect([
            ByteMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
            }),
          ]),
        ),
        SqliMatchStatement: Type.Optional(
          Type.Intersect([
            SqliMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
            }),
          ]),
        ),
        XssMatchStatement: Type.Optional(
          Type.Intersect([
            XssMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
            }),
          ]),
        ),
        SizeConstraintStatement: Type.Optional(
          Type.Intersect([
            SizeConstraintStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
            }),
          ]),
        ),
        GeoMatchStatement: Type.Optional(
          Type.Intersect([
            GeoMatchStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
            }),
          ]),
        ),
        RuleGroupReferenceStatement: Type.Optional(
          Type.Intersect([
            RuleGroupReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
            }),
          ]),
        ),
        IPSetReferenceStatement: Type.Optional(
          Type.Intersect([
            IPSetReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
            }),
          ]),
        ),
        RegexPatternSetReferenceStatement: Type.Optional(
          Type.Intersect([
            RegexPatternSetReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
            }),
          ]),
        ),
        RateBasedStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('RateBasedStatementSchema'),
            Type.Any({
              description:
                '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
            }),
          ]),
        ),
        AndStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('AndStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
            }),
          ]),
        ),
        OrStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('OrStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
            }),
          ]),
        ),
        NotStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('NotStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
            }),
          ]),
        ),
        ManagedRuleGroupStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('ManagedRuleGroupStatementSchema'),
            Type.Any({
              description:
                '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
            }),
          ]),
        ),
        LabelMatchStatement: Type.Optional(
          Type.Intersect([
            LabelMatchStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
            }),
          ]),
        ),
        RegexMatchStatement: Type.Optional(
          Type.Intersect([
            RegexMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement used to search web request components for a match against a single regular expression. ',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>The processing guidance for a <a>Rule</a>, used by WAF to determine whether a web request matches the rule. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>',
      },
    ),
    StatementsSchema: Type.Array(Type.Ref('StatementSchema')),
    AndStatementSchema: Type.Object(
      {
        Statements: Type.Intersect([
          Type.Ref('StatementsSchema'),
          Type.Any({
            description:
              'The statements to combine with AND logic. You can use any statements that can be nested. ',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
      },
    ),
    RateBasedStatementSchema: Type.Object(
      {
        Limit: Type.Intersect([
          RateLimitSchema,
          Type.Any({
            description:
              'The limit on requests per 5-minute period for a single originating IP address. If the statement includes a <code>ScopeDownStatement</code>, this limit is applied only to the requests that match the statement.',
          }),
        ]),
        AggregateKeyType: Type.Intersect([
          RateBasedStatementAggregateKeyTypeSchema,
          Type.Any({
            description:
              '<p>Setting that indicates how to aggregate the request counts. The options are the following:</p> <ul> <li> <p>IP - Aggregate the request counts on the IP address from the web request origin.</p> </li> <li> <p>FORWARDED_IP - Aggregate the request counts on the first IP address in an HTTP header. If you use this, configure the <code>ForwardedIPConfig</code>, to specify the header to use. </p> </li> </ul>',
          }),
        ]),
        ScopeDownStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('StatementSchema'),
            Type.Any({
              description:
                'An optional nested statement that narrows the scope of the web requests that are evaluated by the rate-based statement. Requests are only tracked by the rate-based statement if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
            }),
          ]),
        ),
        ForwardedIPConfig: Type.Optional(
          Type.Intersect([
            ForwardedIPConfigSchema,
            Type.Any({
              description:
                "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This is required if <code>AggregateKeyType</code> is set to <code>FORWARDED_IP</code>.</p>",
            }),
          ]),
        ),
      },
      {
        description:
          '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
      },
    ),
  },
  'RateBasedStatementSchema',
  { ref: 'RateBasedStatement' },
)

export type RateBasedStatement = Static<typeof RateBasedStatementSchema>

export const AndStatementSchema = Type.Cyclic(
  {
    ManagedRuleGroupStatementSchema: Type.Object(
      {
        VendorName: Type.Intersect([
          VendorNameSchema,
          Type.Any({
            description:
              'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
          }),
        ]),
        Name: Type.Intersect([
          EntityNameSchema,
          Type.Any({
            description:
              'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
          }),
        ]),
        Version: Type.Optional(
          Type.Intersect([
            VersionKeyStringSchema,
            Type.Any({
              description:
                "The version of the managed rule group to use. If you specify this, the version setting is fixed until you change it. If you don't specify this, WAF uses the vendor's default version, and then keeps the version at the vendor's default when the vendor updates the managed rule group settings. ",
            }),
          ]),
        ),
        ExcludedRules: Type.Optional(
          Type.Intersect([
            ExcludedRulesSchema,
            Type.Any({
              description:
                '<p>Rules in the referenced rule group whose actions are set to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
            }),
          ]),
        ),
        ScopeDownStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('StatementSchema'),
            Type.Any({
              description:
                'An optional nested statement that narrows the scope of the web requests that are evaluated by the managed rule group. Requests are only evaluated by the rule group if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
            }),
          ]),
        ),
        ManagedRuleGroupConfigs: Type.Optional(
          Type.Intersect([
            ManagedRuleGroupConfigsSchema,
            Type.Any({
              description:
                "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p>",
            }),
          ]),
        ),
        RuleActionOverrides: Type.Optional(
          Type.Intersect([
            RuleActionOverridesSchema,
            Type.Any({
              description:
                '<p>Action settings to use in the place of the rule actions that are configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
      },
    ),
    NotStatementSchema: Type.Object(
      {
        Statement: Type.Intersect([
          Type.Ref('StatementSchema'),
          Type.Any({
            description: 'The statement to negate. You can use any statement that can be nested.',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
      },
    ),
    OrStatementSchema: Type.Object(
      {
        Statements: Type.Intersect([
          Type.Ref('StatementsSchema'),
          Type.Any({
            description:
              'The statements to combine with OR logic. You can use any statements that can be nested.',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
      },
    ),
    RateBasedStatementSchema: Type.Object(
      {
        Limit: Type.Intersect([
          RateLimitSchema,
          Type.Any({
            description:
              'The limit on requests per 5-minute period for a single originating IP address. If the statement includes a <code>ScopeDownStatement</code>, this limit is applied only to the requests that match the statement.',
          }),
        ]),
        AggregateKeyType: Type.Intersect([
          RateBasedStatementAggregateKeyTypeSchema,
          Type.Any({
            description:
              '<p>Setting that indicates how to aggregate the request counts. The options are the following:</p> <ul> <li> <p>IP - Aggregate the request counts on the IP address from the web request origin.</p> </li> <li> <p>FORWARDED_IP - Aggregate the request counts on the first IP address in an HTTP header. If you use this, configure the <code>ForwardedIPConfig</code>, to specify the header to use. </p> </li> </ul>',
          }),
        ]),
        ScopeDownStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('StatementSchema'),
            Type.Any({
              description:
                'An optional nested statement that narrows the scope of the web requests that are evaluated by the rate-based statement. Requests are only tracked by the rate-based statement if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
            }),
          ]),
        ),
        ForwardedIPConfig: Type.Optional(
          Type.Intersect([
            ForwardedIPConfigSchema,
            Type.Any({
              description:
                "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This is required if <code>AggregateKeyType</code> is set to <code>FORWARDED_IP</code>.</p>",
            }),
          ]),
        ),
      },
      {
        description:
          '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
      },
    ),
    StatementSchema: Type.Object(
      {
        ByteMatchStatement: Type.Optional(
          Type.Intersect([
            ByteMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
            }),
          ]),
        ),
        SqliMatchStatement: Type.Optional(
          Type.Intersect([
            SqliMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
            }),
          ]),
        ),
        XssMatchStatement: Type.Optional(
          Type.Intersect([
            XssMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
            }),
          ]),
        ),
        SizeConstraintStatement: Type.Optional(
          Type.Intersect([
            SizeConstraintStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
            }),
          ]),
        ),
        GeoMatchStatement: Type.Optional(
          Type.Intersect([
            GeoMatchStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
            }),
          ]),
        ),
        RuleGroupReferenceStatement: Type.Optional(
          Type.Intersect([
            RuleGroupReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
            }),
          ]),
        ),
        IPSetReferenceStatement: Type.Optional(
          Type.Intersect([
            IPSetReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
            }),
          ]),
        ),
        RegexPatternSetReferenceStatement: Type.Optional(
          Type.Intersect([
            RegexPatternSetReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
            }),
          ]),
        ),
        RateBasedStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('RateBasedStatementSchema'),
            Type.Any({
              description:
                '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
            }),
          ]),
        ),
        AndStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('AndStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
            }),
          ]),
        ),
        OrStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('OrStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
            }),
          ]),
        ),
        NotStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('NotStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
            }),
          ]),
        ),
        ManagedRuleGroupStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('ManagedRuleGroupStatementSchema'),
            Type.Any({
              description:
                '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
            }),
          ]),
        ),
        LabelMatchStatement: Type.Optional(
          Type.Intersect([
            LabelMatchStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
            }),
          ]),
        ),
        RegexMatchStatement: Type.Optional(
          Type.Intersect([
            RegexMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement used to search web request components for a match against a single regular expression. ',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>The processing guidance for a <a>Rule</a>, used by WAF to determine whether a web request matches the rule. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>',
      },
    ),
    StatementsSchema: Type.Array(Type.Ref('StatementSchema')),
    AndStatementSchema: Type.Object(
      {
        Statements: Type.Intersect([
          Type.Ref('StatementsSchema'),
          Type.Any({
            description:
              'The statements to combine with AND logic. You can use any statements that can be nested. ',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
      },
    ),
  },
  'AndStatementSchema',
  { ref: 'AndStatement' },
)

export type AndStatement = Static<typeof AndStatementSchema>

export const StatementsSchema = Type.Cyclic(
  {
    ManagedRuleGroupStatementSchema: Type.Object(
      {
        VendorName: Type.Intersect([
          VendorNameSchema,
          Type.Any({
            description:
              'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
          }),
        ]),
        Name: Type.Intersect([
          EntityNameSchema,
          Type.Any({
            description:
              'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
          }),
        ]),
        Version: Type.Optional(
          Type.Intersect([
            VersionKeyStringSchema,
            Type.Any({
              description:
                "The version of the managed rule group to use. If you specify this, the version setting is fixed until you change it. If you don't specify this, WAF uses the vendor's default version, and then keeps the version at the vendor's default when the vendor updates the managed rule group settings. ",
            }),
          ]),
        ),
        ExcludedRules: Type.Optional(
          Type.Intersect([
            ExcludedRulesSchema,
            Type.Any({
              description:
                '<p>Rules in the referenced rule group whose actions are set to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
            }),
          ]),
        ),
        ScopeDownStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('StatementSchema'),
            Type.Any({
              description:
                'An optional nested statement that narrows the scope of the web requests that are evaluated by the managed rule group. Requests are only evaluated by the rule group if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
            }),
          ]),
        ),
        ManagedRuleGroupConfigs: Type.Optional(
          Type.Intersect([
            ManagedRuleGroupConfigsSchema,
            Type.Any({
              description:
                "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p>",
            }),
          ]),
        ),
        RuleActionOverrides: Type.Optional(
          Type.Intersect([
            RuleActionOverridesSchema,
            Type.Any({
              description:
                '<p>Action settings to use in the place of the rule actions that are configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
      },
    ),
    NotStatementSchema: Type.Object(
      {
        Statement: Type.Intersect([
          Type.Ref('StatementSchema'),
          Type.Any({
            description: 'The statement to negate. You can use any statement that can be nested.',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
      },
    ),
    OrStatementSchema: Type.Object(
      {
        Statements: Type.Intersect([
          Type.Ref('StatementsSchema'),
          Type.Any({
            description:
              'The statements to combine with OR logic. You can use any statements that can be nested.',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
      },
    ),
    RateBasedStatementSchema: Type.Object(
      {
        Limit: Type.Intersect([
          RateLimitSchema,
          Type.Any({
            description:
              'The limit on requests per 5-minute period for a single originating IP address. If the statement includes a <code>ScopeDownStatement</code>, this limit is applied only to the requests that match the statement.',
          }),
        ]),
        AggregateKeyType: Type.Intersect([
          RateBasedStatementAggregateKeyTypeSchema,
          Type.Any({
            description:
              '<p>Setting that indicates how to aggregate the request counts. The options are the following:</p> <ul> <li> <p>IP - Aggregate the request counts on the IP address from the web request origin.</p> </li> <li> <p>FORWARDED_IP - Aggregate the request counts on the first IP address in an HTTP header. If you use this, configure the <code>ForwardedIPConfig</code>, to specify the header to use. </p> </li> </ul>',
          }),
        ]),
        ScopeDownStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('StatementSchema'),
            Type.Any({
              description:
                'An optional nested statement that narrows the scope of the web requests that are evaluated by the rate-based statement. Requests are only tracked by the rate-based statement if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
            }),
          ]),
        ),
        ForwardedIPConfig: Type.Optional(
          Type.Intersect([
            ForwardedIPConfigSchema,
            Type.Any({
              description:
                "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This is required if <code>AggregateKeyType</code> is set to <code>FORWARDED_IP</code>.</p>",
            }),
          ]),
        ),
      },
      {
        description:
          '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
      },
    ),
    StatementSchema: Type.Object(
      {
        ByteMatchStatement: Type.Optional(
          Type.Intersect([
            ByteMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
            }),
          ]),
        ),
        SqliMatchStatement: Type.Optional(
          Type.Intersect([
            SqliMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
            }),
          ]),
        ),
        XssMatchStatement: Type.Optional(
          Type.Intersect([
            XssMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
            }),
          ]),
        ),
        SizeConstraintStatement: Type.Optional(
          Type.Intersect([
            SizeConstraintStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
            }),
          ]),
        ),
        GeoMatchStatement: Type.Optional(
          Type.Intersect([
            GeoMatchStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
            }),
          ]),
        ),
        RuleGroupReferenceStatement: Type.Optional(
          Type.Intersect([
            RuleGroupReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
            }),
          ]),
        ),
        IPSetReferenceStatement: Type.Optional(
          Type.Intersect([
            IPSetReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
            }),
          ]),
        ),
        RegexPatternSetReferenceStatement: Type.Optional(
          Type.Intersect([
            RegexPatternSetReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
            }),
          ]),
        ),
        RateBasedStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('RateBasedStatementSchema'),
            Type.Any({
              description:
                '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
            }),
          ]),
        ),
        AndStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('AndStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
            }),
          ]),
        ),
        OrStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('OrStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
            }),
          ]),
        ),
        NotStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('NotStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
            }),
          ]),
        ),
        ManagedRuleGroupStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('ManagedRuleGroupStatementSchema'),
            Type.Any({
              description:
                '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
            }),
          ]),
        ),
        LabelMatchStatement: Type.Optional(
          Type.Intersect([
            LabelMatchStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
            }),
          ]),
        ),
        RegexMatchStatement: Type.Optional(
          Type.Intersect([
            RegexMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement used to search web request components for a match against a single regular expression. ',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>The processing guidance for a <a>Rule</a>, used by WAF to determine whether a web request matches the rule. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>',
      },
    ),
    AndStatementSchema: Type.Object(
      {
        Statements: Type.Intersect([
          Type.Ref('StatementsSchema'),
          Type.Any({
            description:
              'The statements to combine with AND logic. You can use any statements that can be nested. ',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
      },
    ),
    StatementsSchema: Type.Array(Type.Ref('StatementSchema')),
  },
  'StatementsSchema',
  { ref: 'Statements' },
)

export type Statements = Static<typeof StatementsSchema>

export const OrStatementSchema = Type.Cyclic(
  {
    ManagedRuleGroupStatementSchema: Type.Object(
      {
        VendorName: Type.Intersect([
          VendorNameSchema,
          Type.Any({
            description:
              'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
          }),
        ]),
        Name: Type.Intersect([
          EntityNameSchema,
          Type.Any({
            description:
              'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
          }),
        ]),
        Version: Type.Optional(
          Type.Intersect([
            VersionKeyStringSchema,
            Type.Any({
              description:
                "The version of the managed rule group to use. If you specify this, the version setting is fixed until you change it. If you don't specify this, WAF uses the vendor's default version, and then keeps the version at the vendor's default when the vendor updates the managed rule group settings. ",
            }),
          ]),
        ),
        ExcludedRules: Type.Optional(
          Type.Intersect([
            ExcludedRulesSchema,
            Type.Any({
              description:
                '<p>Rules in the referenced rule group whose actions are set to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
            }),
          ]),
        ),
        ScopeDownStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('StatementSchema'),
            Type.Any({
              description:
                'An optional nested statement that narrows the scope of the web requests that are evaluated by the managed rule group. Requests are only evaluated by the rule group if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
            }),
          ]),
        ),
        ManagedRuleGroupConfigs: Type.Optional(
          Type.Intersect([
            ManagedRuleGroupConfigsSchema,
            Type.Any({
              description:
                "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p>",
            }),
          ]),
        ),
        RuleActionOverrides: Type.Optional(
          Type.Intersect([
            RuleActionOverridesSchema,
            Type.Any({
              description:
                '<p>Action settings to use in the place of the rule actions that are configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
      },
    ),
    NotStatementSchema: Type.Object(
      {
        Statement: Type.Intersect([
          Type.Ref('StatementSchema'),
          Type.Any({
            description: 'The statement to negate. You can use any statement that can be nested.',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
      },
    ),
    RateBasedStatementSchema: Type.Object(
      {
        Limit: Type.Intersect([
          RateLimitSchema,
          Type.Any({
            description:
              'The limit on requests per 5-minute period for a single originating IP address. If the statement includes a <code>ScopeDownStatement</code>, this limit is applied only to the requests that match the statement.',
          }),
        ]),
        AggregateKeyType: Type.Intersect([
          RateBasedStatementAggregateKeyTypeSchema,
          Type.Any({
            description:
              '<p>Setting that indicates how to aggregate the request counts. The options are the following:</p> <ul> <li> <p>IP - Aggregate the request counts on the IP address from the web request origin.</p> </li> <li> <p>FORWARDED_IP - Aggregate the request counts on the first IP address in an HTTP header. If you use this, configure the <code>ForwardedIPConfig</code>, to specify the header to use. </p> </li> </ul>',
          }),
        ]),
        ScopeDownStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('StatementSchema'),
            Type.Any({
              description:
                'An optional nested statement that narrows the scope of the web requests that are evaluated by the rate-based statement. Requests are only tracked by the rate-based statement if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
            }),
          ]),
        ),
        ForwardedIPConfig: Type.Optional(
          Type.Intersect([
            ForwardedIPConfigSchema,
            Type.Any({
              description:
                "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This is required if <code>AggregateKeyType</code> is set to <code>FORWARDED_IP</code>.</p>",
            }),
          ]),
        ),
      },
      {
        description:
          '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
      },
    ),
    StatementSchema: Type.Object(
      {
        ByteMatchStatement: Type.Optional(
          Type.Intersect([
            ByteMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
            }),
          ]),
        ),
        SqliMatchStatement: Type.Optional(
          Type.Intersect([
            SqliMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
            }),
          ]),
        ),
        XssMatchStatement: Type.Optional(
          Type.Intersect([
            XssMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
            }),
          ]),
        ),
        SizeConstraintStatement: Type.Optional(
          Type.Intersect([
            SizeConstraintStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
            }),
          ]),
        ),
        GeoMatchStatement: Type.Optional(
          Type.Intersect([
            GeoMatchStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
            }),
          ]),
        ),
        RuleGroupReferenceStatement: Type.Optional(
          Type.Intersect([
            RuleGroupReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
            }),
          ]),
        ),
        IPSetReferenceStatement: Type.Optional(
          Type.Intersect([
            IPSetReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
            }),
          ]),
        ),
        RegexPatternSetReferenceStatement: Type.Optional(
          Type.Intersect([
            RegexPatternSetReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
            }),
          ]),
        ),
        RateBasedStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('RateBasedStatementSchema'),
            Type.Any({
              description:
                '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
            }),
          ]),
        ),
        AndStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('AndStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
            }),
          ]),
        ),
        OrStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('OrStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
            }),
          ]),
        ),
        NotStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('NotStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
            }),
          ]),
        ),
        ManagedRuleGroupStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('ManagedRuleGroupStatementSchema'),
            Type.Any({
              description:
                '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
            }),
          ]),
        ),
        LabelMatchStatement: Type.Optional(
          Type.Intersect([
            LabelMatchStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
            }),
          ]),
        ),
        RegexMatchStatement: Type.Optional(
          Type.Intersect([
            RegexMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement used to search web request components for a match against a single regular expression. ',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>The processing guidance for a <a>Rule</a>, used by WAF to determine whether a web request matches the rule. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>',
      },
    ),
    StatementsSchema: Type.Array(Type.Ref('StatementSchema')),
    AndStatementSchema: Type.Object(
      {
        Statements: Type.Intersect([
          Type.Ref('StatementsSchema'),
          Type.Any({
            description:
              'The statements to combine with AND logic. You can use any statements that can be nested. ',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
      },
    ),
    OrStatementSchema: Type.Object(
      {
        Statements: Type.Intersect([
          Type.Ref('StatementsSchema'),
          Type.Any({
            description:
              'The statements to combine with OR logic. You can use any statements that can be nested.',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
      },
    ),
  },
  'OrStatementSchema',
  { ref: 'OrStatement' },
)

export type OrStatement = Static<typeof OrStatementSchema>

export const NotStatementSchema = Type.Cyclic(
  {
    ManagedRuleGroupStatementSchema: Type.Object(
      {
        VendorName: Type.Intersect([
          VendorNameSchema,
          Type.Any({
            description:
              'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
          }),
        ]),
        Name: Type.Intersect([
          EntityNameSchema,
          Type.Any({
            description:
              'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
          }),
        ]),
        Version: Type.Optional(
          Type.Intersect([
            VersionKeyStringSchema,
            Type.Any({
              description:
                "The version of the managed rule group to use. If you specify this, the version setting is fixed until you change it. If you don't specify this, WAF uses the vendor's default version, and then keeps the version at the vendor's default when the vendor updates the managed rule group settings. ",
            }),
          ]),
        ),
        ExcludedRules: Type.Optional(
          Type.Intersect([
            ExcludedRulesSchema,
            Type.Any({
              description:
                '<p>Rules in the referenced rule group whose actions are set to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
            }),
          ]),
        ),
        ScopeDownStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('StatementSchema'),
            Type.Any({
              description:
                'An optional nested statement that narrows the scope of the web requests that are evaluated by the managed rule group. Requests are only evaluated by the rule group if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
            }),
          ]),
        ),
        ManagedRuleGroupConfigs: Type.Optional(
          Type.Intersect([
            ManagedRuleGroupConfigsSchema,
            Type.Any({
              description:
                "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p>",
            }),
          ]),
        ),
        RuleActionOverrides: Type.Optional(
          Type.Intersect([
            RuleActionOverridesSchema,
            Type.Any({
              description:
                '<p>Action settings to use in the place of the rule actions that are configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
      },
    ),
    OrStatementSchema: Type.Object(
      {
        Statements: Type.Intersect([
          Type.Ref('StatementsSchema'),
          Type.Any({
            description:
              'The statements to combine with OR logic. You can use any statements that can be nested.',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
      },
    ),
    RateBasedStatementSchema: Type.Object(
      {
        Limit: Type.Intersect([
          RateLimitSchema,
          Type.Any({
            description:
              'The limit on requests per 5-minute period for a single originating IP address. If the statement includes a <code>ScopeDownStatement</code>, this limit is applied only to the requests that match the statement.',
          }),
        ]),
        AggregateKeyType: Type.Intersect([
          RateBasedStatementAggregateKeyTypeSchema,
          Type.Any({
            description:
              '<p>Setting that indicates how to aggregate the request counts. The options are the following:</p> <ul> <li> <p>IP - Aggregate the request counts on the IP address from the web request origin.</p> </li> <li> <p>FORWARDED_IP - Aggregate the request counts on the first IP address in an HTTP header. If you use this, configure the <code>ForwardedIPConfig</code>, to specify the header to use. </p> </li> </ul>',
          }),
        ]),
        ScopeDownStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('StatementSchema'),
            Type.Any({
              description:
                'An optional nested statement that narrows the scope of the web requests that are evaluated by the rate-based statement. Requests are only tracked by the rate-based statement if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
            }),
          ]),
        ),
        ForwardedIPConfig: Type.Optional(
          Type.Intersect([
            ForwardedIPConfigSchema,
            Type.Any({
              description:
                "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This is required if <code>AggregateKeyType</code> is set to <code>FORWARDED_IP</code>.</p>",
            }),
          ]),
        ),
      },
      {
        description:
          '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
      },
    ),
    StatementSchema: Type.Object(
      {
        ByteMatchStatement: Type.Optional(
          Type.Intersect([
            ByteMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
            }),
          ]),
        ),
        SqliMatchStatement: Type.Optional(
          Type.Intersect([
            SqliMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
            }),
          ]),
        ),
        XssMatchStatement: Type.Optional(
          Type.Intersect([
            XssMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
            }),
          ]),
        ),
        SizeConstraintStatement: Type.Optional(
          Type.Intersect([
            SizeConstraintStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
            }),
          ]),
        ),
        GeoMatchStatement: Type.Optional(
          Type.Intersect([
            GeoMatchStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
            }),
          ]),
        ),
        RuleGroupReferenceStatement: Type.Optional(
          Type.Intersect([
            RuleGroupReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
            }),
          ]),
        ),
        IPSetReferenceStatement: Type.Optional(
          Type.Intersect([
            IPSetReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
            }),
          ]),
        ),
        RegexPatternSetReferenceStatement: Type.Optional(
          Type.Intersect([
            RegexPatternSetReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
            }),
          ]),
        ),
        RateBasedStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('RateBasedStatementSchema'),
            Type.Any({
              description:
                '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
            }),
          ]),
        ),
        AndStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('AndStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
            }),
          ]),
        ),
        OrStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('OrStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
            }),
          ]),
        ),
        NotStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('NotStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
            }),
          ]),
        ),
        ManagedRuleGroupStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('ManagedRuleGroupStatementSchema'),
            Type.Any({
              description:
                '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
            }),
          ]),
        ),
        LabelMatchStatement: Type.Optional(
          Type.Intersect([
            LabelMatchStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
            }),
          ]),
        ),
        RegexMatchStatement: Type.Optional(
          Type.Intersect([
            RegexMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement used to search web request components for a match against a single regular expression. ',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>The processing guidance for a <a>Rule</a>, used by WAF to determine whether a web request matches the rule. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>',
      },
    ),
    StatementsSchema: Type.Array(Type.Ref('StatementSchema')),
    AndStatementSchema: Type.Object(
      {
        Statements: Type.Intersect([
          Type.Ref('StatementsSchema'),
          Type.Any({
            description:
              'The statements to combine with AND logic. You can use any statements that can be nested. ',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
      },
    ),
    NotStatementSchema: Type.Object(
      {
        Statement: Type.Intersect([
          Type.Ref('StatementSchema'),
          Type.Any({
            description: 'The statement to negate. You can use any statement that can be nested.',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
      },
    ),
  },
  'NotStatementSchema',
  { ref: 'NotStatement' },
)

export type NotStatement = Static<typeof NotStatementSchema>

export const ManagedRuleGroupStatementSchema = Type.Cyclic(
  {
    NotStatementSchema: Type.Object(
      {
        Statement: Type.Intersect([
          Type.Ref('StatementSchema'),
          Type.Any({
            description: 'The statement to negate. You can use any statement that can be nested.',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
      },
    ),
    OrStatementSchema: Type.Object(
      {
        Statements: Type.Intersect([
          Type.Ref('StatementsSchema'),
          Type.Any({
            description:
              'The statements to combine with OR logic. You can use any statements that can be nested.',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
      },
    ),
    RateBasedStatementSchema: Type.Object(
      {
        Limit: Type.Intersect([
          RateLimitSchema,
          Type.Any({
            description:
              'The limit on requests per 5-minute period for a single originating IP address. If the statement includes a <code>ScopeDownStatement</code>, this limit is applied only to the requests that match the statement.',
          }),
        ]),
        AggregateKeyType: Type.Intersect([
          RateBasedStatementAggregateKeyTypeSchema,
          Type.Any({
            description:
              '<p>Setting that indicates how to aggregate the request counts. The options are the following:</p> <ul> <li> <p>IP - Aggregate the request counts on the IP address from the web request origin.</p> </li> <li> <p>FORWARDED_IP - Aggregate the request counts on the first IP address in an HTTP header. If you use this, configure the <code>ForwardedIPConfig</code>, to specify the header to use. </p> </li> </ul>',
          }),
        ]),
        ScopeDownStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('StatementSchema'),
            Type.Any({
              description:
                'An optional nested statement that narrows the scope of the web requests that are evaluated by the rate-based statement. Requests are only tracked by the rate-based statement if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
            }),
          ]),
        ),
        ForwardedIPConfig: Type.Optional(
          Type.Intersect([
            ForwardedIPConfigSchema,
            Type.Any({
              description:
                "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This is required if <code>AggregateKeyType</code> is set to <code>FORWARDED_IP</code>.</p>",
            }),
          ]),
        ),
      },
      {
        description:
          '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
      },
    ),
    StatementSchema: Type.Object(
      {
        ByteMatchStatement: Type.Optional(
          Type.Intersect([
            ByteMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
            }),
          ]),
        ),
        SqliMatchStatement: Type.Optional(
          Type.Intersect([
            SqliMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
            }),
          ]),
        ),
        XssMatchStatement: Type.Optional(
          Type.Intersect([
            XssMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
            }),
          ]),
        ),
        SizeConstraintStatement: Type.Optional(
          Type.Intersect([
            SizeConstraintStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
            }),
          ]),
        ),
        GeoMatchStatement: Type.Optional(
          Type.Intersect([
            GeoMatchStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
            }),
          ]),
        ),
        RuleGroupReferenceStatement: Type.Optional(
          Type.Intersect([
            RuleGroupReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
            }),
          ]),
        ),
        IPSetReferenceStatement: Type.Optional(
          Type.Intersect([
            IPSetReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
            }),
          ]),
        ),
        RegexPatternSetReferenceStatement: Type.Optional(
          Type.Intersect([
            RegexPatternSetReferenceStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
            }),
          ]),
        ),
        RateBasedStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('RateBasedStatementSchema'),
            Type.Any({
              description:
                '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
            }),
          ]),
        ),
        AndStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('AndStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
            }),
          ]),
        ),
        OrStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('OrStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
            }),
          ]),
        ),
        NotStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('NotStatementSchema'),
            Type.Any({
              description:
                'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
            }),
          ]),
        ),
        ManagedRuleGroupStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('ManagedRuleGroupStatementSchema'),
            Type.Any({
              description:
                '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
            }),
          ]),
        ),
        LabelMatchStatement: Type.Optional(
          Type.Intersect([
            LabelMatchStatementSchema,
            Type.Any({
              description:
                '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
            }),
          ]),
        ),
        RegexMatchStatement: Type.Optional(
          Type.Intersect([
            RegexMatchStatementSchema,
            Type.Any({
              description:
                'A rule statement used to search web request components for a match against a single regular expression. ',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>The processing guidance for a <a>Rule</a>, used by WAF to determine whether a web request matches the rule. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>',
      },
    ),
    StatementsSchema: Type.Array(Type.Ref('StatementSchema')),
    AndStatementSchema: Type.Object(
      {
        Statements: Type.Intersect([
          Type.Ref('StatementsSchema'),
          Type.Any({
            description:
              'The statements to combine with AND logic. You can use any statements that can be nested. ',
          }),
        ]),
      },
      {
        description:
          'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
      },
    ),
    ManagedRuleGroupStatementSchema: Type.Object(
      {
        VendorName: Type.Intersect([
          VendorNameSchema,
          Type.Any({
            description:
              'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
          }),
        ]),
        Name: Type.Intersect([
          EntityNameSchema,
          Type.Any({
            description:
              'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
          }),
        ]),
        Version: Type.Optional(
          Type.Intersect([
            VersionKeyStringSchema,
            Type.Any({
              description:
                "The version of the managed rule group to use. If you specify this, the version setting is fixed until you change it. If you don't specify this, WAF uses the vendor's default version, and then keeps the version at the vendor's default when the vendor updates the managed rule group settings. ",
            }),
          ]),
        ),
        ExcludedRules: Type.Optional(
          Type.Intersect([
            ExcludedRulesSchema,
            Type.Any({
              description:
                '<p>Rules in the referenced rule group whose actions are set to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
            }),
          ]),
        ),
        ScopeDownStatement: Type.Optional(
          Type.Intersect([
            Type.Ref('StatementSchema'),
            Type.Any({
              description:
                'An optional nested statement that narrows the scope of the web requests that are evaluated by the managed rule group. Requests are only evaluated by the rule group if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
            }),
          ]),
        ),
        ManagedRuleGroupConfigs: Type.Optional(
          Type.Intersect([
            ManagedRuleGroupConfigsSchema,
            Type.Any({
              description:
                "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p>",
            }),
          ]),
        ),
        RuleActionOverrides: Type.Optional(
          Type.Intersect([
            RuleActionOverridesSchema,
            Type.Any({
              description:
                '<p>Action settings to use in the place of the rule actions that are configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
            }),
          ]),
        ),
      },
      {
        description:
          '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
      },
    ),
  },
  'ManagedRuleGroupStatementSchema',
  { ref: 'ManagedRuleGroupStatement' },
)

export type ManagedRuleGroupStatement = Static<typeof ManagedRuleGroupStatementSchema>

export const NoneActionSchema = Type.Object(
  {},
  {
    ref: 'NoneAction',
    description:
      '<p>Specifies that WAF should do nothing. This is used for the <code>OverrideAction</code> setting on a <a>Rule</a> when the rule uses a rule group reference statement. </p> <p>This is used in the context of other settings, for example to specify values for <a>RuleAction</a> and web ACL <a>DefaultAction</a>. </p> <p>JSON specification: <code>"None": {}</code> </p>',
  },
)

export type NoneAction = Static<typeof NoneActionSchema>

export const OverrideActionSchema = Type.Object(
  {
    Count: Type.Optional(
      Type.Intersect([
        CountActionSchema,
        Type.Any({
          description:
            '<p>Override the rule group evaluation result to count only. </p> <note> <p>This option is usually set to none. It does not affect how the rules in the rule group are evaluated. If you want the rules in the rule group to only count matches, do not use this and instead use the rule action override option, with <code>Count</code> action, in your rule group reference statement settings. </p> </note>',
        }),
      ]),
    ),
    None: Type.Optional(
      Type.Intersect([
        NoneActionSchema,
        Type.Any({
          description:
            "Don't override the rule group evaluation result. This is the most common setting.",
        }),
      ]),
    ),
  },
  {
    ref: 'OverrideAction',
    description:
      '<p>The action to use in the place of the action that results from the rule group evaluation. Set the override action to none to leave the result of the rule group alone. Set it to count to override the result to count only. </p> <p>You can only use this for rule statements that reference a rule group, like <code>RuleGroupReferenceStatement</code> and <code>ManagedRuleGroupStatement</code>. </p> <note> <p>This option is usually set to none. It does not affect how the rules in the rule group are evaluated. If you want the rules in the rule group to only count matches, do not use this and instead use the rule action override option, with <code>Count</code> action, in your rule group reference statement settings. </p> </note>',
  },
)

export type OverrideAction = Static<typeof OverrideActionSchema>

export const LabelNameSchema = Type.String({
  ref: 'LabelName',
  pattern: '^[0-9A-Za-z_\\-:]+$',
  minLength: 1,
  maxLength: 1024,
})

export type LabelName = Static<typeof LabelNameSchema>

export const LabelSchema = Type.Object(
  { Name: Type.Intersect([LabelNameSchema, Type.Any({ description: 'The label string. ' })]) },
  {
    ref: 'Label',
    description:
      'A single label container. This is used as an element of a label array in multiple contexts, for example, in <code>RuleLabels</code> inside a <a>Rule</a> and in <code>Labels</code> inside a <a>SampledHTTPRequest</a>. ',
  },
)

export type Label = Static<typeof LabelSchema>

export const LabelsSchema = Type.Array(LabelSchema, { ref: 'Labels' })

export type Labels = Static<typeof LabelsSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const MetricNameSchema = Type.String({
  ref: 'MetricName',
  pattern: '^[\\w#:\\.\\-/]+$',
  minLength: 1,
  maxLength: 255,
})

export type MetricName = Static<typeof MetricNameSchema>

export const VisibilityConfigSchema = Type.Object(
  {
    SampledRequestsEnabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A boolean indicating whether WAF should store a sampling of the web requests that match the rules. You can view the sampled requests through the WAF console. ',
      }),
    ]),
    CloudWatchMetricsEnabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A boolean indicating whether the associated resource sends metrics to Amazon CloudWatch. For the list of available metrics, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/monitoring-cloudwatch.html#waf-metrics">WAF Metrics</a> in the <i>WAF Developer Guide</i>.',
      }),
    ]),
    MetricName: Type.Intersect([
      MetricNameSchema,
      Type.Any({
        description:
          "A name of the Amazon CloudWatch metric dimension. The name can contain only the characters: A-Z, a-z, 0-9, - (hyphen), and _ (underscore). The name can be from one to 128 characters long. It can't contain whitespace or metric names that are reserved for WAF, for example <code>All</code> and <code>Default_Action</code>. ",
      }),
    ]),
  },
  {
    ref: 'VisibilityConfig',
    description:
      'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
  },
)

export type VisibilityConfig = Static<typeof VisibilityConfigSchema>

export const TimeWindowSecondSchema = Type.Integer({
  ref: 'TimeWindowSecond',
  minimum: 60,
  maximum: 259200,
})

export type TimeWindowSecond = Static<typeof TimeWindowSecondSchema>

export const ImmunityTimePropertySchema = Type.Object(
  {
    ImmunityTime: Type.Intersect([
      TimeWindowSecondSchema,
      Type.Any({
        description:
          '<p>The amount of time, in seconds, that a <code>CAPTCHA</code> or challenge timestamp is considered valid by WAF. The default setting is 300. </p> <p>For the Challenge action, the minimum setting is 300. </p>',
      }),
    ]),
  },
  {
    ref: 'ImmunityTimeProperty',
    description:
      'Used for CAPTCHA and challenge token settings. Determines how long a <code>CAPTCHA</code> or challenge timestamp remains valid after WAF updates it for a successful <code>CAPTCHA</code> or challenge response. ',
  },
)

export type ImmunityTimeProperty = Static<typeof ImmunityTimePropertySchema>

export const CaptchaConfigSchema = Type.Object(
  {
    ImmunityTimeProperty: Type.Optional(
      Type.Intersect([
        ImmunityTimePropertySchema,
        Type.Any({
          description:
            'Determines how long a <code>CAPTCHA</code> timestamp in the token remains valid after the client successfully solves a <code>CAPTCHA</code> puzzle. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CaptchaConfig',
    description:
      'Specifies how WAF should handle <code>CAPTCHA</code> evaluations. This is available at the web ACL level and in each rule. ',
  },
)

export type CaptchaConfig = Static<typeof CaptchaConfigSchema>

export const ChallengeConfigSchema = Type.Object(
  {
    ImmunityTimeProperty: Type.Optional(
      Type.Intersect([
        ImmunityTimePropertySchema,
        Type.Any({
          description:
            'Determines how long a challenge timestamp in the token remains valid after the client successfully responds to a challenge. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ChallengeConfig',
    description:
      'Specifies how WAF should handle <code>Challenge</code> evaluations. This is available at the web ACL level and in each rule. ',
  },
)

export type ChallengeConfig = Static<typeof ChallengeConfigSchema>

export const RuleSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          "The name of the rule. You can't change the name of a <code>Rule</code> after you create it. ",
      }),
    ]),
    Priority: Type.Intersect([
      RulePrioritySchema,
      Type.Any({
        description:
          "If you define more than one <code>Rule</code> in a <code>WebACL</code>, WAF evaluates each request against the <code>Rules</code> in order based on the value of <code>Priority</code>. WAF processes rules with lower priority first. The priorities don't need to be consecutive, but they must all be different.",
      }),
    ]),
    Statement: Type.Intersect([
      StatementSchema,
      Type.Any({
        description:
          'The WAF processing statement for the rule, for example <a>ByteMatchStatement</a> or <a>SizeConstraintStatement</a>. ',
      }),
    ]),
    Action: Type.Optional(
      Type.Intersect([
        RuleActionSchema,
        Type.Any({
          description:
            '<p>The action that WAF should take on a web request when it matches the rule statement. Settings at the web ACL level can override the rule action setting. </p> <p>This is used only for rules whose statements do not reference a rule group. Rule statements that reference a rule group include <code>RuleGroupReferenceStatement</code> and <code>ManagedRuleGroupStatement</code>. </p> <p>You must specify either this <code>Action</code> setting or the rule <code>OverrideAction</code> setting, but not both:</p> <ul> <li> <p>If the rule statement does not reference a rule group, use this rule action setting and not the rule override action setting. </p> </li> <li> <p>If the rule statement references a rule group, use the override action setting and not this action setting. </p> </li> </ul>',
        }),
      ]),
    ),
    OverrideAction: Type.Optional(
      Type.Intersect([
        OverrideActionSchema,
        Type.Any({
          description:
            '<p>The action to use in the place of the action that results from the rule group evaluation. Set the override action to none to leave the result of the rule group alone. Set it to count to override the result to count only. </p> <p>You can only use this for rule statements that reference a rule group, like <code>RuleGroupReferenceStatement</code> and <code>ManagedRuleGroupStatement</code>. </p> <note> <p>This option is usually set to none. It does not affect how the rules in the rule group are evaluated. If you want the rules in the rule group to only count matches, do not use this and instead use the rule action override option, with <code>Count</code> action, in your rule group reference statement settings. </p> </note>',
        }),
      ]),
    ),
    RuleLabels: Type.Optional(
      Type.Intersect([
        LabelsSchema,
        Type.Any({
          description:
            "<p>Labels to apply to web requests that match the rule match statement. WAF applies fully qualified labels to matching web requests. A fully qualified label is the concatenation of a label namespace and a rule label. The rule's rule group or web ACL defines the label namespace. </p> <p>Rules that run after this rule in the web ACL can match against these labels using a <code>LabelMatchStatement</code>.</p> <p>For each label, provide a case-sensitive string containing optional namespaces and a label name, according to the following guidelines:</p> <ul> <li> <p>Separate each component of the label with a colon. </p> </li> <li> <p>Each namespace or name can have up to 128 characters.</p> </li> <li> <p>You can specify up to 5 namespaces in a label.</p> </li> <li> <p>Don't use the following reserved words in your label specification: <code>aws</code>, <code>waf</code>, <code>managed</code>, <code>rulegroup</code>, <code>webacl</code>, <code>regexpatternset</code>, or <code>ipset</code>.</p> </li> </ul> <p>For example, <code>myLabelName</code> or <code>nameSpace1:nameSpace2:myLabelName</code>. </p>",
        }),
      ]),
    ),
    VisibilityConfig: Type.Intersect([
      VisibilityConfigSchema,
      Type.Any({
        description:
          'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
      }),
    ]),
    CaptchaConfig: Type.Optional(
      Type.Intersect([
        CaptchaConfigSchema,
        Type.Any({
          description:
            "Specifies how WAF should handle <code>CAPTCHA</code> evaluations. If you don't specify this, WAF uses the <code>CAPTCHA</code> configuration that's defined for the web ACL. ",
        }),
      ]),
    ),
    ChallengeConfig: Type.Optional(
      Type.Intersect([
        ChallengeConfigSchema,
        Type.Any({
          description:
            "Specifies how WAF should handle <code>Challenge</code> evaluations. If you don't specify this, WAF uses the challenge configuration that's defined for the web ACL. ",
        }),
      ]),
    ),
  },
  {
    ref: 'Rule',
    description:
      'A single rule, which you can use in a <a>WebACL</a> or <a>RuleGroup</a> to identify web requests that you want to allow, block, or count. Each rule includes one top-level <a>Statement</a> that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
  },
)

export type Rule = Static<typeof RuleSchema>

export const RulesSchema = Type.Array(RuleSchema, { ref: 'Rules' })

export type Rules = Static<typeof RulesSchema>

export const CheckCapacityRequestSchema = Type.Object(
  {
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    Rules: Type.Intersect([
      RulesSchema,
      Type.Any({
        description:
          "An array of <a>Rule</a> that you're configuring to use in a rule group or web ACL. ",
      }),
    ]),
  },
  { ref: 'CheckCapacityRequest' },
)

export type CheckCapacityRequest = Static<typeof CheckCapacityRequestSchema>

export const WAFLimitsExceededExceptionSchema = Type.Any({ ref: 'WAFLimitsExceededException' })

export type WAFLimitsExceededException = Static<typeof WAFLimitsExceededExceptionSchema>

export const WAFInvalidResourceExceptionSchema = Type.Any({ ref: 'WAFInvalidResourceException' })

export type WAFInvalidResourceException = Static<typeof WAFInvalidResourceExceptionSchema>

export const WAFSubscriptionNotFoundExceptionSchema = Type.Any({
  ref: 'WAFSubscriptionNotFoundException',
})

export type WAFSubscriptionNotFoundException = Static<typeof WAFSubscriptionNotFoundExceptionSchema>

export const WAFExpiredManagedRuleGroupVersionExceptionSchema = Type.Any({
  ref: 'WAFExpiredManagedRuleGroupVersionException',
})

export type WAFExpiredManagedRuleGroupVersionException = Static<
  typeof WAFExpiredManagedRuleGroupVersionExceptionSchema
>

export const APIKeySchema = Type.String({
  ref: 'APIKey',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 2048,
})

export type APIKey = Static<typeof APIKeySchema>

export const CreateAPIKeyResponseSchema = Type.Object(
  {
    APIKey: Type.Optional(
      Type.Intersect([
        APIKeySchema,
        Type.Any({
          description:
            '<p>The generated, encrypted API key. You can copy this for use in your JavaScript CAPTCHA integration. </p> <p>For information about how to use this in your CAPTCHA JavaScript integration, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateAPIKeyResponse' },
)

export type CreateAPIKeyResponse = Static<typeof CreateAPIKeyResponseSchema>

export const TokenDomainSchema = Type.String({
  ref: 'TokenDomain',
  pattern: '^[\\w\\.\\-/]+$',
  minLength: 1,
  maxLength: 253,
})

export type TokenDomain = Static<typeof TokenDomainSchema>

export const APIKeyTokenDomainsSchema = Type.Array(TokenDomainSchema, {
  ref: 'APIKeyTokenDomains',
  minItems: 1,
})

export type APIKeyTokenDomains = Static<typeof APIKeyTokenDomainsSchema>

export const CreateAPIKeyRequestSchema = Type.Object(
  {
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    TokenDomains: Type.Intersect([
      APIKeyTokenDomainsSchema,
      Type.Any({
        description: 'The client application domains that you want to use this API key for. ',
      }),
    ]),
  },
  { ref: 'CreateAPIKeyRequest' },
)

export type CreateAPIKeyRequest = Static<typeof CreateAPIKeyRequestSchema>

export const EntityIdSchema = Type.String({
  ref: 'EntityId',
  pattern: '^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$',
  minLength: 1,
  maxLength: 36,
})

export type EntityId = Static<typeof EntityIdSchema>

export const EntityDescriptionSchema = Type.String({
  ref: 'EntityDescription',
  pattern: '^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$',
  minLength: 1,
  maxLength: 256,
})

export type EntityDescription = Static<typeof EntityDescriptionSchema>

export const LockTokenSchema = Type.String({
  ref: 'LockToken',
  pattern: '^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$',
  minLength: 1,
  maxLength: 36,
})

export type LockToken = Static<typeof LockTokenSchema>

export const IPSetSummarySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description:
            'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        EntityDescriptionSchema,
        Type.Any({ description: 'A description of the IP set that helps with identification. ' }),
      ]),
    ),
    LockToken: Type.Optional(
      Type.Intersect([
        LockTokenSchema,
        Type.Any({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
      ]),
    ),
  },
  {
    ref: 'IPSetSummary',
    description:
      'High-level information about an <a>IPSet</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage an <code>IPSet</code>, and the ARN, that you provide to the <a>IPSetReferenceStatement</a> to use the address set in a <a>Rule</a>.',
  },
)

export type IPSetSummary = Static<typeof IPSetSummarySchema>

export const CreateIPSetResponseSchema = Type.Object(
  {
    Summary: Type.Optional(
      Type.Intersect([
        IPSetSummarySchema,
        Type.Any({
          description:
            'High-level information about an <a>IPSet</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage an <code>IPSet</code>, and the ARN, that you provide to the <a>IPSetReferenceStatement</a> to use the address set in a <a>Rule</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateIPSetResponse' },
)

export type CreateIPSetResponse = Static<typeof CreateIPSetResponseSchema>

export const IPAddressVersionSchema = Type.Union([Type.Literal('IPV4'), Type.Literal('IPV6')], {
  ref: 'IPAddressVersion',
})

export type IPAddressVersion = Static<typeof IPAddressVersionSchema>

export const IPAddressSchema = Type.String({
  ref: 'IPAddress',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 50,
})

export type IPAddress = Static<typeof IPAddressSchema>

export const IPAddressesSchema = Type.Array(IPAddressSchema, { ref: 'IPAddresses' })

export type IPAddresses = Static<typeof IPAddressesSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'Part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          'Part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive.',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      '<p>A tag associated with an Amazon Web Services resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing or other management. Typically, the tag key represents a category, such as "environment", and the tag value represents a specific value within that category, such as "test," "development," or "production". Or you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can tag the Amazon Web Services resources that you manage through WAF: web ACLs, rule groups, IP sets, and regex pattern sets. You can\'t manage or view tags through the WAF console. </p>',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 1 })

export type TagList = Static<typeof TagListSchema>

export const CreateIPSetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        EntityDescriptionSchema,
        Type.Any({ description: 'A description of the IP set that helps with identification. ' }),
      ]),
    ),
    IPAddressVersion: Type.Intersect([
      IPAddressVersionSchema,
      Type.Any({
        description:
          'The version of the IP addresses, either <code>IPV4</code> or <code>IPV6</code>. ',
      }),
    ]),
    Addresses: Type.Intersect([
      IPAddressesSchema,
      Type.Any({
        description:
          '<p>Contains an array of strings that specifies zero or more IP addresses or blocks of IP addresses. All addresses must be specified using Classless Inter-Domain Routing (CIDR) notation. WAF supports all IPv4 and IPv6 CIDR ranges except for <code>/0</code>. </p> <p>Example address strings: </p> <ul> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p> <p>Example JSON <code>Addresses</code> specifications: </p> <ul> <li> <p>Empty array: <code>"Addresses": []</code> </p> </li> <li> <p>Array with one address: <code>"Addresses": ["192.0.2.44/32"]</code> </p> </li> <li> <p>Array with three addresses: <code>"Addresses": ["192.0.2.44/32", "192.0.2.0/24", "192.0.0.0/16"]</code> </p> </li> <li> <p>INVALID specification: <code>"Addresses": [""]</code> INVALID </p> </li> </ul>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'An array of key:value pairs to associate with the resource.' }),
      ]),
    ),
  },
  { ref: 'CreateIPSetRequest' },
)

export type CreateIPSetRequest = Static<typeof CreateIPSetRequestSchema>

export const WAFDuplicateItemExceptionSchema = Type.Any({ ref: 'WAFDuplicateItemException' })

export type WAFDuplicateItemException = Static<typeof WAFDuplicateItemExceptionSchema>

export const WAFOptimisticLockExceptionSchema = Type.Any({ ref: 'WAFOptimisticLockException' })

export type WAFOptimisticLockException = Static<typeof WAFOptimisticLockExceptionSchema>

export const WAFTagOperationExceptionSchema = Type.Any({ ref: 'WAFTagOperationException' })

export type WAFTagOperationException = Static<typeof WAFTagOperationExceptionSchema>

export const WAFTagOperationInternalErrorExceptionSchema = Type.Any({
  ref: 'WAFTagOperationInternalErrorException',
})

export type WAFTagOperationInternalErrorException = Static<
  typeof WAFTagOperationInternalErrorExceptionSchema
>

export const RegexPatternSetSummarySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description:
            'The name of the data type instance. You cannot change the name after you create the instance.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        EntityDescriptionSchema,
        Type.Any({ description: 'A description of the set that helps with identification. ' }),
      ]),
    ),
    LockToken: Type.Optional(
      Type.Intersect([
        LockTokenSchema,
        Type.Any({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
      ]),
    ),
  },
  {
    ref: 'RegexPatternSetSummary',
    description:
      'High-level information about a <a>RegexPatternSet</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>RegexPatternSet</code>, and the ARN, that you provide to the <a>RegexPatternSetReferenceStatement</a> to use the pattern set in a <a>Rule</a>.',
  },
)

export type RegexPatternSetSummary = Static<typeof RegexPatternSetSummarySchema>

export const CreateRegexPatternSetResponseSchema = Type.Object(
  {
    Summary: Type.Optional(
      Type.Intersect([
        RegexPatternSetSummarySchema,
        Type.Any({
          description:
            'High-level information about a <a>RegexPatternSet</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>RegexPatternSet</code>, and the ARN, that you provide to the <a>RegexPatternSetReferenceStatement</a> to use the pattern set in a <a>Rule</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateRegexPatternSetResponse' },
)

export type CreateRegexPatternSetResponse = Static<typeof CreateRegexPatternSetResponseSchema>

export const RegexSchema = Type.Object(
  {
    RegexString: Type.Optional(
      Type.Intersect([
        RegexPatternStringSchema,
        Type.Any({ description: 'The string representing the regular expression.' }),
      ]),
    ),
  },
  {
    ref: 'Regex',
    description: 'A single regular expression. This is used in a <a>RegexPatternSet</a>.',
  },
)

export type Regex = Static<typeof RegexSchema>

export const RegularExpressionListSchema = Type.Array(RegexSchema, { ref: 'RegularExpressionList' })

export type RegularExpressionList = Static<typeof RegularExpressionListSchema>

export const CreateRegexPatternSetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description: 'The name of the set. You cannot change the name after you create the set.',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        EntityDescriptionSchema,
        Type.Any({ description: 'A description of the set that helps with identification. ' }),
      ]),
    ),
    RegularExpressionList: Type.Intersect([
      RegularExpressionListSchema,
      Type.Any({ description: 'Array of regular expression strings. ' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'An array of key:value pairs to associate with the resource.' }),
      ]),
    ),
  },
  { ref: 'CreateRegexPatternSetRequest' },
)

export type CreateRegexPatternSetRequest = Static<typeof CreateRegexPatternSetRequestSchema>

export const RuleGroupSummarySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description:
            'The name of the data type instance. You cannot change the name after you create the instance.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'A unique identifier for the rule group. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        EntityDescriptionSchema,
        Type.Any({
          description: 'A description of the rule group that helps with identification. ',
        }),
      ]),
    ),
    LockToken: Type.Optional(
      Type.Intersect([
        LockTokenSchema,
        Type.Any({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
      ]),
    ),
  },
  {
    ref: 'RuleGroupSummary',
    description:
      'High-level information about a <a>RuleGroup</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>RuleGroup</code>, and the ARN, that you provide to the <a>RuleGroupReferenceStatement</a> to use the rule group in a <a>Rule</a>.',
  },
)

export type RuleGroupSummary = Static<typeof RuleGroupSummarySchema>

export const CreateRuleGroupResponseSchema = Type.Object(
  {
    Summary: Type.Optional(
      Type.Intersect([
        RuleGroupSummarySchema,
        Type.Any({
          description:
            'High-level information about a <a>RuleGroup</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>RuleGroup</code>, and the ARN, that you provide to the <a>RuleGroupReferenceStatement</a> to use the rule group in a <a>Rule</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateRuleGroupResponse' },
)

export type CreateRuleGroupResponse = Static<typeof CreateRuleGroupResponseSchema>

export const CapacityUnitSchema = Type.Integer({ ref: 'CapacityUnit', minimum: 1 })

export type CapacityUnit = Static<typeof CapacityUnitSchema>

export const ResponseContentTypeSchema = Type.Union(
  [Type.Literal('TEXT_PLAIN'), Type.Literal('TEXT_HTML'), Type.Literal('APPLICATION_JSON')],
  { ref: 'ResponseContentType' },
)

export type ResponseContentType = Static<typeof ResponseContentTypeSchema>

export const ResponseContentSchema = Type.String({
  ref: 'ResponseContent',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 10240,
})

export type ResponseContent = Static<typeof ResponseContentSchema>

export const CustomResponseBodySchema = Type.Object(
  {
    ContentType: Type.Intersect([
      ResponseContentTypeSchema,
      Type.Any({
        description:
          'The type of content in the payload that you are defining in the <code>Content</code> string.',
      }),
    ]),
    Content: Type.Intersect([
      ResponseContentSchema,
      Type.Any({
        description:
          '<p>The payload of the custom response. </p> <p>You can use JSON escape strings in JSON content. To do this, you must specify JSON content in the <code>ContentType</code> setting. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
      }),
    ]),
  },
  {
    ref: 'CustomResponseBody',
    description:
      'The response body to use in a custom response to a web request. This is referenced by key from <a>CustomResponse</a> <code>CustomResponseBodyKey</code>.',
  },
)

export type CustomResponseBody = Static<typeof CustomResponseBodySchema>

export const CustomResponseBodiesSchema = Type.Record(Type.String(), CustomResponseBodySchema, {
  ref: 'CustomResponseBodies',
  minProperties: 1,
})

export type CustomResponseBodies = Static<typeof CustomResponseBodiesSchema>

export const CreateRuleGroupRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'The name of the rule group. You cannot change the name of a rule group after you create it.',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    Capacity: Type.Intersect([
      CapacityUnitSchema,
      Type.Any({
        description:
          '<p>The web ACL capacity units (WCUs) required for this rule group.</p> <p>When you create your own rule group, you define this, and you cannot change it after creation. When you add or modify the rules in a rule group, WAF enforces this limit. You can check the capacity for a set of rules using <a>CheckCapacity</a>.</p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        EntityDescriptionSchema,
        Type.Any({
          description: 'A description of the rule group that helps with identification. ',
        }),
      ]),
    ),
    Rules: Type.Optional(
      Type.Intersect([
        RulesSchema,
        Type.Any({
          description:
            'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
        }),
      ]),
    ),
    VisibilityConfig: Type.Intersect([
      VisibilityConfigSchema,
      Type.Any({
        description:
          'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'An array of key:value pairs to associate with the resource.' }),
      ]),
    ),
    CustomResponseBodies: Type.Optional(
      Type.Intersect([
        CustomResponseBodiesSchema,
        Type.Any({
          description:
            '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the rule group, and then use them in the rules that you define in the rule group. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateRuleGroupRequest' },
)

export type CreateRuleGroupRequest = Static<typeof CreateRuleGroupRequestSchema>

export const WebACLSummarySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description:
            'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'The unique identifier for the web ACL. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        EntityDescriptionSchema,
        Type.Any({ description: 'A description of the web ACL that helps with identification. ' }),
      ]),
    ),
    LockToken: Type.Optional(
      Type.Intersect([
        LockTokenSchema,
        Type.Any({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
      ]),
    ),
  },
  {
    ref: 'WebACLSummary',
    description:
      'High-level information about a <a>WebACL</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>WebACL</code>, and the ARN, that you provide to operations like <a>AssociateWebACL</a>.',
  },
)

export type WebACLSummary = Static<typeof WebACLSummarySchema>

export const CreateWebACLResponseSchema = Type.Object(
  {
    Summary: Type.Optional(
      Type.Intersect([
        WebACLSummarySchema,
        Type.Any({
          description:
            'High-level information about a <a>WebACL</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>WebACL</code>, and the ARN, that you provide to operations like <a>AssociateWebACL</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateWebACLResponse' },
)

export type CreateWebACLResponse = Static<typeof CreateWebACLResponseSchema>

export const DefaultActionSchema = Type.Object(
  {
    Block: Type.Optional(
      Type.Intersect([
        BlockActionSchema,
        Type.Any({ description: 'Specifies that WAF should block requests by default. ' }),
      ]),
    ),
    Allow: Type.Optional(
      Type.Intersect([
        AllowActionSchema,
        Type.Any({ description: 'Specifies that WAF should allow requests by default.' }),
      ]),
    ),
  },
  {
    ref: 'DefaultAction',
    description:
      "In a <a>WebACL</a>, this is the action that you want WAF to perform when a web request doesn't match any of the rules in the <code>WebACL</code>. The default action must be a terminating action.",
  },
)

export type DefaultAction = Static<typeof DefaultActionSchema>

export const TokenDomainsSchema = Type.Array(TokenDomainSchema, { ref: 'TokenDomains' })

export type TokenDomains = Static<typeof TokenDomainsSchema>

export const SizeInspectionLimitSchema = Type.Union(
  [Type.Literal('KB_16'), Type.Literal('KB_32'), Type.Literal('KB_48'), Type.Literal('KB_64')],
  { ref: 'SizeInspectionLimit' },
)

export type SizeInspectionLimit = Static<typeof SizeInspectionLimitSchema>

export const RequestBodyAssociatedResourceTypeConfigSchema = Type.Object(
  {
    DefaultSizeInspectionLimit: Type.Intersect([
      SizeInspectionLimitSchema,
      Type.Any({
        description:
          '<p>Specifies the maximum size of the web request body component that an associated CloudFront distribution should send to WAF for inspection. This applies to statements in the web ACL that inspect the body or JSON body. </p> <p>Default: <code>16 KB (16,384 kilobytes)</code> </p>',
      }),
    ]),
  },
  {
    ref: 'RequestBodyAssociatedResourceTypeConfig',
    description:
      '<p>Customizes the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default size is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note> <p>This is used in the <code>AssociationConfig</code> of the web ACL. </p>',
  },
)

export type RequestBodyAssociatedResourceTypeConfig = Static<
  typeof RequestBodyAssociatedResourceTypeConfigSchema
>

export const RequestBodySchema = Type.Record(
  Type.String(),
  RequestBodyAssociatedResourceTypeConfigSchema,
  { ref: 'RequestBody' },
)

export type RequestBody = Static<typeof RequestBodySchema>

export const AssociationConfigSchema = Type.Object(
  {
    RequestBody: Type.Optional(
      Type.Intersect([
        RequestBodySchema,
        Type.Any({
          description:
            '<p>Customizes the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default size is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'AssociationConfig',
    description:
      '<p>Specifies custom configurations for the associations between the web ACL and protected resources. </p> <p>Use this to customize the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
  },
)

export type AssociationConfig = Static<typeof AssociationConfigSchema>

export const CreateWebACLRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    DefaultAction: Type.Intersect([
      DefaultActionSchema,
      Type.Any({
        description:
          'The action to perform if none of the <code>Rules</code> contained in the <code>WebACL</code> match. ',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        EntityDescriptionSchema,
        Type.Any({ description: 'A description of the web ACL that helps with identification. ' }),
      ]),
    ),
    Rules: Type.Optional(
      Type.Intersect([
        RulesSchema,
        Type.Any({
          description:
            'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
        }),
      ]),
    ),
    VisibilityConfig: Type.Intersect([
      VisibilityConfigSchema,
      Type.Any({
        description:
          'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'An array of key:value pairs to associate with the resource.' }),
      ]),
    ),
    CustomResponseBodies: Type.Optional(
      Type.Intersect([
        CustomResponseBodiesSchema,
        Type.Any({
          description:
            '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the web ACL, and then use them in the rules and default actions that you define in the web ACL. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
      ]),
    ),
    CaptchaConfig: Type.Optional(
      Type.Intersect([
        CaptchaConfigSchema,
        Type.Any({
          description:
            "Specifies how WAF should handle <code>CAPTCHA</code> evaluations for rules that don't have their own <code>CaptchaConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>CaptchaConfig</code>. ",
        }),
      ]),
    ),
    ChallengeConfig: Type.Optional(
      Type.Intersect([
        ChallengeConfigSchema,
        Type.Any({
          description:
            "Specifies how WAF should handle challenge evaluations for rules that don't have their own <code>ChallengeConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>ChallengeConfig</code>. ",
        }),
      ]),
    ),
    TokenDomains: Type.Optional(
      Type.Intersect([
        TokenDomainsSchema,
        Type.Any({
          description:
            '<p>Specifies the domains that WAF should accept in a web request token. This enables the use of tokens across multiple protected websites. When WAF provides a token, it uses the domain of the Amazon Web Services resource that the web ACL is protecting. If you don\'t specify a list of token domains, WAF accepts tokens only for the domain of the protected resource. With a token domain list, WAF accepts the resource\'s host domain plus all domains in the token domain list, including their prefixed subdomains.</p> <p>Example JSON: <code>"TokenDomains": { "mywebsite.com", "myotherwebsite.com" }</code> </p> <p>Public suffixes aren\'t allowed. For example, you can\'t use <code>usa.gov</code> or <code>co.uk</code> as token domains.</p>',
        }),
      ]),
    ),
    AssociationConfig: Type.Optional(
      Type.Intersect([
        AssociationConfigSchema,
        Type.Any({
          description:
            '<p>Specifies custom configurations for the associations between the web ACL and protected resources. </p> <p>Use this to customize the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreateWebACLRequest' },
)

export type CreateWebACLRequest = Static<typeof CreateWebACLRequestSchema>

export const WAFConfigurationWarningExceptionSchema = Type.Any({
  ref: 'WAFConfigurationWarningException',
})

export type WAFConfigurationWarningException = Static<typeof WAFConfigurationWarningExceptionSchema>

export const DeleteFirewallManagerRuleGroupsResponseSchema = Type.Object(
  {
    NextWebACLLockToken: Type.Optional(
      Type.Intersect([
        LockTokenSchema,
        Type.Any({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
      ]),
    ),
  },
  { ref: 'DeleteFirewallManagerRuleGroupsResponse' },
)

export type DeleteFirewallManagerRuleGroupsResponse = Static<
  typeof DeleteFirewallManagerRuleGroupsResponseSchema
>

export const DeleteFirewallManagerRuleGroupsRequestSchema = Type.Object(
  {
    WebACLArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the web ACL.' }),
    ]),
    WebACLLockToken: Type.Intersect([
      LockTokenSchema,
      Type.Any({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
    ]),
  },
  { ref: 'DeleteFirewallManagerRuleGroupsRequest' },
)

export type DeleteFirewallManagerRuleGroupsRequest = Static<
  typeof DeleteFirewallManagerRuleGroupsRequestSchema
>

export const DeleteIPSetResponseSchema = Type.Object({}, { ref: 'DeleteIPSetResponse' })

export type DeleteIPSetResponse = Static<typeof DeleteIPSetResponseSchema>

export const DeleteIPSetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    Id: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
    ]),
    LockToken: Type.Intersect([
      LockTokenSchema,
      Type.Any({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
    ]),
  },
  { ref: 'DeleteIPSetRequest' },
)

export type DeleteIPSetRequest = Static<typeof DeleteIPSetRequestSchema>

export const WAFAssociatedItemExceptionSchema = Type.Any({ ref: 'WAFAssociatedItemException' })

export type WAFAssociatedItemException = Static<typeof WAFAssociatedItemExceptionSchema>

export const DeleteLoggingConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteLoggingConfigurationResponse' },
)

export type DeleteLoggingConfigurationResponse = Static<
  typeof DeleteLoggingConfigurationResponseSchema
>

export const DeleteLoggingConfigurationRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the web ACL from which you want to delete the <a>LoggingConfiguration</a>.',
      }),
    ]),
  },
  { ref: 'DeleteLoggingConfigurationRequest' },
)

export type DeleteLoggingConfigurationRequest = Static<
  typeof DeleteLoggingConfigurationRequestSchema
>

export const DeletePermissionPolicyResponseSchema = Type.Object(
  {},
  { ref: 'DeletePermissionPolicyResponse' },
)

export type DeletePermissionPolicyResponse = Static<typeof DeletePermissionPolicyResponseSchema>

export const DeletePermissionPolicyRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the rule group from which you want to delete the policy.</p> <p>You must be the owner of the rule group to perform this operation.</p>',
      }),
    ]),
  },
  { ref: 'DeletePermissionPolicyRequest' },
)

export type DeletePermissionPolicyRequest = Static<typeof DeletePermissionPolicyRequestSchema>

export const DeleteRegexPatternSetResponseSchema = Type.Object(
  {},
  { ref: 'DeleteRegexPatternSetResponse' },
)

export type DeleteRegexPatternSetResponse = Static<typeof DeleteRegexPatternSetResponseSchema>

export const DeleteRegexPatternSetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description: 'The name of the set. You cannot change the name after you create the set.',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    Id: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
    ]),
    LockToken: Type.Intersect([
      LockTokenSchema,
      Type.Any({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
    ]),
  },
  { ref: 'DeleteRegexPatternSetRequest' },
)

export type DeleteRegexPatternSetRequest = Static<typeof DeleteRegexPatternSetRequestSchema>

export const DeleteRuleGroupResponseSchema = Type.Object({}, { ref: 'DeleteRuleGroupResponse' })

export type DeleteRuleGroupResponse = Static<typeof DeleteRuleGroupResponseSchema>

export const DeleteRuleGroupRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'The name of the rule group. You cannot change the name of a rule group after you create it.',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    Id: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'A unique identifier for the rule group. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
    ]),
    LockToken: Type.Intersect([
      LockTokenSchema,
      Type.Any({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
    ]),
  },
  { ref: 'DeleteRuleGroupRequest' },
)

export type DeleteRuleGroupRequest = Static<typeof DeleteRuleGroupRequestSchema>

export const DeleteWebACLResponseSchema = Type.Object({}, { ref: 'DeleteWebACLResponse' })

export type DeleteWebACLResponse = Static<typeof DeleteWebACLResponseSchema>

export const DeleteWebACLRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    Id: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'The unique identifier for the web ACL. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
    ]),
    LockToken: Type.Intersect([
      LockTokenSchema,
      Type.Any({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
    ]),
  },
  { ref: 'DeleteWebACLRequest' },
)

export type DeleteWebACLRequest = Static<typeof DeleteWebACLRequestSchema>

export const RuleSummarySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([EntityNameSchema, Type.Any({ description: 'The name of the rule. ' })]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        RuleActionSchema,
        Type.Any({
          description:
            "The action that WAF should take on a web request when it matches a rule's statement. Settings at the web ACL level can override the rule action setting. ",
        }),
      ]),
    ),
  },
  {
    ref: 'RuleSummary',
    description:
      'High-level information about a <a>Rule</a>, returned by operations like <a>DescribeManagedRuleGroup</a>. This provides information like the ID, that you can use to retrieve and manage a <code>RuleGroup</code>, and the ARN, that you provide to the <a>RuleGroupReferenceStatement</a> to use the rule group in a <a>Rule</a>.',
  },
)

export type RuleSummary = Static<typeof RuleSummarySchema>

export const RuleSummariesSchema = Type.Array(RuleSummarySchema, { ref: 'RuleSummaries' })

export type RuleSummaries = Static<typeof RuleSummariesSchema>

export const LabelSummarySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        LabelNameSchema,
        Type.Any({ description: 'An individual label specification.' }),
      ]),
    ),
  },
  {
    ref: 'LabelSummary',
    description:
      '<p>List of labels used by one or more of the rules of a <a>RuleGroup</a>. This summary object is used for the following rule group lists: </p> <ul> <li> <p> <code>AvailableLabels</code> - Labels that rules add to matching requests. These labels are defined in the <code>RuleLabels</code> for a <a>Rule</a>. </p> </li> <li> <p> <code>ConsumedLabels</code> - Labels that rules match against. These labels are defined in a <code>LabelMatchStatement</code> specification, in the <a>Statement</a> definition of a rule. </p> </li> </ul>',
  },
)

export type LabelSummary = Static<typeof LabelSummarySchema>

export const LabelSummariesSchema = Type.Array(LabelSummarySchema, { ref: 'LabelSummaries' })

export type LabelSummaries = Static<typeof LabelSummariesSchema>

export const DescribeManagedRuleGroupResponseSchema = Type.Object(
  {
    VersionName: Type.Optional(
      Type.Intersect([
        VersionKeyStringSchema,
        Type.Any({ description: "The managed rule group's version. " }),
      ]),
    ),
    SnsTopicArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            'The Amazon resource name (ARN) of the Amazon Simple Notification Service SNS topic that\'s used to record changes to the managed rule group. You can subscribe to the SNS topic to receive notifications when the managed rule group is modified, such as for new versions and for version expiration. For more information, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/welcome.html">Amazon Simple Notification Service Developer Guide</a>.',
        }),
      ]),
    ),
    Capacity: Type.Optional(
      Type.Intersect([
        CapacityUnitSchema,
        Type.Any({
          description:
            '<p>The web ACL capacity units (WCUs) required for this rule group.</p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
      ]),
    ),
    Rules: Type.Optional(Type.Intersect([RuleSummariesSchema, Type.Any({ description: '<p/>' })])),
    LabelNamespace: Type.Optional(
      Type.Intersect([
        LabelNameSchema,
        Type.Any({
          description:
            '<p>The label namespace prefix for this rule group. All labels added by rules in this rule group have this prefix. </p> <ul> <li> <p>The syntax for the label namespace prefix for a managed rule group is the following: </p> <p> <code>awswaf:managed:&lt;vendor&gt;:&lt;rule group name&gt;</code>:</p> </li> <li> <p>When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon: </p> <p> <code>&lt;label namespace&gt;:&lt;label from rule&gt;</code> </p> </li> </ul>',
        }),
      ]),
    ),
    AvailableLabels: Type.Optional(
      Type.Intersect([
        LabelSummariesSchema,
        Type.Any({
          description:
            'The labels that one or more rules in this rule group add to matching web requests. These labels are defined in the <code>RuleLabels</code> for a <a>Rule</a>.',
        }),
      ]),
    ),
    ConsumedLabels: Type.Optional(
      Type.Intersect([
        LabelSummariesSchema,
        Type.Any({
          description:
            'The labels that one or more rules in this rule group match against in label match statements. These labels are defined in a <code>LabelMatchStatement</code> specification, in the <a>Statement</a> definition of a rule. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeManagedRuleGroupResponse' },
)

export type DescribeManagedRuleGroupResponse = Static<typeof DescribeManagedRuleGroupResponseSchema>

export const DescribeManagedRuleGroupRequestSchema = Type.Object(
  {
    VendorName: Type.Intersect([
      VendorNameSchema,
      Type.Any({
        description:
          'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
      }),
    ]),
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    VersionName: Type.Optional(
      Type.Intersect([
        VersionKeyStringSchema,
        Type.Any({
          description:
            "The version of the rule group. You can only use a version that is not scheduled for expiration. If you don't provide this, WAF uses the vendor's default version. ",
        }),
      ]),
    ),
  },
  { ref: 'DescribeManagedRuleGroupRequest' },
)

export type DescribeManagedRuleGroupRequest = Static<typeof DescribeManagedRuleGroupRequestSchema>

export const DisassociateWebACLResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateWebACLResponse' },
)

export type DisassociateWebACLResponse = Static<typeof DisassociateWebACLResponseSchema>

export const DisassociateWebACLRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the resource to disassociate from the web ACL. </p> <p>The ARN must be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:<i>partition</i>:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Amazon API Gateway REST API: <code>arn:<i>partition</i>:apigateway:<i>region</i>::/restapis/<i>api-id</i>/stages/<i>stage-name</i> </code> </p> </li> <li> <p>For an AppSync GraphQL API: <code>arn:<i>partition</i>:appsync:<i>region</i>:<i>account-id</i>:apis/<i>GraphQLApiId</i> </code> </p> </li> <li> <p>For an Amazon Cognito user pool: <code>arn:<i>partition</i>:cognito-idp:<i>region</i>:<i>account-id</i>:userpool/<i>user-pool-id</i> </code> </p> </li> <li> <p>For an App Runner service: <code>arn:<i>partition</i>:apprunner:<i>region</i>:<i>account-id</i>:service/<i>apprunner-service-name</i>/<i>apprunner-service-id</i> </code> </p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'DisassociateWebACLRequest' },
)

export type DisassociateWebACLRequest = Static<typeof DisassociateWebACLRequestSchema>

export const DownloadUrlSchema = Type.String({ ref: 'DownloadUrl' })

export type DownloadUrl = Static<typeof DownloadUrlSchema>

export const GenerateMobileSdkReleaseUrlResponseSchema = Type.Object(
  {
    Url: Type.Optional(
      Type.Intersect([
        DownloadUrlSchema,
        Type.Any({ description: 'The presigned download URL for the specified SDK release.' }),
      ]),
    ),
  },
  { ref: 'GenerateMobileSdkReleaseUrlResponse' },
)

export type GenerateMobileSdkReleaseUrlResponse = Static<
  typeof GenerateMobileSdkReleaseUrlResponseSchema
>

export const PlatformSchema = Type.Union([Type.Literal('IOS'), Type.Literal('ANDROID')], {
  ref: 'Platform',
})

export type Platform = Static<typeof PlatformSchema>

export const GenerateMobileSdkReleaseUrlRequestSchema = Type.Object(
  {
    Platform: Type.Intersect([PlatformSchema, Type.Any({ description: 'The device platform.' })]),
    ReleaseVersion: Type.Intersect([
      VersionKeyStringSchema,
      Type.Any({
        description:
          'The release version. For the latest available version, specify <code>LATEST</code>.',
      }),
    ]),
  },
  { ref: 'GenerateMobileSdkReleaseUrlRequest' },
)

export type GenerateMobileSdkReleaseUrlRequest = Static<
  typeof GenerateMobileSdkReleaseUrlRequestSchema
>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const GetDecryptedAPIKeyResponseSchema = Type.Object(
  {
    TokenDomains: Type.Optional(
      Type.Intersect([
        TokenDomainsSchema,
        Type.Any({ description: 'The token domains that are defined in this API key. ' }),
      ]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the key was created. ' }),
      ]),
    ),
  },
  { ref: 'GetDecryptedAPIKeyResponse' },
)

export type GetDecryptedAPIKeyResponse = Static<typeof GetDecryptedAPIKeyResponseSchema>

export const GetDecryptedAPIKeyRequestSchema = Type.Object(
  {
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    APIKey: Type.Intersect([APIKeySchema, Type.Any({ description: 'The encrypted API key. ' })]),
  },
  { ref: 'GetDecryptedAPIKeyRequest' },
)

export type GetDecryptedAPIKeyRequest = Static<typeof GetDecryptedAPIKeyRequestSchema>

export const IPSetSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
      }),
    ]),
    Id: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
    ]),
    ARN: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        EntityDescriptionSchema,
        Type.Any({ description: 'A description of the IP set that helps with identification. ' }),
      ]),
    ),
    IPAddressVersion: Type.Intersect([
      IPAddressVersionSchema,
      Type.Any({
        description:
          'The version of the IP addresses, either <code>IPV4</code> or <code>IPV6</code>. ',
      }),
    ]),
    Addresses: Type.Intersect([
      IPAddressesSchema,
      Type.Any({
        description:
          '<p>Contains an array of strings that specifies zero or more IP addresses or blocks of IP addresses. All addresses must be specified using Classless Inter-Domain Routing (CIDR) notation. WAF supports all IPv4 and IPv6 CIDR ranges except for <code>/0</code>. </p> <p>Example address strings: </p> <ul> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p> <p>Example JSON <code>Addresses</code> specifications: </p> <ul> <li> <p>Empty array: <code>"Addresses": []</code> </p> </li> <li> <p>Array with one address: <code>"Addresses": ["192.0.2.44/32"]</code> </p> </li> <li> <p>Array with three addresses: <code>"Addresses": ["192.0.2.44/32", "192.0.2.0/24", "192.0.0.0/16"]</code> </p> </li> <li> <p>INVALID specification: <code>"Addresses": [""]</code> INVALID </p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'IPSet',
    description:
      '<p>Contains zero or more IP addresses or blocks of IP addresses specified in Classless Inter-Domain Routing (CIDR) notation. WAF supports all IPv4 and IPv6 CIDR ranges except for /0. For information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>. </p> <p>WAF assigns an ARN to each <code>IPSet</code> that you create. To use an IP set in a rule, you provide the ARN to the <a>Rule</a> statement <a>IPSetReferenceStatement</a>. </p>',
  },
)

export type IPSet = Static<typeof IPSetSchema>

export const GetIPSetResponseSchema = Type.Object(
  {
    IPSet: Type.Optional(Type.Intersect([IPSetSchema, Type.Any({ description: '<p/>' })])),
    LockToken: Type.Optional(
      Type.Intersect([
        LockTokenSchema,
        Type.Any({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
      ]),
    ),
  },
  { ref: 'GetIPSetResponse' },
)

export type GetIPSetResponse = Static<typeof GetIPSetResponseSchema>

export const GetIPSetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    Id: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
    ]),
  },
  { ref: 'GetIPSetRequest' },
)

export type GetIPSetRequest = Static<typeof GetIPSetRequestSchema>

export const LogDestinationConfigsSchema = Type.Array(ResourceArnSchema, {
  ref: 'LogDestinationConfigs',
  minItems: 1,
  maxItems: 100,
})

export type LogDestinationConfigs = Static<typeof LogDestinationConfigsSchema>

export const RedactedFieldsSchema = Type.Array(FieldToMatchSchema, {
  ref: 'RedactedFields',
  maxItems: 100,
})

export type RedactedFields = Static<typeof RedactedFieldsSchema>

export const FilterBehaviorSchema = Type.Union([Type.Literal('KEEP'), Type.Literal('DROP')], {
  ref: 'FilterBehavior',
})

export type FilterBehavior = Static<typeof FilterBehaviorSchema>

export const FilterRequirementSchema = Type.Union(
  [Type.Literal('MEETS_ALL'), Type.Literal('MEETS_ANY')],
  { ref: 'FilterRequirement' },
)

export type FilterRequirement = Static<typeof FilterRequirementSchema>

export const ActionValueSchema = Type.Union(
  [
    Type.Literal('ALLOW'),
    Type.Literal('BLOCK'),
    Type.Literal('COUNT'),
    Type.Literal('CAPTCHA'),
    Type.Literal('CHALLENGE'),
    Type.Literal('EXCLUDED_AS_COUNT'),
  ],
  { ref: 'ActionValue' },
)

export type ActionValue = Static<typeof ActionValueSchema>

export const ActionConditionSchema = Type.Object(
  {
    Action: Type.Intersect([
      ActionValueSchema,
      Type.Any({
        description:
          "<p>The action setting that a log record must contain in order to meet the condition. This is the action that WAF applied to the web request. </p> <p>For rule groups, this is either the configured rule action setting, or if you've applied a rule action override to the rule, it's the override action. The value <code>EXCLUDED_AS_COUNT</code> matches on excluded rules and also on rules that have a rule action override of Count. </p>",
      }),
    ]),
  },
  {
    ref: 'ActionCondition',
    description: 'A single action condition for a <a>Condition</a> in a logging filter.',
  },
)

export type ActionCondition = Static<typeof ActionConditionSchema>

export const LabelNameConditionSchema = Type.Object(
  {
    LabelName: Type.Intersect([
      LabelNameSchema,
      Type.Any({
        description:
          'The label name that a log record must contain in order to meet the condition. This must be a fully qualified label name. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. ',
      }),
    ]),
  },
  {
    ref: 'LabelNameCondition',
    description: 'A single label name condition for a <a>Condition</a> in a logging filter.',
  },
)

export type LabelNameCondition = Static<typeof LabelNameConditionSchema>

export const ConditionSchema = Type.Object(
  {
    ActionCondition: Type.Optional(
      Type.Intersect([
        ActionConditionSchema,
        Type.Any({
          description:
            'A single action condition. This is the action setting that a log record must contain in order to meet the condition.',
        }),
      ]),
    ),
    LabelNameCondition: Type.Optional(
      Type.Intersect([
        LabelNameConditionSchema,
        Type.Any({
          description:
            'A single label name condition. This is the fully qualified label name that a log record must contain in order to meet the condition. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. ',
        }),
      ]),
    ),
  },
  { ref: 'Condition', description: 'A single match condition for a <a>Filter</a>.' },
)

export type Condition = Static<typeof ConditionSchema>

export const ConditionsSchema = Type.Array(ConditionSchema, { ref: 'Conditions', minItems: 1 })

export type Conditions = Static<typeof ConditionsSchema>

export const FilterSchema = Type.Object(
  {
    Behavior: Type.Intersect([
      FilterBehaviorSchema,
      Type.Any({
        description: "How to handle logs that satisfy the filter's conditions and requirement. ",
      }),
    ]),
    Requirement: Type.Intersect([
      FilterRequirementSchema,
      Type.Any({
        description:
          'Logic to apply to the filtering conditions. You can specify that, in order to satisfy the filter, a log must match all conditions or must match at least one condition.',
      }),
    ]),
    Conditions: Type.Intersect([
      ConditionsSchema,
      Type.Any({ description: 'Match conditions for the filter.' }),
    ]),
  },
  { ref: 'Filter', description: 'A single logging filter, used in <a>LoggingFilter</a>. ' },
)

export type Filter = Static<typeof FilterSchema>

export const FiltersSchema = Type.Array(FilterSchema, { ref: 'Filters', minItems: 1 })

export type Filters = Static<typeof FiltersSchema>

export const LoggingFilterSchema = Type.Object(
  {
    Filters: Type.Intersect([
      FiltersSchema,
      Type.Any({ description: 'The filters that you want to apply to the logs. ' }),
    ]),
    DefaultBehavior: Type.Intersect([
      FilterBehaviorSchema,
      Type.Any({
        description:
          "Default handling for logs that don't match any of the specified filtering conditions. ",
      }),
    ]),
  },
  {
    ref: 'LoggingFilter',
    description:
      "<p>Filtering that specifies which web requests are kept in the logs and which are dropped, defined for a web ACL's <a>LoggingConfiguration</a>. </p> <p>You can filter on the rule action and on the web request labels that were applied by matching rules during web ACL evaluation. </p>",
  },
)

export type LoggingFilter = Static<typeof LoggingFilterSchema>

export const LoggingConfigurationSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the web ACL that you want to associate with <code>LogDestinationConfigs</code>.',
      }),
    ]),
    LogDestinationConfigs: Type.Intersect([
      LogDestinationConfigsSchema,
      Type.Any({
        description:
          '<p>The logging destination configuration that you want to associate with the web ACL.</p> <note> <p>You can associate one logging destination to a web ACL.</p> </note>',
      }),
    ]),
    RedactedFields: Type.Optional(
      Type.Intersect([
        RedactedFieldsSchema,
        Type.Any({
          description:
            '<p>The parts of the request that you want to keep out of the logs. For example, if you redact the <code>SingleHeader</code> field, the <code>HEADER</code> field in the logs will be <code>REDACTED</code>. </p> <note> <p>You can specify only the following fields for redaction: <code>UriPath</code>, <code>QueryString</code>, <code>SingleHeader</code>, <code>Method</code>, and <code>JsonBody</code>.</p> </note>',
        }),
      ]),
    ),
    ManagedByFirewallManager: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the logging configuration was created by Firewall Manager, as part of an WAF policy configuration. If true, only Firewall Manager can modify or delete the configuration. ',
        }),
      ]),
    ),
    LoggingFilter: Type.Optional(
      Type.Intersect([
        LoggingFilterSchema,
        Type.Any({
          description:
            'Filtering that specifies which web requests are kept in the logs and which are dropped. You can filter on the rule action and on the web request labels that were applied by matching rules during web ACL evaluation. ',
        }),
      ]),
    ),
  },
  {
    ref: 'LoggingConfiguration',
    description:
      '<p>Defines an association between logging destinations and a web ACL resource, for logging from WAF. As part of the association, you can specify parts of the standard logging fields to keep out of the logs and you can specify filters so that you log only a subset of the logging records. </p> <note> <p>You can define one logging destination per web ACL.</p> </note> <p>You can access information about the traffic that WAF inspects using the following steps:</p> <ol> <li> <p>Create your logging destination. You can use an Amazon CloudWatch Logs log group, an Amazon Simple Storage Service (Amazon S3) bucket, or an Amazon Kinesis Data Firehose. </p> <p>The name that you give the destination must start with <code>aws-waf-logs-</code>. Depending on the type of destination, you might need to configure additional settings or permissions. </p> <p>For configuration requirements and pricing information for each destination type, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/logging.html">Logging web ACL traffic</a> in the <i>WAF Developer Guide</i>.</p> </li> <li> <p>Associate your logging destination to your web ACL using a <code>PutLoggingConfiguration</code> request.</p> </li> </ol> <p>When you successfully enable logging using a <code>PutLoggingConfiguration</code> request, WAF creates an additional role or policy that is required to write logs to the logging destination. For an Amazon CloudWatch Logs log group, WAF creates a resource policy on the log group. For an Amazon S3 bucket, WAF creates a bucket policy. For an Amazon Kinesis Data Firehose, WAF creates a service-linked role.</p> <p>For additional information about web ACL logging, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/logging.html">Logging web ACL traffic information</a> in the <i>WAF Developer Guide</i>.</p>',
  },
)

export type LoggingConfiguration = Static<typeof LoggingConfigurationSchema>

export const GetLoggingConfigurationResponseSchema = Type.Object(
  {
    LoggingConfiguration: Type.Optional(
      Type.Intersect([
        LoggingConfigurationSchema,
        Type.Any({ description: 'The <a>LoggingConfiguration</a> for the specified web ACL.' }),
      ]),
    ),
  },
  { ref: 'GetLoggingConfigurationResponse' },
)

export type GetLoggingConfigurationResponse = Static<typeof GetLoggingConfigurationResponseSchema>

export const GetLoggingConfigurationRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the web ACL for which you want to get the <a>LoggingConfiguration</a>.',
      }),
    ]),
  },
  { ref: 'GetLoggingConfigurationRequest' },
)

export type GetLoggingConfigurationRequest = Static<typeof GetLoggingConfigurationRequestSchema>

export const TimeWindowDaySchema = Type.Integer({ ref: 'TimeWindowDay', minimum: 1 })

export type TimeWindowDay = Static<typeof TimeWindowDaySchema>

export const ManagedRuleSetVersionSchema = Type.Object(
  {
    AssociatedRuleGroupArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the vendor rule group that's used to define the published version of your managed rule group. ",
        }),
      ]),
    ),
    Capacity: Type.Optional(
      Type.Intersect([
        CapacityUnitSchema,
        Type.Any({
          description:
            '<p>The web ACL capacity units (WCUs) required for this rule group.</p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
      ]),
    ),
    ForecastedLifetime: Type.Optional(
      Type.Intersect([
        TimeWindowDaySchema,
        Type.Any({
          description:
            'The amount of time you expect this version of your managed rule group to last, in days. ',
        }),
      ]),
    ),
    PublishTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The time that you first published this version. </p> <p>Times are in Coordinated Universal Time (UTC) format. UTC format includes the special designator, Z. For example, "2016-09-27T14:50Z". </p>',
        }),
      ]),
    ),
    LastUpdateTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time that you updated this version. </p> <p>Times are in Coordinated Universal Time (UTC) format. UTC format includes the special designator, Z. For example, "2016-09-27T14:50Z". </p>',
        }),
      ]),
    ),
    ExpiryTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The time that this version is set to expire.</p> <p>Times are in Coordinated Universal Time (UTC) format. UTC format includes the special designator, Z. For example, "2016-09-27T14:50Z". </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ManagedRuleSetVersion',
    description:
      '<p>Information for a single version of a managed rule set. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
  },
)

export type ManagedRuleSetVersion = Static<typeof ManagedRuleSetVersionSchema>

export const PublishedVersionsSchema = Type.Record(Type.String(), ManagedRuleSetVersionSchema, {
  ref: 'PublishedVersions',
})

export type PublishedVersions = Static<typeof PublishedVersionsSchema>

export const ManagedRuleSetSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          '<p>The name of the managed rule set. You use this, along with the rule set ID, to identify the rule set.</p> <p>This name is assigned to the corresponding managed rule group, which your customers can access and use. </p>',
      }),
    ]),
    Id: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'A unique identifier for the managed rule set. The ID is returned in the responses to commands like <code>list</code>. You provide it to operations like <code>get</code> and <code>update</code>.',
      }),
    ]),
    ARN: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        EntityDescriptionSchema,
        Type.Any({ description: 'A description of the set that helps with identification. ' }),
      ]),
    ),
    PublishedVersions: Type.Optional(
      Type.Intersect([
        PublishedVersionsSchema,
        Type.Any({
          description:
            'The versions of this managed rule set that are available for use by customers. ',
        }),
      ]),
    ),
    RecommendedVersion: Type.Optional(
      Type.Intersect([
        VersionKeyStringSchema,
        Type.Any({ description: 'The version that you would like your customers to use.' }),
      ]),
    ),
    LabelNamespace: Type.Optional(
      Type.Intersect([
        LabelNameSchema,
        Type.Any({
          description:
            '<p>The label namespace prefix for the managed rule groups that are offered to customers from this managed rule set. All labels that are added by rules in the managed rule group have this prefix. </p> <ul> <li> <p>The syntax for the label namespace prefix for a managed rule group is the following: </p> <p> <code>awswaf:managed:&lt;vendor&gt;:&lt;rule group name&gt;</code>:</p> </li> <li> <p>When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon: </p> <p> <code>&lt;label namespace&gt;:&lt;label from rule&gt;</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ManagedRuleSet',
    description:
      '<p>A set of rules that is managed by Amazon Web Services and Amazon Web Services Marketplace sellers to provide versioned managed rule groups for customers of WAF.</p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
  },
)

export type ManagedRuleSet = Static<typeof ManagedRuleSetSchema>

export const GetManagedRuleSetResponseSchema = Type.Object(
  {
    ManagedRuleSet: Type.Optional(
      Type.Intersect([
        ManagedRuleSetSchema,
        Type.Any({ description: 'The managed rule set that you requested. ' }),
      ]),
    ),
    LockToken: Type.Optional(
      Type.Intersect([
        LockTokenSchema,
        Type.Any({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
      ]),
    ),
  },
  { ref: 'GetManagedRuleSetResponse' },
)

export type GetManagedRuleSetResponse = Static<typeof GetManagedRuleSetResponseSchema>

export const GetManagedRuleSetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          '<p>The name of the managed rule set. You use this, along with the rule set ID, to identify the rule set.</p> <p>This name is assigned to the corresponding managed rule group, which your customers can access and use. </p>',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    Id: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'A unique identifier for the managed rule set. The ID is returned in the responses to commands like <code>list</code>. You provide it to operations like <code>get</code> and <code>update</code>.',
      }),
    ]),
  },
  { ref: 'GetManagedRuleSetRequest' },
)

export type GetManagedRuleSetRequest = Static<typeof GetManagedRuleSetRequestSchema>

export const ReleaseNotesSchema = Type.String({ ref: 'ReleaseNotes' })

export type ReleaseNotes = Static<typeof ReleaseNotesSchema>

export const MobileSdkReleaseSchema = Type.Object(
  {
    ReleaseVersion: Type.Optional(
      Type.Intersect([VersionKeyStringSchema, Type.Any({ description: 'The release version. ' })]),
    ),
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of the release. ' }),
      ]),
    ),
    ReleaseNotes: Type.Optional(
      Type.Intersect([
        ReleaseNotesSchema,
        Type.Any({ description: 'Notes describing the release.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Tags that are associated with the release. ' }),
      ]),
    ),
  },
  {
    ref: 'MobileSdkRelease',
    description:
      '<p>Information for a release of the mobile SDK, including release notes and tags.</p> <p>The mobile SDK is not generally available. Customers who have access to the mobile SDK can use it to establish and manage WAF tokens for use in HTTP(S) requests from a mobile device to WAF. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
  },
)

export type MobileSdkRelease = Static<typeof MobileSdkReleaseSchema>

export const GetMobileSdkReleaseResponseSchema = Type.Object(
  {
    MobileSdkRelease: Type.Optional(
      Type.Intersect([
        MobileSdkReleaseSchema,
        Type.Any({
          description: 'Information for a specified SDK release, including release notes and tags.',
        }),
      ]),
    ),
  },
  { ref: 'GetMobileSdkReleaseResponse' },
)

export type GetMobileSdkReleaseResponse = Static<typeof GetMobileSdkReleaseResponseSchema>

export const GetMobileSdkReleaseRequestSchema = Type.Object(
  {
    Platform: Type.Intersect([PlatformSchema, Type.Any({ description: 'The device platform.' })]),
    ReleaseVersion: Type.Intersect([
      VersionKeyStringSchema,
      Type.Any({
        description:
          'The release version. For the latest available version, specify <code>LATEST</code>.',
      }),
    ]),
  },
  { ref: 'GetMobileSdkReleaseRequest' },
)

export type GetMobileSdkReleaseRequest = Static<typeof GetMobileSdkReleaseRequestSchema>

export const PolicyStringSchema = Type.String({
  ref: 'PolicyString',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 395000,
})

export type PolicyString = Static<typeof PolicyStringSchema>

export const GetPermissionPolicyResponseSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        PolicyStringSchema,
        Type.Any({ description: 'The IAM policy that is attached to the specified rule group.' }),
      ]),
    ),
  },
  { ref: 'GetPermissionPolicyResponse' },
)

export type GetPermissionPolicyResponse = Static<typeof GetPermissionPolicyResponseSchema>

export const GetPermissionPolicyRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the rule group for which you want to get the policy.',
      }),
    ]),
  },
  { ref: 'GetPermissionPolicyRequest' },
)

export type GetPermissionPolicyRequest = Static<typeof GetPermissionPolicyRequestSchema>

export const RateBasedStatementManagedKeysIPSetSchema = Type.Object(
  {
    IPAddressVersion: Type.Optional(
      Type.Intersect([
        IPAddressVersionSchema,
        Type.Any({
          description:
            'The version of the IP addresses, either <code>IPV4</code> or <code>IPV6</code>. ',
        }),
      ]),
    ),
    Addresses: Type.Optional(
      Type.Intersect([
        IPAddressesSchema,
        Type.Any({ description: 'The IP addresses that are currently blocked.' }),
      ]),
    ),
  },
  {
    ref: 'RateBasedStatementManagedKeysIPSet',
    description:
      'The set of IP addresses that are currently blocked for a <a>RateBasedStatement</a>.',
  },
)

export type RateBasedStatementManagedKeysIPSet = Static<
  typeof RateBasedStatementManagedKeysIPSetSchema
>

export const GetRateBasedStatementManagedKeysResponseSchema = Type.Object(
  {
    ManagedKeysIPV4: Type.Optional(
      Type.Intersect([
        RateBasedStatementManagedKeysIPSetSchema,
        Type.Any({ description: 'The keys that are of Internet Protocol version 4 (IPv4). ' }),
      ]),
    ),
    ManagedKeysIPV6: Type.Optional(
      Type.Intersect([
        RateBasedStatementManagedKeysIPSetSchema,
        Type.Any({ description: 'The keys that are of Internet Protocol version 6 (IPv6). ' }),
      ]),
    ),
  },
  { ref: 'GetRateBasedStatementManagedKeysResponse' },
)

export type GetRateBasedStatementManagedKeysResponse = Static<
  typeof GetRateBasedStatementManagedKeysResponseSchema
>

export const GetRateBasedStatementManagedKeysRequestSchema = Type.Object(
  {
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    WebACLName: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
      }),
    ]),
    WebACLId: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'The unique identifier for the web ACL. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
    ]),
    RuleGroupRuleName: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description:
            'The name of the rule group reference statement in your web ACL. This is required only when you have the rate-based rule nested inside a rule group. ',
        }),
      ]),
    ),
    RuleName: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          "The name of the rate-based rule to get the keys for. If you have the rule defined inside a rule group that you're using in your web ACL, also provide the name of the rule group reference statement in the request parameter <code>RuleGroupRuleName</code>.",
      }),
    ]),
  },
  { ref: 'GetRateBasedStatementManagedKeysRequest' },
)

export type GetRateBasedStatementManagedKeysRequest = Static<
  typeof GetRateBasedStatementManagedKeysRequestSchema
>

export const RegexPatternSetSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description: 'The name of the set. You cannot change the name after you create the set.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        EntityDescriptionSchema,
        Type.Any({ description: 'A description of the set that helps with identification. ' }),
      ]),
    ),
    RegularExpressionList: Type.Optional(
      Type.Intersect([
        RegularExpressionListSchema,
        Type.Any({ description: 'The regular expression patterns in the set.' }),
      ]),
    ),
  },
  {
    ref: 'RegexPatternSet',
    description:
      '<p>Contains one or more regular expressions. </p> <p>WAF assigns an ARN to each <code>RegexPatternSet</code> that you create. To use a set in a rule, you provide the ARN to the <a>Rule</a> statement <a>RegexPatternSetReferenceStatement</a>. </p>',
  },
)

export type RegexPatternSet = Static<typeof RegexPatternSetSchema>

export const GetRegexPatternSetResponseSchema = Type.Object(
  {
    RegexPatternSet: Type.Optional(
      Type.Intersect([RegexPatternSetSchema, Type.Any({ description: '<p/>' })]),
    ),
    LockToken: Type.Optional(
      Type.Intersect([
        LockTokenSchema,
        Type.Any({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
      ]),
    ),
  },
  { ref: 'GetRegexPatternSetResponse' },
)

export type GetRegexPatternSetResponse = Static<typeof GetRegexPatternSetResponseSchema>

export const GetRegexPatternSetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description: 'The name of the set. You cannot change the name after you create the set.',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    Id: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
    ]),
  },
  { ref: 'GetRegexPatternSetRequest' },
)

export type GetRegexPatternSetRequest = Static<typeof GetRegexPatternSetRequestSchema>

export const RuleGroupSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'The name of the rule group. You cannot change the name of a rule group after you create it.',
      }),
    ]),
    Id: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'A unique identifier for the rule group. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
    ]),
    Capacity: Type.Intersect([
      CapacityUnitSchema,
      Type.Any({
        description:
          '<p>The web ACL capacity units (WCUs) required for this rule group.</p> <p>When you create your own rule group, you define this, and you cannot change it after creation. When you add or modify the rules in a rule group, WAF enforces this limit. You can check the capacity for a set of rules using <a>CheckCapacity</a>.</p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
      }),
    ]),
    ARN: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        EntityDescriptionSchema,
        Type.Any({
          description: 'A description of the rule group that helps with identification. ',
        }),
      ]),
    ),
    Rules: Type.Optional(
      Type.Intersect([
        RulesSchema,
        Type.Any({
          description:
            'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
        }),
      ]),
    ),
    VisibilityConfig: Type.Intersect([
      VisibilityConfigSchema,
      Type.Any({
        description:
          'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
      }),
    ]),
    LabelNamespace: Type.Optional(
      Type.Intersect([
        LabelNameSchema,
        Type.Any({
          description:
            '<p>The label namespace prefix for this rule group. All labels added by rules in this rule group have this prefix. </p> <ul> <li> <p>The syntax for the label namespace prefix for your rule groups is the following: </p> <p> <code>awswaf:&lt;account ID&gt;:rulegroup:&lt;rule group name&gt;:</code> </p> </li> <li> <p>When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon: </p> <p> <code>&lt;label namespace&gt;:&lt;label from rule&gt;</code> </p> </li> </ul>',
        }),
      ]),
    ),
    CustomResponseBodies: Type.Optional(
      Type.Intersect([
        CustomResponseBodiesSchema,
        Type.Any({
          description:
            '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the rule group, and then use them in the rules that you define in the rule group. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
      ]),
    ),
    AvailableLabels: Type.Optional(
      Type.Intersect([
        LabelSummariesSchema,
        Type.Any({
          description:
            'The labels that one or more rules in this rule group add to matching web requests. These labels are defined in the <code>RuleLabels</code> for a <a>Rule</a>.',
        }),
      ]),
    ),
    ConsumedLabels: Type.Optional(
      Type.Intersect([
        LabelSummariesSchema,
        Type.Any({
          description:
            'The labels that one or more rules in this rule group match against in label match statements. These labels are defined in a <code>LabelMatchStatement</code> specification, in the <a>Statement</a> definition of a rule. ',
        }),
      ]),
    ),
  },
  {
    ref: 'RuleGroup',
    description:
      ' A rule group defines a collection of rules to inspect and control web requests that you can use in a <a>WebACL</a>. When you create a rule group, you define an immutable capacity limit. If you update a rule group, you must stay within the capacity. This allows others to reuse the rule group with confidence in its capacity requirements. ',
  },
)

export type RuleGroup = Static<typeof RuleGroupSchema>

export const GetRuleGroupResponseSchema = Type.Object(
  {
    RuleGroup: Type.Optional(Type.Intersect([RuleGroupSchema, Type.Any({ description: '<p/>' })])),
    LockToken: Type.Optional(
      Type.Intersect([
        LockTokenSchema,
        Type.Any({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
      ]),
    ),
  },
  { ref: 'GetRuleGroupResponse' },
)

export type GetRuleGroupResponse = Static<typeof GetRuleGroupResponseSchema>

export const GetRuleGroupRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description:
            'The name of the rule group. You cannot change the name of a rule group after you create it.',
        }),
      ]),
    ),
    Scope: Type.Optional(
      Type.Intersect([
        ScopeSchema,
        Type.Any({
          description:
            '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'A unique identifier for the rule group. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
      ]),
    ),
  },
  { ref: 'GetRuleGroupRequest' },
)

export type GetRuleGroupRequest = Static<typeof GetRuleGroupRequestSchema>

export const IPStringSchema = Type.String({ ref: 'IPString' })

export type IPString = Static<typeof IPStringSchema>

export const CountrySchema = Type.String({ ref: 'Country' })

export type Country = Static<typeof CountrySchema>

export const URIStringSchema = Type.String({ ref: 'URIString' })

export type URIString = Static<typeof URIStringSchema>

export const HTTPMethodSchema = Type.String({ ref: 'HTTPMethod' })

export type HTTPMethod = Static<typeof HTTPMethodSchema>

export const HTTPVersionSchema = Type.String({ ref: 'HTTPVersion' })

export type HTTPVersion = Static<typeof HTTPVersionSchema>

export const HeaderNameSchema = Type.String({ ref: 'HeaderName' })

export type HeaderName = Static<typeof HeaderNameSchema>

export const HeaderValueSchema = Type.String({ ref: 'HeaderValue' })

export type HeaderValue = Static<typeof HeaderValueSchema>

export const HTTPHeaderSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([HeaderNameSchema, Type.Any({ description: 'The name of the HTTP header.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        HeaderValueSchema,
        Type.Any({ description: 'The value of the HTTP header.' }),
      ]),
    ),
  },
  {
    ref: 'HTTPHeader',
    description:
      'Part of the response from <a>GetSampledRequests</a>. This is a complex type that appears as <code>Headers</code> in the response syntax. <code>HTTPHeader</code> contains the names and values of all of the headers that appear in one of the web requests. ',
  },
)

export type HTTPHeader = Static<typeof HTTPHeaderSchema>

export const HTTPHeadersSchema = Type.Array(HTTPHeaderSchema, { ref: 'HTTPHeaders' })

export type HTTPHeaders = Static<typeof HTTPHeadersSchema>

export const HTTPRequestSchema = Type.Object(
  {
    ClientIP: Type.Optional(
      Type.Intersect([
        IPStringSchema,
        Type.Any({
          description:
            '<p>The IP address that the request originated from. If the web ACL is associated with a CloudFront distribution, this is the value of one of the following fields in CloudFront access logs:</p> <ul> <li> <p> <code>c-ip</code>, if the viewer did not use an HTTP proxy or a load balancer to send the request</p> </li> <li> <p> <code>x-forwarded-for</code>, if the viewer did use an HTTP proxy or a load balancer to send the request</p> </li> </ul>',
        }),
      ]),
    ),
    Country: Type.Optional(
      Type.Intersect([
        CountrySchema,
        Type.Any({
          description:
            'The two-letter country code for the country that the request originated from. For a current list of country codes, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2">ISO 3166-1 alpha-2</a>.',
        }),
      ]),
    ),
    URI: Type.Optional(
      Type.Intersect([
        URIStringSchema,
        Type.Any({
          description:
            'The URI path of the request, which identifies the resource, for example, <code>/images/daily-ad.jpg</code>.',
        }),
      ]),
    ),
    Method: Type.Optional(
      Type.Intersect([
        HTTPMethodSchema,
        Type.Any({ description: 'The HTTP method specified in the sampled web request. ' }),
      ]),
    ),
    HTTPVersion: Type.Optional(
      Type.Intersect([
        HTTPVersionSchema,
        Type.Any({
          description:
            'The HTTP version specified in the sampled web request, for example, <code>HTTP/1.1</code>.',
        }),
      ]),
    ),
    Headers: Type.Optional(
      Type.Intersect([
        HTTPHeadersSchema,
        Type.Any({
          description:
            'A complex type that contains the name and value for each header in the sampled web request.',
        }),
      ]),
    ),
  },
  {
    ref: 'HTTPRequest',
    description:
      'Part of the response from <a>GetSampledRequests</a>. This is a complex type that appears as <code>Request</code> in the response syntax. <code>HTTPRequest</code> contains information about one of the web requests. ',
  },
)

export type HTTPRequest = Static<typeof HTTPRequestSchema>

export const SampleWeightSchema = Type.Integer({ ref: 'SampleWeight', minimum: 0 })

export type SampleWeight = Static<typeof SampleWeightSchema>

export const ActionSchema = Type.String({ ref: 'Action' })

export type Action = Static<typeof ActionSchema>

export const ResponseCodeSchema = Type.Integer({ ref: 'ResponseCode' })

export type ResponseCode = Static<typeof ResponseCodeSchema>

export const SolveTimestampSchema = Type.Integer({ ref: 'SolveTimestamp' })

export type SolveTimestamp = Static<typeof SolveTimestampSchema>

export const FailureReasonSchema = Type.Union(
  [
    Type.Literal('TOKEN_MISSING'),
    Type.Literal('TOKEN_EXPIRED'),
    Type.Literal('TOKEN_INVALID'),
    Type.Literal('TOKEN_DOMAIN_MISMATCH'),
  ],
  { ref: 'FailureReason' },
)

export type FailureReason = Static<typeof FailureReasonSchema>

export const CaptchaResponseSchema = Type.Object(
  {
    ResponseCode: Type.Optional(
      Type.Intersect([
        ResponseCodeSchema,
        Type.Any({
          description:
            'The HTTP response code indicating the status of the <code>CAPTCHA</code> token in the web request. If the token is missing, invalid, or expired, this code is <code>405 Method Not Allowed</code>.',
        }),
      ]),
    ),
    SolveTimestamp: Type.Optional(
      Type.Intersect([
        SolveTimestampSchema,
        Type.Any({
          description:
            'The time that the <code>CAPTCHA</code> was last solved for the supplied token. ',
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({
          description: 'The reason for failure, populated when the evaluation of the token fails.',
        }),
      ]),
    ),
  },
  {
    ref: 'CaptchaResponse',
    description:
      'The result from the inspection of the web request for a valid <code>CAPTCHA</code> token. ',
  },
)

export type CaptchaResponse = Static<typeof CaptchaResponseSchema>

export const ChallengeResponseSchema = Type.Object(
  {
    ResponseCode: Type.Optional(
      Type.Intersect([
        ResponseCodeSchema,
        Type.Any({
          description:
            'The HTTP response code indicating the status of the challenge token in the web request. If the token is missing, invalid, or expired, this code is <code>202 Request Accepted</code>.',
        }),
      ]),
    ),
    SolveTimestamp: Type.Optional(
      Type.Intersect([
        SolveTimestampSchema,
        Type.Any({
          description: 'The time that the challenge was last solved for the supplied token. ',
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({
          description: 'The reason for failure, populated when the evaluation of the token fails.',
        }),
      ]),
    ),
  },
  {
    ref: 'ChallengeResponse',
    description: 'The result from the inspection of the web request for a valid challenge token. ',
  },
)

export type ChallengeResponse = Static<typeof ChallengeResponseSchema>

export const SampledHTTPRequestSchema = Type.Object(
  {
    Request: Type.Intersect([
      HTTPRequestSchema,
      Type.Any({
        description: 'A complex type that contains detailed information about the request.',
      }),
    ]),
    Weight: Type.Intersect([
      SampleWeightSchema,
      Type.Any({
        description:
          'A value that indicates how one result in the response relates proportionally to other results in the response. For example, a result that has a weight of <code>2</code> represents roughly twice as many web requests as a result that has a weight of <code>1</code>.',
      }),
    ]),
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time at which WAF received the request from your Amazon Web Services resource, in Unix time format (in seconds).',
        }),
      ]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({ description: 'The action that WAF applied to the request.' }),
      ]),
    ),
    RuleNameWithinRuleGroup: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description:
            'The name of the <code>Rule</code> that the request matched. For managed rule groups, the format for this name is <code>&lt;vendor name&gt;#&lt;managed rule group name&gt;#&lt;rule name&gt;</code>. For your own rule groups, the format for this name is <code>&lt;rule group name&gt;#&lt;rule name&gt;</code>. If the rule is not in a rule group, this field is absent. ',
        }),
      ]),
    ),
    RequestHeadersInserted: Type.Optional(
      Type.Intersect([
        HTTPHeadersSchema,
        Type.Any({
          description:
            'Custom request headers inserted by WAF into the request, according to the custom request configuration for the matching rule action.',
        }),
      ]),
    ),
    ResponseCodeSent: Type.Optional(
      Type.Intersect([
        ResponseStatusCodeSchema,
        Type.Any({ description: 'The response code that was sent for the request.' }),
      ]),
    ),
    Labels: Type.Optional(
      Type.Intersect([
        LabelsSchema,
        Type.Any({
          description:
            "<p>Labels applied to the web request by matching rules. WAF applies fully qualified labels to matching web requests. A fully qualified label is the concatenation of a label namespace and a rule label. The rule's rule group or web ACL defines the label namespace. </p> <p>For example, <code>awswaf:111122223333:myRuleGroup:testRules:testNS1:testNS2:labelNameA</code> or <code>awswaf:managed:aws:managed-rule-set:header:encoding:utf8</code>. </p>",
        }),
      ]),
    ),
    CaptchaResponse: Type.Optional(
      Type.Intersect([
        CaptchaResponseSchema,
        Type.Any({ description: 'The <code>CAPTCHA</code> response for the request.' }),
      ]),
    ),
    ChallengeResponse: Type.Optional(
      Type.Intersect([
        ChallengeResponseSchema,
        Type.Any({ description: 'The <code>Challenge</code> response for the request.' }),
      ]),
    ),
    OverriddenAction: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({
          description:
            'Used only for rule group rules that have a rule action override in place in the web ACL. This is the action that the rule group rule is configured for, and not the action that was applied to the request. The action that WAF applied is the <code>Action</code> value. ',
        }),
      ]),
    ),
  },
  {
    ref: 'SampledHTTPRequest',
    description:
      'Represents a single sampled web request. The response from <a>GetSampledRequests</a> includes a <code>SampledHTTPRequests</code> complex type that appears as <code>SampledRequests</code> in the response syntax. <code>SampledHTTPRequests</code> contains an array of <code>SampledHTTPRequest</code> objects.',
  },
)

export type SampledHTTPRequest = Static<typeof SampledHTTPRequestSchema>

export const SampledHTTPRequestsSchema = Type.Array(SampledHTTPRequestSchema, {
  ref: 'SampledHTTPRequests',
})

export type SampledHTTPRequests = Static<typeof SampledHTTPRequestsSchema>

export const PopulationSizeSchema = Type.Integer({ ref: 'PopulationSize' })

export type PopulationSize = Static<typeof PopulationSizeSchema>

export const TimeWindowSchema = Type.Object(
  {
    StartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The beginning of the time range from which you want <code>GetSampledRequests</code> to return a sample of the requests that your Amazon Web Services resource received. You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours.',
      }),
    ]),
    EndTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The end of the time range from which you want <code>GetSampledRequests</code> to return a sample of the requests that your Amazon Web Services resource received. You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours.',
      }),
    ]),
  },
  {
    ref: 'TimeWindow',
    description:
      '<p>In a <a>GetSampledRequests</a> request, the <code>StartTime</code> and <code>EndTime</code> objects specify the time range for which you want WAF to return a sample of web requests.</p> <p>You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours.</p> <p>In a <a>GetSampledRequests</a> response, the <code>StartTime</code> and <code>EndTime</code> objects specify the time range for which WAF actually returned a sample of web requests. WAF gets the specified number of requests from among the first 5,000 requests that your Amazon Web Services resource receives during the specified time period. If your resource receives more than 5,000 requests during that period, WAF stops sampling after the 5,000th request. In that case, <code>EndTime</code> is the time that WAF received the 5,000th request.</p>',
  },
)

export type TimeWindow = Static<typeof TimeWindowSchema>

export const GetSampledRequestsResponseSchema = Type.Object(
  {
    SampledRequests: Type.Optional(
      Type.Intersect([
        SampledHTTPRequestsSchema,
        Type.Any({
          description:
            'A complex type that contains detailed information about each of the requests in the sample.',
        }),
      ]),
    ),
    PopulationSize: Type.Optional(
      Type.Intersect([
        PopulationSizeSchema,
        Type.Any({
          description:
            'The total number of requests from which <code>GetSampledRequests</code> got a sample of <code>MaxItems</code> requests. If <code>PopulationSize</code> is less than <code>MaxItems</code>, the sample includes every request that your Amazon Web Services resource received during the specified time range.',
        }),
      ]),
    ),
    TimeWindow: Type.Optional(
      Type.Intersect([
        TimeWindowSchema,
        Type.Any({
          description:
            'Usually, <code>TimeWindow</code> is the time range that you specified in the <code>GetSampledRequests</code> request. However, if your Amazon Web Services resource received more than 5,000 requests during the time range that you specified in the request, <code>GetSampledRequests</code> returns the time range for the first 5,000 requests. Times are in Coordinated Universal Time (UTC) format.',
        }),
      ]),
    ),
  },
  { ref: 'GetSampledRequestsResponse' },
)

export type GetSampledRequestsResponse = Static<typeof GetSampledRequestsResponseSchema>

export const ListMaxItemsSchema = Type.Integer({ ref: 'ListMaxItems', minimum: 1, maximum: 500 })

export type ListMaxItems = Static<typeof ListMaxItemsSchema>

export const GetSampledRequestsRequestSchema = Type.Object(
  {
    WebAclArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon resource name (ARN) of the <code>WebACL</code> for which you want a sample of requests.',
      }),
    ]),
    RuleMetricName: Type.Intersect([
      MetricNameSchema,
      Type.Any({
        description:
          'The metric name assigned to the <code>Rule</code> or <code>RuleGroup</code> dimension for which you want a sample of requests.',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    TimeWindow: Type.Intersect([
      TimeWindowSchema,
      Type.Any({
        description:
          'The start date and time and the end date and time of the range for which you want <code>GetSampledRequests</code> to return a sample of requests. You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours. If you specify a start time that\'s earlier than three hours ago, WAF sets it to three hours ago.',
      }),
    ]),
    MaxItems: Type.Intersect([
      ListMaxItemsSchema,
      Type.Any({
        description:
          'The number of requests that you want WAF to return from among the first 5,000 requests that your Amazon Web Services resource received during the time range. If your resource received fewer requests than the value of <code>MaxItems</code>, <code>GetSampledRequests</code> returns information about all of them. ',
      }),
    ]),
  },
  { ref: 'GetSampledRequestsRequest' },
)

export type GetSampledRequestsRequest = Static<typeof GetSampledRequestsRequestSchema>

export const FirewallManagerStatementSchema = Type.Object(
  {
    ManagedRuleGroupStatement: Type.Optional(
      Type.Intersect([
        ManagedRuleGroupStatementSchema,
        Type.Any({
          description:
            'A statement used by Firewall Manager to run the rules that are defined in a managed rule group. This is managed by Firewall Manager for an Firewall Manager WAF policy.',
        }),
      ]),
    ),
    RuleGroupReferenceStatement: Type.Optional(
      Type.Intersect([
        RuleGroupReferenceStatementSchema,
        Type.Any({
          description:
            'A statement used by Firewall Manager to run the rules that are defined in a rule group. This is managed by Firewall Manager for an Firewall Manager WAF policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'FirewallManagerStatement',
    description:
      'The processing guidance for an Firewall Manager rule. This is like a regular rule <a>Statement</a>, but it can only contain a single rule group reference.',
  },
)

export type FirewallManagerStatement = Static<typeof FirewallManagerStatementSchema>

export const FirewallManagerRuleGroupSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'The name of the rule group. You cannot change the name of a rule group after you create it.',
      }),
    ]),
    Priority: Type.Intersect([
      RulePrioritySchema,
      Type.Any({
        description:
          "If you define more than one rule group in the first or last Firewall Manager rule groups, WAF evaluates each request against the rule groups in order, starting from the lowest priority setting. The priorities don't need to be consecutive, but they must all be different.",
      }),
    ]),
    FirewallManagerStatement: Type.Intersect([
      FirewallManagerStatementSchema,
      Type.Any({
        description:
          'The processing guidance for an Firewall Manager rule. This is like a regular rule <a>Statement</a>, but it can only contain a rule group reference.',
      }),
    ]),
    OverrideAction: Type.Intersect([
      OverrideActionSchema,
      Type.Any({
        description:
          '<p>The action to use in the place of the action that results from the rule group evaluation. Set the override action to none to leave the result of the rule group alone. Set it to count to override the result to count only. </p> <p>You can only use this for rule statements that reference a rule group, like <code>RuleGroupReferenceStatement</code> and <code>ManagedRuleGroupStatement</code>. </p> <note> <p>This option is usually set to none. It does not affect how the rules in the rule group are evaluated. If you want the rules in the rule group to only count matches, do not use this and instead use the rule action override option, with <code>Count</code> action, in your rule group reference statement settings. </p> </note>',
      }),
    ]),
    VisibilityConfig: Type.Intersect([
      VisibilityConfigSchema,
      Type.Any({
        description:
          'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
      }),
    ]),
  },
  {
    ref: 'FirewallManagerRuleGroup',
    description: "A rule group that's defined for an Firewall Manager WAF policy.",
  },
)

export type FirewallManagerRuleGroup = Static<typeof FirewallManagerRuleGroupSchema>

export const FirewallManagerRuleGroupsSchema = Type.Array(FirewallManagerRuleGroupSchema, {
  ref: 'FirewallManagerRuleGroups',
})

export type FirewallManagerRuleGroups = Static<typeof FirewallManagerRuleGroupsSchema>

export const WebACLSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
      }),
    ]),
    Id: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'A unique identifier for the <code>WebACL</code>. This ID is returned in the responses to create and list commands. You use this ID to do things like get, update, and delete a <code>WebACL</code>.',
      }),
    ]),
    ARN: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the web ACL that you want to associate with the resource.',
      }),
    ]),
    DefaultAction: Type.Intersect([
      DefaultActionSchema,
      Type.Any({
        description:
          'The action to perform if none of the <code>Rules</code> contained in the <code>WebACL</code> match. ',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        EntityDescriptionSchema,
        Type.Any({ description: 'A description of the web ACL that helps with identification. ' }),
      ]),
    ),
    Rules: Type.Optional(
      Type.Intersect([
        RulesSchema,
        Type.Any({
          description:
            'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
        }),
      ]),
    ),
    VisibilityConfig: Type.Intersect([
      VisibilityConfigSchema,
      Type.Any({
        description:
          'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
      }),
    ]),
    Capacity: Type.Optional(
      Type.Intersect([
        ConsumedCapacitySchema,
        Type.Any({
          description:
            '<p>The web ACL capacity units (WCUs) currently being used by this web ACL. </p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
      ]),
    ),
    PreProcessFirewallManagerRuleGroups: Type.Optional(
      Type.Intersect([
        FirewallManagerRuleGroupsSchema,
        Type.Any({
          description:
            "<p>The first set of rules for WAF to process in the web ACL. This is defined in an Firewall Manager WAF policy and contains only rule group references. You can't alter these. Any rules and rule groups that you define for the web ACL are prioritized after these. </p> <p>In the Firewall Manager WAF policy, the Firewall Manager administrator can define a set of rule groups to run first in the web ACL and a set of rule groups to run last. Within each set, the administrator prioritizes the rule groups, to determine their relative processing order.</p>",
        }),
      ]),
    ),
    PostProcessFirewallManagerRuleGroups: Type.Optional(
      Type.Intersect([
        FirewallManagerRuleGroupsSchema,
        Type.Any({
          description:
            "<p>The last set of rules for WAF to process in the web ACL. This is defined in an Firewall Manager WAF policy and contains only rule group references. You can't alter these. Any rules and rule groups that you define for the web ACL are prioritized before these. </p> <p>In the Firewall Manager WAF policy, the Firewall Manager administrator can define a set of rule groups to run first in the web ACL and a set of rule groups to run last. Within each set, the administrator prioritizes the rule groups, to determine their relative processing order.</p>",
        }),
      ]),
    ),
    ManagedByFirewallManager: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether this web ACL is managed by Firewall Manager. If true, then only Firewall Manager can delete the web ACL or any Firewall Manager rule groups in the web ACL. ',
        }),
      ]),
    ),
    LabelNamespace: Type.Optional(
      Type.Intersect([
        LabelNameSchema,
        Type.Any({
          description:
            '<p>The label namespace prefix for this web ACL. All labels added by rules in this web ACL have this prefix. </p> <ul> <li> <p>The syntax for the label namespace prefix for a web ACL is the following: </p> <p> <code>awswaf:&lt;account ID&gt;:webacl:&lt;web ACL name&gt;:</code> </p> </li> <li> <p>When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon: </p> <p> <code>&lt;label namespace&gt;:&lt;label from rule&gt;</code> </p> </li> </ul>',
        }),
      ]),
    ),
    CustomResponseBodies: Type.Optional(
      Type.Intersect([
        CustomResponseBodiesSchema,
        Type.Any({
          description:
            '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the web ACL, and then use them in the rules and default actions that you define in the web ACL. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
      ]),
    ),
    CaptchaConfig: Type.Optional(
      Type.Intersect([
        CaptchaConfigSchema,
        Type.Any({
          description:
            "Specifies how WAF should handle <code>CAPTCHA</code> evaluations for rules that don't have their own <code>CaptchaConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>CaptchaConfig</code>. ",
        }),
      ]),
    ),
    ChallengeConfig: Type.Optional(
      Type.Intersect([
        ChallengeConfigSchema,
        Type.Any({
          description:
            "Specifies how WAF should handle challenge evaluations for rules that don't have their own <code>ChallengeConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>ChallengeConfig</code>. ",
        }),
      ]),
    ),
    TokenDomains: Type.Optional(
      Type.Intersect([
        TokenDomainsSchema,
        Type.Any({
          description:
            "Specifies the domains that WAF should accept in a web request token. This enables the use of tokens across multiple protected websites. When WAF provides a token, it uses the domain of the Amazon Web Services resource that the web ACL is protecting. If you don't specify a list of token domains, WAF accepts tokens only for the domain of the protected resource. With a token domain list, WAF accepts the resource's host domain plus all domains in the token domain list, including their prefixed subdomains.",
        }),
      ]),
    ),
    AssociationConfig: Type.Optional(
      Type.Intersect([
        AssociationConfigSchema,
        Type.Any({
          description:
            '<p>Specifies custom configurations for the associations between the web ACL and protected resources. </p> <p>Use this to customize the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'WebACL',
    description:
      ' A web ACL defines a collection of rules to use to inspect and control web requests. Each rule has an action defined (allow, block, or count) for requests that match the statement of the rule. In the web ACL, you assign a default action to take (allow, block) for any request that does not match any of the rules. The rules in a web ACL can be a combination of the types <a>Rule</a>, <a>RuleGroup</a>, and managed rule group. You can associate a web ACL with one or more Amazon Web Services resources to protect. The resources can be an Amazon CloudFront distribution, an Amazon API Gateway REST API, an Application Load Balancer, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. ',
  },
)

export type WebACL = Static<typeof WebACLSchema>

export const OutputUrlSchema = Type.String({ ref: 'OutputUrl' })

export type OutputUrl = Static<typeof OutputUrlSchema>

export const GetWebACLResponseSchema = Type.Object(
  {
    WebACL: Type.Optional(
      Type.Intersect([
        WebACLSchema,
        Type.Any({
          description:
            'The web ACL specification. You can modify the settings in this web ACL and use it to update this web ACL or create a new one.',
        }),
      ]),
    ),
    LockToken: Type.Optional(
      Type.Intersect([
        LockTokenSchema,
        Type.Any({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
      ]),
    ),
    ApplicationIntegrationURL: Type.Optional(
      Type.Intersect([
        OutputUrlSchema,
        Type.Any({
          description:
            'The URL to use in SDK integrations with Amazon Web Services managed rule groups. For example, you can use the integration SDKs with the account takeover prevention managed rule group <code>AWSManagedRulesATPRuleSet</code>. This is only populated if you are using a rule group in your web ACL that integrates with your applications in this way. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'GetWebACLResponse' },
)

export type GetWebACLResponse = Static<typeof GetWebACLResponseSchema>

export const GetWebACLRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    Id: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'The unique identifier for the web ACL. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
    ]),
  },
  { ref: 'GetWebACLRequest' },
)

export type GetWebACLRequest = Static<typeof GetWebACLRequestSchema>

export const GetWebACLForResourceResponseSchema = Type.Object(
  {
    WebACL: Type.Optional(
      Type.Intersect([
        WebACLSchema,
        Type.Any({
          description:
            'The web ACL that is associated with the resource. If there is no associated resource, WAF returns a null web ACL.',
        }),
      ]),
    ),
  },
  { ref: 'GetWebACLForResourceResponse' },
)

export type GetWebACLForResourceResponse = Static<typeof GetWebACLForResourceResponseSchema>

export const GetWebACLForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the resource whose web ACL you want to retrieve. </p> <p>The ARN must be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:<i>partition</i>:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Amazon API Gateway REST API: <code>arn:<i>partition</i>:apigateway:<i>region</i>::/restapis/<i>api-id</i>/stages/<i>stage-name</i> </code> </p> </li> <li> <p>For an AppSync GraphQL API: <code>arn:<i>partition</i>:appsync:<i>region</i>:<i>account-id</i>:apis/<i>GraphQLApiId</i> </code> </p> </li> <li> <p>For an Amazon Cognito user pool: <code>arn:<i>partition</i>:cognito-idp:<i>region</i>:<i>account-id</i>:userpool/<i>user-pool-id</i> </code> </p> </li> <li> <p>For an App Runner service: <code>arn:<i>partition</i>:apprunner:<i>region</i>:<i>account-id</i>:service/<i>apprunner-service-name</i>/<i>apprunner-service-id</i> </code> </p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'GetWebACLForResourceRequest' },
)

export type GetWebACLForResourceRequest = Static<typeof GetWebACLForResourceRequestSchema>

export const NextMarkerSchema = Type.String({
  ref: 'NextMarker',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 256,
})

export type NextMarker = Static<typeof NextMarkerSchema>

export const APIKeyVersionSchema = Type.Integer({ ref: 'APIKeyVersion', minimum: 0 })

export type APIKeyVersion = Static<typeof APIKeyVersionSchema>

export const APIKeySummarySchema = Type.Object(
  {
    TokenDomains: Type.Optional(
      Type.Intersect([
        TokenDomainsSchema,
        Type.Any({ description: 'The token domains that are defined in this API key. ' }),
      ]),
    ),
    APIKey: Type.Optional(
      Type.Intersect([
        APIKeySchema,
        Type.Any({
          description:
            '<p>The generated, encrypted API key. You can copy this for use in your JavaScript CAPTCHA integration. </p> <p>For information about how to use this in your CAPTCHA JavaScript integration, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
        }),
      ]),
    ),
    CreationTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the key was created. ' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        APIKeyVersionSchema,
        Type.Any({ description: 'Internal value used by WAF to manage the key. ' }),
      ]),
    ),
  },
  { ref: 'APIKeySummary', description: 'Information for a single API key. ' },
)

export type APIKeySummary = Static<typeof APIKeySummarySchema>

export const APIKeySummariesSchema = Type.Array(APIKeySummarySchema, { ref: 'APIKeySummaries' })

export type APIKeySummaries = Static<typeof APIKeySummariesSchema>

export const ListAPIKeysResponseSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    APIKeySummaries: Type.Optional(
      Type.Intersect([
        APIKeySummariesSchema,
        Type.Any({
          description:
            'The array of key summaries. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
        }),
      ]),
    ),
    ApplicationIntegrationURL: Type.Optional(
      Type.Intersect([
        OutputUrlSchema,
        Type.Any({
          description:
            '<p>The CAPTCHA application integration URL, for use in your JavaScript implementation. </p> <p>For information about how to use this in your CAPTCHA JavaScript integration, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListAPIKeysResponse' },
)

export type ListAPIKeysResponse = Static<typeof ListAPIKeysResponseSchema>

export const PaginationLimitSchema = Type.Integer({
  ref: 'PaginationLimit',
  minimum: 1,
  maximum: 100,
})

export type PaginationLimit = Static<typeof PaginationLimitSchema>

export const ListAPIKeysRequestSchema = Type.Object(
  {
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PaginationLimitSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
  },
  { ref: 'ListAPIKeysRequest' },
)

export type ListAPIKeysRequest = Static<typeof ListAPIKeysRequestSchema>

export const ManagedRuleGroupVersionSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([VersionKeyStringSchema, Type.Any({ description: 'The version name. ' })]),
    ),
    LastUpdateTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that the managed rule group owner updated the rule group version information. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ManagedRuleGroupVersion',
    description: 'Describes a single version of a managed rule group. ',
  },
)

export type ManagedRuleGroupVersion = Static<typeof ManagedRuleGroupVersionSchema>

export const ManagedRuleGroupVersionsSchema = Type.Array(ManagedRuleGroupVersionSchema, {
  ref: 'ManagedRuleGroupVersions',
})

export type ManagedRuleGroupVersions = Static<typeof ManagedRuleGroupVersionsSchema>

export const ListAvailableManagedRuleGroupVersionsResponseSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    Versions: Type.Optional(
      Type.Intersect([
        ManagedRuleGroupVersionsSchema,
        Type.Any({
          description:
            'The versions that are currently available for the specified managed rule group. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
        }),
      ]),
    ),
    CurrentDefaultVersion: Type.Optional(
      Type.Intersect([
        VersionKeyStringSchema,
        Type.Any({ description: "The name of the version that's currently set as the default. " }),
      ]),
    ),
  },
  { ref: 'ListAvailableManagedRuleGroupVersionsResponse' },
)

export type ListAvailableManagedRuleGroupVersionsResponse = Static<
  typeof ListAvailableManagedRuleGroupVersionsResponseSchema
>

export const ListAvailableManagedRuleGroupVersionsRequestSchema = Type.Object(
  {
    VendorName: Type.Intersect([
      VendorNameSchema,
      Type.Any({
        description:
          'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
      }),
    ]),
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PaginationLimitSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
  },
  { ref: 'ListAvailableManagedRuleGroupVersionsRequest' },
)

export type ListAvailableManagedRuleGroupVersionsRequest = Static<
  typeof ListAvailableManagedRuleGroupVersionsRequestSchema
>

export const ManagedRuleGroupSummarySchema = Type.Object(
  {
    VendorName: Type.Optional(
      Type.Intersect([
        VendorNameSchema,
        Type.Any({
          description:
            'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description:
            'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
        }),
      ]),
    ),
    VersioningSupported: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the managed rule group is versioned. If it is, you can retrieve the versions list by calling <a>ListAvailableManagedRuleGroupVersions</a>. ',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        EntityDescriptionSchema,
        Type.Any({
          description:
            'The description of the managed rule group, provided by Amazon Web Services Managed Rules or the Amazon Web Services Marketplace seller who manages it.',
        }),
      ]),
    ),
  },
  {
    ref: 'ManagedRuleGroupSummary',
    description:
      'High-level information about a managed rule group, returned by <a>ListAvailableManagedRuleGroups</a>. This provides information like the name and vendor name, that you provide when you add a <a>ManagedRuleGroupStatement</a> to a web ACL. Managed rule groups include Amazon Web Services Managed Rules rule groups, which are free of charge to WAF customers, and Amazon Web Services Marketplace managed rule groups, which you can subscribe to through Amazon Web Services Marketplace. ',
  },
)

export type ManagedRuleGroupSummary = Static<typeof ManagedRuleGroupSummarySchema>

export const ManagedRuleGroupSummariesSchema = Type.Array(ManagedRuleGroupSummarySchema, {
  ref: 'ManagedRuleGroupSummaries',
})

export type ManagedRuleGroupSummaries = Static<typeof ManagedRuleGroupSummariesSchema>

export const ListAvailableManagedRuleGroupsResponseSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    ManagedRuleGroups: Type.Optional(
      Type.Intersect([
        ManagedRuleGroupSummariesSchema,
        Type.Any({
          description:
            'Array of managed rule groups that you can use. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
        }),
      ]),
    ),
  },
  { ref: 'ListAvailableManagedRuleGroupsResponse' },
)

export type ListAvailableManagedRuleGroupsResponse = Static<
  typeof ListAvailableManagedRuleGroupsResponseSchema
>

export const ListAvailableManagedRuleGroupsRequestSchema = Type.Object(
  {
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PaginationLimitSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
  },
  { ref: 'ListAvailableManagedRuleGroupsRequest' },
)

export type ListAvailableManagedRuleGroupsRequest = Static<
  typeof ListAvailableManagedRuleGroupsRequestSchema
>

export const IPSetSummariesSchema = Type.Array(IPSetSummarySchema, { ref: 'IPSetSummaries' })

export type IPSetSummaries = Static<typeof IPSetSummariesSchema>

export const ListIPSetsResponseSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    IPSets: Type.Optional(
      Type.Intersect([
        IPSetSummariesSchema,
        Type.Any({
          description:
            'Array of IPSets. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
        }),
      ]),
    ),
  },
  { ref: 'ListIPSetsResponse' },
)

export type ListIPSetsResponse = Static<typeof ListIPSetsResponseSchema>

export const ListIPSetsRequestSchema = Type.Object(
  {
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PaginationLimitSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
  },
  { ref: 'ListIPSetsRequest' },
)

export type ListIPSetsRequest = Static<typeof ListIPSetsRequestSchema>

export const LoggingConfigurationsSchema = Type.Array(LoggingConfigurationSchema, {
  ref: 'LoggingConfigurations',
})

export type LoggingConfigurations = Static<typeof LoggingConfigurationsSchema>

export const ListLoggingConfigurationsResponseSchema = Type.Object(
  {
    LoggingConfigurations: Type.Optional(
      Type.Intersect([
        LoggingConfigurationsSchema,
        Type.Any({
          description:
            'Array of logging configurations. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
        }),
      ]),
    ),
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListLoggingConfigurationsResponse' },
)

export type ListLoggingConfigurationsResponse = Static<
  typeof ListLoggingConfigurationsResponseSchema
>

export const ListLoggingConfigurationsRequestSchema = Type.Object(
  {
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PaginationLimitSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
  },
  { ref: 'ListLoggingConfigurationsRequest' },
)

export type ListLoggingConfigurationsRequest = Static<typeof ListLoggingConfigurationsRequestSchema>

export const ManagedRuleSetSummarySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        EntityNameSchema,
        Type.Any({
          description:
            '<p>The name of the managed rule set. You use this, along with the rule set ID, to identify the rule set.</p> <p>This name is assigned to the corresponding managed rule group, which your customers can access and use. </p>',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        EntityIdSchema,
        Type.Any({
          description:
            'A unique identifier for the managed rule set. The ID is returned in the responses to commands like <code>list</code>. You provide it to operations like <code>get</code> and <code>update</code>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        EntityDescriptionSchema,
        Type.Any({ description: 'A description of the set that helps with identification. ' }),
      ]),
    ),
    LockToken: Type.Optional(
      Type.Intersect([
        LockTokenSchema,
        Type.Any({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
      ]),
    ),
    LabelNamespace: Type.Optional(
      Type.Intersect([
        LabelNameSchema,
        Type.Any({
          description:
            '<p>The label namespace prefix for the managed rule groups that are offered to customers from this managed rule set. All labels that are added by rules in the managed rule group have this prefix. </p> <ul> <li> <p>The syntax for the label namespace prefix for a managed rule group is the following: </p> <p> <code>awswaf:managed:&lt;vendor&gt;:&lt;rule group name&gt;</code>:</p> </li> <li> <p>When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon: </p> <p> <code>&lt;label namespace&gt;:&lt;label from rule&gt;</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ManagedRuleSetSummary',
    description:
      '<p>High-level information for a managed rule set. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
  },
)

export type ManagedRuleSetSummary = Static<typeof ManagedRuleSetSummarySchema>

export const ManagedRuleSetSummariesSchema = Type.Array(ManagedRuleSetSummarySchema, {
  ref: 'ManagedRuleSetSummaries',
})

export type ManagedRuleSetSummaries = Static<typeof ManagedRuleSetSummariesSchema>

export const ListManagedRuleSetsResponseSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    ManagedRuleSets: Type.Optional(
      Type.Intersect([
        ManagedRuleSetSummariesSchema,
        Type.Any({
          description:
            'Your managed rule sets. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
        }),
      ]),
    ),
  },
  { ref: 'ListManagedRuleSetsResponse' },
)

export type ListManagedRuleSetsResponse = Static<typeof ListManagedRuleSetsResponseSchema>

export const ListManagedRuleSetsRequestSchema = Type.Object(
  {
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PaginationLimitSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
  },
  { ref: 'ListManagedRuleSetsRequest' },
)

export type ListManagedRuleSetsRequest = Static<typeof ListManagedRuleSetsRequestSchema>

export const ReleaseSummarySchema = Type.Object(
  {
    ReleaseVersion: Type.Optional(
      Type.Intersect([VersionKeyStringSchema, Type.Any({ description: 'The release version. ' })]),
    ),
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of the release. ' }),
      ]),
    ),
  },
  { ref: 'ReleaseSummary', description: 'High level information for an SDK release. ' },
)

export type ReleaseSummary = Static<typeof ReleaseSummarySchema>

export const ReleaseSummariesSchema = Type.Array(ReleaseSummarySchema, { ref: 'ReleaseSummaries' })

export type ReleaseSummaries = Static<typeof ReleaseSummariesSchema>

export const ListMobileSdkReleasesResponseSchema = Type.Object(
  {
    ReleaseSummaries: Type.Optional(
      Type.Intersect([
        ReleaseSummariesSchema,
        Type.Any({
          description:
            'The high level information for the available SDK releases. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
        }),
      ]),
    ),
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListMobileSdkReleasesResponse' },
)

export type ListMobileSdkReleasesResponse = Static<typeof ListMobileSdkReleasesResponseSchema>

export const ListMobileSdkReleasesRequestSchema = Type.Object(
  {
    Platform: Type.Intersect([
      PlatformSchema,
      Type.Any({ description: 'The device platform to retrieve the list for.' }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PaginationLimitSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
  },
  { ref: 'ListMobileSdkReleasesRequest' },
)

export type ListMobileSdkReleasesRequest = Static<typeof ListMobileSdkReleasesRequestSchema>

export const RegexPatternSetSummariesSchema = Type.Array(RegexPatternSetSummarySchema, {
  ref: 'RegexPatternSetSummaries',
})

export type RegexPatternSetSummaries = Static<typeof RegexPatternSetSummariesSchema>

export const ListRegexPatternSetsResponseSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    RegexPatternSets: Type.Optional(
      Type.Intersect([
        RegexPatternSetSummariesSchema,
        Type.Any({
          description:
            'Array of regex pattern sets. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
        }),
      ]),
    ),
  },
  { ref: 'ListRegexPatternSetsResponse' },
)

export type ListRegexPatternSetsResponse = Static<typeof ListRegexPatternSetsResponseSchema>

export const ListRegexPatternSetsRequestSchema = Type.Object(
  {
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PaginationLimitSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
  },
  { ref: 'ListRegexPatternSetsRequest' },
)

export type ListRegexPatternSetsRequest = Static<typeof ListRegexPatternSetsRequestSchema>

export const ResourceArnsSchema = Type.Array(ResourceArnSchema, { ref: 'ResourceArns' })

export type ResourceArns = Static<typeof ResourceArnsSchema>

export const ListResourcesForWebACLResponseSchema = Type.Object(
  {
    ResourceArns: Type.Optional(
      Type.Intersect([
        ResourceArnsSchema,
        Type.Any({
          description: 'The array of Amazon Resource Names (ARNs) of the associated resources.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourcesForWebACLResponse' },
)

export type ListResourcesForWebACLResponse = Static<typeof ListResourcesForWebACLResponseSchema>

export const ResourceTypeSchema = Type.Union(
  [
    Type.Literal('APPLICATION_LOAD_BALANCER'),
    Type.Literal('API_GATEWAY'),
    Type.Literal('APPSYNC'),
    Type.Literal('COGNITO_USER_POOL'),
    Type.Literal('APP_RUNNER_SERVICE'),
  ],
  { ref: 'ResourceType' },
)

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ListResourcesForWebACLRequestSchema = Type.Object(
  {
    WebACLArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the web ACL.' }),
    ]),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            "<p>Used for web ACLs that are scoped for regional applications. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <note> <p>If you don't provide a resource type, the call uses the resource type <code>APPLICATION_LOAD_BALANCER</code>. </p> </note> <p>Default: <code>APPLICATION_LOAD_BALANCER</code> </p>",
        }),
      ]),
    ),
  },
  { ref: 'ListResourcesForWebACLRequest' },
)

export type ListResourcesForWebACLRequest = Static<typeof ListResourcesForWebACLRequestSchema>

export const RuleGroupSummariesSchema = Type.Array(RuleGroupSummarySchema, {
  ref: 'RuleGroupSummaries',
})

export type RuleGroupSummaries = Static<typeof RuleGroupSummariesSchema>

export const ListRuleGroupsResponseSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    RuleGroups: Type.Optional(
      Type.Intersect([
        RuleGroupSummariesSchema,
        Type.Any({
          description:
            'Array of rule groups. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
        }),
      ]),
    ),
  },
  { ref: 'ListRuleGroupsResponse' },
)

export type ListRuleGroupsResponse = Static<typeof ListRuleGroupsResponseSchema>

export const ListRuleGroupsRequestSchema = Type.Object(
  {
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PaginationLimitSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
  },
  { ref: 'ListRuleGroupsRequest' },
)

export type ListRuleGroupsRequest = Static<typeof ListRuleGroupsRequestSchema>

export const TagInfoForResourceSchema = Type.Object(
  {
    ResourceARN: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
    TagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The array of <a>Tag</a> objects defined for the resource. ' }),
      ]),
    ),
  },
  {
    ref: 'TagInfoForResource',
    description:
      '<p>The collection of tagging definitions for an Amazon Web Services resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing or other management. Typically, the tag key represents a category, such as "environment", and the tag value represents a specific value within that category, such as "test," "development," or "production". Or you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can tag the Amazon Web Services resources that you manage through WAF: web ACLs, rule groups, IP sets, and regex pattern sets. You can\'t manage or view tags through the WAF console. </p>',
  },
)

export type TagInfoForResource = Static<typeof TagInfoForResourceSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    TagInfoForResource: Type.Optional(
      Type.Intersect([
        TagInfoForResourceSchema,
        Type.Any({
          description:
            'The collection of tagging definitions for the resource. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PaginationLimitSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
    ResourceARN: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const WebACLSummariesSchema = Type.Array(WebACLSummarySchema, { ref: 'WebACLSummaries' })

export type WebACLSummaries = Static<typeof WebACLSummariesSchema>

export const ListWebACLsResponseSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    WebACLs: Type.Optional(
      Type.Intersect([
        WebACLSummariesSchema,
        Type.Any({
          description:
            'Array of web ACLs. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
        }),
      ]),
    ),
  },
  { ref: 'ListWebACLsResponse' },
)

export type ListWebACLsResponse = Static<typeof ListWebACLsResponseSchema>

export const ListWebACLsRequestSchema = Type.Object(
  {
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        NextMarkerSchema,
        Type.Any({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PaginationLimitSchema,
        Type.Any({
          description:
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
  },
  { ref: 'ListWebACLsRequest' },
)

export type ListWebACLsRequest = Static<typeof ListWebACLsRequestSchema>

export const PutLoggingConfigurationResponseSchema = Type.Object(
  {
    LoggingConfiguration: Type.Optional(
      Type.Intersect([LoggingConfigurationSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'PutLoggingConfigurationResponse' },
)

export type PutLoggingConfigurationResponse = Static<typeof PutLoggingConfigurationResponseSchema>

export const PutLoggingConfigurationRequestSchema = Type.Object(
  {
    LoggingConfiguration: Type.Intersect([
      LoggingConfigurationSchema,
      Type.Any({ description: '<p/>' }),
    ]),
  },
  { ref: 'PutLoggingConfigurationRequest' },
)

export type PutLoggingConfigurationRequest = Static<typeof PutLoggingConfigurationRequestSchema>

export const WAFServiceLinkedRoleErrorExceptionSchema = Type.Any({
  ref: 'WAFServiceLinkedRoleErrorException',
})

export type WAFServiceLinkedRoleErrorException = Static<
  typeof WAFServiceLinkedRoleErrorExceptionSchema
>

export const WAFLogDestinationPermissionIssueExceptionSchema = Type.Any({
  ref: 'WAFLogDestinationPermissionIssueException',
})

export type WAFLogDestinationPermissionIssueException = Static<
  typeof WAFLogDestinationPermissionIssueExceptionSchema
>

export const PutManagedRuleSetVersionsResponseSchema = Type.Object(
  {
    NextLockToken: Type.Optional(
      Type.Intersect([
        LockTokenSchema,
        Type.Any({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
      ]),
    ),
  },
  { ref: 'PutManagedRuleSetVersionsResponse' },
)

export type PutManagedRuleSetVersionsResponse = Static<
  typeof PutManagedRuleSetVersionsResponseSchema
>

export const VersionToPublishSchema = Type.Object(
  {
    AssociatedRuleGroupArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the vendor's rule group that's used in the published managed rule group version. ",
        }),
      ]),
    ),
    ForecastedLifetime: Type.Optional(
      Type.Intersect([
        TimeWindowDaySchema,
        Type.Any({
          description:
            'The amount of time the vendor expects this version of the managed rule group to last, in days. ',
        }),
      ]),
    ),
  },
  {
    ref: 'VersionToPublish',
    description:
      "<p>A version of the named managed rule group, that the rule group's vendor publishes for use by customers. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>",
  },
)

export type VersionToPublish = Static<typeof VersionToPublishSchema>

export const VersionsToPublishSchema = Type.Record(Type.String(), VersionToPublishSchema, {
  ref: 'VersionsToPublish',
})

export type VersionsToPublish = Static<typeof VersionsToPublishSchema>

export const PutManagedRuleSetVersionsRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          '<p>The name of the managed rule set. You use this, along with the rule set ID, to identify the rule set.</p> <p>This name is assigned to the corresponding managed rule group, which your customers can access and use. </p>',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    Id: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'A unique identifier for the managed rule set. The ID is returned in the responses to commands like <code>list</code>. You provide it to operations like <code>get</code> and <code>update</code>.',
      }),
    ]),
    LockToken: Type.Intersect([
      LockTokenSchema,
      Type.Any({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
    ]),
    RecommendedVersion: Type.Optional(
      Type.Intersect([
        VersionKeyStringSchema,
        Type.Any({
          description:
            "The version of the named managed rule group that you'd like your customers to choose, from among your version offerings. ",
        }),
      ]),
    ),
    VersionsToPublish: Type.Optional(
      Type.Intersect([
        VersionsToPublishSchema,
        Type.Any({
          description:
            'The versions of the named managed rule group that you want to offer to your customers. ',
        }),
      ]),
    ),
  },
  { ref: 'PutManagedRuleSetVersionsRequest' },
)

export type PutManagedRuleSetVersionsRequest = Static<typeof PutManagedRuleSetVersionsRequestSchema>

export const PutPermissionPolicyResponseSchema = Type.Object(
  {},
  { ref: 'PutPermissionPolicyResponse' },
)

export type PutPermissionPolicyResponse = Static<typeof PutPermissionPolicyResponseSchema>

export const PutPermissionPolicyRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the <a>RuleGroup</a> to which you want to attach the policy.',
      }),
    ]),
    Policy: Type.Intersect([
      PolicyStringSchema,
      Type.Any({
        description:
          '<p>The policy to attach to the specified rule group. </p> <p>The policy specifications must conform to the following:</p> <ul> <li> <p>The policy must be composed using IAM Policy version 2012-10-17.</p> </li> <li> <p>The policy must include specifications for <code>Effect</code>, <code>Action</code>, and <code>Principal</code>.</p> </li> <li> <p> <code>Effect</code> must specify <code>Allow</code>.</p> </li> <li> <p> <code>Action</code> must specify <code>wafv2:CreateWebACL</code>, <code>wafv2:UpdateWebACL</code>, and <code>wafv2:PutFirewallManagerRuleGroups</code> and may optionally specify <code>wafv2:GetRuleGroup</code>. WAF rejects any extra actions or wildcard actions in the policy.</p> </li> <li> <p>The policy must not include a <code>Resource</code> parameter.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html">IAM Policies</a>. </p>',
      }),
    ]),
  },
  { ref: 'PutPermissionPolicyRequest' },
)

export type PutPermissionPolicyRequest = Static<typeof PutPermissionPolicyRequestSchema>

export const WAFInvalidPermissionPolicyExceptionSchema = Type.Any({
  ref: 'WAFInvalidPermissionPolicyException',
})

export type WAFInvalidPermissionPolicyException = Static<
  typeof WAFInvalidPermissionPolicyExceptionSchema
>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'An array of key:value pairs to associate with the resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList', minItems: 1 })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description: 'An array of keys identifying the tags to disassociate from the resource.',
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateIPSetResponseSchema = Type.Object(
  {
    NextLockToken: Type.Optional(
      Type.Intersect([
        LockTokenSchema,
        Type.Any({
          description:
            'A token used for optimistic locking. WAF returns this token to your <code>update</code> requests. You use <code>NextLockToken</code> in the same manner as you use <code>LockToken</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateIPSetResponse' },
)

export type UpdateIPSetResponse = Static<typeof UpdateIPSetResponseSchema>

export const UpdateIPSetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    Id: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        EntityDescriptionSchema,
        Type.Any({ description: 'A description of the IP set that helps with identification. ' }),
      ]),
    ),
    Addresses: Type.Intersect([
      IPAddressesSchema,
      Type.Any({
        description:
          '<p>Contains an array of strings that specifies zero or more IP addresses or blocks of IP addresses. All addresses must be specified using Classless Inter-Domain Routing (CIDR) notation. WAF supports all IPv4 and IPv6 CIDR ranges except for <code>/0</code>. </p> <p>Example address strings: </p> <ul> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p> <p>Example JSON <code>Addresses</code> specifications: </p> <ul> <li> <p>Empty array: <code>"Addresses": []</code> </p> </li> <li> <p>Array with one address: <code>"Addresses": ["192.0.2.44/32"]</code> </p> </li> <li> <p>Array with three addresses: <code>"Addresses": ["192.0.2.44/32", "192.0.2.0/24", "192.0.0.0/16"]</code> </p> </li> <li> <p>INVALID specification: <code>"Addresses": [""]</code> INVALID </p> </li> </ul>',
      }),
    ]),
    LockToken: Type.Intersect([
      LockTokenSchema,
      Type.Any({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
    ]),
  },
  { ref: 'UpdateIPSetRequest' },
)

export type UpdateIPSetRequest = Static<typeof UpdateIPSetRequestSchema>

export const UpdateManagedRuleSetVersionExpiryDateResponseSchema = Type.Object(
  {
    ExpiringVersion: Type.Optional(
      Type.Intersect([
        VersionKeyStringSchema,
        Type.Any({ description: 'The version that is set to expire. ' }),
      ]),
    ),
    ExpiryTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The time that the version will expire. </p> <p>Times are in Coordinated Universal Time (UTC) format. UTC format includes the special designator, Z. For example, "2016-09-27T14:50Z". </p>',
        }),
      ]),
    ),
    NextLockToken: Type.Optional(
      Type.Intersect([
        LockTokenSchema,
        Type.Any({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateManagedRuleSetVersionExpiryDateResponse' },
)

export type UpdateManagedRuleSetVersionExpiryDateResponse = Static<
  typeof UpdateManagedRuleSetVersionExpiryDateResponseSchema
>

export const UpdateManagedRuleSetVersionExpiryDateRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          '<p>The name of the managed rule set. You use this, along with the rule set ID, to identify the rule set.</p> <p>This name is assigned to the corresponding managed rule group, which your customers can access and use. </p>',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    Id: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'A unique identifier for the managed rule set. The ID is returned in the responses to commands like <code>list</code>. You provide it to operations like <code>get</code> and <code>update</code>.',
      }),
    ]),
    LockToken: Type.Intersect([
      LockTokenSchema,
      Type.Any({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
    ]),
    VersionToExpire: Type.Intersect([
      VersionKeyStringSchema,
      Type.Any({
        description:
          'The version that you want to remove from your list of offerings for the named managed rule group. ',
      }),
    ]),
    ExpiryTimestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          '<p>The time that you want the version to expire.</p> <p>Times are in Coordinated Universal Time (UTC) format. UTC format includes the special designator, Z. For example, "2016-09-27T14:50Z". </p>',
      }),
    ]),
  },
  { ref: 'UpdateManagedRuleSetVersionExpiryDateRequest' },
)

export type UpdateManagedRuleSetVersionExpiryDateRequest = Static<
  typeof UpdateManagedRuleSetVersionExpiryDateRequestSchema
>

export const UpdateRegexPatternSetResponseSchema = Type.Object(
  {
    NextLockToken: Type.Optional(
      Type.Intersect([
        LockTokenSchema,
        Type.Any({
          description:
            'A token used for optimistic locking. WAF returns this token to your <code>update</code> requests. You use <code>NextLockToken</code> in the same manner as you use <code>LockToken</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRegexPatternSetResponse' },
)

export type UpdateRegexPatternSetResponse = Static<typeof UpdateRegexPatternSetResponseSchema>

export const UpdateRegexPatternSetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description: 'The name of the set. You cannot change the name after you create the set.',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    Id: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        EntityDescriptionSchema,
        Type.Any({ description: 'A description of the set that helps with identification. ' }),
      ]),
    ),
    RegularExpressionList: Type.Intersect([
      RegularExpressionListSchema,
      Type.Any({ description: '<p/>' }),
    ]),
    LockToken: Type.Intersect([
      LockTokenSchema,
      Type.Any({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
    ]),
  },
  { ref: 'UpdateRegexPatternSetRequest' },
)

export type UpdateRegexPatternSetRequest = Static<typeof UpdateRegexPatternSetRequestSchema>

export const UpdateRuleGroupResponseSchema = Type.Object(
  {
    NextLockToken: Type.Optional(
      Type.Intersect([
        LockTokenSchema,
        Type.Any({
          description:
            'A token used for optimistic locking. WAF returns this token to your <code>update</code> requests. You use <code>NextLockToken</code> in the same manner as you use <code>LockToken</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRuleGroupResponse' },
)

export type UpdateRuleGroupResponse = Static<typeof UpdateRuleGroupResponseSchema>

export const UpdateRuleGroupRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'The name of the rule group. You cannot change the name of a rule group after you create it.',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    Id: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'A unique identifier for the rule group. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        EntityDescriptionSchema,
        Type.Any({
          description: 'A description of the rule group that helps with identification. ',
        }),
      ]),
    ),
    Rules: Type.Optional(
      Type.Intersect([
        RulesSchema,
        Type.Any({
          description:
            'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
        }),
      ]),
    ),
    VisibilityConfig: Type.Intersect([
      VisibilityConfigSchema,
      Type.Any({
        description:
          'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
      }),
    ]),
    LockToken: Type.Intersect([
      LockTokenSchema,
      Type.Any({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
    ]),
    CustomResponseBodies: Type.Optional(
      Type.Intersect([
        CustomResponseBodiesSchema,
        Type.Any({
          description:
            '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the rule group, and then use them in the rules that you define in the rule group. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRuleGroupRequest' },
)

export type UpdateRuleGroupRequest = Static<typeof UpdateRuleGroupRequestSchema>

export const UpdateWebACLResponseSchema = Type.Object(
  {
    NextLockToken: Type.Optional(
      Type.Intersect([
        LockTokenSchema,
        Type.Any({
          description:
            'A token used for optimistic locking. WAF returns this token to your <code>update</code> requests. You use <code>NextLockToken</code> in the same manner as you use <code>LockToken</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateWebACLResponse' },
)

export type UpdateWebACLResponse = Static<typeof UpdateWebACLResponseSchema>

export const UpdateWebACLRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EntityNameSchema,
      Type.Any({
        description:
          'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
      }),
    ]),
    Scope: Type.Intersect([
      ScopeSchema,
      Type.Any({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
    ]),
    Id: Type.Intersect([
      EntityIdSchema,
      Type.Any({
        description:
          'The unique identifier for the web ACL. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
    ]),
    DefaultAction: Type.Intersect([
      DefaultActionSchema,
      Type.Any({
        description:
          'The action to perform if none of the <code>Rules</code> contained in the <code>WebACL</code> match. ',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        EntityDescriptionSchema,
        Type.Any({ description: 'A description of the web ACL that helps with identification. ' }),
      ]),
    ),
    Rules: Type.Optional(
      Type.Intersect([
        RulesSchema,
        Type.Any({
          description:
            'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
        }),
      ]),
    ),
    VisibilityConfig: Type.Intersect([
      VisibilityConfigSchema,
      Type.Any({
        description:
          'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
      }),
    ]),
    LockToken: Type.Intersect([
      LockTokenSchema,
      Type.Any({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
    ]),
    CustomResponseBodies: Type.Optional(
      Type.Intersect([
        CustomResponseBodiesSchema,
        Type.Any({
          description:
            '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the web ACL, and then use them in the rules and default actions that you define in the web ACL. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
      ]),
    ),
    CaptchaConfig: Type.Optional(
      Type.Intersect([
        CaptchaConfigSchema,
        Type.Any({
          description:
            "Specifies how WAF should handle <code>CAPTCHA</code> evaluations for rules that don't have their own <code>CaptchaConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>CaptchaConfig</code>. ",
        }),
      ]),
    ),
    ChallengeConfig: Type.Optional(
      Type.Intersect([
        ChallengeConfigSchema,
        Type.Any({
          description:
            "Specifies how WAF should handle challenge evaluations for rules that don't have their own <code>ChallengeConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>ChallengeConfig</code>. ",
        }),
      ]),
    ),
    TokenDomains: Type.Optional(
      Type.Intersect([
        TokenDomainsSchema,
        Type.Any({
          description:
            '<p>Specifies the domains that WAF should accept in a web request token. This enables the use of tokens across multiple protected websites. When WAF provides a token, it uses the domain of the Amazon Web Services resource that the web ACL is protecting. If you don\'t specify a list of token domains, WAF accepts tokens only for the domain of the protected resource. With a token domain list, WAF accepts the resource\'s host domain plus all domains in the token domain list, including their prefixed subdomains.</p> <p>Example JSON: <code>"TokenDomains": { "mywebsite.com", "myotherwebsite.com" }</code> </p> <p>Public suffixes aren\'t allowed. For example, you can\'t use <code>usa.gov</code> or <code>co.uk</code> as token domains.</p>',
        }),
      ]),
    ),
    AssociationConfig: Type.Optional(
      Type.Intersect([
        AssociationConfigSchema,
        Type.Any({
          description:
            '<p>Specifies custom configurations for the associations between the web ACL and protected resources. </p> <p>Use this to customize the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateWebACLRequest' },
)

export type UpdateWebACLRequest = Static<typeof UpdateWebACLRequestSchema>

export const AssociatedResourceTypeSchema = Type.Literal('CLOUDFRONT', {
  ref: 'AssociatedResourceType',
})

export type AssociatedResourceType = Static<typeof AssociatedResourceTypeSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
