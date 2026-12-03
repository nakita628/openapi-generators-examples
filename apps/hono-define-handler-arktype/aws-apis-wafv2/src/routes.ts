import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AssociateWebACLResponseSchema = type({})

export type AssociateWebACLResponse = typeof AssociateWebACLResponseSchema.infer

export const ResourceArnSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ResourceArn = typeof ResourceArnSchema.infer

export const AssociateWebACLRequestSchema = type({
  WebACLArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the web ACL that you want to associate with the resource.',
    ),
  ),
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the resource to associate with the web ACL. </p> <p>The ARN must be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:<i>partition</i>:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Amazon API Gateway REST API: <code>arn:<i>partition</i>:apigateway:<i>region</i>::/restapis/<i>api-id</i>/stages/<i>stage-name</i> </code> </p> </li> <li> <p>For an AppSync GraphQL API: <code>arn:<i>partition</i>:appsync:<i>region</i>:<i>account-id</i>:apis/<i>GraphQLApiId</i> </code> </p> </li> <li> <p>For an Amazon Cognito user pool: <code>arn:<i>partition</i>:cognito-idp:<i>region</i>:<i>account-id</i>:userpool/<i>user-pool-id</i> </code> </p> </li> <li> <p>For an App Runner service: <code>arn:<i>partition</i>:apprunner:<i>region</i>:<i>account-id</i>:service/<i>apprunner-service-name</i>/<i>apprunner-service-id</i> </code> </p> </li> </ul>',
    ),
  ),
})

export type AssociateWebACLRequest = typeof AssociateWebACLRequestSchema.infer

export const WAFInternalErrorExceptionSchema = type('unknown')

export type WAFInternalErrorException = typeof WAFInternalErrorExceptionSchema.infer

export const WAFInvalidParameterExceptionSchema = type('unknown')

export type WAFInvalidParameterException = typeof WAFInvalidParameterExceptionSchema.infer

export const WAFNonexistentItemExceptionSchema = type('unknown')

export type WAFNonexistentItemException = typeof WAFNonexistentItemExceptionSchema.infer

export const WAFUnavailableEntityExceptionSchema = type('unknown')

export type WAFUnavailableEntityException = typeof WAFUnavailableEntityExceptionSchema.infer

export const WAFInvalidOperationExceptionSchema = type('unknown')

export type WAFInvalidOperationException = typeof WAFInvalidOperationExceptionSchema.infer

export const ConsumedCapacitySchema = type('number.integer >= 0')

export type ConsumedCapacity = typeof ConsumedCapacitySchema.infer

export const CheckCapacityResponseSchema = type({
  'Capacity?': type(ConsumedCapacitySchema).and(
    type('unknown').describe('The capacity required by the rules and scope.'),
  ),
})

export type CheckCapacityResponse = typeof CheckCapacityResponseSchema.infer

export const ScopeSchema = type("'CLOUDFRONT' | 'REGIONAL'")

export type Scope = typeof ScopeSchema.infer

export const EntityNameSchema = type('string')
  .and(/^[\w\-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type EntityName = typeof EntityNameSchema.infer

export const RulePrioritySchema = type('number.integer >= 0')

export type RulePriority = typeof RulePrioritySchema.infer

export const SearchStringSchema = type('string')

export type SearchString = typeof SearchStringSchema.infer

export const FieldToMatchDataSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type FieldToMatchData = typeof FieldToMatchDataSchema.infer

export const SingleHeaderSchema = type({
  Name: type(FieldToMatchDataSchema).and(
    type('unknown').describe('The name of the query header to inspect.'),
  ),
}).describe(
  '<p>Inspect one of the headers in the web request, identified by name, for example, <code>User-Agent</code> or <code>Referer</code>. The name isn\'t case sensitive.</p> <p>You can filter and inspect all headers with the <code>FieldToMatch</code> setting <code>Headers</code>.</p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>Example JSON: <code>"SingleHeader": { "Name": "haystack" }</code> </p>',
)

export type SingleHeader = typeof SingleHeaderSchema.infer

export const SingleQueryArgumentSchema = type({
  Name: type(FieldToMatchDataSchema).and(
    type('unknown').describe('The name of the query argument to inspect.'),
  ),
}).describe(
  '<p>Inspect one query argument in the web request, identified by name, for example <i>UserName</i> or <i>SalesRegion</i>. The name isn\'t case sensitive. </p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>Example JSON: <code>"SingleQueryArgument": { "Name": "myArgument" }</code> </p>',
)

export type SingleQueryArgument = typeof SingleQueryArgumentSchema.infer

export const AllQueryArgumentsSchema = type({}).describe(
  '<p>Inspect all query arguments of the web request. </p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"AllQueryArguments": {}</code> </p>',
)

export type AllQueryArguments = typeof AllQueryArgumentsSchema.infer

export const UriPathSchema = type({}).describe(
  '<p>Inspect the path component of the URI of the web request. This is the part of the web request that identifies a resource. For example, <code>/images/daily-ad.jpg</code>.</p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"UriPath": {}</code> </p>',
)

export type UriPath = typeof UriPathSchema.infer

export const QueryStringSchema = type({}).describe(
  '<p>Inspect the query string of the web request. This is the part of a URL that appears after a <code>?</code> character, if any.</p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"QueryString": {}</code> </p>',
)

export type QueryString = typeof QueryStringSchema.infer

export const OversizeHandlingSchema = type("'CONTINUE' | 'MATCH' | 'NO_MATCH'")

export type OversizeHandling = typeof OversizeHandlingSchema.infer

export const BodySchema = type({
  'OversizeHandling?': type(OversizeHandlingSchema).and(
    type('unknown').describe(
      '<p>What WAF should do if the body is larger than WAF can inspect. WAF does not support inspecting the entire contents of the web request body if the body exceeds the limit for the resource type. If the body is larger than the limit, the underlying host service only forwards the contents that are below the limit to WAF for inspection. </p> <p>The default limit is 8 KB (8,192 kilobytes) for regional resources and 16 KB (16,384 kilobytes) for CloudFront distributions. For CloudFront distributions, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional processing fees. </p> <p>The options for oversize handling are the following:</p> <ul> <li> <p> <code>CONTINUE</code> - Inspect the body normally, according to the rule inspection criteria. </p> </li> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul> <p>You can combine the <code>MATCH</code> or <code>NO_MATCH</code> settings for oversize handling with your rule and web ACL action settings, so that you block any request whose body is over the limit. </p> <p>Default: <code>CONTINUE</code> </p>',
    ),
  ),
}).describe(
  '<p>Inspect the body of the web request. The body immediately follows the request headers.</p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p>',
)

export type Body = typeof BodySchema.infer

export const MethodSchema = type({}).describe(
  '<p>Inspect the HTTP method of the web request. The method indicates the type of operation that the request is asking the origin to perform. </p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"Method": {}</code> </p>',
)

export type Method = typeof MethodSchema.infer

export const AllSchema = type({}).describe(
  '<p>Inspect all of the elements that WAF has parsed and extracted from the web request component that you\'ve identified in your <a>FieldToMatch</a> specifications. </p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"All": {}</code> </p>',
)

export type All = typeof AllSchema.infer

export const JsonPointerPathSchema = type('string')
  .and(/([\/])|([\/](([^~])|(~[01]))+)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type JsonPointerPath = typeof JsonPointerPathSchema.infer

export const JsonPointerPathsSchema = type(type(JsonPointerPathSchema).array()).and(
  type('unknown[] >= 1'),
)

export type JsonPointerPaths = typeof JsonPointerPathsSchema.infer

export const JsonMatchPatternSchema = type({
  'All?': type(AllSchema).and(
    type('unknown').describe(
      '<p>Match all of the elements. See also <code>MatchScope</code> in <a>JsonBody</a>. </p> <p>You must specify either this setting or the <code>IncludedPaths</code> setting, but not both.</p>',
    ),
  ),
  'IncludedPaths?': type(JsonPointerPathsSchema).and(
    type('unknown').describe(
      '<p>Match only the specified include paths. See also <code>MatchScope</code> in <a>JsonBody</a>. </p> <p>Provide the include paths using JSON Pointer syntax. For example, <code>"IncludedPaths": ["/dogs/0/name", "/dogs/1/name"]</code>. For information about this syntax, see the Internet Engineering Task Force (IETF) documentation <a href="https://tools.ietf.org/html/rfc6901">JavaScript Object Notation (JSON) Pointer</a>. </p> <p>You must specify either this setting or the <code>All</code> setting, but not both.</p> <note> <p>Don\'t use this option to include all paths. Instead, use the <code>All</code> setting. </p> </note>',
    ),
  ),
}).describe(
  'The patterns to look for in the JSON body. WAF inspects the results of these pattern matches against the rule inspection criteria. This is used with the <a>FieldToMatch</a> option <code>JsonBody</code>. ',
)

export type JsonMatchPattern = typeof JsonMatchPatternSchema.infer

export const JsonMatchScopeSchema = type("'ALL' | 'KEY' | 'VALUE'")

export type JsonMatchScope = typeof JsonMatchScopeSchema.infer

export const BodyParsingFallbackBehaviorSchema = type("'MATCH' | 'NO_MATCH' | 'EVALUATE_AS_STRING'")

export type BodyParsingFallbackBehavior = typeof BodyParsingFallbackBehaviorSchema.infer

export const JsonBodySchema = type({
  MatchPattern: type(JsonMatchPatternSchema).and(
    type('unknown').describe(
      'The patterns to look for in the JSON body. WAF inspects the results of these pattern matches against the rule inspection criteria. ',
    ),
  ),
  MatchScope: type(JsonMatchScopeSchema).and(
    type('unknown').describe(
      'The parts of the JSON to match against using the <code>MatchPattern</code>. If you specify <code>All</code>, WAF matches against keys and values. ',
    ),
  ),
  'InvalidFallbackBehavior?': type(BodyParsingFallbackBehaviorSchema).and(
    type('unknown').describe(
      '<p>What WAF should do if it fails to completely parse the JSON body. The options are the following:</p> <ul> <li> <p> <code>EVALUATE_AS_STRING</code> - Inspect the body as plain text. WAF applies the text transformations and inspection criteria that you defined for the JSON inspection to the body text string.</p> </li> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul> <p>If you don\'t provide this setting, WAF parses and evaluates the content only up to the first parsing failure that it encounters. </p> <p>WAF does its best to parse the entire JSON body, but might be forced to stop for reasons such as invalid characters, duplicate keys, truncation, and any content whose root node isn\'t an object or an array. </p> <p>WAF parses the JSON in the following examples as two valid key, value pairs: </p> <ul> <li> <p>Missing comma: <code>{"key1":"value1""key2":"value2"}</code> </p> </li> <li> <p>Missing colon: <code>{"key1":"value1","key2""value2"}</code> </p> </li> <li> <p>Extra colons: <code>{"key1"::"value1","key2""value2"}</code> </p> </li> </ul>',
    ),
  ),
  'OversizeHandling?': type(OversizeHandlingSchema).and(
    type('unknown').describe(
      '<p>What WAF should do if the body is larger than WAF can inspect. WAF does not support inspecting the entire contents of the web request body if the body exceeds the limit for the resource type. If the body is larger than the limit, the underlying host service only forwards the contents that are below the limit to WAF for inspection. </p> <p>The default limit is 8 KB (8,192 kilobytes) for regional resources and 16 KB (16,384 kilobytes) for CloudFront distributions. For CloudFront distributions, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional processing fees. </p> <p>The options for oversize handling are the following:</p> <ul> <li> <p> <code>CONTINUE</code> - Inspect the body normally, according to the rule inspection criteria. </p> </li> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul> <p>You can combine the <code>MATCH</code> or <code>NO_MATCH</code> settings for oversize handling with your rule and web ACL action settings, so that you block any request whose body is over the limit. </p> <p>Default: <code>CONTINUE</code> </p>',
    ),
  ),
}).describe(
  '<p>Inspect the body of the web request as JSON. The body immediately follows the request headers. </p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>Use the specifications in this object to indicate which parts of the JSON body to inspect using the rule\'s inspection criteria. WAF inspects only the parts of the JSON that result from the matches that you indicate. </p> <p>Example JSON: <code>"JsonBody": { "MatchPattern": { "All": {} }, "MatchScope": "ALL" }</code> </p>',
)

export type JsonBody = typeof JsonBodySchema.infer

export const HeaderNamesSchema = type(type(FieldToMatchDataSchema).array()).and(
  type('1 <= unknown[] <= 199'),
)

export type HeaderNames = typeof HeaderNamesSchema.infer

export const HeaderMatchPatternSchema = type({
  'All?': type(AllSchema).and(type('unknown').describe('Inspect all headers. ')),
  'IncludedHeaders?': type(HeaderNamesSchema).and(
    type('unknown').describe(
      'Inspect only the headers that have a key that matches one of the strings specified here. ',
    ),
  ),
  'ExcludedHeaders?': type(HeaderNamesSchema).and(
    type('unknown').describe(
      "Inspect only the headers whose keys don't match any of the strings specified here. ",
    ),
  ),
}).describe(
  '<p>The filter to use to identify the subset of headers to inspect in a web request. </p> <p>You must specify exactly one setting: either <code>All</code>, <code>IncludedHeaders</code>, or <code>ExcludedHeaders</code>.</p> <p>Example JSON: <code>"MatchPattern": { "ExcludedHeaders": {"KeyToExclude1", "KeyToExclude2"} }</code> </p>',
)

export type HeaderMatchPattern = typeof HeaderMatchPatternSchema.infer

export const MapMatchScopeSchema = type("'ALL' | 'KEY' | 'VALUE'")

export type MapMatchScope = typeof MapMatchScopeSchema.infer

export const HeadersSchema = type({
  MatchPattern: type(HeaderMatchPatternSchema).and(
    type('unknown').describe(
      '<p>The filter to use to identify the subset of headers to inspect in a web request. </p> <p>You must specify exactly one setting: either <code>All</code>, <code>IncludedHeaders</code>, or <code>ExcludedHeaders</code>.</p> <p>Example JSON: <code>"MatchPattern": { "ExcludedHeaders": {"KeyToExclude1", "KeyToExclude2"} }</code> </p>',
    ),
  ),
  MatchScope: type(MapMatchScopeSchema).and(
    type('unknown').describe(
      'The parts of the headers to match with the rule inspection criteria. If you specify <code>All</code>, WAF inspects both keys and values. ',
    ),
  ),
  OversizeHandling: type(OversizeHandlingSchema).and(
    type('unknown').describe(
      '<p>What WAF should do if the headers of the request are larger than WAF can inspect. WAF does not support inspecting the entire contents of request headers when they exceed 8 KB (8192 bytes) or 200 total headers. The underlying host service forwards a maximum of 200 headers and at most 8 KB of header contents to WAF. </p> <p>The options for oversize handling are the following:</p> <ul> <li> <p> <code>CONTINUE</code> - Inspect the headers normally, according to the rule inspection criteria. </p> </li> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>Inspect all headers in the web request. You can specify the parts of the headers to inspect and you can narrow the set of headers to inspect by including or excluding specific keys.</p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>If you want to inspect just the value of a single header, use the <code>SingleHeader</code> <code>FieldToMatch</code> setting instead.</p> <p>Example JSON: <code>"Headers": { "MatchPattern": { "All": {} }, "MatchScope": "KEY", "OversizeHandling": "MATCH" }</code> </p>',
)

export type Headers = typeof HeadersSchema.infer

export const SingleCookieNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))

export type SingleCookieName = typeof SingleCookieNameSchema.infer

export const CookieNamesSchema = type(type(SingleCookieNameSchema).array()).and(
  type('1 <= unknown[] <= 199'),
)

export type CookieNames = typeof CookieNamesSchema.infer

export const CookieMatchPatternSchema = type({
  'All?': type(AllSchema).and(type('unknown').describe('Inspect all cookies. ')),
  'IncludedCookies?': type(CookieNamesSchema).and(
    type('unknown').describe(
      'Inspect only the cookies that have a key that matches one of the strings specified here. ',
    ),
  ),
  'ExcludedCookies?': type(CookieNamesSchema).and(
    type('unknown').describe(
      "Inspect only the cookies whose keys don't match any of the strings specified here. ",
    ),
  ),
}).describe(
  '<p>The filter to use to identify the subset of cookies to inspect in a web request. </p> <p>You must specify exactly one setting: either <code>All</code>, <code>IncludedCookies</code>, or <code>ExcludedCookies</code>.</p> <p>Example JSON: <code>"MatchPattern": { "IncludedCookies": {"KeyToInclude1", "KeyToInclude2", "KeyToInclude3"} }</code> </p>',
)

export type CookieMatchPattern = typeof CookieMatchPatternSchema.infer

export const CookiesSchema = type({
  MatchPattern: type(CookieMatchPatternSchema).and(
    type('unknown').describe(
      '<p>The filter to use to identify the subset of cookies to inspect in a web request. </p> <p>You must specify exactly one setting: either <code>All</code>, <code>IncludedCookies</code>, or <code>ExcludedCookies</code>.</p> <p>Example JSON: <code>"MatchPattern": { "IncludedCookies": {"KeyToInclude1", "KeyToInclude2", "KeyToInclude3"} }</code> </p>',
    ),
  ),
  MatchScope: type(MapMatchScopeSchema).and(
    type('unknown').describe(
      'The parts of the cookies to inspect with the rule inspection criteria. If you specify <code>All</code>, WAF inspects both keys and values. ',
    ),
  ),
  OversizeHandling: type(OversizeHandlingSchema).and(
    type('unknown').describe(
      '<p>What WAF should do if the cookies of the request are larger than WAF can inspect. WAF does not support inspecting the entire contents of request cookies when they exceed 8 KB (8192 bytes) or 200 total cookies. The underlying host service forwards a maximum of 200 cookies and at most 8 KB of cookie contents to WAF. </p> <p>The options for oversize handling are the following:</p> <ul> <li> <p> <code>CONTINUE</code> - Inspect the cookies normally, according to the rule inspection criteria. </p> </li> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>Inspect the cookies in the web request. You can specify the parts of the cookies to inspect and you can narrow the set of cookies to inspect by including or excluding specific keys.</p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>Example JSON: <code>"Cookies": { "MatchPattern": { "All": {} }, "MatchScope": "KEY", "OversizeHandling": "MATCH" }</code> </p>',
)

export type Cookies = typeof CookiesSchema.infer

export const FieldToMatchSchema = type({
  'SingleHeader?': type(SingleHeaderSchema).and(
    type('unknown').describe(
      '<p>Inspect a single header. Provide the name of the header to inspect, for example, <code>User-Agent</code> or <code>Referer</code>. This setting isn\'t case sensitive.</p> <p>Example JSON: <code>"SingleHeader": { "Name": "haystack" }</code> </p> <p>Alternately, you can filter and inspect all headers with the <code>Headers</code> <code>FieldToMatch</code> setting. </p>',
    ),
  ),
  'SingleQueryArgument?': type(SingleQueryArgumentSchema).and(
    type('unknown').describe(
      '<p>Inspect a single query argument. Provide the name of the query argument to inspect, such as <i>UserName</i> or <i>SalesRegion</i>. The name can be up to 30 characters long and isn\'t case sensitive. </p> <p>Example JSON: <code>"SingleQueryArgument": { "Name": "myArgument" }</code> </p>',
    ),
  ),
  'AllQueryArguments?': type(AllQueryArgumentsSchema).and(
    type('unknown').describe('Inspect all query arguments. '),
  ),
  'UriPath?': type(UriPathSchema).and(
    type('unknown').describe(
      'Inspect the request URI path. This is the part of the web request that identifies a resource, for example, <code>/images/daily-ad.jpg</code>.',
    ),
  ),
  'QueryString?': type(QueryStringSchema).and(
    type('unknown').describe(
      'Inspect the query string. This is the part of a URL that appears after a <code>?</code> character, if any.',
    ),
  ),
  'Body?': type(BodySchema).and(
    type('unknown').describe(
      "<p>Inspect the request body as plain text. The request body immediately follows the request headers. This is the part of a request that contains any additional data that you want to send to your web server as the HTTP request body, such as data from a form. </p> <p>A limited amount of the request body is forwarded to WAF for inspection by the underlying host service. For regional resources, the limit is 8 KB (8,192 kilobytes) and for CloudFront distributions, the limit is 16 KB (16,384 kilobytes). For CloudFront distributions, you can increase the limit in the web ACL's <code>AssociationConfig</code>, for additional processing fees. </p> <p>For information about how to handle oversized request bodies, see the <code>Body</code> object configuration. </p>",
    ),
  ),
  'Method?': type(MethodSchema).and(
    type('unknown').describe(
      'Inspect the HTTP method. The method indicates the type of operation that the request is asking the origin to perform. ',
    ),
  ),
  'JsonBody?': type(JsonBodySchema).and(
    type('unknown').describe(
      "<p>Inspect the request body as JSON. The request body immediately follows the request headers. This is the part of a request that contains any additional data that you want to send to your web server as the HTTP request body, such as data from a form. </p> <p>A limited amount of the request body is forwarded to WAF for inspection by the underlying host service. For regional resources, the limit is 8 KB (8,192 kilobytes) and for CloudFront distributions, the limit is 16 KB (16,384 kilobytes). For CloudFront distributions, you can increase the limit in the web ACL's <code>AssociationConfig</code>, for additional processing fees. </p> <p>For information about how to handle oversized request bodies, see the <code>JsonBody</code> object configuration. </p>",
    ),
  ),
  'Headers?': type(HeadersSchema).and(
    type('unknown').describe(
      "<p>Inspect the request headers. You must configure scope and pattern matching filters in the <code>Headers</code> object, to define the set of headers to and the parts of the headers that WAF inspects. </p> <p>Only the first 8 KB (8192 bytes) of a request's headers and only the first 200 headers are forwarded to WAF for inspection by the underlying host service. You must configure how to handle any oversize header content in the <code>Headers</code> object. WAF applies the pattern matching filters to the headers that it receives from the underlying host service. </p>",
    ),
  ),
  'Cookies?': type(CookiesSchema).and(
    type('unknown').describe(
      "<p>Inspect the request cookies. You must configure scope and pattern matching filters in the <code>Cookies</code> object, to define the set of cookies and the parts of the cookies that WAF inspects. </p> <p>Only the first 8 KB (8192 bytes) of a request's cookies and only the first 200 cookies are forwarded to WAF for inspection by the underlying host service. You must configure how to handle any oversize cookie content in the <code>Cookies</code> object. WAF applies the pattern matching filters to the cookies that it receives from the underlying host service. </p>",
    ),
  ),
}).describe(
  '<p>The part of the web request that you want WAF to inspect. Include the single <code>FieldToMatch</code> type that you want to inspect, with additional specifications as needed, according to the type. You specify a single request component in <code>FieldToMatch</code> for each rule statement that requires it. To inspect more than one component of the web request, create a separate rule statement for each component.</p> <p>Example JSON for a <code>QueryString</code> field to match: </p> <p> <code> "FieldToMatch": { "QueryString": {} }</code> </p> <p>Example JSON for a <code>Method</code> field to match specification:</p> <p> <code> "FieldToMatch": { "Method": { "Name": "DELETE" } }</code> </p>',
)

export type FieldToMatch = typeof FieldToMatchSchema.infer

export const TextTransformationPrioritySchema = type('number.integer >= 0')

export type TextTransformationPriority = typeof TextTransformationPrioritySchema.infer

export const TextTransformationTypeSchema = type.enumerated(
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
)

export type TextTransformationType = typeof TextTransformationTypeSchema.infer

export const TextTransformationSchema = type({
  Priority: type(TextTransformationPrioritySchema).and(
    type('unknown').describe(
      "Sets the relative processing order for multiple transformations that are defined for a rule statement. WAF processes all transformations, from lowest priority to highest, before inspecting the transformed content. The priorities don't need to be consecutive, but they must all be different. ",
    ),
  ),
  Type: type(TextTransformationTypeSchema).and(
    type('unknown').describe(
      "<p>You can specify the following transformation types:</p> <p> <b>BASE64_DECODE</b> - Decode a <code>Base64</code>-encoded string.</p> <p> <b>BASE64_DECODE_EXT</b> - Decode a <code>Base64</code>-encoded string, but use a forgiving implementation that ignores characters that aren't valid.</p> <p> <b>CMD_LINE</b> - Command-line transformations. These are helpful in reducing effectiveness of attackers who inject an operating system command-line command and use unusual formatting to disguise some or all of the command. </p> <ul> <li> <p>Delete the following characters: <code>\\ \" ' ^</code> </p> </li> <li> <p>Delete spaces before the following characters: <code>/ (</code> </p> </li> <li> <p>Replace the following characters with a space: <code>, ;</code> </p> </li> <li> <p>Replace multiple spaces with one space</p> </li> <li> <p>Convert uppercase letters (A-Z) to lowercase (a-z)</p> </li> </ul> <p> <b>COMPRESS_WHITE_SPACE</b> - Replace these characters with a space character (decimal 32): </p> <ul> <li> <p> <code>\\f</code>, formfeed, decimal 12</p> </li> <li> <p> <code>\\t</code>, tab, decimal 9</p> </li> <li> <p> <code>\\n</code>, newline, decimal 10</p> </li> <li> <p> <code>\\r</code>, carriage return, decimal 13</p> </li> <li> <p> <code>\\v</code>, vertical tab, decimal 11</p> </li> <li> <p>Non-breaking space, decimal 160</p> </li> </ul> <p> <code>COMPRESS_WHITE_SPACE</code> also replaces multiple spaces with one space.</p> <p> <b>CSS_DECODE</b> - Decode characters that were encoded using CSS 2.x escape rules <code>syndata.html#characters</code>. This function uses up to two bytes in the decoding process, so it can help to uncover ASCII characters that were encoded using CSS encoding that wouldn’t typically be encoded. It's also useful in countering evasion, which is a combination of a backslash and non-hexadecimal characters. For example, <code>ja\\vascript</code> for javascript. </p> <p> <b>ESCAPE_SEQ_DECODE</b> - Decode the following ANSI C escape sequences: <code>\\a</code>, <code>\\b</code>, <code>\\f</code>, <code>\\n</code>, <code>\\r</code>, <code>\\t</code>, <code>\\v</code>, <code>\\\\</code>, <code>\\?</code>, <code>\\'</code>, <code>\\\"</code>, <code>\\xHH</code> (hexadecimal), <code>\\0OOO</code> (octal). Encodings that aren't valid remain in the output. </p> <p> <b>HEX_DECODE</b> - Decode a string of hexadecimal characters into a binary.</p> <p> <b>HTML_ENTITY_DECODE</b> - Replace HTML-encoded characters with unencoded characters. <code>HTML_ENTITY_DECODE</code> performs these operations: </p> <ul> <li> <p>Replaces <code>(ampersand)quot;</code> with <code>\"</code> </p> </li> <li> <p>Replaces <code>(ampersand)nbsp;</code> with a non-breaking space, decimal 160</p> </li> <li> <p>Replaces <code>(ampersand)lt;</code> with a \"less than\" symbol</p> </li> <li> <p>Replaces <code>(ampersand)gt;</code> with <code>&gt;</code> </p> </li> <li> <p>Replaces characters that are represented in hexadecimal format, <code>(ampersand)#xhhhh;</code>, with the corresponding characters</p> </li> <li> <p>Replaces characters that are represented in decimal format, <code>(ampersand)#nnnn;</code>, with the corresponding characters</p> </li> </ul> <p> <b>JS_DECODE</b> - Decode JavaScript escape sequences. If a <code>\\</code> <code>u</code> <code>HHHH</code> code is in the full-width ASCII code range of <code>FF01-FF5E</code>, then the higher byte is used to detect and adjust the lower byte. If not, only the lower byte is used and the higher byte is zeroed, causing a possible loss of information. </p> <p> <b>LOWERCASE</b> - Convert uppercase letters (A-Z) to lowercase (a-z). </p> <p> <b>MD5</b> - Calculate an MD5 hash from the data in the input. The computed hash is in a raw binary form. </p> <p> <b>NONE</b> - Specify <code>NONE</code> if you don't want any text transformations. </p> <p> <b>NORMALIZE_PATH</b> - Remove multiple slashes, directory self-references, and directory back-references that are not at the beginning of the input from an input string. </p> <p> <b>NORMALIZE_PATH_WIN</b> - This is the same as <code>NORMALIZE_PATH</code>, but first converts backslash characters to forward slashes. </p> <p> <b>REMOVE_NULLS</b> - Remove all <code>NULL</code> bytes from the input. </p> <p> <b>REPLACE_COMMENTS</b> - Replace each occurrence of a C-style comment (<code>/* ... */</code>) with a single space. Multiple consecutive occurrences are not compressed. Unterminated comments are also replaced with a space (ASCII 0x20). However, a standalone termination of a comment (<code>*/</code>) is not acted upon. </p> <p> <b>REPLACE_NULLS</b> - Replace NULL bytes in the input with space characters (ASCII <code>0x20</code>). </p> <p> <b>SQL_HEX_DECODE</b> - Decode SQL hex data. Example (<code>0x414243</code>) will be decoded to (<code>ABC</code>).</p> <p> <b>URL_DECODE</b> - Decode a URL-encoded value. </p> <p> <b>URL_DECODE_UNI</b> - Like <code>URL_DECODE</code>, but with support for Microsoft-specific <code>%u</code> encoding. If the code is in the full-width ASCII code range of <code>FF01-FF5E</code>, the higher byte is used to detect and adjust the lower byte. Otherwise, only the lower byte is used and the higher byte is zeroed. </p> <p> <b>UTF8_TO_UNICODE</b> - Convert all UTF-8 character sequences to Unicode. This helps input normalization, and minimizing false-positives and false-negatives for non-English languages.</p>",
    ),
  ),
}).describe(
  'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. ',
)

export type TextTransformation = typeof TextTransformationSchema.infer

export const TextTransformationsSchema = type(type(TextTransformationSchema).array()).and(
  type('unknown[] >= 1'),
)

export type TextTransformations = typeof TextTransformationsSchema.infer

export const PositionalConstraintSchema = type(
  "'EXACTLY' | 'STARTS_WITH' | 'ENDS_WITH' | 'CONTAINS' | 'CONTAINS_WORD'",
)

export type PositionalConstraint = typeof PositionalConstraintSchema.infer

export const ByteMatchStatementSchema = type({
  SearchString: type(SearchStringSchema).and(
    type('unknown').describe(
      "<p>A string value that you want WAF to search for. WAF searches only in the part of web requests that you designate for inspection in <a>FieldToMatch</a>. The maximum length of the value is 200 bytes.</p> <p>Valid values depend on the component that you specify for inspection in <code>FieldToMatch</code>:</p> <ul> <li> <p> <code>Method</code>: The HTTP method that you want WAF to search for. This indicates the type of operation specified in the request. </p> </li> <li> <p> <code>UriPath</code>: The value that you want WAF to search for in the URI path, for example, <code>/images/daily-ad.jpg</code>. </p> </li> </ul> <p>If <code>SearchString</code> includes alphabetic characters A-Z and a-z, note that the value is case sensitive.</p> <p> <b>If you're using the WAF API</b> </p> <p>Specify a base64-encoded version of the value. The maximum length of the value before you base64-encode it is 200 bytes.</p> <p>For example, suppose the value of <code>Type</code> is <code>HEADER</code> and the value of <code>Data</code> is <code>User-Agent</code>. If you want to search the <code>User-Agent</code> header for the value <code>BadBot</code>, you base64-encode <code>BadBot</code> using MIME base64-encoding and include the resulting value, <code>QmFkQm90</code>, in the value of <code>SearchString</code>.</p> <p> <b>If you're using the CLI or one of the Amazon Web Services SDKs</b> </p> <p>The value that you want WAF to search for. The SDK automatically base64 encodes the value.</p>",
    ),
  ),
  FieldToMatch: type(FieldToMatchSchema).and(
    type('unknown').describe('The part of the web request that you want WAF to inspect. '),
  ),
  TextTransformations: type(TextTransformationsSchema).and(
    type('unknown').describe(
      'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
    ),
  ),
  PositionalConstraint: type(PositionalConstraintSchema).and(
    type('unknown').describe(
      "<p>The area within the portion of the web request that you want WAF to search for <code>SearchString</code>. Valid values include the following:</p> <p> <b>CONTAINS</b> </p> <p>The specified part of the web request must include the value of <code>SearchString</code>, but the location doesn't matter.</p> <p> <b>CONTAINS_WORD</b> </p> <p>The specified part of the web request must include the value of <code>SearchString</code>, and <code>SearchString</code> must contain only alphanumeric characters or underscore (A-Z, a-z, 0-9, or _). In addition, <code>SearchString</code> must be a word, which means that both of the following are true:</p> <ul> <li> <p> <code>SearchString</code> is at the beginning of the specified part of the web request or is preceded by a character other than an alphanumeric character or underscore (_). Examples include the value of a header and <code>;BadBot</code>.</p> </li> <li> <p> <code>SearchString</code> is at the end of the specified part of the web request or is followed by a character other than an alphanumeric character or underscore (_), for example, <code>BadBot;</code> and <code>-BadBot;</code>.</p> </li> </ul> <p> <b>EXACTLY</b> </p> <p>The value of the specified part of the web request must exactly match the value of <code>SearchString</code>.</p> <p> <b>STARTS_WITH</b> </p> <p>The value of <code>SearchString</code> must appear at the beginning of the specified part of the web request.</p> <p> <b>ENDS_WITH</b> </p> <p>The value of <code>SearchString</code> must appear at the end of the specified part of the web request.</p>",
    ),
  ),
}).describe(
  'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
)

export type ByteMatchStatement = typeof ByteMatchStatementSchema.infer

export const SensitivityLevelSchema = type("'LOW' | 'HIGH'")

export type SensitivityLevel = typeof SensitivityLevelSchema.infer

export const SqliMatchStatementSchema = type({
  FieldToMatch: type(FieldToMatchSchema).and(
    type('unknown').describe('The part of the web request that you want WAF to inspect. '),
  ),
  TextTransformations: type(TextTransformationsSchema).and(
    type('unknown').describe(
      'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
    ),
  ),
  'SensitivityLevel?': type(SensitivityLevelSchema).and(
    type('unknown').describe(
      '<p>The sensitivity that you want WAF to use to inspect for SQL injection attacks. </p> <p> <code>HIGH</code> detects more attacks, but might generate more false positives, especially if your web requests frequently contain unusual strings. For information about identifying and mitigating false positives, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-testing.html">Testing and tuning</a> in the <i>WAF Developer Guide</i>.</p> <p> <code>LOW</code> is generally a better choice for resources that already have other protections against SQL injection attacks or that have a low tolerance for false positives. </p> <p>Default: <code>LOW</code> </p>',
    ),
  ),
}).describe(
  'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
)

export type SqliMatchStatement = typeof SqliMatchStatementSchema.infer

export const XssMatchStatementSchema = type({
  FieldToMatch: type(FieldToMatchSchema).and(
    type('unknown').describe('The part of the web request that you want WAF to inspect. '),
  ),
  TextTransformations: type(TextTransformationsSchema).and(
    type('unknown').describe(
      'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
    ),
  ),
}).describe(
  'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
)

export type XssMatchStatement = typeof XssMatchStatementSchema.infer

export const ComparisonOperatorSchema = type("'EQ' | 'NE' | 'LE' | 'LT' | 'GE' | 'GT'")

export type ComparisonOperator = typeof ComparisonOperatorSchema.infer

export const SizeSchema = type('number.integer >= 0 & number.integer <= 21474836480')

export type Size = typeof SizeSchema.infer

export const SizeConstraintStatementSchema = type({
  FieldToMatch: type(FieldToMatchSchema).and(
    type('unknown').describe('The part of the web request that you want WAF to inspect. '),
  ),
  ComparisonOperator: type(ComparisonOperatorSchema).and(
    type('unknown').describe(
      'The operator to use to compare the request part to the size setting. ',
    ),
  ),
  Size: type(SizeSchema).and(
    type('unknown').describe(
      'The size, in byte, to compare to the request part, after any transformations.',
    ),
  ),
  TextTransformations: type(TextTransformationsSchema).and(
    type('unknown').describe(
      'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
    ),
  ),
}).describe(
  '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
)

export type SizeConstraintStatement = typeof SizeConstraintStatementSchema.infer

export const CountryCodeSchema = type.enumerated(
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
)

export type CountryCode = typeof CountryCodeSchema.infer

export const CountryCodesSchema = type(type(CountryCodeSchema).array()).and(type('unknown[] >= 1'))

export type CountryCodes = typeof CountryCodesSchema.infer

export const ForwardedIPHeaderNameSchema = type('string')
  .and(/^[a-zA-Z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ForwardedIPHeaderName = typeof ForwardedIPHeaderNameSchema.infer

export const FallbackBehaviorSchema = type("'MATCH' | 'NO_MATCH'")

export type FallbackBehavior = typeof FallbackBehaviorSchema.infer

export const ForwardedIPConfigSchema = type({
  HeaderName: type(ForwardedIPHeaderNameSchema).and(
    type('unknown').describe(
      "<p>The name of the HTTP header to use for the IP address. For example, to use the X-Forwarded-For (XFF) header, set this to <code>X-Forwarded-For</code>.</p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note>",
    ),
  ),
  FallbackBehavior: type(FallbackBehaviorSchema).and(
    type('unknown').describe(
      "<p>The match status to assign to the web request if the request doesn't have a valid IP address in the specified position.</p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>You can specify the following fallback behaviors:</p> <ul> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul>",
    ),
  ),
}).describe(
  "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This configuration is used for <a>GeoMatchStatement</a> and <a>RateBasedStatement</a>. For <a>IPSetReferenceStatement</a>, use <a>IPSetForwardedIPConfig</a> instead. </p> <p>WAF only evaluates the first IP address found in the specified HTTP header. </p>",
)

export type ForwardedIPConfig = typeof ForwardedIPConfigSchema.infer

export const GeoMatchStatementSchema = type({
  'CountryCodes?': type(CountryCodesSchema).and(
    type('unknown').describe(
      '<p>An array of two-character country codes that you want to match against, for example, <code>[ "US", "CN" ]</code>, from the alpha-2 country ISO codes of the ISO 3166 international standard. </p> <p>When you use a geo match statement just for the region and country labels that it adds to requests, you still have to supply a country code for the rule to evaluate. In this case, you configure the rule to only count matching requests, but it will still generate logging and count metrics for any matches. You can reduce the logging and metrics that the rule produces by specifying a country that\'s unlikely to be a source of traffic to your site.</p>',
    ),
  ),
  'ForwardedIPConfig?': type(ForwardedIPConfigSchema).and(
    type('unknown').describe(
      "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note>",
    ),
  ),
}).describe(
  '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
)

export type GeoMatchStatement = typeof GeoMatchStatementSchema.infer

export const ExcludedRuleSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the rule whose action you want to override to <code>Count</code>.',
    ),
  ),
}).describe(
  '<p>Specifies a single rule in a rule group whose action you want to override to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
)

export type ExcludedRule = typeof ExcludedRuleSchema.infer

export const ExcludedRulesSchema = type(type(ExcludedRuleSchema).array()).and(
  type('unknown[] <= 100'),
)

export type ExcludedRules = typeof ExcludedRulesSchema.infer

export const ResponseStatusCodeSchema = type('number.integer >= 200 & number.integer <= 599')

export type ResponseStatusCode = typeof ResponseStatusCodeSchema.infer

export const CustomHTTPHeaderNameSchema = type('string')
  .and(/^[a-zA-Z0-9._$-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type CustomHTTPHeaderName = typeof CustomHTTPHeaderNameSchema.infer

export const CustomHTTPHeaderValueSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type CustomHTTPHeaderValue = typeof CustomHTTPHeaderValueSchema.infer

export const CustomHTTPHeaderSchema = type({
  Name: type(CustomHTTPHeaderNameSchema).and(
    type('unknown').describe(
      '<p>The name of the custom header. </p> <p>For custom request header insertion, when WAF inserts the header into the request, it prefixes this name <code>x-amzn-waf-</code>, to avoid confusion with the headers that are already in the request. For example, for the header name <code>sample</code>, WAF inserts the header <code>x-amzn-waf-sample</code>.</p>',
    ),
  ),
  Value: type(CustomHTTPHeaderValueSchema).and(
    type('unknown').describe('The value of the custom header.'),
  ),
}).describe(
  'A custom header for custom request and response handling. This is used in <a>CustomResponse</a> and <a>CustomRequestHandling</a>.',
)

export type CustomHTTPHeader = typeof CustomHTTPHeaderSchema.infer

export const CustomHTTPHeadersSchema = type(type(CustomHTTPHeaderSchema).array()).and(
  type('unknown[] >= 1'),
)

export type CustomHTTPHeaders = typeof CustomHTTPHeadersSchema.infer

export const CustomResponseSchema = type({
  ResponseCode: type(ResponseStatusCodeSchema).and(
    type('unknown').describe(
      '<p>The HTTP status code to return to the client. </p> <p>For a list of status codes that you can use in your custom responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/customizing-the-response-status-codes.html">Supported status codes for custom response</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
  'CustomResponseBodyKey?': type(EntityNameSchema).and(
    type('unknown').describe(
      'References the response body that you want WAF to return to the web request client. You can define a custom response for a rule action or a default web ACL action that is set to block. To do this, you first define the response body key and value in the <code>CustomResponseBodies</code> setting for the <a>WebACL</a> or <a>RuleGroup</a> where you want to use it. Then, in the rule action or web ACL default action <code>BlockAction</code> setting, you reference the response body using this key. ',
    ),
  ),
  'ResponseHeaders?': type(CustomHTTPHeadersSchema).and(
    type('unknown').describe(
      '<p>The HTTP headers to use in the response. Duplicate header names are not allowed. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
}).describe(
  '<p>A custom response to send to the client. You can define a custom response for rule actions and default web ACL actions that are set to <a>BlockAction</a>. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
)

export type CustomResponse = typeof CustomResponseSchema.infer

export const BlockActionSchema = type({
  'CustomResponse?': type(CustomResponseSchema).and(
    type('unknown').describe(
      '<p>Defines a custom response for the web request.</p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
}).describe(
  '<p>Specifies that WAF should block the request and optionally defines additional custom handling for the response to the web request.</p> <p>This is used in the context of other settings, for example to specify values for <a>RuleAction</a> and web ACL <a>DefaultAction</a>. </p>',
)

export type BlockAction = typeof BlockActionSchema.infer

export const CustomRequestHandlingSchema = type({
  InsertHeaders: type(CustomHTTPHeadersSchema).and(
    type('unknown').describe(
      '<p>The HTTP headers to insert into the request. Duplicate header names are not allowed. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
}).describe(
  '<p>Custom request handling behavior that inserts custom headers into a web request. You can add custom request handling for WAF to use when the rule action doesn\'t block the request. For example, <code>CaptchaAction</code> for requests with valid t okens, and <code>AllowAction</code>. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
)

export type CustomRequestHandling = typeof CustomRequestHandlingSchema.infer

export const AllowActionSchema = type({
  'CustomRequestHandling?': type(CustomRequestHandlingSchema).and(
    type('unknown').describe(
      '<p>Defines custom handling for the web request.</p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
}).describe(
  '<p>Specifies that WAF should allow the request and optionally defines additional custom handling for the request.</p> <p>This is used in the context of other settings, for example to specify values for <a>RuleAction</a> and web ACL <a>DefaultAction</a>. </p>',
)

export type AllowAction = typeof AllowActionSchema.infer

export const CountActionSchema = type({
  'CustomRequestHandling?': type(CustomRequestHandlingSchema).and(
    type('unknown').describe(
      '<p>Defines custom handling for the web request.</p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
}).describe(
  '<p>Specifies that WAF should count the request. Optionally defines additional custom handling for the request.</p> <p>This is used in the context of other settings, for example to specify values for <a>RuleAction</a> and web ACL <a>DefaultAction</a>. </p>',
)

export type CountAction = typeof CountActionSchema.infer

export const CaptchaActionSchema = type({
  'CustomRequestHandling?': type(CustomRequestHandlingSchema).and(
    type('unknown').describe(
      '<p>Defines custom handling for the web request, used when the <code>CAPTCHA</code> inspection determines that the request\'s token is valid and unexpired.</p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
}).describe(
  "<p>Specifies that WAF should run a <code>CAPTCHA</code> check against the request: </p> <ul> <li> <p>If the request includes a valid, unexpired <code>CAPTCHA</code> token, WAF applies any custom request handling and labels that you've configured and then allows the web request inspection to proceed to the next rule, similar to a <code>CountAction</code>. </p> </li> <li> <p>If the request doesn't include a valid, unexpired token, WAF discontinues the web ACL evaluation of the request and blocks it from going to its intended destination.</p> <p>WAF generates a response that it sends back to the client, which includes the following: </p> <ul> <li> <p>The header <code>x-amzn-waf-action</code> with a value of <code>captcha</code>. </p> </li> <li> <p>The HTTP status code <code>405 Method Not Allowed</code>. </p> </li> <li> <p>If the request contains an <code>Accept</code> header with a value of <code>text/html</code>, the response includes a <code>CAPTCHA</code> JavaScript page interstitial. </p> </li> </ul> </li> </ul> <p>You can configure the expiration time in the <code>CaptchaConfig</code> <code>ImmunityTimeProperty</code> setting at the rule and web ACL level. The rule setting overrides the web ACL setting. </p> <p>This action option is available for rules. It isn't available for web ACL default actions. </p>",
)

export type CaptchaAction = typeof CaptchaActionSchema.infer

export const ChallengeActionSchema = type({
  'CustomRequestHandling?': type(CustomRequestHandlingSchema).and(
    type('unknown').describe(
      '<p>Defines custom handling for the web request, used when the challenge inspection determines that the request\'s token is valid and unexpired.</p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
}).describe(
  "<p>Specifies that WAF should run a <code>Challenge</code> check against the request to verify that the request is coming from a legitimate client session: </p> <ul> <li> <p>If the request includes a valid, unexpired challenge token, WAF applies any custom request handling and labels that you've configured and then allows the web request inspection to proceed to the next rule, similar to a <code>CountAction</code>. </p> </li> <li> <p>If the request doesn't include a valid, unexpired challenge token, WAF discontinues the web ACL evaluation of the request and blocks it from going to its intended destination.</p> <p>WAF then generates a challenge response that it sends back to the client, which includes the following: </p> <ul> <li> <p>The header <code>x-amzn-waf-action</code> with a value of <code>challenge</code>. </p> </li> <li> <p>The HTTP status code <code>202 Request Accepted</code>. </p> </li> <li> <p>If the request contains an <code>Accept</code> header with a value of <code>text/html</code>, the response includes a JavaScript page interstitial with a challenge script. </p> </li> </ul> <p>Challenges run silent browser interrogations in the background, and don't generally affect the end user experience. </p> <p>A challenge enforces token acquisition using an interstitial JavaScript challenge that inspects the client session for legitimate behavior. The challenge blocks bots or at least increases the cost of operating sophisticated bots. </p> <p>After the client session successfully responds to the challenge, it receives a new token from WAF, which the challenge script uses to resubmit the original request. </p> </li> </ul> <p>You can configure the expiration time in the <code>ChallengeConfig</code> <code>ImmunityTimeProperty</code> setting at the rule and web ACL level. The rule setting overrides the web ACL setting. </p> <p>This action option is available for rules. It isn't available for web ACL default actions. </p>",
)

export type ChallengeAction = typeof ChallengeActionSchema.infer

export const RuleActionSchema = type({
  'Block?': type(BlockActionSchema).and(
    type('unknown').describe('Instructs WAF to block the web request.'),
  ),
  'Allow?': type(AllowActionSchema).and(
    type('unknown').describe('Instructs WAF to allow the web request.'),
  ),
  'Count?': type(CountActionSchema).and(
    type('unknown').describe(
      'Instructs WAF to count the web request and then continue evaluating the request using the remaining rules in the web ACL.',
    ),
  ),
  'Captcha?': type(CaptchaActionSchema).and(
    type('unknown').describe(
      'Instructs WAF to run a <code>CAPTCHA</code> check against the web request.',
    ),
  ),
  'Challenge?': type(ChallengeActionSchema).and(
    type('unknown').describe(
      'Instructs WAF to run a <code>Challenge</code> check against the web request.',
    ),
  ),
}).describe(
  "The action that WAF should take on a web request when it matches a rule's statement. Settings at the web ACL level can override the rule action setting. ",
)

export type RuleAction = typeof RuleActionSchema.infer

export const RuleActionOverrideSchema = type({
  Name: type(EntityNameSchema).and(type('unknown').describe('The name of the rule to override.')),
  ActionToUse: type(RuleActionSchema).and(
    type('unknown').describe(
      'The override action to use, in place of the configured action of the rule in the rule group. ',
    ),
  ),
}).describe(
  '<p>Action setting to use in the place of a rule action that is configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
)

export type RuleActionOverride = typeof RuleActionOverrideSchema.infer

export const RuleActionOverridesSchema = type(type(RuleActionOverrideSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type RuleActionOverrides = typeof RuleActionOverridesSchema.infer

export const RuleGroupReferenceStatementSchema = type({
  ARN: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the entity.'),
  ),
  'ExcludedRules?': type(ExcludedRulesSchema).and(
    type('unknown').describe(
      '<p>Rules in the referenced rule group whose actions are set to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
    ),
  ),
  'RuleActionOverrides?': type(RuleActionOverridesSchema).and(
    type('unknown').describe(
      '<p>Action settings to use in the place of the rule actions that are configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
    ),
  ),
}).describe(
  '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
)

export type RuleGroupReferenceStatement = typeof RuleGroupReferenceStatementSchema.infer

export const ForwardedIPPositionSchema = type("'FIRST' | 'LAST' | 'ANY'")

export type ForwardedIPPosition = typeof ForwardedIPPositionSchema.infer

export const IPSetForwardedIPConfigSchema = type({
  HeaderName: type(ForwardedIPHeaderNameSchema).and(
    type('unknown').describe(
      "<p>The name of the HTTP header to use for the IP address. For example, to use the X-Forwarded-For (XFF) header, set this to <code>X-Forwarded-For</code>.</p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note>",
    ),
  ),
  FallbackBehavior: type(FallbackBehaviorSchema).and(
    type('unknown').describe(
      "<p>The match status to assign to the web request if the request doesn't have a valid IP address in the specified position.</p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>You can specify the following fallback behaviors:</p> <ul> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul>",
    ),
  ),
  Position: type(ForwardedIPPositionSchema).and(
    type('unknown').describe(
      "<p>The position in the header to search for the IP address. The header can contain IP addresses of the original client and also of proxies. For example, the header value could be <code>10.1.1.1, 127.0.0.0, 10.10.10.10</code> where the first IP address identifies the original client and the rest identify proxies that the request went through. </p> <p>The options for this setting are the following: </p> <ul> <li> <p>FIRST - Inspect the first IP address in the list of IP addresses in the header. This is usually the client's original IP.</p> </li> <li> <p>LAST - Inspect the last IP address in the list of IP addresses in the header.</p> </li> <li> <p>ANY - Inspect all IP addresses in the header for a match. If the header contains more than 10 IP addresses, WAF inspects the last 10.</p> </li> </ul>",
    ),
  ),
}).describe(
  "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This configuration is used only for <a>IPSetReferenceStatement</a>. For <a>GeoMatchStatement</a> and <a>RateBasedStatement</a>, use <a>ForwardedIPConfig</a> instead. </p>",
)

export type IPSetForwardedIPConfig = typeof IPSetForwardedIPConfigSchema.infer

export const IPSetReferenceStatementSchema = type({
  ARN: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the <a>IPSet</a> that this statement references.',
    ),
  ),
  'IPSetForwardedIPConfig?': type(IPSetForwardedIPConfigSchema).and(
    type('unknown').describe(
      "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note>",
    ),
  ),
}).describe(
  '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
)

export type IPSetReferenceStatement = typeof IPSetReferenceStatementSchema.infer

export const RegexPatternSetReferenceStatementSchema = type({
  ARN: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the <a>RegexPatternSet</a> that this statement references.',
    ),
  ),
  FieldToMatch: type(FieldToMatchSchema).and(
    type('unknown').describe('The part of the web request that you want WAF to inspect. '),
  ),
  TextTransformations: type(TextTransformationsSchema).and(
    type('unknown').describe(
      'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
    ),
  ),
}).describe(
  '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
)

export type RegexPatternSetReferenceStatement = typeof RegexPatternSetReferenceStatementSchema.infer

export const RateLimitSchema = type('number.integer >= 100 & number.integer <= 2000000000')

export type RateLimit = typeof RateLimitSchema.infer

export const RateBasedStatementAggregateKeyTypeSchema = type("'IP' | 'FORWARDED_IP'")

export type RateBasedStatementAggregateKeyType =
  typeof RateBasedStatementAggregateKeyTypeSchema.infer

export const VendorNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type VendorName = typeof VendorNameSchema.infer

export const VersionKeyStringSchema = type('string')
  .and(/^[\w#:\.\-\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type VersionKeyString = typeof VersionKeyStringSchema.infer

export const LoginPathStringSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type LoginPathString = typeof LoginPathStringSchema.infer

export const PayloadTypeSchema = type("'JSON' | 'FORM_ENCODED'")

export type PayloadType = typeof PayloadTypeSchema.infer

export const FieldIdentifierSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type FieldIdentifier = typeof FieldIdentifierSchema.infer

export const UsernameFieldSchema = type({
  Identifier: type(FieldIdentifierSchema).and(
    type('unknown').describe(
      'The name of the username field. For example <code>/form/username</code>.',
    ),
  ),
}).describe(
  'Details about your login page username field for request inspection, used in the <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code> configuration.',
)

export type UsernameField = typeof UsernameFieldSchema.infer

export const PasswordFieldSchema = type({
  Identifier: type(FieldIdentifierSchema).and(
    type('unknown').describe(
      'The name of the password field. For example <code>/form/password</code>.',
    ),
  ),
}).describe(
  'Details about your login page password field for request inspection, used in the <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code> configuration.',
)

export type PasswordField = typeof PasswordFieldSchema.infer

export const InspectionLevelSchema = type("'COMMON' | 'TARGETED'")

export type InspectionLevel = typeof InspectionLevelSchema.infer

export const AWSManagedRulesBotControlRuleSetSchema = type({
  InspectionLevel: type(InspectionLevelSchema).and(
    type('unknown').describe(
      'The inspection level to use for the Bot Control rule group. The common level is the least expensive. The targeted level includes all common level rules and adds rules with more advanced inspection criteria. For details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-managed-rule-groups-bot.html">WAF Bot Control rule group</a> in the <i>WAF Developer Guide</i>.',
    ),
  ),
}).describe(
  'Details for your use of the Bot Control managed rule group, <code>AWSManagedRulesBotControlRuleSet</code>. This configuration is used in <code>ManagedRuleGroupConfig</code>. ',
)

export type AWSManagedRulesBotControlRuleSet = typeof AWSManagedRulesBotControlRuleSetSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const RequestInspectionSchema = type({
  PayloadType: type(PayloadTypeSchema).and(
    type('unknown').describe(
      'The payload type for your login endpoint, either JSON or form encoded.',
    ),
  ),
  UsernameField: type(UsernameFieldSchema).and(
    type('unknown').describe(
      '<p>Details about your login page username field. </p> <p>How you specify this depends on the payload type.</p> <ul> <li> <p>For JSON payloads, specify the field name in JSON pointer syntax. For information about the JSON Pointer syntax, see the Internet Engineering Task Force (IETF) documentation <a href="https://tools.ietf.org/html/rfc6901">JavaScript Object Notation (JSON) Pointer</a>. </p> <p>For example, for the JSON payload <code>{ "login": { "username": "THE_USERNAME", "password": "THE_PASSWORD" } }</code>, the username field specification is <code>/login/username</code> and the password field specification is <code>/login/password</code>.</p> </li> <li> <p>For form encoded payload types, use the HTML form names.</p> <p>For example, for an HTML form with input elements named <code>username1</code> and <code>password1</code>, the username field specification is <code>username1</code> and the password field specification is <code>password1</code>.</p> </li> </ul>',
    ),
  ),
  PasswordField: type(PasswordFieldSchema).and(
    type('unknown').describe(
      '<p>Details about your login page password field. </p> <p>How you specify this depends on the payload type.</p> <ul> <li> <p>For JSON payloads, specify the field name in JSON pointer syntax. For information about the JSON Pointer syntax, see the Internet Engineering Task Force (IETF) documentation <a href="https://tools.ietf.org/html/rfc6901">JavaScript Object Notation (JSON) Pointer</a>. </p> <p>For example, for the JSON payload <code>{ "login": { "username": "THE_USERNAME", "password": "THE_PASSWORD" } }</code>, the username field specification is <code>/login/username</code> and the password field specification is <code>/login/password</code>.</p> </li> <li> <p>For form encoded payload types, use the HTML form names.</p> <p>For example, for an HTML form with input elements named <code>username1</code> and <code>password1</code>, the username field specification is <code>username1</code> and the password field specification is <code>password1</code>.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>The criteria for inspecting login requests, used by the ATP rule group to validate credentials usage. </p> <p>This is part of the <code>AWSManagedRulesATPRuleSet</code> configuration in <code>ManagedRuleGroupConfig</code>.</p> <p>In these settings, you specify how your application accepts login attempts by providing the request payload type and the names of the fields within the request body where the username and password are provided. </p>',
)

export type RequestInspection = typeof RequestInspectionSchema.infer

export const SuccessCodeSchema = type('number.integer >= 0 & number.integer <= 999')

export type SuccessCode = typeof SuccessCodeSchema.infer

export const ResponseInspectionStatusCodeSuccessCodesSchema = type(
  type(SuccessCodeSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type ResponseInspectionStatusCodeSuccessCodes =
  typeof ResponseInspectionStatusCodeSuccessCodesSchema.infer

export const FailureCodeSchema = type('number.integer >= 0 & number.integer <= 999')

export type FailureCode = typeof FailureCodeSchema.infer

export const ResponseInspectionStatusCodeFailureCodesSchema = type(
  type(FailureCodeSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type ResponseInspectionStatusCodeFailureCodes =
  typeof ResponseInspectionStatusCodeFailureCodesSchema.infer

export const ResponseInspectionStatusCodeSchema = type({
  SuccessCodes: type(ResponseInspectionStatusCodeSuccessCodesSchema).and(
    type('unknown').describe(
      '<p>Status codes in the response that indicate a successful login attempt. To be counted as a successful login, the response status code must match one of these. Each code must be unique among the success and failure status codes. </p> <p>JSON example: <code>"SuccessCodes": [ 200, 201 ]</code> </p>',
    ),
  ),
  FailureCodes: type(ResponseInspectionStatusCodeFailureCodesSchema).and(
    type('unknown').describe(
      '<p>Status codes in the response that indicate a failed login attempt. To be counted as a failed login, the response status code must match one of these. Each code must be unique among the success and failure status codes. </p> <p>JSON example: <code>"FailureCodes": [ 400, 404 ]</code> </p>',
    ),
  ),
}).describe(
  '<p>Configures inspection of the response status code. This is part of the <code>ResponseInspection</code> configuration for <code>AWSManagedRulesATPRuleSet</code>. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
)

export type ResponseInspectionStatusCode = typeof ResponseInspectionStatusCodeSchema.infer

export const ResponseInspectionHeaderNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type ResponseInspectionHeaderName = typeof ResponseInspectionHeaderNameSchema.infer

export const SuccessValueSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type SuccessValue = typeof SuccessValueSchema.infer

export const ResponseInspectionHeaderSuccessValuesSchema = type(
  type(SuccessValueSchema).array(),
).and(type('1 <= unknown[] <= 3'))

export type ResponseInspectionHeaderSuccessValues =
  typeof ResponseInspectionHeaderSuccessValuesSchema.infer

export const FailureValueSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type FailureValue = typeof FailureValueSchema.infer

export const ResponseInspectionHeaderFailureValuesSchema = type(
  type(FailureValueSchema).array(),
).and(type('1 <= unknown[] <= 3'))

export type ResponseInspectionHeaderFailureValues =
  typeof ResponseInspectionHeaderFailureValuesSchema.infer

export const ResponseInspectionHeaderSchema = type({
  Name: type(ResponseInspectionHeaderNameSchema).and(
    type('unknown').describe(
      '<p>The name of the header to match against. The name must be an exact match, including case.</p> <p>JSON example: <code>"Name": [ "LoginResult" ]</code> </p>',
    ),
  ),
  SuccessValues: type(ResponseInspectionHeaderSuccessValuesSchema).and(
    type('unknown').describe(
      '<p>Values in the response header with the specified name that indicate a successful login attempt. To be counted as a successful login, the value must be an exact match, including case. Each value must be unique among the success and failure values. </p> <p>JSON example: <code>"SuccessValues": [ "LoginPassed", "Successful login" ]</code> </p>',
    ),
  ),
  FailureValues: type(ResponseInspectionHeaderFailureValuesSchema).and(
    type('unknown').describe(
      '<p>Values in the response header with the specified name that indicate a failed login attempt. To be counted as a failed login, the value must be an exact match, including case. Each value must be unique among the success and failure values. </p> <p>JSON example: <code>"FailureValues": [ "LoginFailed", "Failed login" ]</code> </p>',
    ),
  ),
}).describe(
  '<p>Configures inspection of the response header. This is part of the <code>ResponseInspection</code> configuration for <code>AWSManagedRulesATPRuleSet</code>. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
)

export type ResponseInspectionHeader = typeof ResponseInspectionHeaderSchema.infer

export const ResponseInspectionBodyContainsSuccessStringsSchema = type(
  type(SuccessValueSchema).array(),
).and(type('1 <= unknown[] <= 5'))

export type ResponseInspectionBodyContainsSuccessStrings =
  typeof ResponseInspectionBodyContainsSuccessStringsSchema.infer

export const ResponseInspectionBodyContainsFailureStringsSchema = type(
  type(FailureValueSchema).array(),
).and(type('1 <= unknown[] <= 5'))

export type ResponseInspectionBodyContainsFailureStrings =
  typeof ResponseInspectionBodyContainsFailureStringsSchema.infer

export const ResponseInspectionBodyContainsSchema = type({
  SuccessStrings: type(ResponseInspectionBodyContainsSuccessStringsSchema).and(
    type('unknown').describe(
      '<p>Strings in the body of the response that indicate a successful login attempt. To be counted as a successful login, the string can be anywhere in the body and must be an exact match, including case. Each string must be unique among the success and failure strings. </p> <p>JSON example: <code>"SuccessStrings": [ "Login successful", "Welcome to our site!" ]</code> </p>',
    ),
  ),
  FailureStrings: type(ResponseInspectionBodyContainsFailureStringsSchema).and(
    type('unknown').describe(
      '<p>Strings in the body of the response that indicate a failed login attempt. To be counted as a failed login, the string can be anywhere in the body and must be an exact match, including case. Each string must be unique among the success and failure strings. </p> <p>JSON example: <code>"FailureStrings": [ "Login failed" ]</code> </p>',
    ),
  ),
}).describe(
  '<p>Configures inspection of the response body. WAF can inspect the first 65,536 bytes (64 KB) of the response body. This is part of the <code>ResponseInspection</code> configuration for <code>AWSManagedRulesATPRuleSet</code>. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
)

export type ResponseInspectionBodyContains = typeof ResponseInspectionBodyContainsSchema.infer

export const ResponseInspectionJsonSuccessValuesSchema = type(type(SuccessValueSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type ResponseInspectionJsonSuccessValues =
  typeof ResponseInspectionJsonSuccessValuesSchema.infer

export const ResponseInspectionJsonFailureValuesSchema = type(type(FailureValueSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type ResponseInspectionJsonFailureValues =
  typeof ResponseInspectionJsonFailureValuesSchema.infer

export const ResponseInspectionJsonSchema = type({
  Identifier: type(FieldIdentifierSchema).and(
    type('unknown').describe(
      '<p>The identifier for the value to match against in the JSON. The identifier must be an exact match, including case.</p> <p>JSON example: <code>"Identifier": [ "/login/success" ]</code> </p>',
    ),
  ),
  SuccessValues: type(ResponseInspectionJsonSuccessValuesSchema).and(
    type('unknown').describe(
      '<p>Values for the specified identifier in the response JSON that indicate a successful login attempt. To be counted as a successful login, the value must be an exact match, including case. Each value must be unique among the success and failure values. </p> <p>JSON example: <code>"SuccessValues": [ "True", "Succeeded" ]</code> </p>',
    ),
  ),
  FailureValues: type(ResponseInspectionJsonFailureValuesSchema).and(
    type('unknown').describe(
      '<p>Values for the specified identifier in the response JSON that indicate a failed login attempt. To be counted as a failed login, the value must be an exact match, including case. Each value must be unique among the success and failure values. </p> <p>JSON example: <code>"FailureValues": [ "False", "Failed" ]</code> </p>',
    ),
  ),
}).describe(
  '<p>Configures inspection of the response JSON. WAF can inspect the first 65,536 bytes (64 KB) of the response JSON. This is part of the <code>ResponseInspection</code> configuration for <code>AWSManagedRulesATPRuleSet</code>. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
)

export type ResponseInspectionJson = typeof ResponseInspectionJsonSchema.infer

export const ResponseInspectionSchema = type({
  'StatusCode?': type(ResponseInspectionStatusCodeSchema).and(
    type('unknown').describe('Configures inspection of the response status code. '),
  ),
  'Header?': type(ResponseInspectionHeaderSchema).and(
    type('unknown').describe('Configures inspection of the response header. '),
  ),
  'BodyContains?': type(ResponseInspectionBodyContainsSchema).and(
    type('unknown').describe(
      'Configures inspection of the response body. WAF can inspect the first 65,536 bytes (64 KB) of the response body. ',
    ),
  ),
  'Json?': type(ResponseInspectionJsonSchema).and(
    type('unknown').describe(
      'Configures inspection of the response JSON. WAF can inspect the first 65,536 bytes (64 KB) of the response JSON. ',
    ),
  ),
}).describe(
  "<p>The criteria for inspecting responses to login requests, used by the ATP rule group to track login failure rates. </p> <p>The ATP rule group evaluates the responses that your protected resources send back to client login attempts, keeping count of successful and failed attempts from each IP address and client session. Using this information, the rule group labels and mitigates requests from client sessions and IP addresses that submit too many failed login attempts in a short amount of time. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note> <p>This is part of the <code>AWSManagedRulesATPRuleSet</code> configuration in <code>ManagedRuleGroupConfig</code>.</p> <p>Enable login response inspection by configuring exactly one component of the response to inspect. You can't configure more than one. If you don't configure any of the response inspection options, response inspection is disabled. </p>",
)

export type ResponseInspection = typeof ResponseInspectionSchema.infer

export const AWSManagedRulesATPRuleSetSchema = type({
  LoginPath: type(StringSchema).and(
    type('unknown').describe(
      '<p>The path of the login endpoint for your application. For example, for the URL <code>https://example.com/web/login</code>, you would provide the path <code>/web/login</code>.</p> <p>The rule group inspects only HTTP <code>POST</code> requests to your specified login endpoint.</p>',
    ),
  ),
  'RequestInspection?': type(RequestInspectionSchema).and(
    type('unknown').describe(
      'The criteria for inspecting login requests, used by the ATP rule group to validate credentials usage. ',
    ),
  ),
  'ResponseInspection?': type(ResponseInspectionSchema).and(
    type('unknown').describe(
      '<p>The criteria for inspecting responses to login requests, used by the ATP rule group to track login failure rates. </p> <p>The ATP rule group evaluates the responses that your protected resources send back to client login attempts, keeping count of successful and failed attempts from each IP address and client session. Using this information, the rule group labels and mitigates requests from client sessions and IP addresses that submit too many failed login attempts in a short amount of time. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
    ),
  ),
}).describe(
  'Details for your use of the account takeover prevention managed rule group, <code>AWSManagedRulesATPRuleSet</code>. This configuration is used in <code>ManagedRuleGroupConfig</code>. ',
)

export type AWSManagedRulesATPRuleSet = typeof AWSManagedRulesATPRuleSetSchema.infer

export const ManagedRuleGroupConfigSchema = type({
  'LoginPath?': type(LoginPathStringSchema).and(
    type('unknown').describe(
      '<note> <p>Instead of this setting, provide your configuration under <code>AWSManagedRulesATPRuleSet</code>. </p> </note>Deprecated. Use AWSManagedRulesATPRuleSet LoginPath',
    ),
  ),
  'PayloadType?': type(PayloadTypeSchema).and(
    type('unknown').describe(
      '<note> <p>Instead of this setting, provide your configuration under <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code>. </p> </note>Deprecated. Use AWSManagedRulesATPRuleSet RequestInspection PayloadType',
    ),
  ),
  'UsernameField?': type(UsernameFieldSchema).and(
    type('unknown').describe(
      '<note> <p>Instead of this setting, provide your configuration under <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code>. </p> </note>Deprecated. Use AWSManagedRulesATPRuleSet RequestInspection UsernameField',
    ),
  ),
  'PasswordField?': type(PasswordFieldSchema).and(
    type('unknown').describe(
      '<note> <p>Instead of this setting, provide your configuration under <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code>. </p> </note>Deprecated. Use AWSManagedRulesATPRuleSet RequestInspection PasswordField',
    ),
  ),
  'AWSManagedRulesBotControlRuleSet?': type(AWSManagedRulesBotControlRuleSetSchema).and(
    type('unknown').describe(
      'Additional configuration for using the Bot Control managed rule group. Use this to specify the inspection level that you want to use. For information about using the Bot Control managed rule group, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-managed-rule-groups-bot.html">WAF Bot Control rule group</a> and <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-bot-control.html">WAF Bot Control</a> in the <i>WAF Developer Guide</i>.',
    ),
  ),
  'AWSManagedRulesATPRuleSet?': type(AWSManagedRulesATPRuleSetSchema).and(
    type('unknown').describe(
      '<p>Additional configuration for using the account takeover prevention (ATP) managed rule group, <code>AWSManagedRulesATPRuleSet</code>. Use this to provide login request information to the rule group. For web ACLs that protect CloudFront distributions, use this to also provide the information about how your distribution responds to login requests. </p> <p>This configuration replaces the individual configuration fields in <code>ManagedRuleGroupConfig</code> and provides additional feature configuration. </p> <p>For information about using the ATP managed rule group, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-managed-rule-groups-atp.html">WAF Fraud Control account takeover prevention (ATP) rule group</a> and <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-atp.html">WAF Fraud Control account takeover prevention (ATP)</a> in the <i>WAF Developer Guide</i>.</p>',
    ),
  ),
}).describe(
  "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>",
)

export type ManagedRuleGroupConfig = typeof ManagedRuleGroupConfigSchema.infer

export const ManagedRuleGroupConfigsSchema = type(ManagedRuleGroupConfigSchema).array()

export type ManagedRuleGroupConfigs = typeof ManagedRuleGroupConfigsSchema.infer

export const LabelMatchScopeSchema = type("'LABEL' | 'NAMESPACE'")

export type LabelMatchScope = typeof LabelMatchScopeSchema.infer

export const LabelMatchKeySchema = type('string')
  .and(/^[0-9A-Za-z_\-:]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type LabelMatchKey = typeof LabelMatchKeySchema.infer

export const LabelMatchStatementSchema = type({
  Scope: type(LabelMatchScopeSchema).and(
    type('unknown').describe(
      'Specify whether you want to match using the label name or just the namespace. ',
    ),
  ),
  Key: type(LabelMatchKeySchema).and(
    type('unknown').describe(
      "<p>The string to match against. The setting you provide for this depends on the match statement's <code>Scope</code> setting: </p> <ul> <li> <p>If the <code>Scope</code> indicates <code>LABEL</code>, then this specification must include the name and can include any number of preceding namespace specifications and prefix up to providing the fully qualified label name. </p> </li> <li> <p>If the <code>Scope</code> indicates <code>NAMESPACE</code>, then this specification can include any number of contiguous namespace strings, and can include the entire label namespace prefix from the rule group or web ACL where the label originates.</p> </li> </ul> <p>Labels are case sensitive and components of a label must be separated by colon, for example <code>NS1:NS2:name</code>.</p>",
    ),
  ),
}).describe(
  '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
)

export type LabelMatchStatement = typeof LabelMatchStatementSchema.infer

export const RegexPatternStringSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type RegexPatternString = typeof RegexPatternStringSchema.infer

export const RegexMatchStatementSchema = type({
  RegexString: type(RegexPatternStringSchema).and(
    type('unknown').describe('The string representing the regular expression.'),
  ),
  FieldToMatch: type(FieldToMatchSchema).and(
    type('unknown').describe('The part of the web request that you want WAF to inspect. '),
  ),
  TextTransformations: type(TextTransformationsSchema).and(
    type('unknown').describe(
      'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
    ),
  ),
}).describe(
  'A rule statement used to search web request components for a match against a single regular expression. ',
)

export type RegexMatchStatement = typeof RegexMatchStatementSchema.infer

export const StatementSchema = scope({
  ByteMatchStatementSchema: ByteMatchStatementSchema,
  SqliMatchStatementSchema: SqliMatchStatementSchema,
  XssMatchStatementSchema: XssMatchStatementSchema,
  SizeConstraintStatementSchema: SizeConstraintStatementSchema,
  GeoMatchStatementSchema: GeoMatchStatementSchema,
  RuleGroupReferenceStatementSchema: RuleGroupReferenceStatementSchema,
  IPSetReferenceStatementSchema: IPSetReferenceStatementSchema,
  RegexPatternSetReferenceStatementSchema: RegexPatternSetReferenceStatementSchema,
  LabelMatchStatementSchema: LabelMatchStatementSchema,
  RegexMatchStatementSchema: RegexMatchStatementSchema,
  RateLimitSchema: RateLimitSchema,
  RateBasedStatementAggregateKeyTypeSchema: RateBasedStatementAggregateKeyTypeSchema,
  ForwardedIPConfigSchema: ForwardedIPConfigSchema,
  VendorNameSchema: VendorNameSchema,
  EntityNameSchema: EntityNameSchema,
  VersionKeyStringSchema: VersionKeyStringSchema,
  ExcludedRulesSchema: ExcludedRulesSchema,
  ManagedRuleGroupConfigsSchema: ManagedRuleGroupConfigsSchema,
  RuleActionOverridesSchema: RuleActionOverridesSchema,
  ManagedRuleGroupStatementSchema: [
    {
      VendorName: [
        'VendorNameSchema',
        '&',
        [
          'unknown',
          '@',
          'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
        ],
      ],
      Name: [
        'EntityNameSchema',
        '&',
        [
          'unknown',
          '@',
          'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
        ],
      ],
      'Version?': [
        'VersionKeyStringSchema',
        '&',
        [
          'unknown',
          '@',
          "The version of the managed rule group to use. If you specify this, the version setting is fixed until you change it. If you don't specify this, WAF uses the vendor's default version, and then keeps the version at the vendor's default when the vendor updates the managed rule group settings. ",
        ],
      ],
      'ExcludedRules?': [
        'ExcludedRulesSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Rules in the referenced rule group whose actions are set to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
        ],
      ],
      'ScopeDownStatement?': [
        'StatementSchema',
        '&',
        [
          'unknown',
          '@',
          'An optional nested statement that narrows the scope of the web requests that are evaluated by the managed rule group. Requests are only evaluated by the rule group if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
        ],
      ],
      'ManagedRuleGroupConfigs?': [
        'ManagedRuleGroupConfigsSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p>",
        ],
      ],
      'RuleActionOverrides?': [
        'RuleActionOverridesSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Action settings to use in the place of the rule actions that are configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
        ],
      ],
    },
    '@',
    '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
  ],
  NotStatementSchema: [
    {
      Statement: [
        'StatementSchema',
        '&',
        ['unknown', '@', 'The statement to negate. You can use any statement that can be nested.'],
      ],
    },
    '@',
    'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
  ],
  OrStatementSchema: [
    {
      Statements: [
        'StatementsSchema',
        '&',
        [
          'unknown',
          '@',
          'The statements to combine with OR logic. You can use any statements that can be nested.',
        ],
      ],
    },
    '@',
    'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
  ],
  RateBasedStatementSchema: [
    {
      Limit: [
        'RateLimitSchema',
        '&',
        [
          'unknown',
          '@',
          'The limit on requests per 5-minute period for a single originating IP address. If the statement includes a <code>ScopeDownStatement</code>, this limit is applied only to the requests that match the statement.',
        ],
      ],
      AggregateKeyType: [
        'RateBasedStatementAggregateKeyTypeSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Setting that indicates how to aggregate the request counts. The options are the following:</p> <ul> <li> <p>IP - Aggregate the request counts on the IP address from the web request origin.</p> </li> <li> <p>FORWARDED_IP - Aggregate the request counts on the first IP address in an HTTP header. If you use this, configure the <code>ForwardedIPConfig</code>, to specify the header to use. </p> </li> </ul>',
        ],
      ],
      'ScopeDownStatement?': [
        'StatementSchema',
        '&',
        [
          'unknown',
          '@',
          'An optional nested statement that narrows the scope of the web requests that are evaluated by the rate-based statement. Requests are only tracked by the rate-based statement if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
        ],
      ],
      'ForwardedIPConfig?': [
        'ForwardedIPConfigSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This is required if <code>AggregateKeyType</code> is set to <code>FORWARDED_IP</code>.</p>",
        ],
      ],
    },
    '@',
    '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
  ],
  StatementSchema: [
    {
      'ByteMatchStatement?': [
        'ByteMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
        ],
      ],
      'SqliMatchStatement?': [
        'SqliMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
        ],
      ],
      'XssMatchStatement?': [
        'XssMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
        ],
      ],
      'SizeConstraintStatement?': [
        'SizeConstraintStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
        ],
      ],
      'GeoMatchStatement?': [
        'GeoMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
        ],
      ],
      'RuleGroupReferenceStatement?': [
        'RuleGroupReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
        ],
      ],
      'IPSetReferenceStatement?': [
        'IPSetReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
        ],
      ],
      'RegexPatternSetReferenceStatement?': [
        'RegexPatternSetReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
        ],
      ],
      'RateBasedStatement?': [
        'RateBasedStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
        ],
      ],
      'AndStatement?': [
        'AndStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
        ],
      ],
      'OrStatement?': [
        'OrStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
        ],
      ],
      'NotStatement?': [
        'NotStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
        ],
      ],
      'ManagedRuleGroupStatement?': [
        'ManagedRuleGroupStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
        ],
      ],
      'LabelMatchStatement?': [
        'LabelMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
        ],
      ],
      'RegexMatchStatement?': [
        'RegexMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement used to search web request components for a match against a single regular expression. ',
        ],
      ],
    },
    '@',
    '<p>The processing guidance for a <a>Rule</a>, used by WAF to determine whether a web request matches the rule. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>',
  ],
  StatementsSchema: 'StatementSchema[]',
  AndStatementSchema: [
    {
      Statements: [
        'StatementsSchema',
        '&',
        [
          'unknown',
          '@',
          'The statements to combine with AND logic. You can use any statements that can be nested. ',
        ],
      ],
    },
    '@',
    'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
  ],
}).export().StatementSchema

export type Statement = typeof StatementSchema.infer

export const RateBasedStatementSchema = scope({
  ByteMatchStatementSchema: ByteMatchStatementSchema,
  SqliMatchStatementSchema: SqliMatchStatementSchema,
  XssMatchStatementSchema: XssMatchStatementSchema,
  SizeConstraintStatementSchema: SizeConstraintStatementSchema,
  GeoMatchStatementSchema: GeoMatchStatementSchema,
  RuleGroupReferenceStatementSchema: RuleGroupReferenceStatementSchema,
  IPSetReferenceStatementSchema: IPSetReferenceStatementSchema,
  RegexPatternSetReferenceStatementSchema: RegexPatternSetReferenceStatementSchema,
  LabelMatchStatementSchema: LabelMatchStatementSchema,
  RegexMatchStatementSchema: RegexMatchStatementSchema,
  RateLimitSchema: RateLimitSchema,
  RateBasedStatementAggregateKeyTypeSchema: RateBasedStatementAggregateKeyTypeSchema,
  ForwardedIPConfigSchema: ForwardedIPConfigSchema,
  VendorNameSchema: VendorNameSchema,
  EntityNameSchema: EntityNameSchema,
  VersionKeyStringSchema: VersionKeyStringSchema,
  ExcludedRulesSchema: ExcludedRulesSchema,
  ManagedRuleGroupConfigsSchema: ManagedRuleGroupConfigsSchema,
  RuleActionOverridesSchema: RuleActionOverridesSchema,
  ManagedRuleGroupStatementSchema: [
    {
      VendorName: [
        'VendorNameSchema',
        '&',
        [
          'unknown',
          '@',
          'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
        ],
      ],
      Name: [
        'EntityNameSchema',
        '&',
        [
          'unknown',
          '@',
          'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
        ],
      ],
      'Version?': [
        'VersionKeyStringSchema',
        '&',
        [
          'unknown',
          '@',
          "The version of the managed rule group to use. If you specify this, the version setting is fixed until you change it. If you don't specify this, WAF uses the vendor's default version, and then keeps the version at the vendor's default when the vendor updates the managed rule group settings. ",
        ],
      ],
      'ExcludedRules?': [
        'ExcludedRulesSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Rules in the referenced rule group whose actions are set to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
        ],
      ],
      'ScopeDownStatement?': [
        'StatementSchema',
        '&',
        [
          'unknown',
          '@',
          'An optional nested statement that narrows the scope of the web requests that are evaluated by the managed rule group. Requests are only evaluated by the rule group if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
        ],
      ],
      'ManagedRuleGroupConfigs?': [
        'ManagedRuleGroupConfigsSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p>",
        ],
      ],
      'RuleActionOverrides?': [
        'RuleActionOverridesSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Action settings to use in the place of the rule actions that are configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
        ],
      ],
    },
    '@',
    '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
  ],
  NotStatementSchema: [
    {
      Statement: [
        'StatementSchema',
        '&',
        ['unknown', '@', 'The statement to negate. You can use any statement that can be nested.'],
      ],
    },
    '@',
    'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
  ],
  OrStatementSchema: [
    {
      Statements: [
        'StatementsSchema',
        '&',
        [
          'unknown',
          '@',
          'The statements to combine with OR logic. You can use any statements that can be nested.',
        ],
      ],
    },
    '@',
    'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
  ],
  RateBasedStatementSchema: [
    {
      Limit: [
        'RateLimitSchema',
        '&',
        [
          'unknown',
          '@',
          'The limit on requests per 5-minute period for a single originating IP address. If the statement includes a <code>ScopeDownStatement</code>, this limit is applied only to the requests that match the statement.',
        ],
      ],
      AggregateKeyType: [
        'RateBasedStatementAggregateKeyTypeSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Setting that indicates how to aggregate the request counts. The options are the following:</p> <ul> <li> <p>IP - Aggregate the request counts on the IP address from the web request origin.</p> </li> <li> <p>FORWARDED_IP - Aggregate the request counts on the first IP address in an HTTP header. If you use this, configure the <code>ForwardedIPConfig</code>, to specify the header to use. </p> </li> </ul>',
        ],
      ],
      'ScopeDownStatement?': [
        'StatementSchema',
        '&',
        [
          'unknown',
          '@',
          'An optional nested statement that narrows the scope of the web requests that are evaluated by the rate-based statement. Requests are only tracked by the rate-based statement if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
        ],
      ],
      'ForwardedIPConfig?': [
        'ForwardedIPConfigSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This is required if <code>AggregateKeyType</code> is set to <code>FORWARDED_IP</code>.</p>",
        ],
      ],
    },
    '@',
    '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
  ],
  StatementSchema: [
    {
      'ByteMatchStatement?': [
        'ByteMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
        ],
      ],
      'SqliMatchStatement?': [
        'SqliMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
        ],
      ],
      'XssMatchStatement?': [
        'XssMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
        ],
      ],
      'SizeConstraintStatement?': [
        'SizeConstraintStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
        ],
      ],
      'GeoMatchStatement?': [
        'GeoMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
        ],
      ],
      'RuleGroupReferenceStatement?': [
        'RuleGroupReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
        ],
      ],
      'IPSetReferenceStatement?': [
        'IPSetReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
        ],
      ],
      'RegexPatternSetReferenceStatement?': [
        'RegexPatternSetReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
        ],
      ],
      'RateBasedStatement?': [
        'RateBasedStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
        ],
      ],
      'AndStatement?': [
        'AndStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
        ],
      ],
      'OrStatement?': [
        'OrStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
        ],
      ],
      'NotStatement?': [
        'NotStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
        ],
      ],
      'ManagedRuleGroupStatement?': [
        'ManagedRuleGroupStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
        ],
      ],
      'LabelMatchStatement?': [
        'LabelMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
        ],
      ],
      'RegexMatchStatement?': [
        'RegexMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement used to search web request components for a match against a single regular expression. ',
        ],
      ],
    },
    '@',
    '<p>The processing guidance for a <a>Rule</a>, used by WAF to determine whether a web request matches the rule. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>',
  ],
  StatementsSchema: 'StatementSchema[]',
  AndStatementSchema: [
    {
      Statements: [
        'StatementsSchema',
        '&',
        [
          'unknown',
          '@',
          'The statements to combine with AND logic. You can use any statements that can be nested. ',
        ],
      ],
    },
    '@',
    'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
  ],
}).export().RateBasedStatementSchema

export type RateBasedStatement = typeof RateBasedStatementSchema.infer

export const AndStatementSchema = scope({
  ByteMatchStatementSchema: ByteMatchStatementSchema,
  SqliMatchStatementSchema: SqliMatchStatementSchema,
  XssMatchStatementSchema: XssMatchStatementSchema,
  SizeConstraintStatementSchema: SizeConstraintStatementSchema,
  GeoMatchStatementSchema: GeoMatchStatementSchema,
  RuleGroupReferenceStatementSchema: RuleGroupReferenceStatementSchema,
  IPSetReferenceStatementSchema: IPSetReferenceStatementSchema,
  RegexPatternSetReferenceStatementSchema: RegexPatternSetReferenceStatementSchema,
  LabelMatchStatementSchema: LabelMatchStatementSchema,
  RegexMatchStatementSchema: RegexMatchStatementSchema,
  RateLimitSchema: RateLimitSchema,
  RateBasedStatementAggregateKeyTypeSchema: RateBasedStatementAggregateKeyTypeSchema,
  ForwardedIPConfigSchema: ForwardedIPConfigSchema,
  VendorNameSchema: VendorNameSchema,
  EntityNameSchema: EntityNameSchema,
  VersionKeyStringSchema: VersionKeyStringSchema,
  ExcludedRulesSchema: ExcludedRulesSchema,
  ManagedRuleGroupConfigsSchema: ManagedRuleGroupConfigsSchema,
  RuleActionOverridesSchema: RuleActionOverridesSchema,
  ManagedRuleGroupStatementSchema: [
    {
      VendorName: [
        'VendorNameSchema',
        '&',
        [
          'unknown',
          '@',
          'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
        ],
      ],
      Name: [
        'EntityNameSchema',
        '&',
        [
          'unknown',
          '@',
          'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
        ],
      ],
      'Version?': [
        'VersionKeyStringSchema',
        '&',
        [
          'unknown',
          '@',
          "The version of the managed rule group to use. If you specify this, the version setting is fixed until you change it. If you don't specify this, WAF uses the vendor's default version, and then keeps the version at the vendor's default when the vendor updates the managed rule group settings. ",
        ],
      ],
      'ExcludedRules?': [
        'ExcludedRulesSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Rules in the referenced rule group whose actions are set to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
        ],
      ],
      'ScopeDownStatement?': [
        'StatementSchema',
        '&',
        [
          'unknown',
          '@',
          'An optional nested statement that narrows the scope of the web requests that are evaluated by the managed rule group. Requests are only evaluated by the rule group if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
        ],
      ],
      'ManagedRuleGroupConfigs?': [
        'ManagedRuleGroupConfigsSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p>",
        ],
      ],
      'RuleActionOverrides?': [
        'RuleActionOverridesSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Action settings to use in the place of the rule actions that are configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
        ],
      ],
    },
    '@',
    '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
  ],
  NotStatementSchema: [
    {
      Statement: [
        'StatementSchema',
        '&',
        ['unknown', '@', 'The statement to negate. You can use any statement that can be nested.'],
      ],
    },
    '@',
    'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
  ],
  OrStatementSchema: [
    {
      Statements: [
        'StatementsSchema',
        '&',
        [
          'unknown',
          '@',
          'The statements to combine with OR logic. You can use any statements that can be nested.',
        ],
      ],
    },
    '@',
    'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
  ],
  RateBasedStatementSchema: [
    {
      Limit: [
        'RateLimitSchema',
        '&',
        [
          'unknown',
          '@',
          'The limit on requests per 5-minute period for a single originating IP address. If the statement includes a <code>ScopeDownStatement</code>, this limit is applied only to the requests that match the statement.',
        ],
      ],
      AggregateKeyType: [
        'RateBasedStatementAggregateKeyTypeSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Setting that indicates how to aggregate the request counts. The options are the following:</p> <ul> <li> <p>IP - Aggregate the request counts on the IP address from the web request origin.</p> </li> <li> <p>FORWARDED_IP - Aggregate the request counts on the first IP address in an HTTP header. If you use this, configure the <code>ForwardedIPConfig</code>, to specify the header to use. </p> </li> </ul>',
        ],
      ],
      'ScopeDownStatement?': [
        'StatementSchema',
        '&',
        [
          'unknown',
          '@',
          'An optional nested statement that narrows the scope of the web requests that are evaluated by the rate-based statement. Requests are only tracked by the rate-based statement if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
        ],
      ],
      'ForwardedIPConfig?': [
        'ForwardedIPConfigSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This is required if <code>AggregateKeyType</code> is set to <code>FORWARDED_IP</code>.</p>",
        ],
      ],
    },
    '@',
    '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
  ],
  StatementSchema: [
    {
      'ByteMatchStatement?': [
        'ByteMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
        ],
      ],
      'SqliMatchStatement?': [
        'SqliMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
        ],
      ],
      'XssMatchStatement?': [
        'XssMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
        ],
      ],
      'SizeConstraintStatement?': [
        'SizeConstraintStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
        ],
      ],
      'GeoMatchStatement?': [
        'GeoMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
        ],
      ],
      'RuleGroupReferenceStatement?': [
        'RuleGroupReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
        ],
      ],
      'IPSetReferenceStatement?': [
        'IPSetReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
        ],
      ],
      'RegexPatternSetReferenceStatement?': [
        'RegexPatternSetReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
        ],
      ],
      'RateBasedStatement?': [
        'RateBasedStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
        ],
      ],
      'AndStatement?': [
        'AndStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
        ],
      ],
      'OrStatement?': [
        'OrStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
        ],
      ],
      'NotStatement?': [
        'NotStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
        ],
      ],
      'ManagedRuleGroupStatement?': [
        'ManagedRuleGroupStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
        ],
      ],
      'LabelMatchStatement?': [
        'LabelMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
        ],
      ],
      'RegexMatchStatement?': [
        'RegexMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement used to search web request components for a match against a single regular expression. ',
        ],
      ],
    },
    '@',
    '<p>The processing guidance for a <a>Rule</a>, used by WAF to determine whether a web request matches the rule. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>',
  ],
  StatementsSchema: 'StatementSchema[]',
  AndStatementSchema: [
    {
      Statements: [
        'StatementsSchema',
        '&',
        [
          'unknown',
          '@',
          'The statements to combine with AND logic. You can use any statements that can be nested. ',
        ],
      ],
    },
    '@',
    'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
  ],
}).export().AndStatementSchema

export type AndStatement = typeof AndStatementSchema.infer

export const StatementsSchema = scope({
  ByteMatchStatementSchema: ByteMatchStatementSchema,
  SqliMatchStatementSchema: SqliMatchStatementSchema,
  XssMatchStatementSchema: XssMatchStatementSchema,
  SizeConstraintStatementSchema: SizeConstraintStatementSchema,
  GeoMatchStatementSchema: GeoMatchStatementSchema,
  RuleGroupReferenceStatementSchema: RuleGroupReferenceStatementSchema,
  IPSetReferenceStatementSchema: IPSetReferenceStatementSchema,
  RegexPatternSetReferenceStatementSchema: RegexPatternSetReferenceStatementSchema,
  LabelMatchStatementSchema: LabelMatchStatementSchema,
  RegexMatchStatementSchema: RegexMatchStatementSchema,
  RateLimitSchema: RateLimitSchema,
  RateBasedStatementAggregateKeyTypeSchema: RateBasedStatementAggregateKeyTypeSchema,
  ForwardedIPConfigSchema: ForwardedIPConfigSchema,
  VendorNameSchema: VendorNameSchema,
  EntityNameSchema: EntityNameSchema,
  VersionKeyStringSchema: VersionKeyStringSchema,
  ExcludedRulesSchema: ExcludedRulesSchema,
  ManagedRuleGroupConfigsSchema: ManagedRuleGroupConfigsSchema,
  RuleActionOverridesSchema: RuleActionOverridesSchema,
  ManagedRuleGroupStatementSchema: [
    {
      VendorName: [
        'VendorNameSchema',
        '&',
        [
          'unknown',
          '@',
          'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
        ],
      ],
      Name: [
        'EntityNameSchema',
        '&',
        [
          'unknown',
          '@',
          'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
        ],
      ],
      'Version?': [
        'VersionKeyStringSchema',
        '&',
        [
          'unknown',
          '@',
          "The version of the managed rule group to use. If you specify this, the version setting is fixed until you change it. If you don't specify this, WAF uses the vendor's default version, and then keeps the version at the vendor's default when the vendor updates the managed rule group settings. ",
        ],
      ],
      'ExcludedRules?': [
        'ExcludedRulesSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Rules in the referenced rule group whose actions are set to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
        ],
      ],
      'ScopeDownStatement?': [
        'StatementSchema',
        '&',
        [
          'unknown',
          '@',
          'An optional nested statement that narrows the scope of the web requests that are evaluated by the managed rule group. Requests are only evaluated by the rule group if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
        ],
      ],
      'ManagedRuleGroupConfigs?': [
        'ManagedRuleGroupConfigsSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p>",
        ],
      ],
      'RuleActionOverrides?': [
        'RuleActionOverridesSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Action settings to use in the place of the rule actions that are configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
        ],
      ],
    },
    '@',
    '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
  ],
  NotStatementSchema: [
    {
      Statement: [
        'StatementSchema',
        '&',
        ['unknown', '@', 'The statement to negate. You can use any statement that can be nested.'],
      ],
    },
    '@',
    'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
  ],
  OrStatementSchema: [
    {
      Statements: [
        'StatementsSchema',
        '&',
        [
          'unknown',
          '@',
          'The statements to combine with OR logic. You can use any statements that can be nested.',
        ],
      ],
    },
    '@',
    'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
  ],
  RateBasedStatementSchema: [
    {
      Limit: [
        'RateLimitSchema',
        '&',
        [
          'unknown',
          '@',
          'The limit on requests per 5-minute period for a single originating IP address. If the statement includes a <code>ScopeDownStatement</code>, this limit is applied only to the requests that match the statement.',
        ],
      ],
      AggregateKeyType: [
        'RateBasedStatementAggregateKeyTypeSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Setting that indicates how to aggregate the request counts. The options are the following:</p> <ul> <li> <p>IP - Aggregate the request counts on the IP address from the web request origin.</p> </li> <li> <p>FORWARDED_IP - Aggregate the request counts on the first IP address in an HTTP header. If you use this, configure the <code>ForwardedIPConfig</code>, to specify the header to use. </p> </li> </ul>',
        ],
      ],
      'ScopeDownStatement?': [
        'StatementSchema',
        '&',
        [
          'unknown',
          '@',
          'An optional nested statement that narrows the scope of the web requests that are evaluated by the rate-based statement. Requests are only tracked by the rate-based statement if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
        ],
      ],
      'ForwardedIPConfig?': [
        'ForwardedIPConfigSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This is required if <code>AggregateKeyType</code> is set to <code>FORWARDED_IP</code>.</p>",
        ],
      ],
    },
    '@',
    '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
  ],
  StatementSchema: [
    {
      'ByteMatchStatement?': [
        'ByteMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
        ],
      ],
      'SqliMatchStatement?': [
        'SqliMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
        ],
      ],
      'XssMatchStatement?': [
        'XssMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
        ],
      ],
      'SizeConstraintStatement?': [
        'SizeConstraintStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
        ],
      ],
      'GeoMatchStatement?': [
        'GeoMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
        ],
      ],
      'RuleGroupReferenceStatement?': [
        'RuleGroupReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
        ],
      ],
      'IPSetReferenceStatement?': [
        'IPSetReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
        ],
      ],
      'RegexPatternSetReferenceStatement?': [
        'RegexPatternSetReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
        ],
      ],
      'RateBasedStatement?': [
        'RateBasedStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
        ],
      ],
      'AndStatement?': [
        'AndStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
        ],
      ],
      'OrStatement?': [
        'OrStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
        ],
      ],
      'NotStatement?': [
        'NotStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
        ],
      ],
      'ManagedRuleGroupStatement?': [
        'ManagedRuleGroupStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
        ],
      ],
      'LabelMatchStatement?': [
        'LabelMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
        ],
      ],
      'RegexMatchStatement?': [
        'RegexMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement used to search web request components for a match against a single regular expression. ',
        ],
      ],
    },
    '@',
    '<p>The processing guidance for a <a>Rule</a>, used by WAF to determine whether a web request matches the rule. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>',
  ],
  StatementsSchema: 'StatementSchema[]',
  AndStatementSchema: [
    {
      Statements: [
        'StatementsSchema',
        '&',
        [
          'unknown',
          '@',
          'The statements to combine with AND logic. You can use any statements that can be nested. ',
        ],
      ],
    },
    '@',
    'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
  ],
}).export().StatementsSchema

export type Statements = typeof StatementsSchema.infer

export const OrStatementSchema = scope({
  ByteMatchStatementSchema: ByteMatchStatementSchema,
  SqliMatchStatementSchema: SqliMatchStatementSchema,
  XssMatchStatementSchema: XssMatchStatementSchema,
  SizeConstraintStatementSchema: SizeConstraintStatementSchema,
  GeoMatchStatementSchema: GeoMatchStatementSchema,
  RuleGroupReferenceStatementSchema: RuleGroupReferenceStatementSchema,
  IPSetReferenceStatementSchema: IPSetReferenceStatementSchema,
  RegexPatternSetReferenceStatementSchema: RegexPatternSetReferenceStatementSchema,
  LabelMatchStatementSchema: LabelMatchStatementSchema,
  RegexMatchStatementSchema: RegexMatchStatementSchema,
  RateLimitSchema: RateLimitSchema,
  RateBasedStatementAggregateKeyTypeSchema: RateBasedStatementAggregateKeyTypeSchema,
  ForwardedIPConfigSchema: ForwardedIPConfigSchema,
  VendorNameSchema: VendorNameSchema,
  EntityNameSchema: EntityNameSchema,
  VersionKeyStringSchema: VersionKeyStringSchema,
  ExcludedRulesSchema: ExcludedRulesSchema,
  ManagedRuleGroupConfigsSchema: ManagedRuleGroupConfigsSchema,
  RuleActionOverridesSchema: RuleActionOverridesSchema,
  ManagedRuleGroupStatementSchema: [
    {
      VendorName: [
        'VendorNameSchema',
        '&',
        [
          'unknown',
          '@',
          'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
        ],
      ],
      Name: [
        'EntityNameSchema',
        '&',
        [
          'unknown',
          '@',
          'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
        ],
      ],
      'Version?': [
        'VersionKeyStringSchema',
        '&',
        [
          'unknown',
          '@',
          "The version of the managed rule group to use. If you specify this, the version setting is fixed until you change it. If you don't specify this, WAF uses the vendor's default version, and then keeps the version at the vendor's default when the vendor updates the managed rule group settings. ",
        ],
      ],
      'ExcludedRules?': [
        'ExcludedRulesSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Rules in the referenced rule group whose actions are set to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
        ],
      ],
      'ScopeDownStatement?': [
        'StatementSchema',
        '&',
        [
          'unknown',
          '@',
          'An optional nested statement that narrows the scope of the web requests that are evaluated by the managed rule group. Requests are only evaluated by the rule group if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
        ],
      ],
      'ManagedRuleGroupConfigs?': [
        'ManagedRuleGroupConfigsSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p>",
        ],
      ],
      'RuleActionOverrides?': [
        'RuleActionOverridesSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Action settings to use in the place of the rule actions that are configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
        ],
      ],
    },
    '@',
    '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
  ],
  NotStatementSchema: [
    {
      Statement: [
        'StatementSchema',
        '&',
        ['unknown', '@', 'The statement to negate. You can use any statement that can be nested.'],
      ],
    },
    '@',
    'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
  ],
  OrStatementSchema: [
    {
      Statements: [
        'StatementsSchema',
        '&',
        [
          'unknown',
          '@',
          'The statements to combine with OR logic. You can use any statements that can be nested.',
        ],
      ],
    },
    '@',
    'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
  ],
  RateBasedStatementSchema: [
    {
      Limit: [
        'RateLimitSchema',
        '&',
        [
          'unknown',
          '@',
          'The limit on requests per 5-minute period for a single originating IP address. If the statement includes a <code>ScopeDownStatement</code>, this limit is applied only to the requests that match the statement.',
        ],
      ],
      AggregateKeyType: [
        'RateBasedStatementAggregateKeyTypeSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Setting that indicates how to aggregate the request counts. The options are the following:</p> <ul> <li> <p>IP - Aggregate the request counts on the IP address from the web request origin.</p> </li> <li> <p>FORWARDED_IP - Aggregate the request counts on the first IP address in an HTTP header. If you use this, configure the <code>ForwardedIPConfig</code>, to specify the header to use. </p> </li> </ul>',
        ],
      ],
      'ScopeDownStatement?': [
        'StatementSchema',
        '&',
        [
          'unknown',
          '@',
          'An optional nested statement that narrows the scope of the web requests that are evaluated by the rate-based statement. Requests are only tracked by the rate-based statement if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
        ],
      ],
      'ForwardedIPConfig?': [
        'ForwardedIPConfigSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This is required if <code>AggregateKeyType</code> is set to <code>FORWARDED_IP</code>.</p>",
        ],
      ],
    },
    '@',
    '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
  ],
  StatementSchema: [
    {
      'ByteMatchStatement?': [
        'ByteMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
        ],
      ],
      'SqliMatchStatement?': [
        'SqliMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
        ],
      ],
      'XssMatchStatement?': [
        'XssMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
        ],
      ],
      'SizeConstraintStatement?': [
        'SizeConstraintStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
        ],
      ],
      'GeoMatchStatement?': [
        'GeoMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
        ],
      ],
      'RuleGroupReferenceStatement?': [
        'RuleGroupReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
        ],
      ],
      'IPSetReferenceStatement?': [
        'IPSetReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
        ],
      ],
      'RegexPatternSetReferenceStatement?': [
        'RegexPatternSetReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
        ],
      ],
      'RateBasedStatement?': [
        'RateBasedStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
        ],
      ],
      'AndStatement?': [
        'AndStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
        ],
      ],
      'OrStatement?': [
        'OrStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
        ],
      ],
      'NotStatement?': [
        'NotStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
        ],
      ],
      'ManagedRuleGroupStatement?': [
        'ManagedRuleGroupStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
        ],
      ],
      'LabelMatchStatement?': [
        'LabelMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
        ],
      ],
      'RegexMatchStatement?': [
        'RegexMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement used to search web request components for a match against a single regular expression. ',
        ],
      ],
    },
    '@',
    '<p>The processing guidance for a <a>Rule</a>, used by WAF to determine whether a web request matches the rule. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>',
  ],
  StatementsSchema: 'StatementSchema[]',
  AndStatementSchema: [
    {
      Statements: [
        'StatementsSchema',
        '&',
        [
          'unknown',
          '@',
          'The statements to combine with AND logic. You can use any statements that can be nested. ',
        ],
      ],
    },
    '@',
    'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
  ],
}).export().OrStatementSchema

export type OrStatement = typeof OrStatementSchema.infer

export const NotStatementSchema = scope({
  ByteMatchStatementSchema: ByteMatchStatementSchema,
  SqliMatchStatementSchema: SqliMatchStatementSchema,
  XssMatchStatementSchema: XssMatchStatementSchema,
  SizeConstraintStatementSchema: SizeConstraintStatementSchema,
  GeoMatchStatementSchema: GeoMatchStatementSchema,
  RuleGroupReferenceStatementSchema: RuleGroupReferenceStatementSchema,
  IPSetReferenceStatementSchema: IPSetReferenceStatementSchema,
  RegexPatternSetReferenceStatementSchema: RegexPatternSetReferenceStatementSchema,
  LabelMatchStatementSchema: LabelMatchStatementSchema,
  RegexMatchStatementSchema: RegexMatchStatementSchema,
  RateLimitSchema: RateLimitSchema,
  RateBasedStatementAggregateKeyTypeSchema: RateBasedStatementAggregateKeyTypeSchema,
  ForwardedIPConfigSchema: ForwardedIPConfigSchema,
  VendorNameSchema: VendorNameSchema,
  EntityNameSchema: EntityNameSchema,
  VersionKeyStringSchema: VersionKeyStringSchema,
  ExcludedRulesSchema: ExcludedRulesSchema,
  ManagedRuleGroupConfigsSchema: ManagedRuleGroupConfigsSchema,
  RuleActionOverridesSchema: RuleActionOverridesSchema,
  ManagedRuleGroupStatementSchema: [
    {
      VendorName: [
        'VendorNameSchema',
        '&',
        [
          'unknown',
          '@',
          'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
        ],
      ],
      Name: [
        'EntityNameSchema',
        '&',
        [
          'unknown',
          '@',
          'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
        ],
      ],
      'Version?': [
        'VersionKeyStringSchema',
        '&',
        [
          'unknown',
          '@',
          "The version of the managed rule group to use. If you specify this, the version setting is fixed until you change it. If you don't specify this, WAF uses the vendor's default version, and then keeps the version at the vendor's default when the vendor updates the managed rule group settings. ",
        ],
      ],
      'ExcludedRules?': [
        'ExcludedRulesSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Rules in the referenced rule group whose actions are set to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
        ],
      ],
      'ScopeDownStatement?': [
        'StatementSchema',
        '&',
        [
          'unknown',
          '@',
          'An optional nested statement that narrows the scope of the web requests that are evaluated by the managed rule group. Requests are only evaluated by the rule group if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
        ],
      ],
      'ManagedRuleGroupConfigs?': [
        'ManagedRuleGroupConfigsSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p>",
        ],
      ],
      'RuleActionOverrides?': [
        'RuleActionOverridesSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Action settings to use in the place of the rule actions that are configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
        ],
      ],
    },
    '@',
    '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
  ],
  NotStatementSchema: [
    {
      Statement: [
        'StatementSchema',
        '&',
        ['unknown', '@', 'The statement to negate. You can use any statement that can be nested.'],
      ],
    },
    '@',
    'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
  ],
  OrStatementSchema: [
    {
      Statements: [
        'StatementsSchema',
        '&',
        [
          'unknown',
          '@',
          'The statements to combine with OR logic. You can use any statements that can be nested.',
        ],
      ],
    },
    '@',
    'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
  ],
  RateBasedStatementSchema: [
    {
      Limit: [
        'RateLimitSchema',
        '&',
        [
          'unknown',
          '@',
          'The limit on requests per 5-minute period for a single originating IP address. If the statement includes a <code>ScopeDownStatement</code>, this limit is applied only to the requests that match the statement.',
        ],
      ],
      AggregateKeyType: [
        'RateBasedStatementAggregateKeyTypeSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Setting that indicates how to aggregate the request counts. The options are the following:</p> <ul> <li> <p>IP - Aggregate the request counts on the IP address from the web request origin.</p> </li> <li> <p>FORWARDED_IP - Aggregate the request counts on the first IP address in an HTTP header. If you use this, configure the <code>ForwardedIPConfig</code>, to specify the header to use. </p> </li> </ul>',
        ],
      ],
      'ScopeDownStatement?': [
        'StatementSchema',
        '&',
        [
          'unknown',
          '@',
          'An optional nested statement that narrows the scope of the web requests that are evaluated by the rate-based statement. Requests are only tracked by the rate-based statement if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
        ],
      ],
      'ForwardedIPConfig?': [
        'ForwardedIPConfigSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This is required if <code>AggregateKeyType</code> is set to <code>FORWARDED_IP</code>.</p>",
        ],
      ],
    },
    '@',
    '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
  ],
  StatementSchema: [
    {
      'ByteMatchStatement?': [
        'ByteMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
        ],
      ],
      'SqliMatchStatement?': [
        'SqliMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
        ],
      ],
      'XssMatchStatement?': [
        'XssMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
        ],
      ],
      'SizeConstraintStatement?': [
        'SizeConstraintStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
        ],
      ],
      'GeoMatchStatement?': [
        'GeoMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
        ],
      ],
      'RuleGroupReferenceStatement?': [
        'RuleGroupReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
        ],
      ],
      'IPSetReferenceStatement?': [
        'IPSetReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
        ],
      ],
      'RegexPatternSetReferenceStatement?': [
        'RegexPatternSetReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
        ],
      ],
      'RateBasedStatement?': [
        'RateBasedStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
        ],
      ],
      'AndStatement?': [
        'AndStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
        ],
      ],
      'OrStatement?': [
        'OrStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
        ],
      ],
      'NotStatement?': [
        'NotStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
        ],
      ],
      'ManagedRuleGroupStatement?': [
        'ManagedRuleGroupStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
        ],
      ],
      'LabelMatchStatement?': [
        'LabelMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
        ],
      ],
      'RegexMatchStatement?': [
        'RegexMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement used to search web request components for a match against a single regular expression. ',
        ],
      ],
    },
    '@',
    '<p>The processing guidance for a <a>Rule</a>, used by WAF to determine whether a web request matches the rule. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>',
  ],
  StatementsSchema: 'StatementSchema[]',
  AndStatementSchema: [
    {
      Statements: [
        'StatementsSchema',
        '&',
        [
          'unknown',
          '@',
          'The statements to combine with AND logic. You can use any statements that can be nested. ',
        ],
      ],
    },
    '@',
    'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
  ],
}).export().NotStatementSchema

export type NotStatement = typeof NotStatementSchema.infer

export const ManagedRuleGroupStatementSchema = scope({
  ByteMatchStatementSchema: ByteMatchStatementSchema,
  SqliMatchStatementSchema: SqliMatchStatementSchema,
  XssMatchStatementSchema: XssMatchStatementSchema,
  SizeConstraintStatementSchema: SizeConstraintStatementSchema,
  GeoMatchStatementSchema: GeoMatchStatementSchema,
  RuleGroupReferenceStatementSchema: RuleGroupReferenceStatementSchema,
  IPSetReferenceStatementSchema: IPSetReferenceStatementSchema,
  RegexPatternSetReferenceStatementSchema: RegexPatternSetReferenceStatementSchema,
  LabelMatchStatementSchema: LabelMatchStatementSchema,
  RegexMatchStatementSchema: RegexMatchStatementSchema,
  RateLimitSchema: RateLimitSchema,
  RateBasedStatementAggregateKeyTypeSchema: RateBasedStatementAggregateKeyTypeSchema,
  ForwardedIPConfigSchema: ForwardedIPConfigSchema,
  VendorNameSchema: VendorNameSchema,
  EntityNameSchema: EntityNameSchema,
  VersionKeyStringSchema: VersionKeyStringSchema,
  ExcludedRulesSchema: ExcludedRulesSchema,
  ManagedRuleGroupConfigsSchema: ManagedRuleGroupConfigsSchema,
  RuleActionOverridesSchema: RuleActionOverridesSchema,
  ManagedRuleGroupStatementSchema: [
    {
      VendorName: [
        'VendorNameSchema',
        '&',
        [
          'unknown',
          '@',
          'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
        ],
      ],
      Name: [
        'EntityNameSchema',
        '&',
        [
          'unknown',
          '@',
          'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
        ],
      ],
      'Version?': [
        'VersionKeyStringSchema',
        '&',
        [
          'unknown',
          '@',
          "The version of the managed rule group to use. If you specify this, the version setting is fixed until you change it. If you don't specify this, WAF uses the vendor's default version, and then keeps the version at the vendor's default when the vendor updates the managed rule group settings. ",
        ],
      ],
      'ExcludedRules?': [
        'ExcludedRulesSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Rules in the referenced rule group whose actions are set to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
        ],
      ],
      'ScopeDownStatement?': [
        'StatementSchema',
        '&',
        [
          'unknown',
          '@',
          'An optional nested statement that narrows the scope of the web requests that are evaluated by the managed rule group. Requests are only evaluated by the rule group if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
        ],
      ],
      'ManagedRuleGroupConfigs?': [
        'ManagedRuleGroupConfigsSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p>",
        ],
      ],
      'RuleActionOverrides?': [
        'RuleActionOverridesSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Action settings to use in the place of the rule actions that are configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
        ],
      ],
    },
    '@',
    '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
  ],
  NotStatementSchema: [
    {
      Statement: [
        'StatementSchema',
        '&',
        ['unknown', '@', 'The statement to negate. You can use any statement that can be nested.'],
      ],
    },
    '@',
    'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
  ],
  OrStatementSchema: [
    {
      Statements: [
        'StatementsSchema',
        '&',
        [
          'unknown',
          '@',
          'The statements to combine with OR logic. You can use any statements that can be nested.',
        ],
      ],
    },
    '@',
    'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
  ],
  RateBasedStatementSchema: [
    {
      Limit: [
        'RateLimitSchema',
        '&',
        [
          'unknown',
          '@',
          'The limit on requests per 5-minute period for a single originating IP address. If the statement includes a <code>ScopeDownStatement</code>, this limit is applied only to the requests that match the statement.',
        ],
      ],
      AggregateKeyType: [
        'RateBasedStatementAggregateKeyTypeSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Setting that indicates how to aggregate the request counts. The options are the following:</p> <ul> <li> <p>IP - Aggregate the request counts on the IP address from the web request origin.</p> </li> <li> <p>FORWARDED_IP - Aggregate the request counts on the first IP address in an HTTP header. If you use this, configure the <code>ForwardedIPConfig</code>, to specify the header to use. </p> </li> </ul>',
        ],
      ],
      'ScopeDownStatement?': [
        'StatementSchema',
        '&',
        [
          'unknown',
          '@',
          'An optional nested statement that narrows the scope of the web requests that are evaluated by the rate-based statement. Requests are only tracked by the rate-based statement if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
        ],
      ],
      'ForwardedIPConfig?': [
        'ForwardedIPConfigSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This is required if <code>AggregateKeyType</code> is set to <code>FORWARDED_IP</code>.</p>",
        ],
      ],
    },
    '@',
    '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
  ],
  StatementSchema: [
    {
      'ByteMatchStatement?': [
        'ByteMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
        ],
      ],
      'SqliMatchStatement?': [
        'SqliMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
        ],
      ],
      'XssMatchStatement?': [
        'XssMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
        ],
      ],
      'SizeConstraintStatement?': [
        'SizeConstraintStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
        ],
      ],
      'GeoMatchStatement?': [
        'GeoMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
        ],
      ],
      'RuleGroupReferenceStatement?': [
        'RuleGroupReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
        ],
      ],
      'IPSetReferenceStatement?': [
        'IPSetReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
        ],
      ],
      'RegexPatternSetReferenceStatement?': [
        'RegexPatternSetReferenceStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
        ],
      ],
      'RateBasedStatement?': [
        'RateBasedStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
        ],
      ],
      'AndStatement?': [
        'AndStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
        ],
      ],
      'OrStatement?': [
        'OrStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
        ],
      ],
      'NotStatement?': [
        'NotStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
        ],
      ],
      'ManagedRuleGroupStatement?': [
        'ManagedRuleGroupStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
        ],
      ],
      'LabelMatchStatement?': [
        'LabelMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
        ],
      ],
      'RegexMatchStatement?': [
        'RegexMatchStatementSchema',
        '&',
        [
          'unknown',
          '@',
          'A rule statement used to search web request components for a match against a single regular expression. ',
        ],
      ],
    },
    '@',
    '<p>The processing guidance for a <a>Rule</a>, used by WAF to determine whether a web request matches the rule. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>',
  ],
  StatementsSchema: 'StatementSchema[]',
  AndStatementSchema: [
    {
      Statements: [
        'StatementsSchema',
        '&',
        [
          'unknown',
          '@',
          'The statements to combine with AND logic. You can use any statements that can be nested. ',
        ],
      ],
    },
    '@',
    'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
  ],
}).export().ManagedRuleGroupStatementSchema

export type ManagedRuleGroupStatement = typeof ManagedRuleGroupStatementSchema.infer

export const NoneActionSchema = type({}).describe(
  '<p>Specifies that WAF should do nothing. This is used for the <code>OverrideAction</code> setting on a <a>Rule</a> when the rule uses a rule group reference statement. </p> <p>This is used in the context of other settings, for example to specify values for <a>RuleAction</a> and web ACL <a>DefaultAction</a>. </p> <p>JSON specification: <code>"None": {}</code> </p>',
)

export type NoneAction = typeof NoneActionSchema.infer

export const OverrideActionSchema = type({
  'Count?': type(CountActionSchema).and(
    type('unknown').describe(
      '<p>Override the rule group evaluation result to count only. </p> <note> <p>This option is usually set to none. It does not affect how the rules in the rule group are evaluated. If you want the rules in the rule group to only count matches, do not use this and instead use the rule action override option, with <code>Count</code> action, in your rule group reference statement settings. </p> </note>',
    ),
  ),
  'None?': type(NoneActionSchema).and(
    type('unknown').describe(
      "Don't override the rule group evaluation result. This is the most common setting.",
    ),
  ),
}).describe(
  '<p>The action to use in the place of the action that results from the rule group evaluation. Set the override action to none to leave the result of the rule group alone. Set it to count to override the result to count only. </p> <p>You can only use this for rule statements that reference a rule group, like <code>RuleGroupReferenceStatement</code> and <code>ManagedRuleGroupStatement</code>. </p> <note> <p>This option is usually set to none. It does not affect how the rules in the rule group are evaluated. If you want the rules in the rule group to only count matches, do not use this and instead use the rule action override option, with <code>Count</code> action, in your rule group reference statement settings. </p> </note>',
)

export type OverrideAction = typeof OverrideActionSchema.infer

export const LabelNameSchema = type('string')
  .and(/^[0-9A-Za-z_\-:]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type LabelName = typeof LabelNameSchema.infer

export const LabelSchema = type({
  Name: type(LabelNameSchema).and(type('unknown').describe('The label string. ')),
}).describe(
  'A single label container. This is used as an element of a label array in multiple contexts, for example, in <code>RuleLabels</code> inside a <a>Rule</a> and in <code>Labels</code> inside a <a>SampledHTTPRequest</a>. ',
)

export type Label = typeof LabelSchema.infer

export const LabelsSchema = type(LabelSchema).array()

export type Labels = typeof LabelsSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const MetricNameSchema = type('string')
  .and(/^[\w#:\.\-\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type MetricName = typeof MetricNameSchema.infer

export const VisibilityConfigSchema = type({
  SampledRequestsEnabled: type(BooleanSchema).and(
    type('unknown').describe(
      'A boolean indicating whether WAF should store a sampling of the web requests that match the rules. You can view the sampled requests through the WAF console. ',
    ),
  ),
  CloudWatchMetricsEnabled: type(BooleanSchema).and(
    type('unknown').describe(
      'A boolean indicating whether the associated resource sends metrics to Amazon CloudWatch. For the list of available metrics, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/monitoring-cloudwatch.html#waf-metrics">WAF Metrics</a> in the <i>WAF Developer Guide</i>.',
    ),
  ),
  MetricName: type(MetricNameSchema).and(
    type('unknown').describe(
      "A name of the Amazon CloudWatch metric dimension. The name can contain only the characters: A-Z, a-z, 0-9, - (hyphen), and _ (underscore). The name can be from one to 128 characters long. It can't contain whitespace or metric names that are reserved for WAF, for example <code>All</code> and <code>Default_Action</code>. ",
    ),
  ),
}).describe('Defines and enables Amazon CloudWatch metrics and web request sample collection. ')

export type VisibilityConfig = typeof VisibilityConfigSchema.infer

export const TimeWindowSecondSchema = type('number.integer >= 60 & number.integer <= 259200')

export type TimeWindowSecond = typeof TimeWindowSecondSchema.infer

export const ImmunityTimePropertySchema = type({
  ImmunityTime: type(TimeWindowSecondSchema).and(
    type('unknown').describe(
      '<p>The amount of time, in seconds, that a <code>CAPTCHA</code> or challenge timestamp is considered valid by WAF. The default setting is 300. </p> <p>For the Challenge action, the minimum setting is 300. </p>',
    ),
  ),
}).describe(
  'Used for CAPTCHA and challenge token settings. Determines how long a <code>CAPTCHA</code> or challenge timestamp remains valid after WAF updates it for a successful <code>CAPTCHA</code> or challenge response. ',
)

export type ImmunityTimeProperty = typeof ImmunityTimePropertySchema.infer

export const CaptchaConfigSchema = type({
  'ImmunityTimeProperty?': type(ImmunityTimePropertySchema).and(
    type('unknown').describe(
      'Determines how long a <code>CAPTCHA</code> timestamp in the token remains valid after the client successfully solves a <code>CAPTCHA</code> puzzle. ',
    ),
  ),
}).describe(
  'Specifies how WAF should handle <code>CAPTCHA</code> evaluations. This is available at the web ACL level and in each rule. ',
)

export type CaptchaConfig = typeof CaptchaConfigSchema.infer

export const ChallengeConfigSchema = type({
  'ImmunityTimeProperty?': type(ImmunityTimePropertySchema).and(
    type('unknown').describe(
      'Determines how long a challenge timestamp in the token remains valid after the client successfully responds to a challenge. ',
    ),
  ),
}).describe(
  'Specifies how WAF should handle <code>Challenge</code> evaluations. This is available at the web ACL level and in each rule. ',
)

export type ChallengeConfig = typeof ChallengeConfigSchema.infer

export const RuleSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      "The name of the rule. You can't change the name of a <code>Rule</code> after you create it. ",
    ),
  ),
  Priority: type(RulePrioritySchema).and(
    type('unknown').describe(
      "If you define more than one <code>Rule</code> in a <code>WebACL</code>, WAF evaluates each request against the <code>Rules</code> in order based on the value of <code>Priority</code>. WAF processes rules with lower priority first. The priorities don't need to be consecutive, but they must all be different.",
    ),
  ),
  Statement: type(StatementSchema).and(
    type('unknown').describe(
      'The WAF processing statement for the rule, for example <a>ByteMatchStatement</a> or <a>SizeConstraintStatement</a>. ',
    ),
  ),
  'Action?': type(RuleActionSchema).and(
    type('unknown').describe(
      '<p>The action that WAF should take on a web request when it matches the rule statement. Settings at the web ACL level can override the rule action setting. </p> <p>This is used only for rules whose statements do not reference a rule group. Rule statements that reference a rule group include <code>RuleGroupReferenceStatement</code> and <code>ManagedRuleGroupStatement</code>. </p> <p>You must specify either this <code>Action</code> setting or the rule <code>OverrideAction</code> setting, but not both:</p> <ul> <li> <p>If the rule statement does not reference a rule group, use this rule action setting and not the rule override action setting. </p> </li> <li> <p>If the rule statement references a rule group, use the override action setting and not this action setting. </p> </li> </ul>',
    ),
  ),
  'OverrideAction?': type(OverrideActionSchema).and(
    type('unknown').describe(
      '<p>The action to use in the place of the action that results from the rule group evaluation. Set the override action to none to leave the result of the rule group alone. Set it to count to override the result to count only. </p> <p>You can only use this for rule statements that reference a rule group, like <code>RuleGroupReferenceStatement</code> and <code>ManagedRuleGroupStatement</code>. </p> <note> <p>This option is usually set to none. It does not affect how the rules in the rule group are evaluated. If you want the rules in the rule group to only count matches, do not use this and instead use the rule action override option, with <code>Count</code> action, in your rule group reference statement settings. </p> </note>',
    ),
  ),
  'RuleLabels?': type(LabelsSchema).and(
    type('unknown').describe(
      "<p>Labels to apply to web requests that match the rule match statement. WAF applies fully qualified labels to matching web requests. A fully qualified label is the concatenation of a label namespace and a rule label. The rule's rule group or web ACL defines the label namespace. </p> <p>Rules that run after this rule in the web ACL can match against these labels using a <code>LabelMatchStatement</code>.</p> <p>For each label, provide a case-sensitive string containing optional namespaces and a label name, according to the following guidelines:</p> <ul> <li> <p>Separate each component of the label with a colon. </p> </li> <li> <p>Each namespace or name can have up to 128 characters.</p> </li> <li> <p>You can specify up to 5 namespaces in a label.</p> </li> <li> <p>Don't use the following reserved words in your label specification: <code>aws</code>, <code>waf</code>, <code>managed</code>, <code>rulegroup</code>, <code>webacl</code>, <code>regexpatternset</code>, or <code>ipset</code>.</p> </li> </ul> <p>For example, <code>myLabelName</code> or <code>nameSpace1:nameSpace2:myLabelName</code>. </p>",
    ),
  ),
  VisibilityConfig: type(VisibilityConfigSchema).and(
    type('unknown').describe(
      'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
    ),
  ),
  'CaptchaConfig?': type(CaptchaConfigSchema).and(
    type('unknown').describe(
      "Specifies how WAF should handle <code>CAPTCHA</code> evaluations. If you don't specify this, WAF uses the <code>CAPTCHA</code> configuration that's defined for the web ACL. ",
    ),
  ),
  'ChallengeConfig?': type(ChallengeConfigSchema).and(
    type('unknown').describe(
      "Specifies how WAF should handle <code>Challenge</code> evaluations. If you don't specify this, WAF uses the challenge configuration that's defined for the web ACL. ",
    ),
  ),
}).describe(
  'A single rule, which you can use in a <a>WebACL</a> or <a>RuleGroup</a> to identify web requests that you want to allow, block, or count. Each rule includes one top-level <a>Statement</a> that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
)

export type Rule = typeof RuleSchema.infer

export const RulesSchema = type(RuleSchema).array()

export type Rules = typeof RulesSchema.infer

export const CheckCapacityRequestSchema = type({
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  Rules: type(RulesSchema).and(
    type('unknown').describe(
      "An array of <a>Rule</a> that you're configuring to use in a rule group or web ACL. ",
    ),
  ),
})

export type CheckCapacityRequest = typeof CheckCapacityRequestSchema.infer

export const WAFLimitsExceededExceptionSchema = type('unknown')

export type WAFLimitsExceededException = typeof WAFLimitsExceededExceptionSchema.infer

export const WAFInvalidResourceExceptionSchema = type('unknown')

export type WAFInvalidResourceException = typeof WAFInvalidResourceExceptionSchema.infer

export const WAFSubscriptionNotFoundExceptionSchema = type('unknown')

export type WAFSubscriptionNotFoundException = typeof WAFSubscriptionNotFoundExceptionSchema.infer

export const WAFExpiredManagedRuleGroupVersionExceptionSchema = type('unknown')

export type WAFExpiredManagedRuleGroupVersionException =
  typeof WAFExpiredManagedRuleGroupVersionExceptionSchema.infer

export const APIKeySchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type APIKey = typeof APIKeySchema.infer

export const CreateAPIKeyResponseSchema = type({
  'APIKey?': type(APIKeySchema).and(
    type('unknown').describe(
      '<p>The generated, encrypted API key. You can copy this for use in your JavaScript CAPTCHA integration. </p> <p>For information about how to use this in your CAPTCHA JavaScript integration, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
    ),
  ),
})

export type CreateAPIKeyResponse = typeof CreateAPIKeyResponseSchema.infer

export const TokenDomainSchema = type('string')
  .and(/^[\w\.\-\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type TokenDomain = typeof TokenDomainSchema.infer

export const APIKeyTokenDomainsSchema = type(type(TokenDomainSchema).array()).and(
  type('unknown[] >= 1'),
)

export type APIKeyTokenDomains = typeof APIKeyTokenDomainsSchema.infer

export const CreateAPIKeyRequestSchema = type({
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  TokenDomains: type(APIKeyTokenDomainsSchema).and(
    type('unknown').describe(
      'The client application domains that you want to use this API key for. ',
    ),
  ),
})

export type CreateAPIKeyRequest = typeof CreateAPIKeyRequestSchema.infer

export const EntityIdSchema = type('string')
  .and(/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type EntityId = typeof EntityIdSchema.infer

export const EntityDescriptionSchema = type('string')
  .and(/^[\w+=:#@\/\-,\.][\w+=:#@\/\-,\.\s]+[\w+=:#@\/\-,\.]$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type EntityDescription = typeof EntityDescriptionSchema.infer

export const LockTokenSchema = type('string')
  .and(/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type LockToken = typeof LockTokenSchema.infer

export const IPSetSummarySchema = type({
  'Name?': type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
    ),
  ),
  'Id?': type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
  'Description?': type(EntityDescriptionSchema).and(
    type('unknown').describe('A description of the IP set that helps with identification. '),
  ),
  'LockToken?': type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
  'ARN?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the entity.'),
  ),
}).describe(
  'High-level information about an <a>IPSet</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage an <code>IPSet</code>, and the ARN, that you provide to the <a>IPSetReferenceStatement</a> to use the address set in a <a>Rule</a>.',
)

export type IPSetSummary = typeof IPSetSummarySchema.infer

export const CreateIPSetResponseSchema = type({
  'Summary?': type(IPSetSummarySchema).and(
    type('unknown').describe(
      'High-level information about an <a>IPSet</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage an <code>IPSet</code>, and the ARN, that you provide to the <a>IPSetReferenceStatement</a> to use the address set in a <a>Rule</a>.',
    ),
  ),
})

export type CreateIPSetResponse = typeof CreateIPSetResponseSchema.infer

export const IPAddressVersionSchema = type("'IPV4' | 'IPV6'")

export type IPAddressVersion = typeof IPAddressVersionSchema.infer

export const IPAddressSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type IPAddress = typeof IPAddressSchema.infer

export const IPAddressesSchema = type(IPAddressSchema).array()

export type IPAddresses = typeof IPAddressesSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'Part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      'Part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive.',
    ),
  ),
}).describe(
  '<p>A tag associated with an Amazon Web Services resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing or other management. Typically, the tag key represents a category, such as "environment", and the tag value represents a specific value within that category, such as "test," "development," or "production". Or you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can tag the Amazon Web Services resources that you manage through WAF: web ACLs, rule groups, IP sets, and regex pattern sets. You can\'t manage or view tags through the WAF console. </p>',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('unknown[] >= 1'))

export type TagList = typeof TagListSchema.infer

export const CreateIPSetRequestSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  'Description?': type(EntityDescriptionSchema).and(
    type('unknown').describe('A description of the IP set that helps with identification. '),
  ),
  IPAddressVersion: type(IPAddressVersionSchema).and(
    type('unknown').describe(
      'The version of the IP addresses, either <code>IPV4</code> or <code>IPV6</code>. ',
    ),
  ),
  Addresses: type(IPAddressesSchema).and(
    type('unknown').describe(
      '<p>Contains an array of strings that specifies zero or more IP addresses or blocks of IP addresses. All addresses must be specified using Classless Inter-Domain Routing (CIDR) notation. WAF supports all IPv4 and IPv6 CIDR ranges except for <code>/0</code>. </p> <p>Example address strings: </p> <ul> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p> <p>Example JSON <code>Addresses</code> specifications: </p> <ul> <li> <p>Empty array: <code>"Addresses": []</code> </p> </li> <li> <p>Array with one address: <code>"Addresses": ["192.0.2.44/32"]</code> </p> </li> <li> <p>Array with three addresses: <code>"Addresses": ["192.0.2.44/32", "192.0.2.0/24", "192.0.0.0/16"]</code> </p> </li> <li> <p>INVALID specification: <code>"Addresses": [""]</code> INVALID </p> </li> </ul>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('An array of key:value pairs to associate with the resource.'),
  ),
})

export type CreateIPSetRequest = typeof CreateIPSetRequestSchema.infer

export const WAFDuplicateItemExceptionSchema = type('unknown')

export type WAFDuplicateItemException = typeof WAFDuplicateItemExceptionSchema.infer

export const WAFOptimisticLockExceptionSchema = type('unknown')

export type WAFOptimisticLockException = typeof WAFOptimisticLockExceptionSchema.infer

export const WAFTagOperationExceptionSchema = type('unknown')

export type WAFTagOperationException = typeof WAFTagOperationExceptionSchema.infer

export const WAFTagOperationInternalErrorExceptionSchema = type('unknown')

export type WAFTagOperationInternalErrorException =
  typeof WAFTagOperationInternalErrorExceptionSchema.infer

export const RegexPatternSetSummarySchema = type({
  'Name?': type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the data type instance. You cannot change the name after you create the instance.',
    ),
  ),
  'Id?': type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
  'Description?': type(EntityDescriptionSchema).and(
    type('unknown').describe('A description of the set that helps with identification. '),
  ),
  'LockToken?': type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
  'ARN?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the entity.'),
  ),
}).describe(
  'High-level information about a <a>RegexPatternSet</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>RegexPatternSet</code>, and the ARN, that you provide to the <a>RegexPatternSetReferenceStatement</a> to use the pattern set in a <a>Rule</a>.',
)

export type RegexPatternSetSummary = typeof RegexPatternSetSummarySchema.infer

export const CreateRegexPatternSetResponseSchema = type({
  'Summary?': type(RegexPatternSetSummarySchema).and(
    type('unknown').describe(
      'High-level information about a <a>RegexPatternSet</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>RegexPatternSet</code>, and the ARN, that you provide to the <a>RegexPatternSetReferenceStatement</a> to use the pattern set in a <a>Rule</a>.',
    ),
  ),
})

export type CreateRegexPatternSetResponse = typeof CreateRegexPatternSetResponseSchema.infer

export const RegexSchema = type({
  'RegexString?': type(RegexPatternStringSchema).and(
    type('unknown').describe('The string representing the regular expression.'),
  ),
}).describe('A single regular expression. This is used in a <a>RegexPatternSet</a>.')

export type Regex = typeof RegexSchema.infer

export const RegularExpressionListSchema = type(RegexSchema).array()

export type RegularExpressionList = typeof RegularExpressionListSchema.infer

export const CreateRegexPatternSetRequestSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the set. You cannot change the name after you create the set.',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  'Description?': type(EntityDescriptionSchema).and(
    type('unknown').describe('A description of the set that helps with identification. '),
  ),
  RegularExpressionList: type(RegularExpressionListSchema).and(
    type('unknown').describe('Array of regular expression strings. '),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('An array of key:value pairs to associate with the resource.'),
  ),
})

export type CreateRegexPatternSetRequest = typeof CreateRegexPatternSetRequestSchema.infer

export const RuleGroupSummarySchema = type({
  'Name?': type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the data type instance. You cannot change the name after you create the instance.',
    ),
  ),
  'Id?': type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the rule group. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
  'Description?': type(EntityDescriptionSchema).and(
    type('unknown').describe('A description of the rule group that helps with identification. '),
  ),
  'LockToken?': type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
  'ARN?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the entity.'),
  ),
}).describe(
  'High-level information about a <a>RuleGroup</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>RuleGroup</code>, and the ARN, that you provide to the <a>RuleGroupReferenceStatement</a> to use the rule group in a <a>Rule</a>.',
)

export type RuleGroupSummary = typeof RuleGroupSummarySchema.infer

export const CreateRuleGroupResponseSchema = type({
  'Summary?': type(RuleGroupSummarySchema).and(
    type('unknown').describe(
      'High-level information about a <a>RuleGroup</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>RuleGroup</code>, and the ARN, that you provide to the <a>RuleGroupReferenceStatement</a> to use the rule group in a <a>Rule</a>.',
    ),
  ),
})

export type CreateRuleGroupResponse = typeof CreateRuleGroupResponseSchema.infer

export const CapacityUnitSchema = type('number.integer >= 1')

export type CapacityUnit = typeof CapacityUnitSchema.infer

export const ResponseContentTypeSchema = type("'TEXT_PLAIN' | 'TEXT_HTML' | 'APPLICATION_JSON'")

export type ResponseContentType = typeof ResponseContentTypeSchema.infer

export const ResponseContentSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))

export type ResponseContent = typeof ResponseContentSchema.infer

export const CustomResponseBodySchema = type({
  ContentType: type(ResponseContentTypeSchema).and(
    type('unknown').describe(
      'The type of content in the payload that you are defining in the <code>Content</code> string.',
    ),
  ),
  Content: type(ResponseContentSchema).and(
    type('unknown').describe(
      '<p>The payload of the custom response. </p> <p>You can use JSON escape strings in JSON content. To do this, you must specify JSON content in the <code>ContentType</code> setting. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
}).describe(
  'The response body to use in a custom response to a web request. This is referenced by key from <a>CustomResponse</a> <code>CustomResponseBodyKey</code>.',
)

export type CustomResponseBody = typeof CustomResponseBodySchema.infer

export const CustomResponseBodiesSchema = type({ '[string]': CustomResponseBodySchema })

export type CustomResponseBodies = typeof CustomResponseBodiesSchema.infer

export const CreateRuleGroupRequestSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the rule group. You cannot change the name of a rule group after you create it.',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  Capacity: type(CapacityUnitSchema).and(
    type('unknown').describe(
      '<p>The web ACL capacity units (WCUs) required for this rule group.</p> <p>When you create your own rule group, you define this, and you cannot change it after creation. When you add or modify the rules in a rule group, WAF enforces this limit. You can check the capacity for a set of rules using <a>CheckCapacity</a>.</p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
  'Description?': type(EntityDescriptionSchema).and(
    type('unknown').describe('A description of the rule group that helps with identification. '),
  ),
  'Rules?': type(RulesSchema).and(
    type('unknown').describe(
      'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
    ),
  ),
  VisibilityConfig: type(VisibilityConfigSchema).and(
    type('unknown').describe(
      'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('An array of key:value pairs to associate with the resource.'),
  ),
  'CustomResponseBodies?': type(CustomResponseBodiesSchema).and(
    type('unknown').describe(
      '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the rule group, and then use them in the rules that you define in the rule group. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
})

export type CreateRuleGroupRequest = typeof CreateRuleGroupRequestSchema.infer

export const WebACLSummarySchema = type({
  'Name?': type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
    ),
  ),
  'Id?': type(EntityIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the web ACL. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
  'Description?': type(EntityDescriptionSchema).and(
    type('unknown').describe('A description of the web ACL that helps with identification. '),
  ),
  'LockToken?': type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
  'ARN?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the entity.'),
  ),
}).describe(
  'High-level information about a <a>WebACL</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>WebACL</code>, and the ARN, that you provide to operations like <a>AssociateWebACL</a>.',
)

export type WebACLSummary = typeof WebACLSummarySchema.infer

export const CreateWebACLResponseSchema = type({
  'Summary?': type(WebACLSummarySchema).and(
    type('unknown').describe(
      'High-level information about a <a>WebACL</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>WebACL</code>, and the ARN, that you provide to operations like <a>AssociateWebACL</a>.',
    ),
  ),
})

export type CreateWebACLResponse = typeof CreateWebACLResponseSchema.infer

export const DefaultActionSchema = type({
  'Block?': type(BlockActionSchema).and(
    type('unknown').describe('Specifies that WAF should block requests by default. '),
  ),
  'Allow?': type(AllowActionSchema).and(
    type('unknown').describe('Specifies that WAF should allow requests by default.'),
  ),
}).describe(
  "In a <a>WebACL</a>, this is the action that you want WAF to perform when a web request doesn't match any of the rules in the <code>WebACL</code>. The default action must be a terminating action.",
)

export type DefaultAction = typeof DefaultActionSchema.infer

export const TokenDomainsSchema = type(TokenDomainSchema).array()

export type TokenDomains = typeof TokenDomainsSchema.infer

export const SizeInspectionLimitSchema = type("'KB_16' | 'KB_32' | 'KB_48' | 'KB_64'")

export type SizeInspectionLimit = typeof SizeInspectionLimitSchema.infer

export const RequestBodyAssociatedResourceTypeConfigSchema = type({
  DefaultSizeInspectionLimit: type(SizeInspectionLimitSchema).and(
    type('unknown').describe(
      '<p>Specifies the maximum size of the web request body component that an associated CloudFront distribution should send to WAF for inspection. This applies to statements in the web ACL that inspect the body or JSON body. </p> <p>Default: <code>16 KB (16,384 kilobytes)</code> </p>',
    ),
  ),
}).describe(
  '<p>Customizes the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default size is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note> <p>This is used in the <code>AssociationConfig</code> of the web ACL. </p>',
)

export type RequestBodyAssociatedResourceTypeConfig =
  typeof RequestBodyAssociatedResourceTypeConfigSchema.infer

export const RequestBodySchema = type({ '[string]': RequestBodyAssociatedResourceTypeConfigSchema })

export type RequestBody = typeof RequestBodySchema.infer

export const AssociationConfigSchema = type({
  'RequestBody?': type(RequestBodySchema).and(
    type('unknown').describe(
      '<p>Customizes the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default size is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
    ),
  ),
}).describe(
  '<p>Specifies custom configurations for the associations between the web ACL and protected resources. </p> <p>Use this to customize the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
)

export type AssociationConfig = typeof AssociationConfigSchema.infer

export const CreateWebACLRequestSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  DefaultAction: type(DefaultActionSchema).and(
    type('unknown').describe(
      'The action to perform if none of the <code>Rules</code> contained in the <code>WebACL</code> match. ',
    ),
  ),
  'Description?': type(EntityDescriptionSchema).and(
    type('unknown').describe('A description of the web ACL that helps with identification. '),
  ),
  'Rules?': type(RulesSchema).and(
    type('unknown').describe(
      'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
    ),
  ),
  VisibilityConfig: type(VisibilityConfigSchema).and(
    type('unknown').describe(
      'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('An array of key:value pairs to associate with the resource.'),
  ),
  'CustomResponseBodies?': type(CustomResponseBodiesSchema).and(
    type('unknown').describe(
      '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the web ACL, and then use them in the rules and default actions that you define in the web ACL. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
  'CaptchaConfig?': type(CaptchaConfigSchema).and(
    type('unknown').describe(
      "Specifies how WAF should handle <code>CAPTCHA</code> evaluations for rules that don't have their own <code>CaptchaConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>CaptchaConfig</code>. ",
    ),
  ),
  'ChallengeConfig?': type(ChallengeConfigSchema).and(
    type('unknown').describe(
      "Specifies how WAF should handle challenge evaluations for rules that don't have their own <code>ChallengeConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>ChallengeConfig</code>. ",
    ),
  ),
  'TokenDomains?': type(TokenDomainsSchema).and(
    type('unknown').describe(
      '<p>Specifies the domains that WAF should accept in a web request token. This enables the use of tokens across multiple protected websites. When WAF provides a token, it uses the domain of the Amazon Web Services resource that the web ACL is protecting. If you don\'t specify a list of token domains, WAF accepts tokens only for the domain of the protected resource. With a token domain list, WAF accepts the resource\'s host domain plus all domains in the token domain list, including their prefixed subdomains.</p> <p>Example JSON: <code>"TokenDomains": { "mywebsite.com", "myotherwebsite.com" }</code> </p> <p>Public suffixes aren\'t allowed. For example, you can\'t use <code>usa.gov</code> or <code>co.uk</code> as token domains.</p>',
    ),
  ),
  'AssociationConfig?': type(AssociationConfigSchema).and(
    type('unknown').describe(
      '<p>Specifies custom configurations for the associations between the web ACL and protected resources. </p> <p>Use this to customize the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
    ),
  ),
})

export type CreateWebACLRequest = typeof CreateWebACLRequestSchema.infer

export const WAFConfigurationWarningExceptionSchema = type('unknown')

export type WAFConfigurationWarningException = typeof WAFConfigurationWarningExceptionSchema.infer

export const DeleteFirewallManagerRuleGroupsResponseSchema = type({
  'NextWebACLLockToken?': type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
})

export type DeleteFirewallManagerRuleGroupsResponse =
  typeof DeleteFirewallManagerRuleGroupsResponseSchema.infer

export const DeleteFirewallManagerRuleGroupsRequestSchema = type({
  WebACLArn: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the web ACL.'),
  ),
  WebACLLockToken: type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
})

export type DeleteFirewallManagerRuleGroupsRequest =
  typeof DeleteFirewallManagerRuleGroupsRequestSchema.infer

export const DeleteIPSetResponseSchema = type({})

export type DeleteIPSetResponse = typeof DeleteIPSetResponseSchema.infer

export const DeleteIPSetRequestSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  Id: type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
  LockToken: type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
})

export type DeleteIPSetRequest = typeof DeleteIPSetRequestSchema.infer

export const WAFAssociatedItemExceptionSchema = type('unknown')

export type WAFAssociatedItemException = typeof WAFAssociatedItemExceptionSchema.infer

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
      '<p>The Amazon Resource Name (ARN) of the rule group from which you want to delete the policy.</p> <p>You must be the owner of the rule group to perform this operation.</p>',
    ),
  ),
})

export type DeletePermissionPolicyRequest = typeof DeletePermissionPolicyRequestSchema.infer

export const DeleteRegexPatternSetResponseSchema = type({})

export type DeleteRegexPatternSetResponse = typeof DeleteRegexPatternSetResponseSchema.infer

export const DeleteRegexPatternSetRequestSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the set. You cannot change the name after you create the set.',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  Id: type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
  LockToken: type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
})

export type DeleteRegexPatternSetRequest = typeof DeleteRegexPatternSetRequestSchema.infer

export const DeleteRuleGroupResponseSchema = type({})

export type DeleteRuleGroupResponse = typeof DeleteRuleGroupResponseSchema.infer

export const DeleteRuleGroupRequestSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the rule group. You cannot change the name of a rule group after you create it.',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  Id: type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the rule group. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
  LockToken: type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
})

export type DeleteRuleGroupRequest = typeof DeleteRuleGroupRequestSchema.infer

export const DeleteWebACLResponseSchema = type({})

export type DeleteWebACLResponse = typeof DeleteWebACLResponseSchema.infer

export const DeleteWebACLRequestSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  Id: type(EntityIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the web ACL. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
  LockToken: type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
})

export type DeleteWebACLRequest = typeof DeleteWebACLRequestSchema.infer

export const RuleSummarySchema = type({
  'Name?': type(EntityNameSchema).and(type('unknown').describe('The name of the rule. ')),
  'Action?': type(RuleActionSchema).and(
    type('unknown').describe(
      "The action that WAF should take on a web request when it matches a rule's statement. Settings at the web ACL level can override the rule action setting. ",
    ),
  ),
}).describe(
  'High-level information about a <a>Rule</a>, returned by operations like <a>DescribeManagedRuleGroup</a>. This provides information like the ID, that you can use to retrieve and manage a <code>RuleGroup</code>, and the ARN, that you provide to the <a>RuleGroupReferenceStatement</a> to use the rule group in a <a>Rule</a>.',
)

export type RuleSummary = typeof RuleSummarySchema.infer

export const RuleSummariesSchema = type(RuleSummarySchema).array()

export type RuleSummaries = typeof RuleSummariesSchema.infer

export const LabelSummarySchema = type({
  'Name?': type(LabelNameSchema).and(
    type('unknown').describe('An individual label specification.'),
  ),
}).describe(
  '<p>List of labels used by one or more of the rules of a <a>RuleGroup</a>. This summary object is used for the following rule group lists: </p> <ul> <li> <p> <code>AvailableLabels</code> - Labels that rules add to matching requests. These labels are defined in the <code>RuleLabels</code> for a <a>Rule</a>. </p> </li> <li> <p> <code>ConsumedLabels</code> - Labels that rules match against. These labels are defined in a <code>LabelMatchStatement</code> specification, in the <a>Statement</a> definition of a rule. </p> </li> </ul>',
)

export type LabelSummary = typeof LabelSummarySchema.infer

export const LabelSummariesSchema = type(LabelSummarySchema).array()

export type LabelSummaries = typeof LabelSummariesSchema.infer

export const DescribeManagedRuleGroupResponseSchema = type({
  'VersionName?': type(VersionKeyStringSchema).and(
    type('unknown').describe("The managed rule group's version. "),
  ),
  'SnsTopicArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon resource name (ARN) of the Amazon Simple Notification Service SNS topic that\'s used to record changes to the managed rule group. You can subscribe to the SNS topic to receive notifications when the managed rule group is modified, such as for new versions and for version expiration. For more information, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/welcome.html">Amazon Simple Notification Service Developer Guide</a>.',
    ),
  ),
  'Capacity?': type(CapacityUnitSchema).and(
    type('unknown').describe(
      '<p>The web ACL capacity units (WCUs) required for this rule group.</p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
  'Rules?': type(RuleSummariesSchema).and(type('unknown').describe('<p/>')),
  'LabelNamespace?': type(LabelNameSchema).and(
    type('unknown').describe(
      '<p>The label namespace prefix for this rule group. All labels added by rules in this rule group have this prefix. </p> <ul> <li> <p>The syntax for the label namespace prefix for a managed rule group is the following: </p> <p> <code>awswaf:managed:&lt;vendor&gt;:&lt;rule group name&gt;</code>:</p> </li> <li> <p>When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon: </p> <p> <code>&lt;label namespace&gt;:&lt;label from rule&gt;</code> </p> </li> </ul>',
    ),
  ),
  'AvailableLabels?': type(LabelSummariesSchema).and(
    type('unknown').describe(
      'The labels that one or more rules in this rule group add to matching web requests. These labels are defined in the <code>RuleLabels</code> for a <a>Rule</a>.',
    ),
  ),
  'ConsumedLabels?': type(LabelSummariesSchema).and(
    type('unknown').describe(
      'The labels that one or more rules in this rule group match against in label match statements. These labels are defined in a <code>LabelMatchStatement</code> specification, in the <a>Statement</a> definition of a rule. ',
    ),
  ),
})

export type DescribeManagedRuleGroupResponse = typeof DescribeManagedRuleGroupResponseSchema.infer

export const DescribeManagedRuleGroupRequestSchema = type({
  VendorName: type(VendorNameSchema).and(
    type('unknown').describe(
      'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
    ),
  ),
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  'VersionName?': type(VersionKeyStringSchema).and(
    type('unknown').describe(
      "The version of the rule group. You can only use a version that is not scheduled for expiration. If you don't provide this, WAF uses the vendor's default version. ",
    ),
  ),
})

export type DescribeManagedRuleGroupRequest = typeof DescribeManagedRuleGroupRequestSchema.infer

export const DisassociateWebACLResponseSchema = type({})

export type DisassociateWebACLResponse = typeof DisassociateWebACLResponseSchema.infer

export const DisassociateWebACLRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the resource to disassociate from the web ACL. </p> <p>The ARN must be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:<i>partition</i>:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Amazon API Gateway REST API: <code>arn:<i>partition</i>:apigateway:<i>region</i>::/restapis/<i>api-id</i>/stages/<i>stage-name</i> </code> </p> </li> <li> <p>For an AppSync GraphQL API: <code>arn:<i>partition</i>:appsync:<i>region</i>:<i>account-id</i>:apis/<i>GraphQLApiId</i> </code> </p> </li> <li> <p>For an Amazon Cognito user pool: <code>arn:<i>partition</i>:cognito-idp:<i>region</i>:<i>account-id</i>:userpool/<i>user-pool-id</i> </code> </p> </li> <li> <p>For an App Runner service: <code>arn:<i>partition</i>:apprunner:<i>region</i>:<i>account-id</i>:service/<i>apprunner-service-name</i>/<i>apprunner-service-id</i> </code> </p> </li> </ul>',
    ),
  ),
})

export type DisassociateWebACLRequest = typeof DisassociateWebACLRequestSchema.infer

export const DownloadUrlSchema = type('string')

export type DownloadUrl = typeof DownloadUrlSchema.infer

export const GenerateMobileSdkReleaseUrlResponseSchema = type({
  'Url?': type(DownloadUrlSchema).and(
    type('unknown').describe('The presigned download URL for the specified SDK release.'),
  ),
})

export type GenerateMobileSdkReleaseUrlResponse =
  typeof GenerateMobileSdkReleaseUrlResponseSchema.infer

export const PlatformSchema = type("'IOS' | 'ANDROID'")

export type Platform = typeof PlatformSchema.infer

export const GenerateMobileSdkReleaseUrlRequestSchema = type({
  Platform: type(PlatformSchema).and(type('unknown').describe('The device platform.')),
  ReleaseVersion: type(VersionKeyStringSchema).and(
    type('unknown').describe(
      'The release version. For the latest available version, specify <code>LATEST</code>.',
    ),
  ),
})

export type GenerateMobileSdkReleaseUrlRequest =
  typeof GenerateMobileSdkReleaseUrlRequestSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const GetDecryptedAPIKeyResponseSchema = type({
  'TokenDomains?': type(TokenDomainsSchema).and(
    type('unknown').describe('The token domains that are defined in this API key. '),
  ),
  'CreationTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the key was created. '),
  ),
})

export type GetDecryptedAPIKeyResponse = typeof GetDecryptedAPIKeyResponseSchema.infer

export const GetDecryptedAPIKeyRequestSchema = type({
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  APIKey: type(APIKeySchema).and(type('unknown').describe('The encrypted API key. ')),
})

export type GetDecryptedAPIKeyRequest = typeof GetDecryptedAPIKeyRequestSchema.infer

export const IPSetSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
    ),
  ),
  Id: type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
  ARN: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the entity.'),
  ),
  'Description?': type(EntityDescriptionSchema).and(
    type('unknown').describe('A description of the IP set that helps with identification. '),
  ),
  IPAddressVersion: type(IPAddressVersionSchema).and(
    type('unknown').describe(
      'The version of the IP addresses, either <code>IPV4</code> or <code>IPV6</code>. ',
    ),
  ),
  Addresses: type(IPAddressesSchema).and(
    type('unknown').describe(
      '<p>Contains an array of strings that specifies zero or more IP addresses or blocks of IP addresses. All addresses must be specified using Classless Inter-Domain Routing (CIDR) notation. WAF supports all IPv4 and IPv6 CIDR ranges except for <code>/0</code>. </p> <p>Example address strings: </p> <ul> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p> <p>Example JSON <code>Addresses</code> specifications: </p> <ul> <li> <p>Empty array: <code>"Addresses": []</code> </p> </li> <li> <p>Array with one address: <code>"Addresses": ["192.0.2.44/32"]</code> </p> </li> <li> <p>Array with three addresses: <code>"Addresses": ["192.0.2.44/32", "192.0.2.0/24", "192.0.0.0/16"]</code> </p> </li> <li> <p>INVALID specification: <code>"Addresses": [""]</code> INVALID </p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>Contains zero or more IP addresses or blocks of IP addresses specified in Classless Inter-Domain Routing (CIDR) notation. WAF supports all IPv4 and IPv6 CIDR ranges except for /0. For information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>. </p> <p>WAF assigns an ARN to each <code>IPSet</code> that you create. To use an IP set in a rule, you provide the ARN to the <a>Rule</a> statement <a>IPSetReferenceStatement</a>. </p>',
)

export type IPSet = typeof IPSetSchema.infer

export const GetIPSetResponseSchema = type({
  'IPSet?': type(IPSetSchema).and(type('unknown').describe('<p/>')),
  'LockToken?': type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
})

export type GetIPSetResponse = typeof GetIPSetResponseSchema.infer

export const GetIPSetRequestSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  Id: type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
})

export type GetIPSetRequest = typeof GetIPSetRequestSchema.infer

export const LogDestinationConfigsSchema = type(type(ResourceArnSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type LogDestinationConfigs = typeof LogDestinationConfigsSchema.infer

export const RedactedFieldsSchema = type(type(FieldToMatchSchema).array()).and(
  type('unknown[] <= 100'),
)

export type RedactedFields = typeof RedactedFieldsSchema.infer

export const FilterBehaviorSchema = type("'KEEP' | 'DROP'")

export type FilterBehavior = typeof FilterBehaviorSchema.infer

export const FilterRequirementSchema = type("'MEETS_ALL' | 'MEETS_ANY'")

export type FilterRequirement = typeof FilterRequirementSchema.infer

export const ActionValueSchema = type(
  "'ALLOW' | 'BLOCK' | 'COUNT' | 'CAPTCHA' | 'CHALLENGE' | 'EXCLUDED_AS_COUNT'",
)

export type ActionValue = typeof ActionValueSchema.infer

export const ActionConditionSchema = type({
  Action: type(ActionValueSchema).and(
    type('unknown').describe(
      "<p>The action setting that a log record must contain in order to meet the condition. This is the action that WAF applied to the web request. </p> <p>For rule groups, this is either the configured rule action setting, or if you've applied a rule action override to the rule, it's the override action. The value <code>EXCLUDED_AS_COUNT</code> matches on excluded rules and also on rules that have a rule action override of Count. </p>",
    ),
  ),
}).describe('A single action condition for a <a>Condition</a> in a logging filter.')

export type ActionCondition = typeof ActionConditionSchema.infer

export const LabelNameConditionSchema = type({
  LabelName: type(LabelNameSchema).and(
    type('unknown').describe(
      'The label name that a log record must contain in order to meet the condition. This must be a fully qualified label name. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. ',
    ),
  ),
}).describe('A single label name condition for a <a>Condition</a> in a logging filter.')

export type LabelNameCondition = typeof LabelNameConditionSchema.infer

export const ConditionSchema = type({
  'ActionCondition?': type(ActionConditionSchema).and(
    type('unknown').describe(
      'A single action condition. This is the action setting that a log record must contain in order to meet the condition.',
    ),
  ),
  'LabelNameCondition?': type(LabelNameConditionSchema).and(
    type('unknown').describe(
      'A single label name condition. This is the fully qualified label name that a log record must contain in order to meet the condition. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. ',
    ),
  ),
}).describe('A single match condition for a <a>Filter</a>.')

export type Condition = typeof ConditionSchema.infer

export const ConditionsSchema = type(type(ConditionSchema).array()).and(type('unknown[] >= 1'))

export type Conditions = typeof ConditionsSchema.infer

export const FilterSchema = type({
  Behavior: type(FilterBehaviorSchema).and(
    type('unknown').describe(
      "How to handle logs that satisfy the filter's conditions and requirement. ",
    ),
  ),
  Requirement: type(FilterRequirementSchema).and(
    type('unknown').describe(
      'Logic to apply to the filtering conditions. You can specify that, in order to satisfy the filter, a log must match all conditions or must match at least one condition.',
    ),
  ),
  Conditions: type(ConditionsSchema).and(
    type('unknown').describe('Match conditions for the filter.'),
  ),
}).describe('A single logging filter, used in <a>LoggingFilter</a>. ')

export type Filter = typeof FilterSchema.infer

export const FiltersSchema = type(type(FilterSchema).array()).and(type('unknown[] >= 1'))

export type Filters = typeof FiltersSchema.infer

export const LoggingFilterSchema = type({
  Filters: type(FiltersSchema).and(
    type('unknown').describe('The filters that you want to apply to the logs. '),
  ),
  DefaultBehavior: type(FilterBehaviorSchema).and(
    type('unknown').describe(
      "Default handling for logs that don't match any of the specified filtering conditions. ",
    ),
  ),
}).describe(
  "<p>Filtering that specifies which web requests are kept in the logs and which are dropped, defined for a web ACL's <a>LoggingConfiguration</a>. </p> <p>You can filter on the rule action and on the web request labels that were applied by matching rules during web ACL evaluation. </p>",
)

export type LoggingFilter = typeof LoggingFilterSchema.infer

export const LoggingConfigurationSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the web ACL that you want to associate with <code>LogDestinationConfigs</code>.',
    ),
  ),
  LogDestinationConfigs: type(LogDestinationConfigsSchema).and(
    type('unknown').describe(
      '<p>The logging destination configuration that you want to associate with the web ACL.</p> <note> <p>You can associate one logging destination to a web ACL.</p> </note>',
    ),
  ),
  'RedactedFields?': type(RedactedFieldsSchema).and(
    type('unknown').describe(
      '<p>The parts of the request that you want to keep out of the logs. For example, if you redact the <code>SingleHeader</code> field, the <code>HEADER</code> field in the logs will be <code>REDACTED</code>. </p> <note> <p>You can specify only the following fields for redaction: <code>UriPath</code>, <code>QueryString</code>, <code>SingleHeader</code>, <code>Method</code>, and <code>JsonBody</code>.</p> </note>',
    ),
  ),
  'ManagedByFirewallManager?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the logging configuration was created by Firewall Manager, as part of an WAF policy configuration. If true, only Firewall Manager can modify or delete the configuration. ',
    ),
  ),
  'LoggingFilter?': type(LoggingFilterSchema).and(
    type('unknown').describe(
      'Filtering that specifies which web requests are kept in the logs and which are dropped. You can filter on the rule action and on the web request labels that were applied by matching rules during web ACL evaluation. ',
    ),
  ),
}).describe(
  '<p>Defines an association between logging destinations and a web ACL resource, for logging from WAF. As part of the association, you can specify parts of the standard logging fields to keep out of the logs and you can specify filters so that you log only a subset of the logging records. </p> <note> <p>You can define one logging destination per web ACL.</p> </note> <p>You can access information about the traffic that WAF inspects using the following steps:</p> <ol> <li> <p>Create your logging destination. You can use an Amazon CloudWatch Logs log group, an Amazon Simple Storage Service (Amazon S3) bucket, or an Amazon Kinesis Data Firehose. </p> <p>The name that you give the destination must start with <code>aws-waf-logs-</code>. Depending on the type of destination, you might need to configure additional settings or permissions. </p> <p>For configuration requirements and pricing information for each destination type, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/logging.html">Logging web ACL traffic</a> in the <i>WAF Developer Guide</i>.</p> </li> <li> <p>Associate your logging destination to your web ACL using a <code>PutLoggingConfiguration</code> request.</p> </li> </ol> <p>When you successfully enable logging using a <code>PutLoggingConfiguration</code> request, WAF creates an additional role or policy that is required to write logs to the logging destination. For an Amazon CloudWatch Logs log group, WAF creates a resource policy on the log group. For an Amazon S3 bucket, WAF creates a bucket policy. For an Amazon Kinesis Data Firehose, WAF creates a service-linked role.</p> <p>For additional information about web ACL logging, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/logging.html">Logging web ACL traffic information</a> in the <i>WAF Developer Guide</i>.</p>',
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

export const TimeWindowDaySchema = type('number.integer >= 1')

export type TimeWindowDay = typeof TimeWindowDaySchema.infer

export const ManagedRuleSetVersionSchema = type({
  'AssociatedRuleGroupArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the vendor rule group that's used to define the published version of your managed rule group. ",
    ),
  ),
  'Capacity?': type(CapacityUnitSchema).and(
    type('unknown').describe(
      '<p>The web ACL capacity units (WCUs) required for this rule group.</p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
  'ForecastedLifetime?': type(TimeWindowDaySchema).and(
    type('unknown').describe(
      'The amount of time you expect this version of your managed rule group to last, in days. ',
    ),
  ),
  'PublishTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The time that you first published this version. </p> <p>Times are in Coordinated Universal Time (UTC) format. UTC format includes the special designator, Z. For example, "2016-09-27T14:50Z". </p>',
    ),
  ),
  'LastUpdateTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time that you updated this version. </p> <p>Times are in Coordinated Universal Time (UTC) format. UTC format includes the special designator, Z. For example, "2016-09-27T14:50Z". </p>',
    ),
  ),
  'ExpiryTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The time that this version is set to expire.</p> <p>Times are in Coordinated Universal Time (UTC) format. UTC format includes the special designator, Z. For example, "2016-09-27T14:50Z". </p>',
    ),
  ),
}).describe(
  '<p>Information for a single version of a managed rule set. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
)

export type ManagedRuleSetVersion = typeof ManagedRuleSetVersionSchema.infer

export const PublishedVersionsSchema = type({ '[string]': ManagedRuleSetVersionSchema })

export type PublishedVersions = typeof PublishedVersionsSchema.infer

export const ManagedRuleSetSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      '<p>The name of the managed rule set. You use this, along with the rule set ID, to identify the rule set.</p> <p>This name is assigned to the corresponding managed rule group, which your customers can access and use. </p>',
    ),
  ),
  Id: type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the managed rule set. The ID is returned in the responses to commands like <code>list</code>. You provide it to operations like <code>get</code> and <code>update</code>.',
    ),
  ),
  ARN: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the entity.'),
  ),
  'Description?': type(EntityDescriptionSchema).and(
    type('unknown').describe('A description of the set that helps with identification. '),
  ),
  'PublishedVersions?': type(PublishedVersionsSchema).and(
    type('unknown').describe(
      'The versions of this managed rule set that are available for use by customers. ',
    ),
  ),
  'RecommendedVersion?': type(VersionKeyStringSchema).and(
    type('unknown').describe('The version that you would like your customers to use.'),
  ),
  'LabelNamespace?': type(LabelNameSchema).and(
    type('unknown').describe(
      '<p>The label namespace prefix for the managed rule groups that are offered to customers from this managed rule set. All labels that are added by rules in the managed rule group have this prefix. </p> <ul> <li> <p>The syntax for the label namespace prefix for a managed rule group is the following: </p> <p> <code>awswaf:managed:&lt;vendor&gt;:&lt;rule group name&gt;</code>:</p> </li> <li> <p>When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon: </p> <p> <code>&lt;label namespace&gt;:&lt;label from rule&gt;</code> </p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>A set of rules that is managed by Amazon Web Services and Amazon Web Services Marketplace sellers to provide versioned managed rule groups for customers of WAF.</p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
)

export type ManagedRuleSet = typeof ManagedRuleSetSchema.infer

export const GetManagedRuleSetResponseSchema = type({
  'ManagedRuleSet?': type(ManagedRuleSetSchema).and(
    type('unknown').describe('The managed rule set that you requested. '),
  ),
  'LockToken?': type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
})

export type GetManagedRuleSetResponse = typeof GetManagedRuleSetResponseSchema.infer

export const GetManagedRuleSetRequestSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      '<p>The name of the managed rule set. You use this, along with the rule set ID, to identify the rule set.</p> <p>This name is assigned to the corresponding managed rule group, which your customers can access and use. </p>',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  Id: type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the managed rule set. The ID is returned in the responses to commands like <code>list</code>. You provide it to operations like <code>get</code> and <code>update</code>.',
    ),
  ),
})

export type GetManagedRuleSetRequest = typeof GetManagedRuleSetRequestSchema.infer

export const ReleaseNotesSchema = type('string')

export type ReleaseNotes = typeof ReleaseNotesSchema.infer

export const MobileSdkReleaseSchema = type({
  'ReleaseVersion?': type(VersionKeyStringSchema).and(
    type('unknown').describe('The release version. '),
  ),
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of the release. '),
  ),
  'ReleaseNotes?': type(ReleaseNotesSchema).and(
    type('unknown').describe('Notes describing the release.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('Tags that are associated with the release. '),
  ),
}).describe(
  '<p>Information for a release of the mobile SDK, including release notes and tags.</p> <p>The mobile SDK is not generally available. Customers who have access to the mobile SDK can use it to establish and manage WAF tokens for use in HTTP(S) requests from a mobile device to WAF. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
)

export type MobileSdkRelease = typeof MobileSdkReleaseSchema.infer

export const GetMobileSdkReleaseResponseSchema = type({
  'MobileSdkRelease?': type(MobileSdkReleaseSchema).and(
    type('unknown').describe(
      'Information for a specified SDK release, including release notes and tags.',
    ),
  ),
})

export type GetMobileSdkReleaseResponse = typeof GetMobileSdkReleaseResponseSchema.infer

export const GetMobileSdkReleaseRequestSchema = type({
  Platform: type(PlatformSchema).and(type('unknown').describe('The device platform.')),
  ReleaseVersion: type(VersionKeyStringSchema).and(
    type('unknown').describe(
      'The release version. For the latest available version, specify <code>LATEST</code>.',
    ),
  ),
})

export type GetMobileSdkReleaseRequest = typeof GetMobileSdkReleaseRequestSchema.infer

export const PolicyStringSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 395000 || ctx.mustBe('at most 395000 characters'))

export type PolicyString = typeof PolicyStringSchema.infer

export const GetPermissionPolicyResponseSchema = type({
  'Policy?': type(PolicyStringSchema).and(
    type('unknown').describe('The IAM policy that is attached to the specified rule group.'),
  ),
})

export type GetPermissionPolicyResponse = typeof GetPermissionPolicyResponseSchema.infer

export const GetPermissionPolicyRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the rule group for which you want to get the policy.',
    ),
  ),
})

export type GetPermissionPolicyRequest = typeof GetPermissionPolicyRequestSchema.infer

export const RateBasedStatementManagedKeysIPSetSchema = type({
  'IPAddressVersion?': type(IPAddressVersionSchema).and(
    type('unknown').describe(
      'The version of the IP addresses, either <code>IPV4</code> or <code>IPV6</code>. ',
    ),
  ),
  'Addresses?': type(IPAddressesSchema).and(
    type('unknown').describe('The IP addresses that are currently blocked.'),
  ),
}).describe('The set of IP addresses that are currently blocked for a <a>RateBasedStatement</a>.')

export type RateBasedStatementManagedKeysIPSet =
  typeof RateBasedStatementManagedKeysIPSetSchema.infer

export const GetRateBasedStatementManagedKeysResponseSchema = type({
  'ManagedKeysIPV4?': type(RateBasedStatementManagedKeysIPSetSchema).and(
    type('unknown').describe('The keys that are of Internet Protocol version 4 (IPv4). '),
  ),
  'ManagedKeysIPV6?': type(RateBasedStatementManagedKeysIPSetSchema).and(
    type('unknown').describe('The keys that are of Internet Protocol version 6 (IPv6). '),
  ),
})

export type GetRateBasedStatementManagedKeysResponse =
  typeof GetRateBasedStatementManagedKeysResponseSchema.infer

export const GetRateBasedStatementManagedKeysRequestSchema = type({
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  WebACLName: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
    ),
  ),
  WebACLId: type(EntityIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the web ACL. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
  'RuleGroupRuleName?': type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the rule group reference statement in your web ACL. This is required only when you have the rate-based rule nested inside a rule group. ',
    ),
  ),
  RuleName: type(EntityNameSchema).and(
    type('unknown').describe(
      "The name of the rate-based rule to get the keys for. If you have the rule defined inside a rule group that you're using in your web ACL, also provide the name of the rule group reference statement in the request parameter <code>RuleGroupRuleName</code>.",
    ),
  ),
})

export type GetRateBasedStatementManagedKeysRequest =
  typeof GetRateBasedStatementManagedKeysRequestSchema.infer

export const RegexPatternSetSchema = type({
  'Name?': type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the set. You cannot change the name after you create the set.',
    ),
  ),
  'Id?': type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
  'ARN?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the entity.'),
  ),
  'Description?': type(EntityDescriptionSchema).and(
    type('unknown').describe('A description of the set that helps with identification. '),
  ),
  'RegularExpressionList?': type(RegularExpressionListSchema).and(
    type('unknown').describe('The regular expression patterns in the set.'),
  ),
}).describe(
  '<p>Contains one or more regular expressions. </p> <p>WAF assigns an ARN to each <code>RegexPatternSet</code> that you create. To use a set in a rule, you provide the ARN to the <a>Rule</a> statement <a>RegexPatternSetReferenceStatement</a>. </p>',
)

export type RegexPatternSet = typeof RegexPatternSetSchema.infer

export const GetRegexPatternSetResponseSchema = type({
  'RegexPatternSet?': type(RegexPatternSetSchema).and(type('unknown').describe('<p/>')),
  'LockToken?': type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
})

export type GetRegexPatternSetResponse = typeof GetRegexPatternSetResponseSchema.infer

export const GetRegexPatternSetRequestSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the set. You cannot change the name after you create the set.',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  Id: type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
})

export type GetRegexPatternSetRequest = typeof GetRegexPatternSetRequestSchema.infer

export const RuleGroupSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the rule group. You cannot change the name of a rule group after you create it.',
    ),
  ),
  Id: type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the rule group. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
  Capacity: type(CapacityUnitSchema).and(
    type('unknown').describe(
      '<p>The web ACL capacity units (WCUs) required for this rule group.</p> <p>When you create your own rule group, you define this, and you cannot change it after creation. When you add or modify the rules in a rule group, WAF enforces this limit. You can check the capacity for a set of rules using <a>CheckCapacity</a>.</p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
  ARN: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the entity.'),
  ),
  'Description?': type(EntityDescriptionSchema).and(
    type('unknown').describe('A description of the rule group that helps with identification. '),
  ),
  'Rules?': type(RulesSchema).and(
    type('unknown').describe(
      'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
    ),
  ),
  VisibilityConfig: type(VisibilityConfigSchema).and(
    type('unknown').describe(
      'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
    ),
  ),
  'LabelNamespace?': type(LabelNameSchema).and(
    type('unknown').describe(
      '<p>The label namespace prefix for this rule group. All labels added by rules in this rule group have this prefix. </p> <ul> <li> <p>The syntax for the label namespace prefix for your rule groups is the following: </p> <p> <code>awswaf:&lt;account ID&gt;:rulegroup:&lt;rule group name&gt;:</code> </p> </li> <li> <p>When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon: </p> <p> <code>&lt;label namespace&gt;:&lt;label from rule&gt;</code> </p> </li> </ul>',
    ),
  ),
  'CustomResponseBodies?': type(CustomResponseBodiesSchema).and(
    type('unknown').describe(
      '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the rule group, and then use them in the rules that you define in the rule group. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
  'AvailableLabels?': type(LabelSummariesSchema).and(
    type('unknown').describe(
      'The labels that one or more rules in this rule group add to matching web requests. These labels are defined in the <code>RuleLabels</code> for a <a>Rule</a>.',
    ),
  ),
  'ConsumedLabels?': type(LabelSummariesSchema).and(
    type('unknown').describe(
      'The labels that one or more rules in this rule group match against in label match statements. These labels are defined in a <code>LabelMatchStatement</code> specification, in the <a>Statement</a> definition of a rule. ',
    ),
  ),
}).describe(
  ' A rule group defines a collection of rules to inspect and control web requests that you can use in a <a>WebACL</a>. When you create a rule group, you define an immutable capacity limit. If you update a rule group, you must stay within the capacity. This allows others to reuse the rule group with confidence in its capacity requirements. ',
)

export type RuleGroup = typeof RuleGroupSchema.infer

export const GetRuleGroupResponseSchema = type({
  'RuleGroup?': type(RuleGroupSchema).and(type('unknown').describe('<p/>')),
  'LockToken?': type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
})

export type GetRuleGroupResponse = typeof GetRuleGroupResponseSchema.infer

export const GetRuleGroupRequestSchema = type({
  'Name?': type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the rule group. You cannot change the name of a rule group after you create it.',
    ),
  ),
  'Scope?': type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  'Id?': type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the rule group. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
  'ARN?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the entity.'),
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
  'Name?': type(HeaderNameSchema).and(type('unknown').describe('The name of the HTTP header.')),
  'Value?': type(HeaderValueSchema).and(type('unknown').describe('The value of the HTTP header.')),
}).describe(
  'Part of the response from <a>GetSampledRequests</a>. This is a complex type that appears as <code>Headers</code> in the response syntax. <code>HTTPHeader</code> contains the names and values of all of the headers that appear in one of the web requests. ',
)

export type HTTPHeader = typeof HTTPHeaderSchema.infer

export const HTTPHeadersSchema = type(HTTPHeaderSchema).array()

export type HTTPHeaders = typeof HTTPHeadersSchema.infer

export const HTTPRequestSchema = type({
  'ClientIP?': type(IPStringSchema).and(
    type('unknown').describe(
      '<p>The IP address that the request originated from. If the web ACL is associated with a CloudFront distribution, this is the value of one of the following fields in CloudFront access logs:</p> <ul> <li> <p> <code>c-ip</code>, if the viewer did not use an HTTP proxy or a load balancer to send the request</p> </li> <li> <p> <code>x-forwarded-for</code>, if the viewer did use an HTTP proxy or a load balancer to send the request</p> </li> </ul>',
    ),
  ),
  'Country?': type(CountrySchema).and(
    type('unknown').describe(
      'The two-letter country code for the country that the request originated from. For a current list of country codes, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2">ISO 3166-1 alpha-2</a>.',
    ),
  ),
  'URI?': type(URIStringSchema).and(
    type('unknown').describe(
      'The URI path of the request, which identifies the resource, for example, <code>/images/daily-ad.jpg</code>.',
    ),
  ),
  'Method?': type(HTTPMethodSchema).and(
    type('unknown').describe('The HTTP method specified in the sampled web request. '),
  ),
  'HTTPVersion?': type(HTTPVersionSchema).and(
    type('unknown').describe(
      'The HTTP version specified in the sampled web request, for example, <code>HTTP/1.1</code>.',
    ),
  ),
  'Headers?': type(HTTPHeadersSchema).and(
    type('unknown').describe(
      'A complex type that contains the name and value for each header in the sampled web request.',
    ),
  ),
}).describe(
  'Part of the response from <a>GetSampledRequests</a>. This is a complex type that appears as <code>Request</code> in the response syntax. <code>HTTPRequest</code> contains information about one of the web requests. ',
)

export type HTTPRequest = typeof HTTPRequestSchema.infer

export const SampleWeightSchema = type('number.integer >= 0')

export type SampleWeight = typeof SampleWeightSchema.infer

export const ActionSchema = type('string')

export type Action = typeof ActionSchema.infer

export const ResponseCodeSchema = type('number.integer')

export type ResponseCode = typeof ResponseCodeSchema.infer

export const SolveTimestampSchema = type('number.integer')

export type SolveTimestamp = typeof SolveTimestampSchema.infer

export const FailureReasonSchema = type(
  "'TOKEN_MISSING' | 'TOKEN_EXPIRED' | 'TOKEN_INVALID' | 'TOKEN_DOMAIN_MISMATCH'",
)

export type FailureReason = typeof FailureReasonSchema.infer

export const CaptchaResponseSchema = type({
  'ResponseCode?': type(ResponseCodeSchema).and(
    type('unknown').describe(
      'The HTTP response code indicating the status of the <code>CAPTCHA</code> token in the web request. If the token is missing, invalid, or expired, this code is <code>405 Method Not Allowed</code>.',
    ),
  ),
  'SolveTimestamp?': type(SolveTimestampSchema).and(
    type('unknown').describe(
      'The time that the <code>CAPTCHA</code> was last solved for the supplied token. ',
    ),
  ),
  'FailureReason?': type(FailureReasonSchema).and(
    type('unknown').describe(
      'The reason for failure, populated when the evaluation of the token fails.',
    ),
  ),
}).describe(
  'The result from the inspection of the web request for a valid <code>CAPTCHA</code> token. ',
)

export type CaptchaResponse = typeof CaptchaResponseSchema.infer

export const ChallengeResponseSchema = type({
  'ResponseCode?': type(ResponseCodeSchema).and(
    type('unknown').describe(
      'The HTTP response code indicating the status of the challenge token in the web request. If the token is missing, invalid, or expired, this code is <code>202 Request Accepted</code>.',
    ),
  ),
  'SolveTimestamp?': type(SolveTimestampSchema).and(
    type('unknown').describe(
      'The time that the challenge was last solved for the supplied token. ',
    ),
  ),
  'FailureReason?': type(FailureReasonSchema).and(
    type('unknown').describe(
      'The reason for failure, populated when the evaluation of the token fails.',
    ),
  ),
}).describe('The result from the inspection of the web request for a valid challenge token. ')

export type ChallengeResponse = typeof ChallengeResponseSchema.infer

export const SampledHTTPRequestSchema = type({
  Request: type(HTTPRequestSchema).and(
    type('unknown').describe(
      'A complex type that contains detailed information about the request.',
    ),
  ),
  Weight: type(SampleWeightSchema).and(
    type('unknown').describe(
      'A value that indicates how one result in the response relates proportionally to other results in the response. For example, a result that has a weight of <code>2</code> represents roughly twice as many web requests as a result that has a weight of <code>1</code>.',
    ),
  ),
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time at which WAF received the request from your Amazon Web Services resource, in Unix time format (in seconds).',
    ),
  ),
  'Action?': type(ActionSchema).and(
    type('unknown').describe('The action that WAF applied to the request.'),
  ),
  'RuleNameWithinRuleGroup?': type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the <code>Rule</code> that the request matched. For managed rule groups, the format for this name is <code>&lt;vendor name&gt;#&lt;managed rule group name&gt;#&lt;rule name&gt;</code>. For your own rule groups, the format for this name is <code>&lt;rule group name&gt;#&lt;rule name&gt;</code>. If the rule is not in a rule group, this field is absent. ',
    ),
  ),
  'RequestHeadersInserted?': type(HTTPHeadersSchema).and(
    type('unknown').describe(
      'Custom request headers inserted by WAF into the request, according to the custom request configuration for the matching rule action.',
    ),
  ),
  'ResponseCodeSent?': type(ResponseStatusCodeSchema).and(
    type('unknown').describe('The response code that was sent for the request.'),
  ),
  'Labels?': type(LabelsSchema).and(
    type('unknown').describe(
      "<p>Labels applied to the web request by matching rules. WAF applies fully qualified labels to matching web requests. A fully qualified label is the concatenation of a label namespace and a rule label. The rule's rule group or web ACL defines the label namespace. </p> <p>For example, <code>awswaf:111122223333:myRuleGroup:testRules:testNS1:testNS2:labelNameA</code> or <code>awswaf:managed:aws:managed-rule-set:header:encoding:utf8</code>. </p>",
    ),
  ),
  'CaptchaResponse?': type(CaptchaResponseSchema).and(
    type('unknown').describe('The <code>CAPTCHA</code> response for the request.'),
  ),
  'ChallengeResponse?': type(ChallengeResponseSchema).and(
    type('unknown').describe('The <code>Challenge</code> response for the request.'),
  ),
  'OverriddenAction?': type(ActionSchema).and(
    type('unknown').describe(
      'Used only for rule group rules that have a rule action override in place in the web ACL. This is the action that the rule group rule is configured for, and not the action that was applied to the request. The action that WAF applied is the <code>Action</code> value. ',
    ),
  ),
}).describe(
  'Represents a single sampled web request. The response from <a>GetSampledRequests</a> includes a <code>SampledHTTPRequests</code> complex type that appears as <code>SampledRequests</code> in the response syntax. <code>SampledHTTPRequests</code> contains an array of <code>SampledHTTPRequest</code> objects.',
)

export type SampledHTTPRequest = typeof SampledHTTPRequestSchema.infer

export const SampledHTTPRequestsSchema = type(SampledHTTPRequestSchema).array()

export type SampledHTTPRequests = typeof SampledHTTPRequestsSchema.infer

export const PopulationSizeSchema = type('number.integer')

export type PopulationSize = typeof PopulationSizeSchema.infer

export const TimeWindowSchema = type({
  StartTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The beginning of the time range from which you want <code>GetSampledRequests</code> to return a sample of the requests that your Amazon Web Services resource received. You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours.',
    ),
  ),
  EndTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The end of the time range from which you want <code>GetSampledRequests</code> to return a sample of the requests that your Amazon Web Services resource received. You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours.',
    ),
  ),
}).describe(
  '<p>In a <a>GetSampledRequests</a> request, the <code>StartTime</code> and <code>EndTime</code> objects specify the time range for which you want WAF to return a sample of web requests.</p> <p>You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours.</p> <p>In a <a>GetSampledRequests</a> response, the <code>StartTime</code> and <code>EndTime</code> objects specify the time range for which WAF actually returned a sample of web requests. WAF gets the specified number of requests from among the first 5,000 requests that your Amazon Web Services resource receives during the specified time period. If your resource receives more than 5,000 requests during that period, WAF stops sampling after the 5,000th request. In that case, <code>EndTime</code> is the time that WAF received the 5,000th request.</p>',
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
      'The total number of requests from which <code>GetSampledRequests</code> got a sample of <code>MaxItems</code> requests. If <code>PopulationSize</code> is less than <code>MaxItems</code>, the sample includes every request that your Amazon Web Services resource received during the specified time range.',
    ),
  ),
  'TimeWindow?': type(TimeWindowSchema).and(
    type('unknown').describe(
      'Usually, <code>TimeWindow</code> is the time range that you specified in the <code>GetSampledRequests</code> request. However, if your Amazon Web Services resource received more than 5,000 requests during the time range that you specified in the request, <code>GetSampledRequests</code> returns the time range for the first 5,000 requests. Times are in Coordinated Universal Time (UTC) format.',
    ),
  ),
})

export type GetSampledRequestsResponse = typeof GetSampledRequestsResponseSchema.infer

export const ListMaxItemsSchema = type('number.integer >= 1 & number.integer <= 500')

export type ListMaxItems = typeof ListMaxItemsSchema.infer

export const GetSampledRequestsRequestSchema = type({
  WebAclArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon resource name (ARN) of the <code>WebACL</code> for which you want a sample of requests.',
    ),
  ),
  RuleMetricName: type(MetricNameSchema).and(
    type('unknown').describe(
      'The metric name assigned to the <code>Rule</code> or <code>RuleGroup</code> dimension for which you want a sample of requests.',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  TimeWindow: type(TimeWindowSchema).and(
    type('unknown').describe(
      'The start date and time and the end date and time of the range for which you want <code>GetSampledRequests</code> to return a sample of requests. You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours. If you specify a start time that\'s earlier than three hours ago, WAF sets it to three hours ago.',
    ),
  ),
  MaxItems: type(ListMaxItemsSchema).and(
    type('unknown').describe(
      'The number of requests that you want WAF to return from among the first 5,000 requests that your Amazon Web Services resource received during the time range. If your resource received fewer requests than the value of <code>MaxItems</code>, <code>GetSampledRequests</code> returns information about all of them. ',
    ),
  ),
})

export type GetSampledRequestsRequest = typeof GetSampledRequestsRequestSchema.infer

export const FirewallManagerStatementSchema = type({
  'ManagedRuleGroupStatement?': type(ManagedRuleGroupStatementSchema).and(
    type('unknown').describe(
      'A statement used by Firewall Manager to run the rules that are defined in a managed rule group. This is managed by Firewall Manager for an Firewall Manager WAF policy.',
    ),
  ),
  'RuleGroupReferenceStatement?': type(RuleGroupReferenceStatementSchema).and(
    type('unknown').describe(
      'A statement used by Firewall Manager to run the rules that are defined in a rule group. This is managed by Firewall Manager for an Firewall Manager WAF policy.',
    ),
  ),
}).describe(
  'The processing guidance for an Firewall Manager rule. This is like a regular rule <a>Statement</a>, but it can only contain a single rule group reference.',
)

export type FirewallManagerStatement = typeof FirewallManagerStatementSchema.infer

export const FirewallManagerRuleGroupSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the rule group. You cannot change the name of a rule group after you create it.',
    ),
  ),
  Priority: type(RulePrioritySchema).and(
    type('unknown').describe(
      "If you define more than one rule group in the first or last Firewall Manager rule groups, WAF evaluates each request against the rule groups in order, starting from the lowest priority setting. The priorities don't need to be consecutive, but they must all be different.",
    ),
  ),
  FirewallManagerStatement: type(FirewallManagerStatementSchema).and(
    type('unknown').describe(
      'The processing guidance for an Firewall Manager rule. This is like a regular rule <a>Statement</a>, but it can only contain a rule group reference.',
    ),
  ),
  OverrideAction: type(OverrideActionSchema).and(
    type('unknown').describe(
      '<p>The action to use in the place of the action that results from the rule group evaluation. Set the override action to none to leave the result of the rule group alone. Set it to count to override the result to count only. </p> <p>You can only use this for rule statements that reference a rule group, like <code>RuleGroupReferenceStatement</code> and <code>ManagedRuleGroupStatement</code>. </p> <note> <p>This option is usually set to none. It does not affect how the rules in the rule group are evaluated. If you want the rules in the rule group to only count matches, do not use this and instead use the rule action override option, with <code>Count</code> action, in your rule group reference statement settings. </p> </note>',
    ),
  ),
  VisibilityConfig: type(VisibilityConfigSchema).and(
    type('unknown').describe(
      'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
    ),
  ),
}).describe("A rule group that's defined for an Firewall Manager WAF policy.")

export type FirewallManagerRuleGroup = typeof FirewallManagerRuleGroupSchema.infer

export const FirewallManagerRuleGroupsSchema = type(FirewallManagerRuleGroupSchema).array()

export type FirewallManagerRuleGroups = typeof FirewallManagerRuleGroupsSchema.infer

export const WebACLSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
    ),
  ),
  Id: type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the <code>WebACL</code>. This ID is returned in the responses to create and list commands. You use this ID to do things like get, update, and delete a <code>WebACL</code>.',
    ),
  ),
  ARN: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the web ACL that you want to associate with the resource.',
    ),
  ),
  DefaultAction: type(DefaultActionSchema).and(
    type('unknown').describe(
      'The action to perform if none of the <code>Rules</code> contained in the <code>WebACL</code> match. ',
    ),
  ),
  'Description?': type(EntityDescriptionSchema).and(
    type('unknown').describe('A description of the web ACL that helps with identification. '),
  ),
  'Rules?': type(RulesSchema).and(
    type('unknown').describe(
      'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
    ),
  ),
  VisibilityConfig: type(VisibilityConfigSchema).and(
    type('unknown').describe(
      'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
    ),
  ),
  'Capacity?': type(ConsumedCapacitySchema).and(
    type('unknown').describe(
      '<p>The web ACL capacity units (WCUs) currently being used by this web ACL. </p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
  'PreProcessFirewallManagerRuleGroups?': type(FirewallManagerRuleGroupsSchema).and(
    type('unknown').describe(
      "<p>The first set of rules for WAF to process in the web ACL. This is defined in an Firewall Manager WAF policy and contains only rule group references. You can't alter these. Any rules and rule groups that you define for the web ACL are prioritized after these. </p> <p>In the Firewall Manager WAF policy, the Firewall Manager administrator can define a set of rule groups to run first in the web ACL and a set of rule groups to run last. Within each set, the administrator prioritizes the rule groups, to determine their relative processing order.</p>",
    ),
  ),
  'PostProcessFirewallManagerRuleGroups?': type(FirewallManagerRuleGroupsSchema).and(
    type('unknown').describe(
      "<p>The last set of rules for WAF to process in the web ACL. This is defined in an Firewall Manager WAF policy and contains only rule group references. You can't alter these. Any rules and rule groups that you define for the web ACL are prioritized before these. </p> <p>In the Firewall Manager WAF policy, the Firewall Manager administrator can define a set of rule groups to run first in the web ACL and a set of rule groups to run last. Within each set, the administrator prioritizes the rule groups, to determine their relative processing order.</p>",
    ),
  ),
  'ManagedByFirewallManager?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether this web ACL is managed by Firewall Manager. If true, then only Firewall Manager can delete the web ACL or any Firewall Manager rule groups in the web ACL. ',
    ),
  ),
  'LabelNamespace?': type(LabelNameSchema).and(
    type('unknown').describe(
      '<p>The label namespace prefix for this web ACL. All labels added by rules in this web ACL have this prefix. </p> <ul> <li> <p>The syntax for the label namespace prefix for a web ACL is the following: </p> <p> <code>awswaf:&lt;account ID&gt;:webacl:&lt;web ACL name&gt;:</code> </p> </li> <li> <p>When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon: </p> <p> <code>&lt;label namespace&gt;:&lt;label from rule&gt;</code> </p> </li> </ul>',
    ),
  ),
  'CustomResponseBodies?': type(CustomResponseBodiesSchema).and(
    type('unknown').describe(
      '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the web ACL, and then use them in the rules and default actions that you define in the web ACL. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
  'CaptchaConfig?': type(CaptchaConfigSchema).and(
    type('unknown').describe(
      "Specifies how WAF should handle <code>CAPTCHA</code> evaluations for rules that don't have their own <code>CaptchaConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>CaptchaConfig</code>. ",
    ),
  ),
  'ChallengeConfig?': type(ChallengeConfigSchema).and(
    type('unknown').describe(
      "Specifies how WAF should handle challenge evaluations for rules that don't have their own <code>ChallengeConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>ChallengeConfig</code>. ",
    ),
  ),
  'TokenDomains?': type(TokenDomainsSchema).and(
    type('unknown').describe(
      "Specifies the domains that WAF should accept in a web request token. This enables the use of tokens across multiple protected websites. When WAF provides a token, it uses the domain of the Amazon Web Services resource that the web ACL is protecting. If you don't specify a list of token domains, WAF accepts tokens only for the domain of the protected resource. With a token domain list, WAF accepts the resource's host domain plus all domains in the token domain list, including their prefixed subdomains.",
    ),
  ),
  'AssociationConfig?': type(AssociationConfigSchema).and(
    type('unknown').describe(
      '<p>Specifies custom configurations for the associations between the web ACL and protected resources. </p> <p>Use this to customize the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
    ),
  ),
}).describe(
  ' A web ACL defines a collection of rules to use to inspect and control web requests. Each rule has an action defined (allow, block, or count) for requests that match the statement of the rule. In the web ACL, you assign a default action to take (allow, block) for any request that does not match any of the rules. The rules in a web ACL can be a combination of the types <a>Rule</a>, <a>RuleGroup</a>, and managed rule group. You can associate a web ACL with one or more Amazon Web Services resources to protect. The resources can be an Amazon CloudFront distribution, an Amazon API Gateway REST API, an Application Load Balancer, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. ',
)

export type WebACL = typeof WebACLSchema.infer

export const OutputUrlSchema = type('string')

export type OutputUrl = typeof OutputUrlSchema.infer

export const GetWebACLResponseSchema = type({
  'WebACL?': type(WebACLSchema).and(
    type('unknown').describe(
      'The web ACL specification. You can modify the settings in this web ACL and use it to update this web ACL or create a new one.',
    ),
  ),
  'LockToken?': type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
  'ApplicationIntegrationURL?': type(OutputUrlSchema).and(
    type('unknown').describe(
      'The URL to use in SDK integrations with Amazon Web Services managed rule groups. For example, you can use the integration SDKs with the account takeover prevention managed rule group <code>AWSManagedRulesATPRuleSet</code>. This is only populated if you are using a rule group in your web ACL that integrates with your applications in this way. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.',
    ),
  ),
})

export type GetWebACLResponse = typeof GetWebACLResponseSchema.infer

export const GetWebACLRequestSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  Id: type(EntityIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the web ACL. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
})

export type GetWebACLRequest = typeof GetWebACLRequestSchema.infer

export const GetWebACLForResourceResponseSchema = type({
  'WebACL?': type(WebACLSchema).and(
    type('unknown').describe(
      'The web ACL that is associated with the resource. If there is no associated resource, WAF returns a null web ACL.',
    ),
  ),
})

export type GetWebACLForResourceResponse = typeof GetWebACLForResourceResponseSchema.infer

export const GetWebACLForResourceRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the resource whose web ACL you want to retrieve. </p> <p>The ARN must be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:<i>partition</i>:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Amazon API Gateway REST API: <code>arn:<i>partition</i>:apigateway:<i>region</i>::/restapis/<i>api-id</i>/stages/<i>stage-name</i> </code> </p> </li> <li> <p>For an AppSync GraphQL API: <code>arn:<i>partition</i>:appsync:<i>region</i>:<i>account-id</i>:apis/<i>GraphQLApiId</i> </code> </p> </li> <li> <p>For an Amazon Cognito user pool: <code>arn:<i>partition</i>:cognito-idp:<i>region</i>:<i>account-id</i>:userpool/<i>user-pool-id</i> </code> </p> </li> <li> <p>For an App Runner service: <code>arn:<i>partition</i>:apprunner:<i>region</i>:<i>account-id</i>:service/<i>apprunner-service-name</i>/<i>apprunner-service-id</i> </code> </p> </li> </ul>',
    ),
  ),
})

export type GetWebACLForResourceRequest = typeof GetWebACLForResourceRequestSchema.infer

export const NextMarkerSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type NextMarker = typeof NextMarkerSchema.infer

export const APIKeyVersionSchema = type('number.integer >= 0')

export type APIKeyVersion = typeof APIKeyVersionSchema.infer

export const APIKeySummarySchema = type({
  'TokenDomains?': type(TokenDomainsSchema).and(
    type('unknown').describe('The token domains that are defined in this API key. '),
  ),
  'APIKey?': type(APIKeySchema).and(
    type('unknown').describe(
      '<p>The generated, encrypted API key. You can copy this for use in your JavaScript CAPTCHA integration. </p> <p>For information about how to use this in your CAPTCHA JavaScript integration, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
    ),
  ),
  'CreationTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the key was created. '),
  ),
  'Version?': type(APIKeyVersionSchema).and(
    type('unknown').describe('Internal value used by WAF to manage the key. '),
  ),
}).describe('Information for a single API key. ')

export type APIKeySummary = typeof APIKeySummarySchema.infer

export const APIKeySummariesSchema = type(APIKeySummarySchema).array()

export type APIKeySummaries = typeof APIKeySummariesSchema.infer

export const ListAPIKeysResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'APIKeySummaries?': type(APIKeySummariesSchema).and(
    type('unknown').describe(
      'The array of key summaries. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
    ),
  ),
  'ApplicationIntegrationURL?': type(OutputUrlSchema).and(
    type('unknown').describe(
      '<p>The CAPTCHA application integration URL, for use in your JavaScript implementation. </p> <p>For information about how to use this in your CAPTCHA JavaScript integration, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
    ),
  ),
})

export type ListAPIKeysResponse = typeof ListAPIKeysResponseSchema.infer

export const PaginationLimitSchema = type('number.integer >= 1 & number.integer <= 100')

export type PaginationLimit = typeof PaginationLimitSchema.infer

export const ListAPIKeysRequestSchema = type({
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
})

export type ListAPIKeysRequest = typeof ListAPIKeysRequestSchema.infer

export const ManagedRuleGroupVersionSchema = type({
  'Name?': type(VersionKeyStringSchema).and(type('unknown').describe('The version name. ')),
  'LastUpdateTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the managed rule group owner updated the rule group version information. ',
    ),
  ),
}).describe('Describes a single version of a managed rule group. ')

export type ManagedRuleGroupVersion = typeof ManagedRuleGroupVersionSchema.infer

export const ManagedRuleGroupVersionsSchema = type(ManagedRuleGroupVersionSchema).array()

export type ManagedRuleGroupVersions = typeof ManagedRuleGroupVersionsSchema.infer

export const ListAvailableManagedRuleGroupVersionsResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'Versions?': type(ManagedRuleGroupVersionsSchema).and(
    type('unknown').describe(
      'The versions that are currently available for the specified managed rule group. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
    ),
  ),
  'CurrentDefaultVersion?': type(VersionKeyStringSchema).and(
    type('unknown').describe("The name of the version that's currently set as the default. "),
  ),
})

export type ListAvailableManagedRuleGroupVersionsResponse =
  typeof ListAvailableManagedRuleGroupVersionsResponseSchema.infer

export const ListAvailableManagedRuleGroupVersionsRequestSchema = type({
  VendorName: type(VendorNameSchema).and(
    type('unknown').describe(
      'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
    ),
  ),
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
})

export type ListAvailableManagedRuleGroupVersionsRequest =
  typeof ListAvailableManagedRuleGroupVersionsRequestSchema.infer

export const ManagedRuleGroupSummarySchema = type({
  'VendorName?': type(VendorNameSchema).and(
    type('unknown').describe(
      'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
    ),
  ),
  'Name?': type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
    ),
  ),
  'VersioningSupported?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the managed rule group is versioned. If it is, you can retrieve the versions list by calling <a>ListAvailableManagedRuleGroupVersions</a>. ',
    ),
  ),
  'Description?': type(EntityDescriptionSchema).and(
    type('unknown').describe(
      'The description of the managed rule group, provided by Amazon Web Services Managed Rules or the Amazon Web Services Marketplace seller who manages it.',
    ),
  ),
}).describe(
  'High-level information about a managed rule group, returned by <a>ListAvailableManagedRuleGroups</a>. This provides information like the name and vendor name, that you provide when you add a <a>ManagedRuleGroupStatement</a> to a web ACL. Managed rule groups include Amazon Web Services Managed Rules rule groups, which are free of charge to WAF customers, and Amazon Web Services Marketplace managed rule groups, which you can subscribe to through Amazon Web Services Marketplace. ',
)

export type ManagedRuleGroupSummary = typeof ManagedRuleGroupSummarySchema.infer

export const ManagedRuleGroupSummariesSchema = type(ManagedRuleGroupSummarySchema).array()

export type ManagedRuleGroupSummaries = typeof ManagedRuleGroupSummariesSchema.infer

export const ListAvailableManagedRuleGroupsResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'ManagedRuleGroups?': type(ManagedRuleGroupSummariesSchema).and(
    type('unknown').describe(
      'Array of managed rule groups that you can use. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
    ),
  ),
})

export type ListAvailableManagedRuleGroupsResponse =
  typeof ListAvailableManagedRuleGroupsResponseSchema.infer

export const ListAvailableManagedRuleGroupsRequestSchema = type({
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
})

export type ListAvailableManagedRuleGroupsRequest =
  typeof ListAvailableManagedRuleGroupsRequestSchema.infer

export const IPSetSummariesSchema = type(IPSetSummarySchema).array()

export type IPSetSummaries = typeof IPSetSummariesSchema.infer

export const ListIPSetsResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'IPSets?': type(IPSetSummariesSchema).and(
    type('unknown').describe(
      'Array of IPSets. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
    ),
  ),
})

export type ListIPSetsResponse = typeof ListIPSetsResponseSchema.infer

export const ListIPSetsRequestSchema = type({
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
})

export type ListIPSetsRequest = typeof ListIPSetsRequestSchema.infer

export const LoggingConfigurationsSchema = type(LoggingConfigurationSchema).array()

export type LoggingConfigurations = typeof LoggingConfigurationsSchema.infer

export const ListLoggingConfigurationsResponseSchema = type({
  'LoggingConfigurations?': type(LoggingConfigurationsSchema).and(
    type('unknown').describe(
      'Array of logging configurations. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
    ),
  ),
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
})

export type ListLoggingConfigurationsResponse = typeof ListLoggingConfigurationsResponseSchema.infer

export const ListLoggingConfigurationsRequestSchema = type({
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
})

export type ListLoggingConfigurationsRequest = typeof ListLoggingConfigurationsRequestSchema.infer

export const ManagedRuleSetSummarySchema = type({
  'Name?': type(EntityNameSchema).and(
    type('unknown').describe(
      '<p>The name of the managed rule set. You use this, along with the rule set ID, to identify the rule set.</p> <p>This name is assigned to the corresponding managed rule group, which your customers can access and use. </p>',
    ),
  ),
  'Id?': type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the managed rule set. The ID is returned in the responses to commands like <code>list</code>. You provide it to operations like <code>get</code> and <code>update</code>.',
    ),
  ),
  'Description?': type(EntityDescriptionSchema).and(
    type('unknown').describe('A description of the set that helps with identification. '),
  ),
  'LockToken?': type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
  'ARN?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the entity.'),
  ),
  'LabelNamespace?': type(LabelNameSchema).and(
    type('unknown').describe(
      '<p>The label namespace prefix for the managed rule groups that are offered to customers from this managed rule set. All labels that are added by rules in the managed rule group have this prefix. </p> <ul> <li> <p>The syntax for the label namespace prefix for a managed rule group is the following: </p> <p> <code>awswaf:managed:&lt;vendor&gt;:&lt;rule group name&gt;</code>:</p> </li> <li> <p>When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon: </p> <p> <code>&lt;label namespace&gt;:&lt;label from rule&gt;</code> </p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>High-level information for a managed rule set. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
)

export type ManagedRuleSetSummary = typeof ManagedRuleSetSummarySchema.infer

export const ManagedRuleSetSummariesSchema = type(ManagedRuleSetSummarySchema).array()

export type ManagedRuleSetSummaries = typeof ManagedRuleSetSummariesSchema.infer

export const ListManagedRuleSetsResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'ManagedRuleSets?': type(ManagedRuleSetSummariesSchema).and(
    type('unknown').describe(
      'Your managed rule sets. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
    ),
  ),
})

export type ListManagedRuleSetsResponse = typeof ListManagedRuleSetsResponseSchema.infer

export const ListManagedRuleSetsRequestSchema = type({
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
})

export type ListManagedRuleSetsRequest = typeof ListManagedRuleSetsRequestSchema.infer

export const ReleaseSummarySchema = type({
  'ReleaseVersion?': type(VersionKeyStringSchema).and(
    type('unknown').describe('The release version. '),
  ),
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of the release. '),
  ),
}).describe('High level information for an SDK release. ')

export type ReleaseSummary = typeof ReleaseSummarySchema.infer

export const ReleaseSummariesSchema = type(ReleaseSummarySchema).array()

export type ReleaseSummaries = typeof ReleaseSummariesSchema.infer

export const ListMobileSdkReleasesResponseSchema = type({
  'ReleaseSummaries?': type(ReleaseSummariesSchema).and(
    type('unknown').describe(
      'The high level information for the available SDK releases. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
    ),
  ),
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
})

export type ListMobileSdkReleasesResponse = typeof ListMobileSdkReleasesResponseSchema.infer

export const ListMobileSdkReleasesRequestSchema = type({
  Platform: type(PlatformSchema).and(
    type('unknown').describe('The device platform to retrieve the list for.'),
  ),
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
})

export type ListMobileSdkReleasesRequest = typeof ListMobileSdkReleasesRequestSchema.infer

export const RegexPatternSetSummariesSchema = type(RegexPatternSetSummarySchema).array()

export type RegexPatternSetSummaries = typeof RegexPatternSetSummariesSchema.infer

export const ListRegexPatternSetsResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'RegexPatternSets?': type(RegexPatternSetSummariesSchema).and(
    type('unknown').describe(
      'Array of regex pattern sets. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
    ),
  ),
})

export type ListRegexPatternSetsResponse = typeof ListRegexPatternSetsResponseSchema.infer

export const ListRegexPatternSetsRequestSchema = type({
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
})

export type ListRegexPatternSetsRequest = typeof ListRegexPatternSetsRequestSchema.infer

export const ResourceArnsSchema = type(ResourceArnSchema).array()

export type ResourceArns = typeof ResourceArnsSchema.infer

export const ListResourcesForWebACLResponseSchema = type({
  'ResourceArns?': type(ResourceArnsSchema).and(
    type('unknown').describe(
      'The array of Amazon Resource Names (ARNs) of the associated resources.',
    ),
  ),
})

export type ListResourcesForWebACLResponse = typeof ListResourcesForWebACLResponseSchema.infer

export const ResourceTypeSchema = type(
  "'APPLICATION_LOAD_BALANCER' | 'API_GATEWAY' | 'APPSYNC' | 'COGNITO_USER_POOL' | 'APP_RUNNER_SERVICE'",
)

export type ResourceType = typeof ResourceTypeSchema.infer

export const ListResourcesForWebACLRequestSchema = type({
  WebACLArn: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the web ACL.'),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      "<p>Used for web ACLs that are scoped for regional applications. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <note> <p>If you don't provide a resource type, the call uses the resource type <code>APPLICATION_LOAD_BALANCER</code>. </p> </note> <p>Default: <code>APPLICATION_LOAD_BALANCER</code> </p>",
    ),
  ),
})

export type ListResourcesForWebACLRequest = typeof ListResourcesForWebACLRequestSchema.infer

export const RuleGroupSummariesSchema = type(RuleGroupSummarySchema).array()

export type RuleGroupSummaries = typeof RuleGroupSummariesSchema.infer

export const ListRuleGroupsResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'RuleGroups?': type(RuleGroupSummariesSchema).and(
    type('unknown').describe(
      'Array of rule groups. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
    ),
  ),
})

export type ListRuleGroupsResponse = typeof ListRuleGroupsResponseSchema.infer

export const ListRuleGroupsRequestSchema = type({
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
})

export type ListRuleGroupsRequest = typeof ListRuleGroupsRequestSchema.infer

export const TagInfoForResourceSchema = type({
  'ResourceARN?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'TagList?': type(TagListSchema).and(
    type('unknown').describe('The array of <a>Tag</a> objects defined for the resource. '),
  ),
}).describe(
  '<p>The collection of tagging definitions for an Amazon Web Services resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing or other management. Typically, the tag key represents a category, such as "environment", and the tag value represents a specific value within that category, such as "test," "development," or "production". Or you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can tag the Amazon Web Services resources that you manage through WAF: web ACLs, rule groups, IP sets, and regex pattern sets. You can\'t manage or view tags through the WAF console. </p>',
)

export type TagInfoForResource = typeof TagInfoForResourceSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'TagInfoForResource?': type(TagInfoForResourceSchema).and(
    type('unknown').describe(
      'The collection of tagging definitions for the resource. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
  ResourceARN: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const WebACLSummariesSchema = type(WebACLSummarySchema).array()

export type WebACLSummaries = typeof WebACLSummariesSchema.infer

export const ListWebACLsResponseSchema = type({
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'WebACLs?': type(WebACLSummariesSchema).and(
    type('unknown').describe(
      'Array of web ACLs. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
    ),
  ),
})

export type ListWebACLsResponse = typeof ListWebACLsResponseSchema.infer

export const ListWebACLsRequestSchema = type({
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  'NextMarker?': type(NextMarkerSchema).and(
    type('unknown').describe(
      'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'Limit?': type(PaginationLimitSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
})

export type ListWebACLsRequest = typeof ListWebACLsRequestSchema.infer

export const PutLoggingConfigurationResponseSchema = type({
  'LoggingConfiguration?': type(LoggingConfigurationSchema).and(type('unknown').describe('<p/>')),
})

export type PutLoggingConfigurationResponse = typeof PutLoggingConfigurationResponseSchema.infer

export const PutLoggingConfigurationRequestSchema = type({
  LoggingConfiguration: type(LoggingConfigurationSchema).and(type('unknown').describe('<p/>')),
})

export type PutLoggingConfigurationRequest = typeof PutLoggingConfigurationRequestSchema.infer

export const WAFServiceLinkedRoleErrorExceptionSchema = type('unknown')

export type WAFServiceLinkedRoleErrorException =
  typeof WAFServiceLinkedRoleErrorExceptionSchema.infer

export const WAFLogDestinationPermissionIssueExceptionSchema = type('unknown')

export type WAFLogDestinationPermissionIssueException =
  typeof WAFLogDestinationPermissionIssueExceptionSchema.infer

export const PutManagedRuleSetVersionsResponseSchema = type({
  'NextLockToken?': type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
})

export type PutManagedRuleSetVersionsResponse = typeof PutManagedRuleSetVersionsResponseSchema.infer

export const VersionToPublishSchema = type({
  'AssociatedRuleGroupArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the vendor's rule group that's used in the published managed rule group version. ",
    ),
  ),
  'ForecastedLifetime?': type(TimeWindowDaySchema).and(
    type('unknown').describe(
      'The amount of time the vendor expects this version of the managed rule group to last, in days. ',
    ),
  ),
}).describe(
  "<p>A version of the named managed rule group, that the rule group's vendor publishes for use by customers. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>",
)

export type VersionToPublish = typeof VersionToPublishSchema.infer

export const VersionsToPublishSchema = type({ '[string]': VersionToPublishSchema })

export type VersionsToPublish = typeof VersionsToPublishSchema.infer

export const PutManagedRuleSetVersionsRequestSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      '<p>The name of the managed rule set. You use this, along with the rule set ID, to identify the rule set.</p> <p>This name is assigned to the corresponding managed rule group, which your customers can access and use. </p>',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  Id: type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the managed rule set. The ID is returned in the responses to commands like <code>list</code>. You provide it to operations like <code>get</code> and <code>update</code>.',
    ),
  ),
  LockToken: type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
  'RecommendedVersion?': type(VersionKeyStringSchema).and(
    type('unknown').describe(
      "The version of the named managed rule group that you'd like your customers to choose, from among your version offerings. ",
    ),
  ),
  'VersionsToPublish?': type(VersionsToPublishSchema).and(
    type('unknown').describe(
      'The versions of the named managed rule group that you want to offer to your customers. ',
    ),
  ),
})

export type PutManagedRuleSetVersionsRequest = typeof PutManagedRuleSetVersionsRequestSchema.infer

export const PutPermissionPolicyResponseSchema = type({})

export type PutPermissionPolicyResponse = typeof PutPermissionPolicyResponseSchema.infer

export const PutPermissionPolicyRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the <a>RuleGroup</a> to which you want to attach the policy.',
    ),
  ),
  Policy: type(PolicyStringSchema).and(
    type('unknown').describe(
      '<p>The policy to attach to the specified rule group. </p> <p>The policy specifications must conform to the following:</p> <ul> <li> <p>The policy must be composed using IAM Policy version 2012-10-17.</p> </li> <li> <p>The policy must include specifications for <code>Effect</code>, <code>Action</code>, and <code>Principal</code>.</p> </li> <li> <p> <code>Effect</code> must specify <code>Allow</code>.</p> </li> <li> <p> <code>Action</code> must specify <code>wafv2:CreateWebACL</code>, <code>wafv2:UpdateWebACL</code>, and <code>wafv2:PutFirewallManagerRuleGroups</code> and may optionally specify <code>wafv2:GetRuleGroup</code>. WAF rejects any extra actions or wildcard actions in the policy.</p> </li> <li> <p>The policy must not include a <code>Resource</code> parameter.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html">IAM Policies</a>. </p>',
    ),
  ),
})

export type PutPermissionPolicyRequest = typeof PutPermissionPolicyRequestSchema.infer

export const WAFInvalidPermissionPolicyExceptionSchema = type('unknown')

export type WAFInvalidPermissionPolicyException =
  typeof WAFInvalidPermissionPolicyExceptionSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe('An array of key:value pairs to associate with the resource.'),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('unknown[] >= 1'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      'An array of keys identifying the tags to disassociate from the resource.',
    ),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateIPSetResponseSchema = type({
  'NextLockToken?': type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns this token to your <code>update</code> requests. You use <code>NextLockToken</code> in the same manner as you use <code>LockToken</code>. ',
    ),
  ),
})

export type UpdateIPSetResponse = typeof UpdateIPSetResponseSchema.infer

export const UpdateIPSetRequestSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  Id: type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
  'Description?': type(EntityDescriptionSchema).and(
    type('unknown').describe('A description of the IP set that helps with identification. '),
  ),
  Addresses: type(IPAddressesSchema).and(
    type('unknown').describe(
      '<p>Contains an array of strings that specifies zero or more IP addresses or blocks of IP addresses. All addresses must be specified using Classless Inter-Domain Routing (CIDR) notation. WAF supports all IPv4 and IPv6 CIDR ranges except for <code>/0</code>. </p> <p>Example address strings: </p> <ul> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p> <p>Example JSON <code>Addresses</code> specifications: </p> <ul> <li> <p>Empty array: <code>"Addresses": []</code> </p> </li> <li> <p>Array with one address: <code>"Addresses": ["192.0.2.44/32"]</code> </p> </li> <li> <p>Array with three addresses: <code>"Addresses": ["192.0.2.44/32", "192.0.2.0/24", "192.0.0.0/16"]</code> </p> </li> <li> <p>INVALID specification: <code>"Addresses": [""]</code> INVALID </p> </li> </ul>',
    ),
  ),
  LockToken: type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
})

export type UpdateIPSetRequest = typeof UpdateIPSetRequestSchema.infer

export const UpdateManagedRuleSetVersionExpiryDateResponseSchema = type({
  'ExpiringVersion?': type(VersionKeyStringSchema).and(
    type('unknown').describe('The version that is set to expire. '),
  ),
  'ExpiryTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The time that the version will expire. </p> <p>Times are in Coordinated Universal Time (UTC) format. UTC format includes the special designator, Z. For example, "2016-09-27T14:50Z". </p>',
    ),
  ),
  'NextLockToken?': type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
})

export type UpdateManagedRuleSetVersionExpiryDateResponse =
  typeof UpdateManagedRuleSetVersionExpiryDateResponseSchema.infer

export const UpdateManagedRuleSetVersionExpiryDateRequestSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      '<p>The name of the managed rule set. You use this, along with the rule set ID, to identify the rule set.</p> <p>This name is assigned to the corresponding managed rule group, which your customers can access and use. </p>',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  Id: type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the managed rule set. The ID is returned in the responses to commands like <code>list</code>. You provide it to operations like <code>get</code> and <code>update</code>.',
    ),
  ),
  LockToken: type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
  VersionToExpire: type(VersionKeyStringSchema).and(
    type('unknown').describe(
      'The version that you want to remove from your list of offerings for the named managed rule group. ',
    ),
  ),
  ExpiryTimestamp: type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The time that you want the version to expire.</p> <p>Times are in Coordinated Universal Time (UTC) format. UTC format includes the special designator, Z. For example, "2016-09-27T14:50Z". </p>',
    ),
  ),
})

export type UpdateManagedRuleSetVersionExpiryDateRequest =
  typeof UpdateManagedRuleSetVersionExpiryDateRequestSchema.infer

export const UpdateRegexPatternSetResponseSchema = type({
  'NextLockToken?': type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns this token to your <code>update</code> requests. You use <code>NextLockToken</code> in the same manner as you use <code>LockToken</code>. ',
    ),
  ),
})

export type UpdateRegexPatternSetResponse = typeof UpdateRegexPatternSetResponseSchema.infer

export const UpdateRegexPatternSetRequestSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the set. You cannot change the name after you create the set.',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  Id: type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
  'Description?': type(EntityDescriptionSchema).and(
    type('unknown').describe('A description of the set that helps with identification. '),
  ),
  RegularExpressionList: type(RegularExpressionListSchema).and(type('unknown').describe('<p/>')),
  LockToken: type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
})

export type UpdateRegexPatternSetRequest = typeof UpdateRegexPatternSetRequestSchema.infer

export const UpdateRuleGroupResponseSchema = type({
  'NextLockToken?': type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns this token to your <code>update</code> requests. You use <code>NextLockToken</code> in the same manner as you use <code>LockToken</code>. ',
    ),
  ),
})

export type UpdateRuleGroupResponse = typeof UpdateRuleGroupResponseSchema.infer

export const UpdateRuleGroupRequestSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the rule group. You cannot change the name of a rule group after you create it.',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  Id: type(EntityIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the rule group. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
  'Description?': type(EntityDescriptionSchema).and(
    type('unknown').describe('A description of the rule group that helps with identification. '),
  ),
  'Rules?': type(RulesSchema).and(
    type('unknown').describe(
      'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
    ),
  ),
  VisibilityConfig: type(VisibilityConfigSchema).and(
    type('unknown').describe(
      'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
    ),
  ),
  LockToken: type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
  'CustomResponseBodies?': type(CustomResponseBodiesSchema).and(
    type('unknown').describe(
      '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the rule group, and then use them in the rules that you define in the rule group. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
})

export type UpdateRuleGroupRequest = typeof UpdateRuleGroupRequestSchema.infer

export const UpdateWebACLResponseSchema = type({
  'NextLockToken?': type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns this token to your <code>update</code> requests. You use <code>NextLockToken</code> in the same manner as you use <code>LockToken</code>. ',
    ),
  ),
})

export type UpdateWebACLResponse = typeof UpdateWebACLResponseSchema.infer

export const UpdateWebACLRequestSchema = type({
  Name: type(EntityNameSchema).and(
    type('unknown').describe(
      'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
    ),
  ),
  Scope: type(ScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
    ),
  ),
  Id: type(EntityIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the web ACL. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
    ),
  ),
  DefaultAction: type(DefaultActionSchema).and(
    type('unknown').describe(
      'The action to perform if none of the <code>Rules</code> contained in the <code>WebACL</code> match. ',
    ),
  ),
  'Description?': type(EntityDescriptionSchema).and(
    type('unknown').describe('A description of the web ACL that helps with identification. '),
  ),
  'Rules?': type(RulesSchema).and(
    type('unknown').describe(
      'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
    ),
  ),
  VisibilityConfig: type(VisibilityConfigSchema).and(
    type('unknown').describe(
      'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
    ),
  ),
  LockToken: type(LockTokenSchema).and(
    type('unknown').describe(
      'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
    ),
  ),
  'CustomResponseBodies?': type(CustomResponseBodiesSchema).and(
    type('unknown').describe(
      '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the web ACL, and then use them in the rules and default actions that you define in the web ACL. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
  'CaptchaConfig?': type(CaptchaConfigSchema).and(
    type('unknown').describe(
      "Specifies how WAF should handle <code>CAPTCHA</code> evaluations for rules that don't have their own <code>CaptchaConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>CaptchaConfig</code>. ",
    ),
  ),
  'ChallengeConfig?': type(ChallengeConfigSchema).and(
    type('unknown').describe(
      "Specifies how WAF should handle challenge evaluations for rules that don't have their own <code>ChallengeConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>ChallengeConfig</code>. ",
    ),
  ),
  'TokenDomains?': type(TokenDomainsSchema).and(
    type('unknown').describe(
      '<p>Specifies the domains that WAF should accept in a web request token. This enables the use of tokens across multiple protected websites. When WAF provides a token, it uses the domain of the Amazon Web Services resource that the web ACL is protecting. If you don\'t specify a list of token domains, WAF accepts tokens only for the domain of the protected resource. With a token domain list, WAF accepts the resource\'s host domain plus all domains in the token domain list, including their prefixed subdomains.</p> <p>Example JSON: <code>"TokenDomains": { "mywebsite.com", "myotherwebsite.com" }</code> </p> <p>Public suffixes aren\'t allowed. For example, you can\'t use <code>usa.gov</code> or <code>co.uk</code> as token domains.</p>',
    ),
  ),
  'AssociationConfig?': type(AssociationConfigSchema).and(
    type('unknown').describe(
      '<p>Specifies custom configurations for the associations between the web ACL and protected resources. </p> <p>Use this to customize the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
    ),
  ),
})

export type UpdateWebACLRequest = typeof UpdateWebACLRequestSchema.infer

export const AssociatedResourceTypeSchema = type("'CLOUDFRONT'")

export type AssociatedResourceType = typeof AssociatedResourceTypeSchema.infer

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

export const postXAmzTargetAWSWAF20190729AssociateWebACLHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.AssociateWebACL'",
    })['~standard'],
  },
  json: { '~standard': AssociateWebACLRequestSchema['~standard'] },
  response: { '~standard': AssociateWebACLResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729CheckCapacityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.CheckCapacity'",
    })['~standard'],
  },
  json: { '~standard': CheckCapacityRequestSchema['~standard'] },
  response: { '~standard': CheckCapacityResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729CreateAPIKeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.CreateAPIKey'",
    })['~standard'],
  },
  json: { '~standard': CreateAPIKeyRequestSchema['~standard'] },
  response: { '~standard': CreateAPIKeyResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729CreateIPSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.CreateIPSet'",
    })['~standard'],
  },
  json: { '~standard': CreateIPSetRequestSchema['~standard'] },
  response: { '~standard': CreateIPSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729CreateRegexPatternSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.CreateRegexPatternSet'",
    })['~standard'],
  },
  json: { '~standard': CreateRegexPatternSetRequestSchema['~standard'] },
  response: { '~standard': CreateRegexPatternSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729CreateRuleGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.CreateRuleGroup'",
    })['~standard'],
  },
  json: { '~standard': CreateRuleGroupRequestSchema['~standard'] },
  response: { '~standard': CreateRuleGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729CreateWebACLHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.CreateWebACL'",
    })['~standard'],
  },
  json: { '~standard': CreateWebACLRequestSchema['~standard'] },
  response: { '~standard': CreateWebACLResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.DeleteFirewallManagerRuleGroups'",
    })['~standard'],
  },
  json: { '~standard': DeleteFirewallManagerRuleGroupsRequestSchema['~standard'] },
  response: { '~standard': DeleteFirewallManagerRuleGroupsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729DeleteIPSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.DeleteIPSet'",
    })['~standard'],
  },
  json: { '~standard': DeleteIPSetRequestSchema['~standard'] },
  response: { '~standard': DeleteIPSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729DeleteLoggingConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.DeleteLoggingConfiguration'",
    })['~standard'],
  },
  json: { '~standard': DeleteLoggingConfigurationRequestSchema['~standard'] },
  response: { '~standard': DeleteLoggingConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729DeletePermissionPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.DeletePermissionPolicy'",
    })['~standard'],
  },
  json: { '~standard': DeletePermissionPolicyRequestSchema['~standard'] },
  response: { '~standard': DeletePermissionPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729DeleteRegexPatternSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.DeleteRegexPatternSet'",
    })['~standard'],
  },
  json: { '~standard': DeleteRegexPatternSetRequestSchema['~standard'] },
  response: { '~standard': DeleteRegexPatternSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729DeleteRuleGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.DeleteRuleGroup'",
    })['~standard'],
  },
  json: { '~standard': DeleteRuleGroupRequestSchema['~standard'] },
  response: { '~standard': DeleteRuleGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729DeleteWebACLHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.DeleteWebACL'",
    })['~standard'],
  },
  json: { '~standard': DeleteWebACLRequestSchema['~standard'] },
  response: { '~standard': DeleteWebACLResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729DescribeManagedRuleGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.DescribeManagedRuleGroup'",
    })['~standard'],
  },
  json: { '~standard': DescribeManagedRuleGroupRequestSchema['~standard'] },
  response: { '~standard': DescribeManagedRuleGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729DisassociateWebACLHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.DisassociateWebACL'",
    })['~standard'],
  },
  json: { '~standard': DisassociateWebACLRequestSchema['~standard'] },
  response: { '~standard': DisassociateWebACLResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrlHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.GenerateMobileSdkReleaseUrl'",
    })['~standard'],
  },
  json: { '~standard': GenerateMobileSdkReleaseUrlRequestSchema['~standard'] },
  response: { '~standard': GenerateMobileSdkReleaseUrlResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729GetDecryptedAPIKeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.GetDecryptedAPIKey'",
    })['~standard'],
  },
  json: { '~standard': GetDecryptedAPIKeyRequestSchema['~standard'] },
  response: { '~standard': GetDecryptedAPIKeyResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729GetIPSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.GetIPSet'",
    })['~standard'],
  },
  json: { '~standard': GetIPSetRequestSchema['~standard'] },
  response: { '~standard': GetIPSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729GetLoggingConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.GetLoggingConfiguration'",
    })['~standard'],
  },
  json: { '~standard': GetLoggingConfigurationRequestSchema['~standard'] },
  response: { '~standard': GetLoggingConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729GetManagedRuleSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.GetManagedRuleSet'",
    })['~standard'],
  },
  json: { '~standard': GetManagedRuleSetRequestSchema['~standard'] },
  response: { '~standard': GetManagedRuleSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729GetMobileSdkReleaseHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.GetMobileSdkRelease'",
    })['~standard'],
  },
  json: { '~standard': GetMobileSdkReleaseRequestSchema['~standard'] },
  response: { '~standard': GetMobileSdkReleaseResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729GetPermissionPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.GetPermissionPolicy'",
    })['~standard'],
  },
  json: { '~standard': GetPermissionPolicyRequestSchema['~standard'] },
  response: { '~standard': GetPermissionPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeysHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.GetRateBasedStatementManagedKeys'",
    })['~standard'],
  },
  json: { '~standard': GetRateBasedStatementManagedKeysRequestSchema['~standard'] },
  response: { '~standard': GetRateBasedStatementManagedKeysResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729GetRegexPatternSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.GetRegexPatternSet'",
    })['~standard'],
  },
  json: { '~standard': GetRegexPatternSetRequestSchema['~standard'] },
  response: { '~standard': GetRegexPatternSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729GetRuleGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.GetRuleGroup'",
    })['~standard'],
  },
  json: { '~standard': GetRuleGroupRequestSchema['~standard'] },
  response: { '~standard': GetRuleGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729GetSampledRequestsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.GetSampledRequests'",
    })['~standard'],
  },
  json: { '~standard': GetSampledRequestsRequestSchema['~standard'] },
  response: { '~standard': GetSampledRequestsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729GetWebACLHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.GetWebACL'",
    })['~standard'],
  },
  json: { '~standard': GetWebACLRequestSchema['~standard'] },
  response: { '~standard': GetWebACLResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729GetWebACLForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.GetWebACLForResource'",
    })['~standard'],
  },
  json: { '~standard': GetWebACLForResourceRequestSchema['~standard'] },
  response: { '~standard': GetWebACLForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729ListAPIKeysHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.ListAPIKeys'",
    })['~standard'],
  },
  json: { '~standard': ListAPIKeysRequestSchema['~standard'] },
  response: { '~standard': ListAPIKeysResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersionsHandler =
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
        'x-amz-target': "'AWSWAF_20190729.ListAvailableManagedRuleGroupVersions'",
      })['~standard'],
    },
    json: { '~standard': ListAvailableManagedRuleGroupVersionsRequestSchema['~standard'] },
    response: { '~standard': ListAvailableManagedRuleGroupVersionsResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.ListAvailableManagedRuleGroups'",
    })['~standard'],
  },
  json: { '~standard': ListAvailableManagedRuleGroupsRequestSchema['~standard'] },
  response: { '~standard': ListAvailableManagedRuleGroupsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729ListIPSetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.ListIPSets'",
    })['~standard'],
  },
  json: { '~standard': ListIPSetsRequestSchema['~standard'] },
  response: { '~standard': ListIPSetsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729ListLoggingConfigurationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.ListLoggingConfigurations'",
    })['~standard'],
  },
  json: { '~standard': ListLoggingConfigurationsRequestSchema['~standard'] },
  response: { '~standard': ListLoggingConfigurationsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729ListManagedRuleSetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.ListManagedRuleSets'",
    })['~standard'],
  },
  json: { '~standard': ListManagedRuleSetsRequestSchema['~standard'] },
  response: { '~standard': ListManagedRuleSetsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729ListMobileSdkReleasesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.ListMobileSdkReleases'",
    })['~standard'],
  },
  json: { '~standard': ListMobileSdkReleasesRequestSchema['~standard'] },
  response: { '~standard': ListMobileSdkReleasesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729ListRegexPatternSetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.ListRegexPatternSets'",
    })['~standard'],
  },
  json: { '~standard': ListRegexPatternSetsRequestSchema['~standard'] },
  response: { '~standard': ListRegexPatternSetsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729ListResourcesForWebACLHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.ListResourcesForWebACL'",
    })['~standard'],
  },
  json: { '~standard': ListResourcesForWebACLRequestSchema['~standard'] },
  response: { '~standard': ListResourcesForWebACLResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729ListRuleGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.ListRuleGroups'",
    })['~standard'],
  },
  json: { '~standard': ListRuleGroupsRequestSchema['~standard'] },
  response: { '~standard': ListRuleGroupsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729ListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729ListWebACLsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.ListWebACLs'",
    })['~standard'],
  },
  json: { '~standard': ListWebACLsRequestSchema['~standard'] },
  response: { '~standard': ListWebACLsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729PutLoggingConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.PutLoggingConfiguration'",
    })['~standard'],
  },
  json: { '~standard': PutLoggingConfigurationRequestSchema['~standard'] },
  response: { '~standard': PutLoggingConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729PutManagedRuleSetVersionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.PutManagedRuleSetVersions'",
    })['~standard'],
  },
  json: { '~standard': PutManagedRuleSetVersionsRequestSchema['~standard'] },
  response: { '~standard': PutManagedRuleSetVersionsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729PutPermissionPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.PutPermissionPolicy'",
    })['~standard'],
  },
  json: { '~standard': PutPermissionPolicyRequestSchema['~standard'] },
  response: { '~standard': PutPermissionPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729UpdateIPSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.UpdateIPSet'",
    })['~standard'],
  },
  json: { '~standard': UpdateIPSetRequestSchema['~standard'] },
  response: { '~standard': UpdateIPSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDateHandler =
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
        'x-amz-target': "'AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate'",
      })['~standard'],
    },
    json: { '~standard': UpdateManagedRuleSetVersionExpiryDateRequestSchema['~standard'] },
    response: { '~standard': UpdateManagedRuleSetVersionExpiryDateResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSWAF20190729UpdateRegexPatternSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.UpdateRegexPatternSet'",
    })['~standard'],
  },
  json: { '~standard': UpdateRegexPatternSetRequestSchema['~standard'] },
  response: { '~standard': UpdateRegexPatternSetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729UpdateRuleGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.UpdateRuleGroup'",
    })['~standard'],
  },
  json: { '~standard': UpdateRuleGroupRequestSchema['~standard'] },
  response: { '~standard': UpdateRuleGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAWSWAF20190729UpdateWebACLHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSWAF_20190729.UpdateWebACL'",
    })['~standard'],
  },
  json: { '~standard': UpdateWebACLRequestSchema['~standard'] },
  response: { '~standard': UpdateWebACLResponseSchema['~standard'] },
})
