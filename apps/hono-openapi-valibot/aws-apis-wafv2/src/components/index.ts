import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AssociateWebACLResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateWebACLResponse' }),
)

export type AssociateWebACLResponse = v.InferOutput<typeof AssociateWebACLResponseSchema>

export const ResourceArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(20), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ResourceArn' }),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const AssociateWebACLRequestSchema = v.pipe(
  v.object({
    WebACLArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the web ACL that you want to associate with the resource.',
        ),
      ),
    ]),
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the resource to associate with the web ACL. </p> <p>The ARN must be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:<i>partition</i>:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Amazon API Gateway REST API: <code>arn:<i>partition</i>:apigateway:<i>region</i>::/restapis/<i>api-id</i>/stages/<i>stage-name</i> </code> </p> </li> <li> <p>For an AppSync GraphQL API: <code>arn:<i>partition</i>:appsync:<i>region</i>:<i>account-id</i>:apis/<i>GraphQLApiId</i> </code> </p> </li> <li> <p>For an Amazon Cognito user pool: <code>arn:<i>partition</i>:cognito-idp:<i>region</i>:<i>account-id</i>:userpool/<i>user-pool-id</i> </code> </p> </li> <li> <p>For an App Runner service: <code>arn:<i>partition</i>:apprunner:<i>region</i>:<i>account-id</i>:service/<i>apprunner-service-name</i>/<i>apprunner-service-id</i> </code> </p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'AssociateWebACLRequest' }),
)

export type AssociateWebACLRequest = v.InferOutput<typeof AssociateWebACLRequestSchema>

export const WAFInternalErrorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WAFInternalErrorException' }),
)

export type WAFInternalErrorException = v.InferOutput<typeof WAFInternalErrorExceptionSchema>

export const WAFInvalidParameterExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WAFInvalidParameterException' }),
)

export type WAFInvalidParameterException = v.InferOutput<typeof WAFInvalidParameterExceptionSchema>

export const WAFNonexistentItemExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WAFNonexistentItemException' }),
)

export type WAFNonexistentItemException = v.InferOutput<typeof WAFNonexistentItemExceptionSchema>

export const WAFUnavailableEntityExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WAFUnavailableEntityException' }),
)

export type WAFUnavailableEntityException = v.InferOutput<
  typeof WAFUnavailableEntityExceptionSchema
>

export const WAFInvalidOperationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WAFInvalidOperationException' }),
)

export type WAFInvalidOperationException = v.InferOutput<typeof WAFInvalidOperationExceptionSchema>

export const ConsumedCapacitySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'ConsumedCapacity' }),
)

export type ConsumedCapacity = v.InferOutput<typeof ConsumedCapacitySchema>

export const CheckCapacityResponseSchema = v.pipe(
  v.partial(
    v.object({
      Capacity: v.intersect([
        ConsumedCapacitySchema,
        v.pipe(v.any(), v.description('The capacity required by the rules and scope.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CheckCapacityResponse' }),
)

export type CheckCapacityResponse = v.InferOutput<typeof CheckCapacityResponseSchema>

export const ScopeSchema = v.pipe(
  v.picklist(['CLOUDFRONT', 'REGIONAL']),
  v.metadata({ ref: 'Scope' }),
)

export type Scope = v.InferOutput<typeof ScopeSchema>

export const EntityNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\-]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'EntityName' }),
)

export type EntityName = v.InferOutput<typeof EntityNameSchema>

export const RulePrioritySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'RulePriority' }),
)

export type RulePriority = v.InferOutput<typeof RulePrioritySchema>

export const SearchStringSchema = v.pipe(v.string(), v.metadata({ ref: 'SearchString' }))

export type SearchString = v.InferOutput<typeof SearchStringSchema>

export const FieldToMatchDataSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'FieldToMatchData' }),
)

export type FieldToMatchData = v.InferOutput<typeof FieldToMatchDataSchema>

export const SingleHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        FieldToMatchDataSchema,
        v.pipe(v.any(), v.description('The name of the query header to inspect.')),
      ]),
    }),
    v.description(
      '<p>Inspect one of the headers in the web request, identified by name, for example, <code>User-Agent</code> or <code>Referer</code>. The name isn\'t case sensitive.</p> <p>You can filter and inspect all headers with the <code>FieldToMatch</code> setting <code>Headers</code>.</p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>Example JSON: <code>"SingleHeader": { "Name": "haystack" }</code> </p>',
    ),
  ),
  v.metadata({ ref: 'SingleHeader' }),
)

export type SingleHeader = v.InferOutput<typeof SingleHeaderSchema>

export const SingleQueryArgumentSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        FieldToMatchDataSchema,
        v.pipe(v.any(), v.description('The name of the query argument to inspect.')),
      ]),
    }),
    v.description(
      '<p>Inspect one query argument in the web request, identified by name, for example <i>UserName</i> or <i>SalesRegion</i>. The name isn\'t case sensitive. </p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>Example JSON: <code>"SingleQueryArgument": { "Name": "myArgument" }</code> </p>',
    ),
  ),
  v.metadata({ ref: 'SingleQueryArgument' }),
)

export type SingleQueryArgument = v.InferOutput<typeof SingleQueryArgumentSchema>

export const AllQueryArgumentsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      '<p>Inspect all query arguments of the web request. </p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"AllQueryArguments": {}</code> </p>',
    ),
  ),
  v.metadata({ ref: 'AllQueryArguments' }),
)

export type AllQueryArguments = v.InferOutput<typeof AllQueryArgumentsSchema>

export const UriPathSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      '<p>Inspect the path component of the URI of the web request. This is the part of the web request that identifies a resource. For example, <code>/images/daily-ad.jpg</code>.</p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"UriPath": {}</code> </p>',
    ),
  ),
  v.metadata({ ref: 'UriPath' }),
)

export type UriPath = v.InferOutput<typeof UriPathSchema>

export const QueryStringSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      '<p>Inspect the query string of the web request. This is the part of a URL that appears after a <code>?</code> character, if any.</p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"QueryString": {}</code> </p>',
    ),
  ),
  v.metadata({ ref: 'QueryString' }),
)

export type QueryString = v.InferOutput<typeof QueryStringSchema>

export const OversizeHandlingSchema = v.pipe(
  v.picklist(['CONTINUE', 'MATCH', 'NO_MATCH']),
  v.metadata({ ref: 'OversizeHandling' }),
)

export type OversizeHandling = v.InferOutput<typeof OversizeHandlingSchema>

export const BodySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OversizeHandling: v.intersect([
          OversizeHandlingSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>What WAF should do if the body is larger than WAF can inspect. WAF does not support inspecting the entire contents of the web request body if the body exceeds the limit for the resource type. If the body is larger than the limit, the underlying host service only forwards the contents that are below the limit to WAF for inspection. </p> <p>The default limit is 8 KB (8,192 kilobytes) for regional resources and 16 KB (16,384 kilobytes) for CloudFront distributions. For CloudFront distributions, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional processing fees. </p> <p>The options for oversize handling are the following:</p> <ul> <li> <p> <code>CONTINUE</code> - Inspect the body normally, according to the rule inspection criteria. </p> </li> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul> <p>You can combine the <code>MATCH</code> or <code>NO_MATCH</code> settings for oversize handling with your rule and web ACL action settings, so that you block any request whose body is over the limit. </p> <p>Default: <code>CONTINUE</code> </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Inspect the body of the web request. The body immediately follows the request headers.</p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p>',
    ),
  ),
  v.metadata({ ref: 'Body' }),
)

export type Body = v.InferOutput<typeof BodySchema>

export const MethodSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      '<p>Inspect the HTTP method of the web request. The method indicates the type of operation that the request is asking the origin to perform. </p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"Method": {}</code> </p>',
    ),
  ),
  v.metadata({ ref: 'Method' }),
)

export type Method = v.InferOutput<typeof MethodSchema>

export const AllSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      '<p>Inspect all of the elements that WAF has parsed and extracted from the web request component that you\'ve identified in your <a>FieldToMatch</a> specifications. </p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"All": {}</code> </p>',
    ),
  ),
  v.metadata({ ref: 'All' }),
)

export type All = v.InferOutput<typeof AllSchema>

export const JsonPointerPathSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/([\/])|([\/](([^~])|(~[01]))+)/),
    v.minCodePoints(1),
    v.maxCodePoints(512),
  ),
  v.metadata({ ref: 'JsonPointerPath' }),
)

export type JsonPointerPath = v.InferOutput<typeof JsonPointerPathSchema>

export const JsonPointerPathsSchema = v.pipe(
  v.pipe(v.array(JsonPointerPathSchema), v.minLength(1)),
  v.metadata({ ref: 'JsonPointerPaths' }),
)

export type JsonPointerPaths = v.InferOutput<typeof JsonPointerPathsSchema>

export const JsonMatchPatternSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        All: v.intersect([
          AllSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Match all of the elements. See also <code>MatchScope</code> in <a>JsonBody</a>. </p> <p>You must specify either this setting or the <code>IncludedPaths</code> setting, but not both.</p>',
            ),
          ),
        ]),
        IncludedPaths: v.intersect([
          JsonPointerPathsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Match only the specified include paths. See also <code>MatchScope</code> in <a>JsonBody</a>. </p> <p>Provide the include paths using JSON Pointer syntax. For example, <code>"IncludedPaths": ["/dogs/0/name", "/dogs/1/name"]</code>. For information about this syntax, see the Internet Engineering Task Force (IETF) documentation <a href="https://tools.ietf.org/html/rfc6901">JavaScript Object Notation (JSON) Pointer</a>. </p> <p>You must specify either this setting or the <code>All</code> setting, but not both.</p> <note> <p>Don\'t use this option to include all paths. Instead, use the <code>All</code> setting. </p> </note>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The patterns to look for in the JSON body. WAF inspects the results of these pattern matches against the rule inspection criteria. This is used with the <a>FieldToMatch</a> option <code>JsonBody</code>. ',
    ),
  ),
  v.metadata({ ref: 'JsonMatchPattern' }),
)

export type JsonMatchPattern = v.InferOutput<typeof JsonMatchPatternSchema>

export const JsonMatchScopeSchema = v.pipe(
  v.picklist(['ALL', 'KEY', 'VALUE']),
  v.metadata({ ref: 'JsonMatchScope' }),
)

export type JsonMatchScope = v.InferOutput<typeof JsonMatchScopeSchema>

export const BodyParsingFallbackBehaviorSchema = v.pipe(
  v.picklist(['MATCH', 'NO_MATCH', 'EVALUATE_AS_STRING']),
  v.metadata({ ref: 'BodyParsingFallbackBehavior' }),
)

export type BodyParsingFallbackBehavior = v.InferOutput<typeof BodyParsingFallbackBehaviorSchema>

export const JsonBodySchema = v.pipe(
  v.pipe(
    v.object({
      MatchPattern: v.intersect([
        JsonMatchPatternSchema,
        v.pipe(
          v.any(),
          v.description(
            'The patterns to look for in the JSON body. WAF inspects the results of these pattern matches against the rule inspection criteria. ',
          ),
        ),
      ]),
      MatchScope: v.intersect([
        JsonMatchScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The parts of the JSON to match against using the <code>MatchPattern</code>. If you specify <code>All</code>, WAF matches against keys and values. ',
          ),
        ),
      ]),
      InvalidFallbackBehavior: v.optional(
        v.intersect([
          BodyParsingFallbackBehaviorSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>What WAF should do if it fails to completely parse the JSON body. The options are the following:</p> <ul> <li> <p> <code>EVALUATE_AS_STRING</code> - Inspect the body as plain text. WAF applies the text transformations and inspection criteria that you defined for the JSON inspection to the body text string.</p> </li> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul> <p>If you don\'t provide this setting, WAF parses and evaluates the content only up to the first parsing failure that it encounters. </p> <p>WAF does its best to parse the entire JSON body, but might be forced to stop for reasons such as invalid characters, duplicate keys, truncation, and any content whose root node isn\'t an object or an array. </p> <p>WAF parses the JSON in the following examples as two valid key, value pairs: </p> <ul> <li> <p>Missing comma: <code>{"key1":"value1""key2":"value2"}</code> </p> </li> <li> <p>Missing colon: <code>{"key1":"value1","key2""value2"}</code> </p> </li> <li> <p>Extra colons: <code>{"key1"::"value1","key2""value2"}</code> </p> </li> </ul>',
            ),
          ),
        ]),
      ),
      OversizeHandling: v.optional(
        v.intersect([
          OversizeHandlingSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>What WAF should do if the body is larger than WAF can inspect. WAF does not support inspecting the entire contents of the web request body if the body exceeds the limit for the resource type. If the body is larger than the limit, the underlying host service only forwards the contents that are below the limit to WAF for inspection. </p> <p>The default limit is 8 KB (8,192 kilobytes) for regional resources and 16 KB (16,384 kilobytes) for CloudFront distributions. For CloudFront distributions, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional processing fees. </p> <p>The options for oversize handling are the following:</p> <ul> <li> <p> <code>CONTINUE</code> - Inspect the body normally, according to the rule inspection criteria. </p> </li> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul> <p>You can combine the <code>MATCH</code> or <code>NO_MATCH</code> settings for oversize handling with your rule and web ACL action settings, so that you block any request whose body is over the limit. </p> <p>Default: <code>CONTINUE</code> </p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Inspect the body of the web request as JSON. The body immediately follows the request headers. </p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>Use the specifications in this object to indicate which parts of the JSON body to inspect using the rule\'s inspection criteria. WAF inspects only the parts of the JSON that result from the matches that you indicate. </p> <p>Example JSON: <code>"JsonBody": { "MatchPattern": { "All": {} }, "MatchScope": "ALL" }</code> </p>',
    ),
  ),
  v.metadata({ ref: 'JsonBody' }),
)

export type JsonBody = v.InferOutput<typeof JsonBodySchema>

export const HeaderNamesSchema = v.pipe(
  v.pipe(v.array(FieldToMatchDataSchema), v.minLength(1), v.maxLength(199)),
  v.metadata({ ref: 'HeaderNames' }),
)

export type HeaderNames = v.InferOutput<typeof HeaderNamesSchema>

export const HeaderMatchPatternSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        All: v.intersect([AllSchema, v.pipe(v.any(), v.description('Inspect all headers. '))]),
        IncludedHeaders: v.intersect([
          HeaderNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Inspect only the headers that have a key that matches one of the strings specified here. ',
            ),
          ),
        ]),
        ExcludedHeaders: v.intersect([
          HeaderNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Inspect only the headers whose keys don't match any of the strings specified here. ",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The filter to use to identify the subset of headers to inspect in a web request. </p> <p>You must specify exactly one setting: either <code>All</code>, <code>IncludedHeaders</code>, or <code>ExcludedHeaders</code>.</p> <p>Example JSON: <code>"MatchPattern": { "ExcludedHeaders": {"KeyToExclude1", "KeyToExclude2"} }</code> </p>',
    ),
  ),
  v.metadata({ ref: 'HeaderMatchPattern' }),
)

export type HeaderMatchPattern = v.InferOutput<typeof HeaderMatchPatternSchema>

export const MapMatchScopeSchema = v.pipe(
  v.picklist(['ALL', 'KEY', 'VALUE']),
  v.metadata({ ref: 'MapMatchScope' }),
)

export type MapMatchScope = v.InferOutput<typeof MapMatchScopeSchema>

export const HeadersSchema = v.pipe(
  v.pipe(
    v.object({
      MatchPattern: v.intersect([
        HeaderMatchPatternSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The filter to use to identify the subset of headers to inspect in a web request. </p> <p>You must specify exactly one setting: either <code>All</code>, <code>IncludedHeaders</code>, or <code>ExcludedHeaders</code>.</p> <p>Example JSON: <code>"MatchPattern": { "ExcludedHeaders": {"KeyToExclude1", "KeyToExclude2"} }</code> </p>',
          ),
        ),
      ]),
      MatchScope: v.intersect([
        MapMatchScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The parts of the headers to match with the rule inspection criteria. If you specify <code>All</code>, WAF inspects both keys and values. ',
          ),
        ),
      ]),
      OversizeHandling: v.intersect([
        OversizeHandlingSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>What WAF should do if the headers of the request are larger than WAF can inspect. WAF does not support inspecting the entire contents of request headers when they exceed 8 KB (8192 bytes) or 200 total headers. The underlying host service forwards a maximum of 200 headers and at most 8 KB of header contents to WAF. </p> <p>The options for oversize handling are the following:</p> <ul> <li> <p> <code>CONTINUE</code> - Inspect the headers normally, according to the rule inspection criteria. </p> </li> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Inspect all headers in the web request. You can specify the parts of the headers to inspect and you can narrow the set of headers to inspect by including or excluding specific keys.</p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>If you want to inspect just the value of a single header, use the <code>SingleHeader</code> <code>FieldToMatch</code> setting instead.</p> <p>Example JSON: <code>"Headers": { "MatchPattern": { "All": {} }, "MatchScope": "KEY", "OversizeHandling": "MATCH" }</code> </p>',
    ),
  ),
  v.metadata({ ref: 'Headers' }),
)

export type Headers = v.InferOutput<typeof HeadersSchema>

export const SingleCookieNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(60)),
  v.metadata({ ref: 'SingleCookieName' }),
)

export type SingleCookieName = v.InferOutput<typeof SingleCookieNameSchema>

export const CookieNamesSchema = v.pipe(
  v.pipe(v.array(SingleCookieNameSchema), v.minLength(1), v.maxLength(199)),
  v.metadata({ ref: 'CookieNames' }),
)

export type CookieNames = v.InferOutput<typeof CookieNamesSchema>

export const CookieMatchPatternSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        All: v.intersect([AllSchema, v.pipe(v.any(), v.description('Inspect all cookies. '))]),
        IncludedCookies: v.intersect([
          CookieNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Inspect only the cookies that have a key that matches one of the strings specified here. ',
            ),
          ),
        ]),
        ExcludedCookies: v.intersect([
          CookieNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              "Inspect only the cookies whose keys don't match any of the strings specified here. ",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The filter to use to identify the subset of cookies to inspect in a web request. </p> <p>You must specify exactly one setting: either <code>All</code>, <code>IncludedCookies</code>, or <code>ExcludedCookies</code>.</p> <p>Example JSON: <code>"MatchPattern": { "IncludedCookies": {"KeyToInclude1", "KeyToInclude2", "KeyToInclude3"} }</code> </p>',
    ),
  ),
  v.metadata({ ref: 'CookieMatchPattern' }),
)

export type CookieMatchPattern = v.InferOutput<typeof CookieMatchPatternSchema>

export const CookiesSchema = v.pipe(
  v.pipe(
    v.object({
      MatchPattern: v.intersect([
        CookieMatchPatternSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The filter to use to identify the subset of cookies to inspect in a web request. </p> <p>You must specify exactly one setting: either <code>All</code>, <code>IncludedCookies</code>, or <code>ExcludedCookies</code>.</p> <p>Example JSON: <code>"MatchPattern": { "IncludedCookies": {"KeyToInclude1", "KeyToInclude2", "KeyToInclude3"} }</code> </p>',
          ),
        ),
      ]),
      MatchScope: v.intersect([
        MapMatchScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The parts of the cookies to inspect with the rule inspection criteria. If you specify <code>All</code>, WAF inspects both keys and values. ',
          ),
        ),
      ]),
      OversizeHandling: v.intersect([
        OversizeHandlingSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>What WAF should do if the cookies of the request are larger than WAF can inspect. WAF does not support inspecting the entire contents of request cookies when they exceed 8 KB (8192 bytes) or 200 total cookies. The underlying host service forwards a maximum of 200 cookies and at most 8 KB of cookie contents to WAF. </p> <p>The options for oversize handling are the following:</p> <ul> <li> <p> <code>CONTINUE</code> - Inspect the cookies normally, according to the rule inspection criteria. </p> </li> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Inspect the cookies in the web request. You can specify the parts of the cookies to inspect and you can narrow the set of cookies to inspect by including or excluding specific keys.</p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>Example JSON: <code>"Cookies": { "MatchPattern": { "All": {} }, "MatchScope": "KEY", "OversizeHandling": "MATCH" }</code> </p>',
    ),
  ),
  v.metadata({ ref: 'Cookies' }),
)

export type Cookies = v.InferOutput<typeof CookiesSchema>

export const FieldToMatchSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SingleHeader: v.intersect([
          SingleHeaderSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Inspect a single header. Provide the name of the header to inspect, for example, <code>User-Agent</code> or <code>Referer</code>. This setting isn\'t case sensitive.</p> <p>Example JSON: <code>"SingleHeader": { "Name": "haystack" }</code> </p> <p>Alternately, you can filter and inspect all headers with the <code>Headers</code> <code>FieldToMatch</code> setting. </p>',
            ),
          ),
        ]),
        SingleQueryArgument: v.intersect([
          SingleQueryArgumentSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Inspect a single query argument. Provide the name of the query argument to inspect, such as <i>UserName</i> or <i>SalesRegion</i>. The name can be up to 30 characters long and isn\'t case sensitive. </p> <p>Example JSON: <code>"SingleQueryArgument": { "Name": "myArgument" }</code> </p>',
            ),
          ),
        ]),
        AllQueryArguments: v.intersect([
          AllQueryArgumentsSchema,
          v.pipe(v.any(), v.description('Inspect all query arguments. ')),
        ]),
        UriPath: v.intersect([
          UriPathSchema,
          v.pipe(
            v.any(),
            v.description(
              'Inspect the request URI path. This is the part of the web request that identifies a resource, for example, <code>/images/daily-ad.jpg</code>.',
            ),
          ),
        ]),
        QueryString: v.intersect([
          QueryStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Inspect the query string. This is the part of a URL that appears after a <code>?</code> character, if any.',
            ),
          ),
        ]),
        Body: v.intersect([
          BodySchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Inspect the request body as plain text. The request body immediately follows the request headers. This is the part of a request that contains any additional data that you want to send to your web server as the HTTP request body, such as data from a form. </p> <p>A limited amount of the request body is forwarded to WAF for inspection by the underlying host service. For regional resources, the limit is 8 KB (8,192 kilobytes) and for CloudFront distributions, the limit is 16 KB (16,384 kilobytes). For CloudFront distributions, you can increase the limit in the web ACL's <code>AssociationConfig</code>, for additional processing fees. </p> <p>For information about how to handle oversized request bodies, see the <code>Body</code> object configuration. </p>",
            ),
          ),
        ]),
        Method: v.intersect([
          MethodSchema,
          v.pipe(
            v.any(),
            v.description(
              'Inspect the HTTP method. The method indicates the type of operation that the request is asking the origin to perform. ',
            ),
          ),
        ]),
        JsonBody: v.intersect([
          JsonBodySchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Inspect the request body as JSON. The request body immediately follows the request headers. This is the part of a request that contains any additional data that you want to send to your web server as the HTTP request body, such as data from a form. </p> <p>A limited amount of the request body is forwarded to WAF for inspection by the underlying host service. For regional resources, the limit is 8 KB (8,192 kilobytes) and for CloudFront distributions, the limit is 16 KB (16,384 kilobytes). For CloudFront distributions, you can increase the limit in the web ACL's <code>AssociationConfig</code>, for additional processing fees. </p> <p>For information about how to handle oversized request bodies, see the <code>JsonBody</code> object configuration. </p>",
            ),
          ),
        ]),
        Headers: v.intersect([
          HeadersSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Inspect the request headers. You must configure scope and pattern matching filters in the <code>Headers</code> object, to define the set of headers to and the parts of the headers that WAF inspects. </p> <p>Only the first 8 KB (8192 bytes) of a request's headers and only the first 200 headers are forwarded to WAF for inspection by the underlying host service. You must configure how to handle any oversize header content in the <code>Headers</code> object. WAF applies the pattern matching filters to the headers that it receives from the underlying host service. </p>",
            ),
          ),
        ]),
        Cookies: v.intersect([
          CookiesSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Inspect the request cookies. You must configure scope and pattern matching filters in the <code>Cookies</code> object, to define the set of cookies and the parts of the cookies that WAF inspects. </p> <p>Only the first 8 KB (8192 bytes) of a request's cookies and only the first 200 cookies are forwarded to WAF for inspection by the underlying host service. You must configure how to handle any oversize cookie content in the <code>Cookies</code> object. WAF applies the pattern matching filters to the cookies that it receives from the underlying host service. </p>",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The part of the web request that you want WAF to inspect. Include the single <code>FieldToMatch</code> type that you want to inspect, with additional specifications as needed, according to the type. You specify a single request component in <code>FieldToMatch</code> for each rule statement that requires it. To inspect more than one component of the web request, create a separate rule statement for each component.</p> <p>Example JSON for a <code>QueryString</code> field to match: </p> <p> <code> "FieldToMatch": { "QueryString": {} }</code> </p> <p>Example JSON for a <code>Method</code> field to match specification:</p> <p> <code> "FieldToMatch": { "Method": { "Name": "DELETE" } }</code> </p>',
    ),
  ),
  v.metadata({ ref: 'FieldToMatch' }),
)

export type FieldToMatch = v.InferOutput<typeof FieldToMatchSchema>

export const TextTransformationPrioritySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'TextTransformationPriority' }),
)

export type TextTransformationPriority = v.InferOutput<typeof TextTransformationPrioritySchema>

export const TextTransformationTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'TextTransformationType' }),
)

export type TextTransformationType = v.InferOutput<typeof TextTransformationTypeSchema>

export const TextTransformationSchema = v.pipe(
  v.pipe(
    v.object({
      Priority: v.intersect([
        TextTransformationPrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            "Sets the relative processing order for multiple transformations that are defined for a rule statement. WAF processes all transformations, from lowest priority to highest, before inspecting the transformed content. The priorities don't need to be consecutive, but they must all be different. ",
          ),
        ),
      ]),
      Type: v.intersect([
        TextTransformationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>You can specify the following transformation types:</p> <p> <b>BASE64_DECODE</b> - Decode a <code>Base64</code>-encoded string.</p> <p> <b>BASE64_DECODE_EXT</b> - Decode a <code>Base64</code>-encoded string, but use a forgiving implementation that ignores characters that aren't valid.</p> <p> <b>CMD_LINE</b> - Command-line transformations. These are helpful in reducing effectiveness of attackers who inject an operating system command-line command and use unusual formatting to disguise some or all of the command. </p> <ul> <li> <p>Delete the following characters: <code>\\ \" ' ^</code> </p> </li> <li> <p>Delete spaces before the following characters: <code>/ (</code> </p> </li> <li> <p>Replace the following characters with a space: <code>, ;</code> </p> </li> <li> <p>Replace multiple spaces with one space</p> </li> <li> <p>Convert uppercase letters (A-Z) to lowercase (a-z)</p> </li> </ul> <p> <b>COMPRESS_WHITE_SPACE</b> - Replace these characters with a space character (decimal 32): </p> <ul> <li> <p> <code>\\f</code>, formfeed, decimal 12</p> </li> <li> <p> <code>\\t</code>, tab, decimal 9</p> </li> <li> <p> <code>\\n</code>, newline, decimal 10</p> </li> <li> <p> <code>\\r</code>, carriage return, decimal 13</p> </li> <li> <p> <code>\\v</code>, vertical tab, decimal 11</p> </li> <li> <p>Non-breaking space, decimal 160</p> </li> </ul> <p> <code>COMPRESS_WHITE_SPACE</code> also replaces multiple spaces with one space.</p> <p> <b>CSS_DECODE</b> - Decode characters that were encoded using CSS 2.x escape rules <code>syndata.html#characters</code>. This function uses up to two bytes in the decoding process, so it can help to uncover ASCII characters that were encoded using CSS encoding that wouldn’t typically be encoded. It's also useful in countering evasion, which is a combination of a backslash and non-hexadecimal characters. For example, <code>ja\\vascript</code> for javascript. </p> <p> <b>ESCAPE_SEQ_DECODE</b> - Decode the following ANSI C escape sequences: <code>\\a</code>, <code>\\b</code>, <code>\\f</code>, <code>\\n</code>, <code>\\r</code>, <code>\\t</code>, <code>\\v</code>, <code>\\\\</code>, <code>\\?</code>, <code>\\'</code>, <code>\\\"</code>, <code>\\xHH</code> (hexadecimal), <code>\\0OOO</code> (octal). Encodings that aren't valid remain in the output. </p> <p> <b>HEX_DECODE</b> - Decode a string of hexadecimal characters into a binary.</p> <p> <b>HTML_ENTITY_DECODE</b> - Replace HTML-encoded characters with unencoded characters. <code>HTML_ENTITY_DECODE</code> performs these operations: </p> <ul> <li> <p>Replaces <code>(ampersand)quot;</code> with <code>\"</code> </p> </li> <li> <p>Replaces <code>(ampersand)nbsp;</code> with a non-breaking space, decimal 160</p> </li> <li> <p>Replaces <code>(ampersand)lt;</code> with a \"less than\" symbol</p> </li> <li> <p>Replaces <code>(ampersand)gt;</code> with <code>&gt;</code> </p> </li> <li> <p>Replaces characters that are represented in hexadecimal format, <code>(ampersand)#xhhhh;</code>, with the corresponding characters</p> </li> <li> <p>Replaces characters that are represented in decimal format, <code>(ampersand)#nnnn;</code>, with the corresponding characters</p> </li> </ul> <p> <b>JS_DECODE</b> - Decode JavaScript escape sequences. If a <code>\\</code> <code>u</code> <code>HHHH</code> code is in the full-width ASCII code range of <code>FF01-FF5E</code>, then the higher byte is used to detect and adjust the lower byte. If not, only the lower byte is used and the higher byte is zeroed, causing a possible loss of information. </p> <p> <b>LOWERCASE</b> - Convert uppercase letters (A-Z) to lowercase (a-z). </p> <p> <b>MD5</b> - Calculate an MD5 hash from the data in the input. The computed hash is in a raw binary form. </p> <p> <b>NONE</b> - Specify <code>NONE</code> if you don't want any text transformations. </p> <p> <b>NORMALIZE_PATH</b> - Remove multiple slashes, directory self-references, and directory back-references that are not at the beginning of the input from an input string. </p> <p> <b>NORMALIZE_PATH_WIN</b> - This is the same as <code>NORMALIZE_PATH</code>, but first converts backslash characters to forward slashes. </p> <p> <b>REMOVE_NULLS</b> - Remove all <code>NULL</code> bytes from the input. </p> <p> <b>REPLACE_COMMENTS</b> - Replace each occurrence of a C-style comment (<code>/* ... */</code>) with a single space. Multiple consecutive occurrences are not compressed. Unterminated comments are also replaced with a space (ASCII 0x20). However, a standalone termination of a comment (<code>*/</code>) is not acted upon. </p> <p> <b>REPLACE_NULLS</b> - Replace NULL bytes in the input with space characters (ASCII <code>0x20</code>). </p> <p> <b>SQL_HEX_DECODE</b> - Decode SQL hex data. Example (<code>0x414243</code>) will be decoded to (<code>ABC</code>).</p> <p> <b>URL_DECODE</b> - Decode a URL-encoded value. </p> <p> <b>URL_DECODE_UNI</b> - Like <code>URL_DECODE</code>, but with support for Microsoft-specific <code>%u</code> encoding. If the code is in the full-width ASCII code range of <code>FF01-FF5E</code>, the higher byte is used to detect and adjust the lower byte. Otherwise, only the lower byte is used and the higher byte is zeroed. </p> <p> <b>UTF8_TO_UNICODE</b> - Convert all UTF-8 character sequences to Unicode. This helps input normalization, and minimizing false-positives and false-negatives for non-English languages.</p>",
          ),
        ),
      ]),
    }),
    v.description(
      'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. ',
    ),
  ),
  v.metadata({ ref: 'TextTransformation' }),
)

export type TextTransformation = v.InferOutput<typeof TextTransformationSchema>

export const TextTransformationsSchema = v.pipe(
  v.pipe(v.array(TextTransformationSchema), v.minLength(1)),
  v.metadata({ ref: 'TextTransformations' }),
)

export type TextTransformations = v.InferOutput<typeof TextTransformationsSchema>

export const PositionalConstraintSchema = v.pipe(
  v.picklist(['EXACTLY', 'STARTS_WITH', 'ENDS_WITH', 'CONTAINS', 'CONTAINS_WORD']),
  v.metadata({ ref: 'PositionalConstraint' }),
)

export type PositionalConstraint = v.InferOutput<typeof PositionalConstraintSchema>

export const ByteMatchStatementSchema = v.pipe(
  v.pipe(
    v.object({
      SearchString: v.intersect([
        SearchStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A string value that you want WAF to search for. WAF searches only in the part of web requests that you designate for inspection in <a>FieldToMatch</a>. The maximum length of the value is 200 bytes.</p> <p>Valid values depend on the component that you specify for inspection in <code>FieldToMatch</code>:</p> <ul> <li> <p> <code>Method</code>: The HTTP method that you want WAF to search for. This indicates the type of operation specified in the request. </p> </li> <li> <p> <code>UriPath</code>: The value that you want WAF to search for in the URI path, for example, <code>/images/daily-ad.jpg</code>. </p> </li> </ul> <p>If <code>SearchString</code> includes alphabetic characters A-Z and a-z, note that the value is case sensitive.</p> <p> <b>If you're using the WAF API</b> </p> <p>Specify a base64-encoded version of the value. The maximum length of the value before you base64-encode it is 200 bytes.</p> <p>For example, suppose the value of <code>Type</code> is <code>HEADER</code> and the value of <code>Data</code> is <code>User-Agent</code>. If you want to search the <code>User-Agent</code> header for the value <code>BadBot</code>, you base64-encode <code>BadBot</code> using MIME base64-encoding and include the resulting value, <code>QmFkQm90</code>, in the value of <code>SearchString</code>.</p> <p> <b>If you're using the CLI or one of the Amazon Web Services SDKs</b> </p> <p>The value that you want WAF to search for. The SDK automatically base64 encodes the value.</p>",
          ),
        ),
      ]),
      FieldToMatch: v.intersect([
        FieldToMatchSchema,
        v.pipe(
          v.any(),
          v.description('The part of the web request that you want WAF to inspect. '),
        ),
      ]),
      TextTransformations: v.intersect([
        TextTransformationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
          ),
        ),
      ]),
      PositionalConstraint: v.intersect([
        PositionalConstraintSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The area within the portion of the web request that you want WAF to search for <code>SearchString</code>. Valid values include the following:</p> <p> <b>CONTAINS</b> </p> <p>The specified part of the web request must include the value of <code>SearchString</code>, but the location doesn't matter.</p> <p> <b>CONTAINS_WORD</b> </p> <p>The specified part of the web request must include the value of <code>SearchString</code>, and <code>SearchString</code> must contain only alphanumeric characters or underscore (A-Z, a-z, 0-9, or _). In addition, <code>SearchString</code> must be a word, which means that both of the following are true:</p> <ul> <li> <p> <code>SearchString</code> is at the beginning of the specified part of the web request or is preceded by a character other than an alphanumeric character or underscore (_). Examples include the value of a header and <code>;BadBot</code>.</p> </li> <li> <p> <code>SearchString</code> is at the end of the specified part of the web request or is followed by a character other than an alphanumeric character or underscore (_), for example, <code>BadBot;</code> and <code>-BadBot;</code>.</p> </li> </ul> <p> <b>EXACTLY</b> </p> <p>The value of the specified part of the web request must exactly match the value of <code>SearchString</code>.</p> <p> <b>STARTS_WITH</b> </p> <p>The value of <code>SearchString</code> must appear at the beginning of the specified part of the web request.</p> <p> <b>ENDS_WITH</b> </p> <p>The value of <code>SearchString</code> must appear at the end of the specified part of the web request.</p>",
          ),
        ),
      ]),
    }),
    v.description(
      'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
    ),
  ),
  v.metadata({ ref: 'ByteMatchStatement' }),
)

export type ByteMatchStatement = v.InferOutput<typeof ByteMatchStatementSchema>

export const SensitivityLevelSchema = v.pipe(
  v.picklist(['LOW', 'HIGH']),
  v.metadata({ ref: 'SensitivityLevel' }),
)

export type SensitivityLevel = v.InferOutput<typeof SensitivityLevelSchema>

export const SqliMatchStatementSchema = v.pipe(
  v.pipe(
    v.object({
      FieldToMatch: v.intersect([
        FieldToMatchSchema,
        v.pipe(
          v.any(),
          v.description('The part of the web request that you want WAF to inspect. '),
        ),
      ]),
      TextTransformations: v.intersect([
        TextTransformationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
          ),
        ),
      ]),
      SensitivityLevel: v.optional(
        v.intersect([
          SensitivityLevelSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The sensitivity that you want WAF to use to inspect for SQL injection attacks. </p> <p> <code>HIGH</code> detects more attacks, but might generate more false positives, especially if your web requests frequently contain unusual strings. For information about identifying and mitigating false positives, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-testing.html">Testing and tuning</a> in the <i>WAF Developer Guide</i>.</p> <p> <code>LOW</code> is generally a better choice for resources that already have other protections against SQL injection attacks or that have a low tolerance for false positives. </p> <p>Default: <code>LOW</code> </p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
    ),
  ),
  v.metadata({ ref: 'SqliMatchStatement' }),
)

export type SqliMatchStatement = v.InferOutput<typeof SqliMatchStatementSchema>

export const XssMatchStatementSchema = v.pipe(
  v.pipe(
    v.object({
      FieldToMatch: v.intersect([
        FieldToMatchSchema,
        v.pipe(
          v.any(),
          v.description('The part of the web request that you want WAF to inspect. '),
        ),
      ]),
      TextTransformations: v.intersect([
        TextTransformationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
          ),
        ),
      ]),
    }),
    v.description(
      'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
    ),
  ),
  v.metadata({ ref: 'XssMatchStatement' }),
)

export type XssMatchStatement = v.InferOutput<typeof XssMatchStatementSchema>

export const ComparisonOperatorSchema = v.pipe(
  v.picklist(['EQ', 'NE', 'LE', 'LT', 'GE', 'GT']),
  v.metadata({ ref: 'ComparisonOperator' }),
)

export type ComparisonOperator = v.InferOutput<typeof ComparisonOperatorSchema>

export const SizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(21474836480)),
  v.metadata({ ref: 'Size' }),
)

export type Size = v.InferOutput<typeof SizeSchema>

export const SizeConstraintStatementSchema = v.pipe(
  v.pipe(
    v.object({
      FieldToMatch: v.intersect([
        FieldToMatchSchema,
        v.pipe(
          v.any(),
          v.description('The part of the web request that you want WAF to inspect. '),
        ),
      ]),
      ComparisonOperator: v.intersect([
        ComparisonOperatorSchema,
        v.pipe(
          v.any(),
          v.description('The operator to use to compare the request part to the size setting. '),
        ),
      ]),
      Size: v.intersect([
        SizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The size, in byte, to compare to the request part, after any transformations.',
          ),
        ),
      ]),
      TextTransformations: v.intersect([
        TextTransformationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
    ),
  ),
  v.metadata({ ref: 'SizeConstraintStatement' }),
)

export type SizeConstraintStatement = v.InferOutput<typeof SizeConstraintStatementSchema>

export const CountryCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'CountryCode' }),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const CountryCodesSchema = v.pipe(
  v.pipe(v.array(CountryCodeSchema), v.minLength(1)),
  v.metadata({ ref: 'CountryCodes' }),
)

export type CountryCodes = v.InferOutput<typeof CountryCodesSchema>

export const ForwardedIPHeaderNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'ForwardedIPHeaderName' }),
)

export type ForwardedIPHeaderName = v.InferOutput<typeof ForwardedIPHeaderNameSchema>

export const FallbackBehaviorSchema = v.pipe(
  v.picklist(['MATCH', 'NO_MATCH']),
  v.metadata({ ref: 'FallbackBehavior' }),
)

export type FallbackBehavior = v.InferOutput<typeof FallbackBehaviorSchema>

export const ForwardedIPConfigSchema = v.pipe(
  v.pipe(
    v.object({
      HeaderName: v.intersect([
        ForwardedIPHeaderNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the HTTP header to use for the IP address. For example, to use the X-Forwarded-For (XFF) header, set this to <code>X-Forwarded-For</code>.</p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note>",
          ),
        ),
      ]),
      FallbackBehavior: v.intersect([
        FallbackBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The match status to assign to the web request if the request doesn't have a valid IP address in the specified position.</p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>You can specify the following fallback behaviors:</p> <ul> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
    v.description(
      "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This configuration is used for <a>GeoMatchStatement</a> and <a>RateBasedStatement</a>. For <a>IPSetReferenceStatement</a>, use <a>IPSetForwardedIPConfig</a> instead. </p> <p>WAF only evaluates the first IP address found in the specified HTTP header. </p>",
    ),
  ),
  v.metadata({ ref: 'ForwardedIPConfig' }),
)

export type ForwardedIPConfig = v.InferOutput<typeof ForwardedIPConfigSchema>

export const GeoMatchStatementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CountryCodes: v.intersect([
          CountryCodesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An array of two-character country codes that you want to match against, for example, <code>[ "US", "CN" ]</code>, from the alpha-2 country ISO codes of the ISO 3166 international standard. </p> <p>When you use a geo match statement just for the region and country labels that it adds to requests, you still have to supply a country code for the rule to evaluate. In this case, you configure the rule to only count matching requests, but it will still generate logging and count metrics for any matches. You can reduce the logging and metrics that the rule produces by specifying a country that\'s unlikely to be a source of traffic to your site.</p>',
            ),
          ),
        ]),
        ForwardedIPConfig: v.intersect([
          ForwardedIPConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note>",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
    ),
  ),
  v.metadata({ ref: 'GeoMatchStatement' }),
)

export type GeoMatchStatement = v.InferOutput<typeof GeoMatchStatementSchema>

export const ExcludedRuleSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        EntityNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the rule whose action you want to override to <code>Count</code>.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Specifies a single rule in a rule group whose action you want to override to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'ExcludedRule' }),
)

export type ExcludedRule = v.InferOutput<typeof ExcludedRuleSchema>

export const ExcludedRulesSchema = v.pipe(
  v.pipe(v.array(ExcludedRuleSchema), v.maxLength(100)),
  v.metadata({ ref: 'ExcludedRules' }),
)

export type ExcludedRules = v.InferOutput<typeof ExcludedRulesSchema>

export const ResponseStatusCodeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(599)),
  v.metadata({ ref: 'ResponseStatusCode' }),
)

export type ResponseStatusCode = v.InferOutput<typeof ResponseStatusCodeSchema>

export const CustomHTTPHeaderNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._$-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'CustomHTTPHeaderName' }),
)

export type CustomHTTPHeaderName = v.InferOutput<typeof CustomHTTPHeaderNameSchema>

export const CustomHTTPHeaderValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'CustomHTTPHeaderValue' }),
)

export type CustomHTTPHeaderValue = v.InferOutput<typeof CustomHTTPHeaderValueSchema>

export const CustomHTTPHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        CustomHTTPHeaderNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the custom header. </p> <p>For custom request header insertion, when WAF inserts the header into the request, it prefixes this name <code>x-amzn-waf-</code>, to avoid confusion with the headers that are already in the request. For example, for the header name <code>sample</code>, WAF inserts the header <code>x-amzn-waf-sample</code>.</p>',
          ),
        ),
      ]),
      Value: v.intersect([
        CustomHTTPHeaderValueSchema,
        v.pipe(v.any(), v.description('The value of the custom header.')),
      ]),
    }),
    v.description(
      'A custom header for custom request and response handling. This is used in <a>CustomResponse</a> and <a>CustomRequestHandling</a>.',
    ),
  ),
  v.metadata({ ref: 'CustomHTTPHeader' }),
)

export type CustomHTTPHeader = v.InferOutput<typeof CustomHTTPHeaderSchema>

export const CustomHTTPHeadersSchema = v.pipe(
  v.pipe(v.array(CustomHTTPHeaderSchema), v.minLength(1)),
  v.metadata({ ref: 'CustomHTTPHeaders' }),
)

export type CustomHTTPHeaders = v.InferOutput<typeof CustomHTTPHeadersSchema>

export const CustomResponseSchema = v.pipe(
  v.pipe(
    v.object({
      ResponseCode: v.intersect([
        ResponseStatusCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The HTTP status code to return to the client. </p> <p>For a list of status codes that you can use in your custom responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/customizing-the-response-status-codes.html">Supported status codes for custom response</a> in the <i>WAF Developer Guide</i>. </p>',
          ),
        ),
      ]),
      CustomResponseBodyKey: v.optional(
        v.intersect([
          EntityNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'References the response body that you want WAF to return to the web request client. You can define a custom response for a rule action or a default web ACL action that is set to block. To do this, you first define the response body key and value in the <code>CustomResponseBodies</code> setting for the <a>WebACL</a> or <a>RuleGroup</a> where you want to use it. Then, in the rule action or web ACL default action <code>BlockAction</code> setting, you reference the response body using this key. ',
            ),
          ),
        ]),
      ),
      ResponseHeaders: v.optional(
        v.intersect([
          CustomHTTPHeadersSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The HTTP headers to use in the response. Duplicate header names are not allowed. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>A custom response to send to the client. You can define a custom response for rule actions and default web ACL actions that are set to <a>BlockAction</a>. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
  v.metadata({ ref: 'CustomResponse' }),
)

export type CustomResponse = v.InferOutput<typeof CustomResponseSchema>

export const BlockActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CustomResponse: v.intersect([
          CustomResponseSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Defines a custom response for the web request.</p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Specifies that WAF should block the request and optionally defines additional custom handling for the response to the web request.</p> <p>This is used in the context of other settings, for example to specify values for <a>RuleAction</a> and web ACL <a>DefaultAction</a>. </p>',
    ),
  ),
  v.metadata({ ref: 'BlockAction' }),
)

export type BlockAction = v.InferOutput<typeof BlockActionSchema>

export const CustomRequestHandlingSchema = v.pipe(
  v.pipe(
    v.object({
      InsertHeaders: v.intersect([
        CustomHTTPHeadersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The HTTP headers to insert into the request. Duplicate header names are not allowed. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Custom request handling behavior that inserts custom headers into a web request. You can add custom request handling for WAF to use when the rule action doesn\'t block the request. For example, <code>CaptchaAction</code> for requests with valid t okens, and <code>AllowAction</code>. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
    ),
  ),
  v.metadata({ ref: 'CustomRequestHandling' }),
)

export type CustomRequestHandling = v.InferOutput<typeof CustomRequestHandlingSchema>

export const AllowActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CustomRequestHandling: v.intersect([
          CustomRequestHandlingSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Defines custom handling for the web request.</p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Specifies that WAF should allow the request and optionally defines additional custom handling for the request.</p> <p>This is used in the context of other settings, for example to specify values for <a>RuleAction</a> and web ACL <a>DefaultAction</a>. </p>',
    ),
  ),
  v.metadata({ ref: 'AllowAction' }),
)

export type AllowAction = v.InferOutput<typeof AllowActionSchema>

export const CountActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CustomRequestHandling: v.intersect([
          CustomRequestHandlingSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Defines custom handling for the web request.</p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Specifies that WAF should count the request. Optionally defines additional custom handling for the request.</p> <p>This is used in the context of other settings, for example to specify values for <a>RuleAction</a> and web ACL <a>DefaultAction</a>. </p>',
    ),
  ),
  v.metadata({ ref: 'CountAction' }),
)

export type CountAction = v.InferOutput<typeof CountActionSchema>

export const CaptchaActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CustomRequestHandling: v.intersect([
          CustomRequestHandlingSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Defines custom handling for the web request, used when the <code>CAPTCHA</code> inspection determines that the request\'s token is valid and unexpired.</p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>Specifies that WAF should run a <code>CAPTCHA</code> check against the request: </p> <ul> <li> <p>If the request includes a valid, unexpired <code>CAPTCHA</code> token, WAF applies any custom request handling and labels that you've configured and then allows the web request inspection to proceed to the next rule, similar to a <code>CountAction</code>. </p> </li> <li> <p>If the request doesn't include a valid, unexpired token, WAF discontinues the web ACL evaluation of the request and blocks it from going to its intended destination.</p> <p>WAF generates a response that it sends back to the client, which includes the following: </p> <ul> <li> <p>The header <code>x-amzn-waf-action</code> with a value of <code>captcha</code>. </p> </li> <li> <p>The HTTP status code <code>405 Method Not Allowed</code>. </p> </li> <li> <p>If the request contains an <code>Accept</code> header with a value of <code>text/html</code>, the response includes a <code>CAPTCHA</code> JavaScript page interstitial. </p> </li> </ul> </li> </ul> <p>You can configure the expiration time in the <code>CaptchaConfig</code> <code>ImmunityTimeProperty</code> setting at the rule and web ACL level. The rule setting overrides the web ACL setting. </p> <p>This action option is available for rules. It isn't available for web ACL default actions. </p>",
    ),
  ),
  v.metadata({ ref: 'CaptchaAction' }),
)

export type CaptchaAction = v.InferOutput<typeof CaptchaActionSchema>

export const ChallengeActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CustomRequestHandling: v.intersect([
          CustomRequestHandlingSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Defines custom handling for the web request, used when the challenge inspection determines that the request\'s token is valid and unexpired.</p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>Specifies that WAF should run a <code>Challenge</code> check against the request to verify that the request is coming from a legitimate client session: </p> <ul> <li> <p>If the request includes a valid, unexpired challenge token, WAF applies any custom request handling and labels that you've configured and then allows the web request inspection to proceed to the next rule, similar to a <code>CountAction</code>. </p> </li> <li> <p>If the request doesn't include a valid, unexpired challenge token, WAF discontinues the web ACL evaluation of the request and blocks it from going to its intended destination.</p> <p>WAF then generates a challenge response that it sends back to the client, which includes the following: </p> <ul> <li> <p>The header <code>x-amzn-waf-action</code> with a value of <code>challenge</code>. </p> </li> <li> <p>The HTTP status code <code>202 Request Accepted</code>. </p> </li> <li> <p>If the request contains an <code>Accept</code> header with a value of <code>text/html</code>, the response includes a JavaScript page interstitial with a challenge script. </p> </li> </ul> <p>Challenges run silent browser interrogations in the background, and don't generally affect the end user experience. </p> <p>A challenge enforces token acquisition using an interstitial JavaScript challenge that inspects the client session for legitimate behavior. The challenge blocks bots or at least increases the cost of operating sophisticated bots. </p> <p>After the client session successfully responds to the challenge, it receives a new token from WAF, which the challenge script uses to resubmit the original request. </p> </li> </ul> <p>You can configure the expiration time in the <code>ChallengeConfig</code> <code>ImmunityTimeProperty</code> setting at the rule and web ACL level. The rule setting overrides the web ACL setting. </p> <p>This action option is available for rules. It isn't available for web ACL default actions. </p>",
    ),
  ),
  v.metadata({ ref: 'ChallengeAction' }),
)

export type ChallengeAction = v.InferOutput<typeof ChallengeActionSchema>

export const RuleActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Block: v.intersect([
          BlockActionSchema,
          v.pipe(v.any(), v.description('Instructs WAF to block the web request.')),
        ]),
        Allow: v.intersect([
          AllowActionSchema,
          v.pipe(v.any(), v.description('Instructs WAF to allow the web request.')),
        ]),
        Count: v.intersect([
          CountActionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Instructs WAF to count the web request and then continue evaluating the request using the remaining rules in the web ACL.',
            ),
          ),
        ]),
        Captcha: v.intersect([
          CaptchaActionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Instructs WAF to run a <code>CAPTCHA</code> check against the web request.',
            ),
          ),
        ]),
        Challenge: v.intersect([
          ChallengeActionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Instructs WAF to run a <code>Challenge</code> check against the web request.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "The action that WAF should take on a web request when it matches a rule's statement. Settings at the web ACL level can override the rule action setting. ",
    ),
  ),
  v.metadata({ ref: 'RuleAction' }),
)

export type RuleAction = v.InferOutput<typeof RuleActionSchema>

export const RuleActionOverrideSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        EntityNameSchema,
        v.pipe(v.any(), v.description('The name of the rule to override.')),
      ]),
      ActionToUse: v.intersect([
        RuleActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The override action to use, in place of the configured action of the rule in the rule group. ',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Action setting to use in the place of a rule action that is configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
    ),
  ),
  v.metadata({ ref: 'RuleActionOverride' }),
)

export type RuleActionOverride = v.InferOutput<typeof RuleActionOverrideSchema>

export const RuleActionOverridesSchema = v.pipe(
  v.pipe(v.array(RuleActionOverrideSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'RuleActionOverrides' }),
)

export type RuleActionOverrides = v.InferOutput<typeof RuleActionOverridesSchema>

export const RuleGroupReferenceStatementSchema = v.pipe(
  v.pipe(
    v.object({
      ARN: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the entity.')),
      ]),
      ExcludedRules: v.optional(
        v.intersect([
          ExcludedRulesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Rules in the referenced rule group whose actions are set to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
            ),
          ),
        ]),
      ),
      RuleActionOverrides: v.optional(
        v.intersect([
          RuleActionOverridesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Action settings to use in the place of the rule actions that are configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
    ),
  ),
  v.metadata({ ref: 'RuleGroupReferenceStatement' }),
)

export type RuleGroupReferenceStatement = v.InferOutput<typeof RuleGroupReferenceStatementSchema>

export const ForwardedIPPositionSchema = v.pipe(
  v.picklist(['FIRST', 'LAST', 'ANY']),
  v.metadata({ ref: 'ForwardedIPPosition' }),
)

export type ForwardedIPPosition = v.InferOutput<typeof ForwardedIPPositionSchema>

export const IPSetForwardedIPConfigSchema = v.pipe(
  v.pipe(
    v.object({
      HeaderName: v.intersect([
        ForwardedIPHeaderNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the HTTP header to use for the IP address. For example, to use the X-Forwarded-For (XFF) header, set this to <code>X-Forwarded-For</code>.</p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note>",
          ),
        ),
      ]),
      FallbackBehavior: v.intersect([
        FallbackBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The match status to assign to the web request if the request doesn't have a valid IP address in the specified position.</p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>You can specify the following fallback behaviors:</p> <ul> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul>",
          ),
        ),
      ]),
      Position: v.intersect([
        ForwardedIPPositionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The position in the header to search for the IP address. The header can contain IP addresses of the original client and also of proxies. For example, the header value could be <code>10.1.1.1, 127.0.0.0, 10.10.10.10</code> where the first IP address identifies the original client and the rest identify proxies that the request went through. </p> <p>The options for this setting are the following: </p> <ul> <li> <p>FIRST - Inspect the first IP address in the list of IP addresses in the header. This is usually the client's original IP.</p> </li> <li> <p>LAST - Inspect the last IP address in the list of IP addresses in the header.</p> </li> <li> <p>ANY - Inspect all IP addresses in the header for a match. If the header contains more than 10 IP addresses, WAF inspects the last 10.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
    v.description(
      "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This configuration is used only for <a>IPSetReferenceStatement</a>. For <a>GeoMatchStatement</a> and <a>RateBasedStatement</a>, use <a>ForwardedIPConfig</a> instead. </p>",
    ),
  ),
  v.metadata({ ref: 'IPSetForwardedIPConfig' }),
)

export type IPSetForwardedIPConfig = v.InferOutput<typeof IPSetForwardedIPConfigSchema>

export const IPSetReferenceStatementSchema = v.pipe(
  v.pipe(
    v.object({
      ARN: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the <a>IPSet</a> that this statement references.',
          ),
        ),
      ]),
      IPSetForwardedIPConfig: v.optional(
        v.intersect([
          IPSetForwardedIPConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note>",
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
    ),
  ),
  v.metadata({ ref: 'IPSetReferenceStatement' }),
)

export type IPSetReferenceStatement = v.InferOutput<typeof IPSetReferenceStatementSchema>

export const RegexPatternSetReferenceStatementSchema = v.pipe(
  v.pipe(
    v.object({
      ARN: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the <a>RegexPatternSet</a> that this statement references.',
          ),
        ),
      ]),
      FieldToMatch: v.intersect([
        FieldToMatchSchema,
        v.pipe(
          v.any(),
          v.description('The part of the web request that you want WAF to inspect. '),
        ),
      ]),
      TextTransformations: v.intersect([
        TextTransformationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
    ),
  ),
  v.metadata({ ref: 'RegexPatternSetReferenceStatement' }),
)

export type RegexPatternSetReferenceStatement = v.InferOutput<
  typeof RegexPatternSetReferenceStatementSchema
>

export const RateLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(2000000000)),
  v.metadata({ ref: 'RateLimit' }),
)

export type RateLimit = v.InferOutput<typeof RateLimitSchema>

export const RateBasedStatementAggregateKeyTypeSchema = v.pipe(
  v.picklist(['IP', 'FORWARDED_IP']),
  v.metadata({ ref: 'RateBasedStatementAggregateKeyType' }),
)

export type RateBasedStatementAggregateKeyType = v.InferOutput<
  typeof RateBasedStatementAggregateKeyTypeSchema
>

export const VendorNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'VendorName' }),
)

export type VendorName = v.InferOutput<typeof VendorNameSchema>

export const VersionKeyStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w#:\.\-\/]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'VersionKeyString' }),
)

export type VersionKeyString = v.InferOutput<typeof VersionKeyStringSchema>

export const LoginPathStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'LoginPathString' }),
)

export type LoginPathString = v.InferOutput<typeof LoginPathStringSchema>

export const PayloadTypeSchema = v.pipe(
  v.picklist(['JSON', 'FORM_ENCODED']),
  v.metadata({ ref: 'PayloadType' }),
)

export type PayloadType = v.InferOutput<typeof PayloadTypeSchema>

export const FieldIdentifierSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'FieldIdentifier' }),
)

export type FieldIdentifier = v.InferOutput<typeof FieldIdentifierSchema>

export const UsernameFieldSchema = v.pipe(
  v.pipe(
    v.object({
      Identifier: v.intersect([
        FieldIdentifierSchema,
        v.pipe(
          v.any(),
          v.description('The name of the username field. For example <code>/form/username</code>.'),
        ),
      ]),
    }),
    v.description(
      'Details about your login page username field for request inspection, used in the <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code> configuration.',
    ),
  ),
  v.metadata({ ref: 'UsernameField' }),
)

export type UsernameField = v.InferOutput<typeof UsernameFieldSchema>

export const PasswordFieldSchema = v.pipe(
  v.pipe(
    v.object({
      Identifier: v.intersect([
        FieldIdentifierSchema,
        v.pipe(
          v.any(),
          v.description('The name of the password field. For example <code>/form/password</code>.'),
        ),
      ]),
    }),
    v.description(
      'Details about your login page password field for request inspection, used in the <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code> configuration.',
    ),
  ),
  v.metadata({ ref: 'PasswordField' }),
)

export type PasswordField = v.InferOutput<typeof PasswordFieldSchema>

export const InspectionLevelSchema = v.pipe(
  v.picklist(['COMMON', 'TARGETED']),
  v.metadata({ ref: 'InspectionLevel' }),
)

export type InspectionLevel = v.InferOutput<typeof InspectionLevelSchema>

export const AWSManagedRulesBotControlRuleSetSchema = v.pipe(
  v.pipe(
    v.object({
      InspectionLevel: v.intersect([
        InspectionLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The inspection level to use for the Bot Control rule group. The common level is the least expensive. The targeted level includes all common level rules and adds rules with more advanced inspection criteria. For details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-managed-rule-groups-bot.html">WAF Bot Control rule group</a> in the <i>WAF Developer Guide</i>.',
          ),
        ),
      ]),
    }),
    v.description(
      'Details for your use of the Bot Control managed rule group, <code>AWSManagedRulesBotControlRuleSet</code>. This configuration is used in <code>ManagedRuleGroupConfig</code>. ',
    ),
  ),
  v.metadata({ ref: 'AWSManagedRulesBotControlRuleSet' }),
)

export type AWSManagedRulesBotControlRuleSet = v.InferOutput<
  typeof AWSManagedRulesBotControlRuleSetSchema
>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const RequestInspectionSchema = v.pipe(
  v.pipe(
    v.object({
      PayloadType: v.intersect([
        PayloadTypeSchema,
        v.pipe(
          v.any(),
          v.description('The payload type for your login endpoint, either JSON or form encoded.'),
        ),
      ]),
      UsernameField: v.intersect([
        UsernameFieldSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Details about your login page username field. </p> <p>How you specify this depends on the payload type.</p> <ul> <li> <p>For JSON payloads, specify the field name in JSON pointer syntax. For information about the JSON Pointer syntax, see the Internet Engineering Task Force (IETF) documentation <a href="https://tools.ietf.org/html/rfc6901">JavaScript Object Notation (JSON) Pointer</a>. </p> <p>For example, for the JSON payload <code>{ "login": { "username": "THE_USERNAME", "password": "THE_PASSWORD" } }</code>, the username field specification is <code>/login/username</code> and the password field specification is <code>/login/password</code>.</p> </li> <li> <p>For form encoded payload types, use the HTML form names.</p> <p>For example, for an HTML form with input elements named <code>username1</code> and <code>password1</code>, the username field specification is <code>username1</code> and the password field specification is <code>password1</code>.</p> </li> </ul>',
          ),
        ),
      ]),
      PasswordField: v.intersect([
        PasswordFieldSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Details about your login page password field. </p> <p>How you specify this depends on the payload type.</p> <ul> <li> <p>For JSON payloads, specify the field name in JSON pointer syntax. For information about the JSON Pointer syntax, see the Internet Engineering Task Force (IETF) documentation <a href="https://tools.ietf.org/html/rfc6901">JavaScript Object Notation (JSON) Pointer</a>. </p> <p>For example, for the JSON payload <code>{ "login": { "username": "THE_USERNAME", "password": "THE_PASSWORD" } }</code>, the username field specification is <code>/login/username</code> and the password field specification is <code>/login/password</code>.</p> </li> <li> <p>For form encoded payload types, use the HTML form names.</p> <p>For example, for an HTML form with input elements named <code>username1</code> and <code>password1</code>, the username field specification is <code>username1</code> and the password field specification is <code>password1</code>.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>The criteria for inspecting login requests, used by the ATP rule group to validate credentials usage. </p> <p>This is part of the <code>AWSManagedRulesATPRuleSet</code> configuration in <code>ManagedRuleGroupConfig</code>.</p> <p>In these settings, you specify how your application accepts login attempts by providing the request payload type and the names of the fields within the request body where the username and password are provided. </p>',
    ),
  ),
  v.metadata({ ref: 'RequestInspection' }),
)

export type RequestInspection = v.InferOutput<typeof RequestInspectionSchema>

export const SuccessCodeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
  v.metadata({ ref: 'SuccessCode' }),
)

export type SuccessCode = v.InferOutput<typeof SuccessCodeSchema>

export const ResponseInspectionStatusCodeSuccessCodesSchema = v.pipe(
  v.pipe(v.array(SuccessCodeSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'ResponseInspectionStatusCodeSuccessCodes' }),
)

export type ResponseInspectionStatusCodeSuccessCodes = v.InferOutput<
  typeof ResponseInspectionStatusCodeSuccessCodesSchema
>

export const FailureCodeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
  v.metadata({ ref: 'FailureCode' }),
)

export type FailureCode = v.InferOutput<typeof FailureCodeSchema>

export const ResponseInspectionStatusCodeFailureCodesSchema = v.pipe(
  v.pipe(v.array(FailureCodeSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'ResponseInspectionStatusCodeFailureCodes' }),
)

export type ResponseInspectionStatusCodeFailureCodes = v.InferOutput<
  typeof ResponseInspectionStatusCodeFailureCodesSchema
>

export const ResponseInspectionStatusCodeSchema = v.pipe(
  v.pipe(
    v.object({
      SuccessCodes: v.intersect([
        ResponseInspectionStatusCodeSuccessCodesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Status codes in the response that indicate a successful login attempt. To be counted as a successful login, the response status code must match one of these. Each code must be unique among the success and failure status codes. </p> <p>JSON example: <code>"SuccessCodes": [ 200, 201 ]</code> </p>',
          ),
        ),
      ]),
      FailureCodes: v.intersect([
        ResponseInspectionStatusCodeFailureCodesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Status codes in the response that indicate a failed login attempt. To be counted as a failed login, the response status code must match one of these. Each code must be unique among the success and failure status codes. </p> <p>JSON example: <code>"FailureCodes": [ 400, 404 ]</code> </p>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Configures inspection of the response status code. This is part of the <code>ResponseInspection</code> configuration for <code>AWSManagedRulesATPRuleSet</code>. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'ResponseInspectionStatusCode' }),
)

export type ResponseInspectionStatusCode = v.InferOutput<typeof ResponseInspectionStatusCodeSchema>

export const ResponseInspectionHeaderNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'ResponseInspectionHeaderName' }),
)

export type ResponseInspectionHeaderName = v.InferOutput<typeof ResponseInspectionHeaderNameSchema>

export const SuccessValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'SuccessValue' }),
)

export type SuccessValue = v.InferOutput<typeof SuccessValueSchema>

export const ResponseInspectionHeaderSuccessValuesSchema = v.pipe(
  v.pipe(v.array(SuccessValueSchema), v.minLength(1), v.maxLength(3)),
  v.metadata({ ref: 'ResponseInspectionHeaderSuccessValues' }),
)

export type ResponseInspectionHeaderSuccessValues = v.InferOutput<
  typeof ResponseInspectionHeaderSuccessValuesSchema
>

export const FailureValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'FailureValue' }),
)

export type FailureValue = v.InferOutput<typeof FailureValueSchema>

export const ResponseInspectionHeaderFailureValuesSchema = v.pipe(
  v.pipe(v.array(FailureValueSchema), v.minLength(1), v.maxLength(3)),
  v.metadata({ ref: 'ResponseInspectionHeaderFailureValues' }),
)

export type ResponseInspectionHeaderFailureValues = v.InferOutput<
  typeof ResponseInspectionHeaderFailureValuesSchema
>

export const ResponseInspectionHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        ResponseInspectionHeaderNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the header to match against. The name must be an exact match, including case.</p> <p>JSON example: <code>"Name": [ "LoginResult" ]</code> </p>',
          ),
        ),
      ]),
      SuccessValues: v.intersect([
        ResponseInspectionHeaderSuccessValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Values in the response header with the specified name that indicate a successful login attempt. To be counted as a successful login, the value must be an exact match, including case. Each value must be unique among the success and failure values. </p> <p>JSON example: <code>"SuccessValues": [ "LoginPassed", "Successful login" ]</code> </p>',
          ),
        ),
      ]),
      FailureValues: v.intersect([
        ResponseInspectionHeaderFailureValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Values in the response header with the specified name that indicate a failed login attempt. To be counted as a failed login, the value must be an exact match, including case. Each value must be unique among the success and failure values. </p> <p>JSON example: <code>"FailureValues": [ "LoginFailed", "Failed login" ]</code> </p>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Configures inspection of the response header. This is part of the <code>ResponseInspection</code> configuration for <code>AWSManagedRulesATPRuleSet</code>. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'ResponseInspectionHeader' }),
)

export type ResponseInspectionHeader = v.InferOutput<typeof ResponseInspectionHeaderSchema>

export const ResponseInspectionBodyContainsSuccessStringsSchema = v.pipe(
  v.pipe(v.array(SuccessValueSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'ResponseInspectionBodyContainsSuccessStrings' }),
)

export type ResponseInspectionBodyContainsSuccessStrings = v.InferOutput<
  typeof ResponseInspectionBodyContainsSuccessStringsSchema
>

export const ResponseInspectionBodyContainsFailureStringsSchema = v.pipe(
  v.pipe(v.array(FailureValueSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'ResponseInspectionBodyContainsFailureStrings' }),
)

export type ResponseInspectionBodyContainsFailureStrings = v.InferOutput<
  typeof ResponseInspectionBodyContainsFailureStringsSchema
>

export const ResponseInspectionBodyContainsSchema = v.pipe(
  v.pipe(
    v.object({
      SuccessStrings: v.intersect([
        ResponseInspectionBodyContainsSuccessStringsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Strings in the body of the response that indicate a successful login attempt. To be counted as a successful login, the string can be anywhere in the body and must be an exact match, including case. Each string must be unique among the success and failure strings. </p> <p>JSON example: <code>"SuccessStrings": [ "Login successful", "Welcome to our site!" ]</code> </p>',
          ),
        ),
      ]),
      FailureStrings: v.intersect([
        ResponseInspectionBodyContainsFailureStringsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Strings in the body of the response that indicate a failed login attempt. To be counted as a failed login, the string can be anywhere in the body and must be an exact match, including case. Each string must be unique among the success and failure strings. </p> <p>JSON example: <code>"FailureStrings": [ "Login failed" ]</code> </p>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Configures inspection of the response body. WAF can inspect the first 65,536 bytes (64 KB) of the response body. This is part of the <code>ResponseInspection</code> configuration for <code>AWSManagedRulesATPRuleSet</code>. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'ResponseInspectionBodyContains' }),
)

export type ResponseInspectionBodyContains = v.InferOutput<
  typeof ResponseInspectionBodyContainsSchema
>

export const ResponseInspectionJsonSuccessValuesSchema = v.pipe(
  v.pipe(v.array(SuccessValueSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'ResponseInspectionJsonSuccessValues' }),
)

export type ResponseInspectionJsonSuccessValues = v.InferOutput<
  typeof ResponseInspectionJsonSuccessValuesSchema
>

export const ResponseInspectionJsonFailureValuesSchema = v.pipe(
  v.pipe(v.array(FailureValueSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'ResponseInspectionJsonFailureValues' }),
)

export type ResponseInspectionJsonFailureValues = v.InferOutput<
  typeof ResponseInspectionJsonFailureValuesSchema
>

export const ResponseInspectionJsonSchema = v.pipe(
  v.pipe(
    v.object({
      Identifier: v.intersect([
        FieldIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier for the value to match against in the JSON. The identifier must be an exact match, including case.</p> <p>JSON example: <code>"Identifier": [ "/login/success" ]</code> </p>',
          ),
        ),
      ]),
      SuccessValues: v.intersect([
        ResponseInspectionJsonSuccessValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Values for the specified identifier in the response JSON that indicate a successful login attempt. To be counted as a successful login, the value must be an exact match, including case. Each value must be unique among the success and failure values. </p> <p>JSON example: <code>"SuccessValues": [ "True", "Succeeded" ]</code> </p>',
          ),
        ),
      ]),
      FailureValues: v.intersect([
        ResponseInspectionJsonFailureValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Values for the specified identifier in the response JSON that indicate a failed login attempt. To be counted as a failed login, the value must be an exact match, including case. Each value must be unique among the success and failure values. </p> <p>JSON example: <code>"FailureValues": [ "False", "Failed" ]</code> </p>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Configures inspection of the response JSON. WAF can inspect the first 65,536 bytes (64 KB) of the response JSON. This is part of the <code>ResponseInspection</code> configuration for <code>AWSManagedRulesATPRuleSet</code>. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'ResponseInspectionJson' }),
)

export type ResponseInspectionJson = v.InferOutput<typeof ResponseInspectionJsonSchema>

export const ResponseInspectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StatusCode: v.intersect([
          ResponseInspectionStatusCodeSchema,
          v.pipe(v.any(), v.description('Configures inspection of the response status code. ')),
        ]),
        Header: v.intersect([
          ResponseInspectionHeaderSchema,
          v.pipe(v.any(), v.description('Configures inspection of the response header. ')),
        ]),
        BodyContains: v.intersect([
          ResponseInspectionBodyContainsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configures inspection of the response body. WAF can inspect the first 65,536 bytes (64 KB) of the response body. ',
            ),
          ),
        ]),
        Json: v.intersect([
          ResponseInspectionJsonSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configures inspection of the response JSON. WAF can inspect the first 65,536 bytes (64 KB) of the response JSON. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>The criteria for inspecting responses to login requests, used by the ATP rule group to track login failure rates. </p> <p>The ATP rule group evaluates the responses that your protected resources send back to client login attempts, keeping count of successful and failed attempts from each IP address and client session. Using this information, the rule group labels and mitigates requests from client sessions and IP addresses that submit too many failed login attempts in a short amount of time. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note> <p>This is part of the <code>AWSManagedRulesATPRuleSet</code> configuration in <code>ManagedRuleGroupConfig</code>.</p> <p>Enable login response inspection by configuring exactly one component of the response to inspect. You can't configure more than one. If you don't configure any of the response inspection options, response inspection is disabled. </p>",
    ),
  ),
  v.metadata({ ref: 'ResponseInspection' }),
)

export type ResponseInspection = v.InferOutput<typeof ResponseInspectionSchema>

export const AWSManagedRulesATPRuleSetSchema = v.pipe(
  v.pipe(
    v.object({
      LoginPath: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The path of the login endpoint for your application. For example, for the URL <code>https://example.com/web/login</code>, you would provide the path <code>/web/login</code>.</p> <p>The rule group inspects only HTTP <code>POST</code> requests to your specified login endpoint.</p>',
          ),
        ),
      ]),
      RequestInspection: v.optional(
        v.intersect([
          RequestInspectionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The criteria for inspecting login requests, used by the ATP rule group to validate credentials usage. ',
            ),
          ),
        ]),
      ),
      ResponseInspection: v.optional(
        v.intersect([
          ResponseInspectionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The criteria for inspecting responses to login requests, used by the ATP rule group to track login failure rates. </p> <p>The ATP rule group evaluates the responses that your protected resources send back to client login attempts, keeping count of successful and failed attempts from each IP address and client session. Using this information, the rule group labels and mitigates requests from client sessions and IP addresses that submit too many failed login attempts in a short amount of time. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Details for your use of the account takeover prevention managed rule group, <code>AWSManagedRulesATPRuleSet</code>. This configuration is used in <code>ManagedRuleGroupConfig</code>. ',
    ),
  ),
  v.metadata({ ref: 'AWSManagedRulesATPRuleSet' }),
)

export type AWSManagedRulesATPRuleSet = v.InferOutput<typeof AWSManagedRulesATPRuleSetSchema>

export const ManagedRuleGroupConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LoginPath: v.intersect([
          LoginPathStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<note> <p>Instead of this setting, provide your configuration under <code>AWSManagedRulesATPRuleSet</code>. </p> </note>Deprecated. Use AWSManagedRulesATPRuleSet LoginPath',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        PayloadType: v.intersect([
          PayloadTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<note> <p>Instead of this setting, provide your configuration under <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code>. </p> </note>Deprecated. Use AWSManagedRulesATPRuleSet RequestInspection PayloadType',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        UsernameField: v.intersect([
          UsernameFieldSchema,
          v.pipe(
            v.any(),
            v.description(
              '<note> <p>Instead of this setting, provide your configuration under <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code>. </p> </note>Deprecated. Use AWSManagedRulesATPRuleSet RequestInspection UsernameField',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        PasswordField: v.intersect([
          PasswordFieldSchema,
          v.pipe(
            v.any(),
            v.description(
              '<note> <p>Instead of this setting, provide your configuration under <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code>. </p> </note>Deprecated. Use AWSManagedRulesATPRuleSet RequestInspection PasswordField',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        AWSManagedRulesBotControlRuleSet: v.intersect([
          AWSManagedRulesBotControlRuleSetSchema,
          v.pipe(
            v.any(),
            v.description(
              'Additional configuration for using the Bot Control managed rule group. Use this to specify the inspection level that you want to use. For information about using the Bot Control managed rule group, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-managed-rule-groups-bot.html">WAF Bot Control rule group</a> and <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-bot-control.html">WAF Bot Control</a> in the <i>WAF Developer Guide</i>.',
            ),
          ),
        ]),
        AWSManagedRulesATPRuleSet: v.intersect([
          AWSManagedRulesATPRuleSetSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Additional configuration for using the account takeover prevention (ATP) managed rule group, <code>AWSManagedRulesATPRuleSet</code>. Use this to provide login request information to the rule group. For web ACLs that protect CloudFront distributions, use this to also provide the information about how your distribution responds to login requests. </p> <p>This configuration replaces the individual configuration fields in <code>ManagedRuleGroupConfig</code> and provides additional feature configuration. </p> <p>For information about using the ATP managed rule group, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-managed-rule-groups-atp.html">WAF Fraud Control account takeover prevention (ATP) rule group</a> and <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-atp.html">WAF Fraud Control account takeover prevention (ATP)</a> in the <i>WAF Developer Guide</i>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>",
    ),
  ),
  v.metadata({ ref: 'ManagedRuleGroupConfig' }),
)

export type ManagedRuleGroupConfig = v.InferOutput<typeof ManagedRuleGroupConfigSchema>

export const ManagedRuleGroupConfigsSchema = v.pipe(
  v.array(ManagedRuleGroupConfigSchema),
  v.metadata({ ref: 'ManagedRuleGroupConfigs' }),
)

export type ManagedRuleGroupConfigs = v.InferOutput<typeof ManagedRuleGroupConfigsSchema>

export const LabelMatchScopeSchema = v.pipe(
  v.picklist(['LABEL', 'NAMESPACE']),
  v.metadata({ ref: 'LabelMatchScope' }),
)

export type LabelMatchScope = v.InferOutput<typeof LabelMatchScopeSchema>

export const LabelMatchKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9A-Za-z_\-:]+$/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'LabelMatchKey' }),
)

export type LabelMatchKey = v.InferOutput<typeof LabelMatchKeySchema>

export const LabelMatchStatementSchema = v.pipe(
  v.pipe(
    v.object({
      Scope: v.intersect([
        LabelMatchScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify whether you want to match using the label name or just the namespace. ',
          ),
        ),
      ]),
      Key: v.intersect([
        LabelMatchKeySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The string to match against. The setting you provide for this depends on the match statement's <code>Scope</code> setting: </p> <ul> <li> <p>If the <code>Scope</code> indicates <code>LABEL</code>, then this specification must include the name and can include any number of preceding namespace specifications and prefix up to providing the fully qualified label name. </p> </li> <li> <p>If the <code>Scope</code> indicates <code>NAMESPACE</code>, then this specification can include any number of contiguous namespace strings, and can include the entire label namespace prefix from the rule group or web ACL where the label originates.</p> </li> </ul> <p>Labels are case sensitive and components of a label must be separated by colon, for example <code>NS1:NS2:name</code>.</p>",
          ),
        ),
      ]),
    }),
    v.description(
      '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
    ),
  ),
  v.metadata({ ref: 'LabelMatchStatement' }),
)

export type LabelMatchStatement = v.InferOutput<typeof LabelMatchStatementSchema>

export const RegexPatternStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'RegexPatternString' }),
)

export type RegexPatternString = v.InferOutput<typeof RegexPatternStringSchema>

export const RegexMatchStatementSchema = v.pipe(
  v.pipe(
    v.object({
      RegexString: v.intersect([
        RegexPatternStringSchema,
        v.pipe(v.any(), v.description('The string representing the regular expression.')),
      ]),
      FieldToMatch: v.intersect([
        FieldToMatchSchema,
        v.pipe(
          v.any(),
          v.description('The part of the web request that you want WAF to inspect. '),
        ),
      ]),
      TextTransformations: v.intersect([
        TextTransformationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
          ),
        ),
      ]),
    }),
    v.description(
      'A rule statement used to search web request components for a match against a single regular expression. ',
    ),
  ),
  v.metadata({ ref: 'RegexMatchStatement' }),
)

export type RegexMatchStatement = v.InferOutput<typeof RegexMatchStatementSchema>

type StatementType = {
  ByteMatchStatement?:
    | (v.InferOutput<typeof ByteMatchStatementSchema> & { [key: string]: unknown })
    | undefined
  SqliMatchStatement?:
    | (v.InferOutput<typeof SqliMatchStatementSchema> & { [key: string]: unknown })
    | undefined
  XssMatchStatement?:
    | (v.InferOutput<typeof XssMatchStatementSchema> & { [key: string]: unknown })
    | undefined
  SizeConstraintStatement?:
    | (v.InferOutput<typeof SizeConstraintStatementSchema> & { [key: string]: unknown })
    | undefined
  GeoMatchStatement?:
    | (v.InferOutput<typeof GeoMatchStatementSchema> & { [key: string]: unknown })
    | undefined
  RuleGroupReferenceStatement?:
    | (v.InferOutput<typeof RuleGroupReferenceStatementSchema> & { [key: string]: unknown })
    | undefined
  IPSetReferenceStatement?:
    | (v.InferOutput<typeof IPSetReferenceStatementSchema> & { [key: string]: unknown })
    | undefined
  RegexPatternSetReferenceStatement?:
    | (v.InferOutput<typeof RegexPatternSetReferenceStatementSchema> & { [key: string]: unknown })
    | undefined
  RateBasedStatement?:
    | (v.InferOutput<typeof RateBasedStatementSchema> & { [key: string]: unknown })
    | undefined
  AndStatement?: (v.InferOutput<typeof AndStatementSchema> & { [key: string]: unknown }) | undefined
  OrStatement?: (v.InferOutput<typeof OrStatementSchema> & { [key: string]: unknown }) | undefined
  NotStatement?: (v.InferOutput<typeof NotStatementSchema> & { [key: string]: unknown }) | undefined
  ManagedRuleGroupStatement?:
    | (v.InferOutput<typeof ManagedRuleGroupStatementSchema> & { [key: string]: unknown })
    | undefined
  LabelMatchStatement?:
    | (v.InferOutput<typeof LabelMatchStatementSchema> & { [key: string]: unknown })
    | undefined
  RegexMatchStatement?:
    | (v.InferOutput<typeof RegexMatchStatementSchema> & { [key: string]: unknown })
    | undefined
}

export const StatementSchema: v.GenericSchema<StatementType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ByteMatchStatement: v.intersect([
          ByteMatchStatementSchema,
          v.pipe(
            v.any(),
            v.description(
              'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
            ),
          ),
        ]),
        SqliMatchStatement: v.intersect([
          SqliMatchStatementSchema,
          v.pipe(
            v.any(),
            v.description(
              'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
            ),
          ),
        ]),
        XssMatchStatement: v.intersect([
          XssMatchStatementSchema,
          v.pipe(
            v.any(),
            v.description(
              'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
            ),
          ),
        ]),
        SizeConstraintStatement: v.intersect([
          SizeConstraintStatementSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
            ),
          ),
        ]),
        GeoMatchStatement: v.intersect([
          GeoMatchStatementSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
            ),
          ),
        ]),
        RuleGroupReferenceStatement: v.intersect([
          RuleGroupReferenceStatementSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
            ),
          ),
        ]),
        IPSetReferenceStatement: v.intersect([
          IPSetReferenceStatementSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
            ),
          ),
        ]),
        RegexPatternSetReferenceStatement: v.intersect([
          RegexPatternSetReferenceStatementSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
            ),
          ),
        ]),
        RateBasedStatement: v.intersect([
          v.lazy(() => RateBasedStatementSchema),
          v.pipe(
            v.any(),
            v.description(
              '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
            ),
          ),
        ]),
        AndStatement: v.intersect([
          v.lazy(() => AndStatementSchema),
          v.pipe(
            v.any(),
            v.description(
              'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
            ),
          ),
        ]),
        OrStatement: v.intersect([
          v.lazy(() => OrStatementSchema),
          v.pipe(
            v.any(),
            v.description(
              'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
            ),
          ),
        ]),
        NotStatement: v.intersect([
          v.lazy(() => NotStatementSchema),
          v.pipe(
            v.any(),
            v.description(
              'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
            ),
          ),
        ]),
        ManagedRuleGroupStatement: v.intersect([
          v.lazy(() => ManagedRuleGroupStatementSchema),
          v.pipe(
            v.any(),
            v.description(
              '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
            ),
          ),
        ]),
        LabelMatchStatement: v.intersect([
          LabelMatchStatementSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
            ),
          ),
        ]),
        RegexMatchStatement: v.intersect([
          RegexMatchStatementSchema,
          v.pipe(
            v.any(),
            v.description(
              'A rule statement used to search web request components for a match against a single regular expression. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The processing guidance for a <a>Rule</a>, used by WAF to determine whether a web request matches the rule. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'Statement' }),
)

export type Statement = v.InferOutput<typeof StatementSchema>

type RateBasedStatementType = {
  Limit: v.InferOutput<typeof RateLimitSchema> & { [key: string]: unknown }
  AggregateKeyType: v.InferOutput<typeof RateBasedStatementAggregateKeyTypeSchema> & {
    [key: string]: unknown
  }
  ScopeDownStatement?:
    | (v.InferOutput<typeof StatementSchema> & { [key: string]: unknown })
    | undefined
  ForwardedIPConfig?:
    | (v.InferOutput<typeof ForwardedIPConfigSchema> & { [key: string]: unknown })
    | undefined
}

export const RateBasedStatementSchema: v.GenericSchema<RateBasedStatementType> = v.pipe(
  v.pipe(
    v.object({
      Limit: v.intersect([
        RateLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The limit on requests per 5-minute period for a single originating IP address. If the statement includes a <code>ScopeDownStatement</code>, this limit is applied only to the requests that match the statement.',
          ),
        ),
      ]),
      AggregateKeyType: v.intersect([
        RateBasedStatementAggregateKeyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Setting that indicates how to aggregate the request counts. The options are the following:</p> <ul> <li> <p>IP - Aggregate the request counts on the IP address from the web request origin.</p> </li> <li> <p>FORWARDED_IP - Aggregate the request counts on the first IP address in an HTTP header. If you use this, configure the <code>ForwardedIPConfig</code>, to specify the header to use. </p> </li> </ul>',
          ),
        ),
      ]),
      ScopeDownStatement: v.optional(
        v.intersect([
          v.lazy(() => StatementSchema),
          v.pipe(
            v.any(),
            v.description(
              'An optional nested statement that narrows the scope of the web requests that are evaluated by the rate-based statement. Requests are only tracked by the rate-based statement if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
            ),
          ),
        ]),
      ),
      ForwardedIPConfig: v.optional(
        v.intersect([
          ForwardedIPConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This is required if <code>AggregateKeyType</code> is set to <code>FORWARDED_IP</code>.</p>",
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
    ),
  ),
  v.metadata({ ref: 'RateBasedStatement' }),
)

export type RateBasedStatement = v.InferOutput<typeof RateBasedStatementSchema>

type AndStatementType = {
  Statements: v.InferOutput<typeof StatementsSchema> & { [key: string]: unknown }
}

export const AndStatementSchema: v.GenericSchema<AndStatementType> = v.pipe(
  v.pipe(
    v.object({
      Statements: v.intersect([
        v.lazy(() => StatementsSchema),
        v.pipe(
          v.any(),
          v.description(
            'The statements to combine with AND logic. You can use any statements that can be nested. ',
          ),
        ),
      ]),
    }),
    v.description(
      'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
    ),
  ),
  v.metadata({ ref: 'AndStatement' }),
)

export type AndStatement = v.InferOutput<typeof AndStatementSchema>

type StatementsType = v.InferOutput<typeof StatementSchema>[]

export const StatementsSchema: v.GenericSchema<StatementsType> = v.pipe(
  v.array(v.lazy(() => StatementSchema)),
  v.metadata({ ref: 'Statements' }),
)

export type Statements = v.InferOutput<typeof StatementsSchema>

type OrStatementType = {
  Statements: v.InferOutput<typeof StatementsSchema> & { [key: string]: unknown }
}

export const OrStatementSchema: v.GenericSchema<OrStatementType> = v.pipe(
  v.pipe(
    v.object({
      Statements: v.intersect([
        v.lazy(() => StatementsSchema),
        v.pipe(
          v.any(),
          v.description(
            'The statements to combine with OR logic. You can use any statements that can be nested.',
          ),
        ),
      ]),
    }),
    v.description(
      'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
    ),
  ),
  v.metadata({ ref: 'OrStatement' }),
)

export type OrStatement = v.InferOutput<typeof OrStatementSchema>

type NotStatementType = {
  Statement: v.InferOutput<typeof StatementSchema> & { [key: string]: unknown }
}

export const NotStatementSchema: v.GenericSchema<NotStatementType> = v.pipe(
  v.pipe(
    v.object({
      Statement: v.intersect([
        v.lazy(() => StatementSchema),
        v.pipe(
          v.any(),
          v.description('The statement to negate. You can use any statement that can be nested.'),
        ),
      ]),
    }),
    v.description(
      'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
    ),
  ),
  v.metadata({ ref: 'NotStatement' }),
)

export type NotStatement = v.InferOutput<typeof NotStatementSchema>

type ManagedRuleGroupStatementType = {
  VendorName: v.InferOutput<typeof VendorNameSchema> & { [key: string]: unknown }
  Name: v.InferOutput<typeof EntityNameSchema> & { [key: string]: unknown }
  Version?: (v.InferOutput<typeof VersionKeyStringSchema> & { [key: string]: unknown }) | undefined
  ExcludedRules?:
    | (v.InferOutput<typeof ExcludedRulesSchema> & { [key: string]: unknown })
    | undefined
  ScopeDownStatement?:
    | (v.InferOutput<typeof StatementSchema> & { [key: string]: unknown })
    | undefined
  ManagedRuleGroupConfigs?:
    | (v.InferOutput<typeof ManagedRuleGroupConfigsSchema> & { [key: string]: unknown })
    | undefined
  RuleActionOverrides?:
    | (v.InferOutput<typeof RuleActionOverridesSchema> & { [key: string]: unknown })
    | undefined
}

export const ManagedRuleGroupStatementSchema: v.GenericSchema<ManagedRuleGroupStatementType> =
  v.pipe(
    v.pipe(
      v.object({
        VendorName: v.intersect([
          VendorNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
            ),
          ),
        ]),
        Name: v.intersect([
          EntityNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
            ),
          ),
        ]),
        Version: v.optional(
          v.intersect([
            VersionKeyStringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The version of the managed rule group to use. If you specify this, the version setting is fixed until you change it. If you don't specify this, WAF uses the vendor's default version, and then keeps the version at the vendor's default when the vendor updates the managed rule group settings. ",
              ),
            ),
          ]),
        ),
        ExcludedRules: v.optional(
          v.intersect([
            ExcludedRulesSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Rules in the referenced rule group whose actions are set to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
              ),
            ),
          ]),
        ),
        ScopeDownStatement: v.optional(
          v.intersect([
            v.lazy(() => StatementSchema),
            v.pipe(
              v.any(),
              v.description(
                'An optional nested statement that narrows the scope of the web requests that are evaluated by the managed rule group. Requests are only evaluated by the rule group if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
              ),
            ),
          ]),
        ),
        ManagedRuleGroupConfigs: v.optional(
          v.intersect([
            ManagedRuleGroupConfigsSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p>",
              ),
            ),
          ]),
        ),
        RuleActionOverrides: v.optional(
          v.intersect([
            RuleActionOverridesSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Action settings to use in the place of the rule actions that are configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
              ),
            ),
          ]),
        ),
      }),
      v.description(
        '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
      ),
    ),
    v.metadata({ ref: 'ManagedRuleGroupStatement' }),
  )

export type ManagedRuleGroupStatement = v.InferOutput<typeof ManagedRuleGroupStatementSchema>

export const NoneActionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      '<p>Specifies that WAF should do nothing. This is used for the <code>OverrideAction</code> setting on a <a>Rule</a> when the rule uses a rule group reference statement. </p> <p>This is used in the context of other settings, for example to specify values for <a>RuleAction</a> and web ACL <a>DefaultAction</a>. </p> <p>JSON specification: <code>"None": {}</code> </p>',
    ),
  ),
  v.metadata({ ref: 'NoneAction' }),
)

export type NoneAction = v.InferOutput<typeof NoneActionSchema>

export const OverrideActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Count: v.intersect([
          CountActionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Override the rule group evaluation result to count only. </p> <note> <p>This option is usually set to none. It does not affect how the rules in the rule group are evaluated. If you want the rules in the rule group to only count matches, do not use this and instead use the rule action override option, with <code>Count</code> action, in your rule group reference statement settings. </p> </note>',
            ),
          ),
        ]),
        None: v.intersect([
          NoneActionSchema,
          v.pipe(
            v.any(),
            v.description(
              "Don't override the rule group evaluation result. This is the most common setting.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The action to use in the place of the action that results from the rule group evaluation. Set the override action to none to leave the result of the rule group alone. Set it to count to override the result to count only. </p> <p>You can only use this for rule statements that reference a rule group, like <code>RuleGroupReferenceStatement</code> and <code>ManagedRuleGroupStatement</code>. </p> <note> <p>This option is usually set to none. It does not affect how the rules in the rule group are evaluated. If you want the rules in the rule group to only count matches, do not use this and instead use the rule action override option, with <code>Count</code> action, in your rule group reference statement settings. </p> </note>',
    ),
  ),
  v.metadata({ ref: 'OverrideAction' }),
)

export type OverrideAction = v.InferOutput<typeof OverrideActionSchema>

export const LabelNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9A-Za-z_\-:]+$/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'LabelName' }),
)

export type LabelName = v.InferOutput<typeof LabelNameSchema>

export const LabelSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([LabelNameSchema, v.pipe(v.any(), v.description('The label string. '))]),
    }),
    v.description(
      'A single label container. This is used as an element of a label array in multiple contexts, for example, in <code>RuleLabels</code> inside a <a>Rule</a> and in <code>Labels</code> inside a <a>SampledHTTPRequest</a>. ',
    ),
  ),
  v.metadata({ ref: 'Label' }),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const LabelsSchema = v.pipe(v.array(LabelSchema), v.metadata({ ref: 'Labels' }))

export type Labels = v.InferOutput<typeof LabelsSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const MetricNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w#:\.\-\/]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'MetricName' }),
)

export type MetricName = v.InferOutput<typeof MetricNameSchema>

export const VisibilityConfigSchema = v.pipe(
  v.pipe(
    v.object({
      SampledRequestsEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean indicating whether WAF should store a sampling of the web requests that match the rules. You can view the sampled requests through the WAF console. ',
          ),
        ),
      ]),
      CloudWatchMetricsEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean indicating whether the associated resource sends metrics to Amazon CloudWatch. For the list of available metrics, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/monitoring-cloudwatch.html#waf-metrics">WAF Metrics</a> in the <i>WAF Developer Guide</i>.',
          ),
        ),
      ]),
      MetricName: v.intersect([
        MetricNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "A name of the Amazon CloudWatch metric dimension. The name can contain only the characters: A-Z, a-z, 0-9, - (hyphen), and _ (underscore). The name can be from one to 128 characters long. It can't contain whitespace or metric names that are reserved for WAF, for example <code>All</code> and <code>Default_Action</code>. ",
          ),
        ),
      ]),
    }),
    v.description(
      'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
    ),
  ),
  v.metadata({ ref: 'VisibilityConfig' }),
)

export type VisibilityConfig = v.InferOutput<typeof VisibilityConfigSchema>

export const TimeWindowSecondSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(259200)),
  v.metadata({ ref: 'TimeWindowSecond' }),
)

export type TimeWindowSecond = v.InferOutput<typeof TimeWindowSecondSchema>

export const ImmunityTimePropertySchema = v.pipe(
  v.pipe(
    v.object({
      ImmunityTime: v.intersect([
        TimeWindowSecondSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of time, in seconds, that a <code>CAPTCHA</code> or challenge timestamp is considered valid by WAF. The default setting is 300. </p> <p>For the Challenge action, the minimum setting is 300. </p>',
          ),
        ),
      ]),
    }),
    v.description(
      'Used for CAPTCHA and challenge token settings. Determines how long a <code>CAPTCHA</code> or challenge timestamp remains valid after WAF updates it for a successful <code>CAPTCHA</code> or challenge response. ',
    ),
  ),
  v.metadata({ ref: 'ImmunityTimeProperty' }),
)

export type ImmunityTimeProperty = v.InferOutput<typeof ImmunityTimePropertySchema>

export const CaptchaConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ImmunityTimeProperty: v.intersect([
          ImmunityTimePropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines how long a <code>CAPTCHA</code> timestamp in the token remains valid after the client successfully solves a <code>CAPTCHA</code> puzzle. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifies how WAF should handle <code>CAPTCHA</code> evaluations. This is available at the web ACL level and in each rule. ',
    ),
  ),
  v.metadata({ ref: 'CaptchaConfig' }),
)

export type CaptchaConfig = v.InferOutput<typeof CaptchaConfigSchema>

export const ChallengeConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ImmunityTimeProperty: v.intersect([
          ImmunityTimePropertySchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines how long a challenge timestamp in the token remains valid after the client successfully responds to a challenge. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifies how WAF should handle <code>Challenge</code> evaluations. This is available at the web ACL level and in each rule. ',
    ),
  ),
  v.metadata({ ref: 'ChallengeConfig' }),
)

export type ChallengeConfig = v.InferOutput<typeof ChallengeConfigSchema>

export const RuleSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        EntityNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the rule. You can't change the name of a <code>Rule</code> after you create it. ",
          ),
        ),
      ]),
      Priority: v.intersect([
        RulePrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            "If you define more than one <code>Rule</code> in a <code>WebACL</code>, WAF evaluates each request against the <code>Rules</code> in order based on the value of <code>Priority</code>. WAF processes rules with lower priority first. The priorities don't need to be consecutive, but they must all be different.",
          ),
        ),
      ]),
      Statement: v.intersect([
        StatementSchema,
        v.pipe(
          v.any(),
          v.description(
            'The WAF processing statement for the rule, for example <a>ByteMatchStatement</a> or <a>SizeConstraintStatement</a>. ',
          ),
        ),
      ]),
      Action: v.optional(
        v.intersect([
          RuleActionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The action that WAF should take on a web request when it matches the rule statement. Settings at the web ACL level can override the rule action setting. </p> <p>This is used only for rules whose statements do not reference a rule group. Rule statements that reference a rule group include <code>RuleGroupReferenceStatement</code> and <code>ManagedRuleGroupStatement</code>. </p> <p>You must specify either this <code>Action</code> setting or the rule <code>OverrideAction</code> setting, but not both:</p> <ul> <li> <p>If the rule statement does not reference a rule group, use this rule action setting and not the rule override action setting. </p> </li> <li> <p>If the rule statement references a rule group, use the override action setting and not this action setting. </p> </li> </ul>',
            ),
          ),
        ]),
      ),
      OverrideAction: v.optional(
        v.intersect([
          OverrideActionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The action to use in the place of the action that results from the rule group evaluation. Set the override action to none to leave the result of the rule group alone. Set it to count to override the result to count only. </p> <p>You can only use this for rule statements that reference a rule group, like <code>RuleGroupReferenceStatement</code> and <code>ManagedRuleGroupStatement</code>. </p> <note> <p>This option is usually set to none. It does not affect how the rules in the rule group are evaluated. If you want the rules in the rule group to only count matches, do not use this and instead use the rule action override option, with <code>Count</code> action, in your rule group reference statement settings. </p> </note>',
            ),
          ),
        ]),
      ),
      RuleLabels: v.optional(
        v.intersect([
          LabelsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Labels to apply to web requests that match the rule match statement. WAF applies fully qualified labels to matching web requests. A fully qualified label is the concatenation of a label namespace and a rule label. The rule's rule group or web ACL defines the label namespace. </p> <p>Rules that run after this rule in the web ACL can match against these labels using a <code>LabelMatchStatement</code>.</p> <p>For each label, provide a case-sensitive string containing optional namespaces and a label name, according to the following guidelines:</p> <ul> <li> <p>Separate each component of the label with a colon. </p> </li> <li> <p>Each namespace or name can have up to 128 characters.</p> </li> <li> <p>You can specify up to 5 namespaces in a label.</p> </li> <li> <p>Don't use the following reserved words in your label specification: <code>aws</code>, <code>waf</code>, <code>managed</code>, <code>rulegroup</code>, <code>webacl</code>, <code>regexpatternset</code>, or <code>ipset</code>.</p> </li> </ul> <p>For example, <code>myLabelName</code> or <code>nameSpace1:nameSpace2:myLabelName</code>. </p>",
            ),
          ),
        ]),
      ),
      VisibilityConfig: v.intersect([
        VisibilityConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
          ),
        ),
      ]),
      CaptchaConfig: v.optional(
        v.intersect([
          CaptchaConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies how WAF should handle <code>CAPTCHA</code> evaluations. If you don't specify this, WAF uses the <code>CAPTCHA</code> configuration that's defined for the web ACL. ",
            ),
          ),
        ]),
      ),
      ChallengeConfig: v.optional(
        v.intersect([
          ChallengeConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies how WAF should handle <code>Challenge</code> evaluations. If you don't specify this, WAF uses the challenge configuration that's defined for the web ACL. ",
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'A single rule, which you can use in a <a>WebACL</a> or <a>RuleGroup</a> to identify web requests that you want to allow, block, or count. Each rule includes one top-level <a>Statement</a> that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
    ),
  ),
  v.metadata({ ref: 'Rule' }),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const RulesSchema = v.pipe(v.array(RuleSchema), v.metadata({ ref: 'Rules' }))

export type Rules = v.InferOutput<typeof RulesSchema>

export const CheckCapacityRequestSchema = v.pipe(
  v.object({
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    Rules: v.intersect([
      RulesSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of <a>Rule</a> that you're configuring to use in a rule group or web ACL. ",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CheckCapacityRequest' }),
)

export type CheckCapacityRequest = v.InferOutput<typeof CheckCapacityRequestSchema>

export const WAFLimitsExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WAFLimitsExceededException' }),
)

export type WAFLimitsExceededException = v.InferOutput<typeof WAFLimitsExceededExceptionSchema>

export const WAFInvalidResourceExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WAFInvalidResourceException' }),
)

export type WAFInvalidResourceException = v.InferOutput<typeof WAFInvalidResourceExceptionSchema>

export const WAFSubscriptionNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WAFSubscriptionNotFoundException' }),
)

export type WAFSubscriptionNotFoundException = v.InferOutput<
  typeof WAFSubscriptionNotFoundExceptionSchema
>

export const WAFExpiredManagedRuleGroupVersionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WAFExpiredManagedRuleGroupVersionException' }),
)

export type WAFExpiredManagedRuleGroupVersionException = v.InferOutput<
  typeof WAFExpiredManagedRuleGroupVersionExceptionSchema
>

export const APIKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'APIKey' }),
)

export type APIKey = v.InferOutput<typeof APIKeySchema>

export const CreateAPIKeyResponseSchema = v.pipe(
  v.partial(
    v.object({
      APIKey: v.intersect([
        APIKeySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The generated, encrypted API key. You can copy this for use in your JavaScript CAPTCHA integration. </p> <p>For information about how to use this in your CAPTCHA JavaScript integration, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateAPIKeyResponse' }),
)

export type CreateAPIKeyResponse = v.InferOutput<typeof CreateAPIKeyResponseSchema>

export const TokenDomainSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w\.\-\/]+$/), v.minCodePoints(1), v.maxCodePoints(253)),
  v.metadata({ ref: 'TokenDomain' }),
)

export type TokenDomain = v.InferOutput<typeof TokenDomainSchema>

export const APIKeyTokenDomainsSchema = v.pipe(
  v.pipe(v.array(TokenDomainSchema), v.minLength(1)),
  v.metadata({ ref: 'APIKeyTokenDomains' }),
)

export type APIKeyTokenDomains = v.InferOutput<typeof APIKeyTokenDomainsSchema>

export const CreateAPIKeyRequestSchema = v.pipe(
  v.object({
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    TokenDomains: v.intersect([
      APIKeyTokenDomainsSchema,
      v.pipe(
        v.any(),
        v.description('The client application domains that you want to use this API key for. '),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateAPIKeyRequest' }),
)

export type CreateAPIKeyRequest = v.InferOutput<typeof CreateAPIKeyRequestSchema>

export const EntityIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/),
    v.minCodePoints(1),
    v.maxCodePoints(36),
  ),
  v.metadata({ ref: 'EntityId' }),
)

export type EntityId = v.InferOutput<typeof EntityIdSchema>

export const EntityDescriptionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[\w+=:#@\/\-,\.][\w+=:#@\/\-,\.\s]+[\w+=:#@\/\-,\.]$/),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'EntityDescription' }),
)

export type EntityDescription = v.InferOutput<typeof EntityDescriptionSchema>

export const LockTokenSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/),
    v.minCodePoints(1),
    v.maxCodePoints(36),
  ),
  v.metadata({ ref: 'LockToken' }),
)

export type LockToken = v.InferOutput<typeof LockTokenSchema>

export const IPSetSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          EntityNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
            ),
          ),
        ]),
        Id: v.intersect([
          EntityIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
            ),
          ),
        ]),
        Description: v.intersect([
          EntityDescriptionSchema,
          v.pipe(
            v.any(),
            v.description('A description of the IP set that helps with identification. '),
          ),
        ]),
        LockToken: v.intersect([
          LockTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
            ),
          ),
        ]),
        ARN: v.intersect([
          ResourceArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the entity.')),
        ]),
      }),
    ),
    v.description(
      'High-level information about an <a>IPSet</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage an <code>IPSet</code>, and the ARN, that you provide to the <a>IPSetReferenceStatement</a> to use the address set in a <a>Rule</a>.',
    ),
  ),
  v.metadata({ ref: 'IPSetSummary' }),
)

export type IPSetSummary = v.InferOutput<typeof IPSetSummarySchema>

export const CreateIPSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      Summary: v.intersect([
        IPSetSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'High-level information about an <a>IPSet</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage an <code>IPSet</code>, and the ARN, that you provide to the <a>IPSetReferenceStatement</a> to use the address set in a <a>Rule</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateIPSetResponse' }),
)

export type CreateIPSetResponse = v.InferOutput<typeof CreateIPSetResponseSchema>

export const IPAddressVersionSchema = v.pipe(
  v.picklist(['IPV4', 'IPV6']),
  v.metadata({ ref: 'IPAddressVersion' }),
)

export type IPAddressVersion = v.InferOutput<typeof IPAddressVersionSchema>

export const IPAddressSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'IPAddress' }),
)

export type IPAddress = v.InferOutput<typeof IPAddressSchema>

export const IPAddressesSchema = v.pipe(
  v.array(IPAddressSchema),
  v.metadata({ ref: 'IPAddresses' }),
)

export type IPAddresses = v.InferOutput<typeof IPAddressesSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'Part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
          ),
        ),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'Part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>A tag associated with an Amazon Web Services resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing or other management. Typically, the tag key represents a category, such as "environment", and the tag value represents a specific value within that category, such as "test," "development," or "production". Or you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can tag the Amazon Web Services resources that you manage through WAF: web ACLs, rule groups, IP sets, and regex pattern sets. You can\'t manage or view tags through the WAF console. </p>',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(1)),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateIPSetRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
        ),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        EntityDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('A description of the IP set that helps with identification. '),
        ),
      ]),
    ),
    IPAddressVersion: v.intersect([
      IPAddressVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the IP addresses, either <code>IPV4</code> or <code>IPV6</code>. ',
        ),
      ),
    ]),
    Addresses: v.intersect([
      IPAddressesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Contains an array of strings that specifies zero or more IP addresses or blocks of IP addresses. All addresses must be specified using Classless Inter-Domain Routing (CIDR) notation. WAF supports all IPv4 and IPv6 CIDR ranges except for <code>/0</code>. </p> <p>Example address strings: </p> <ul> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p> <p>Example JSON <code>Addresses</code> specifications: </p> <ul> <li> <p>Empty array: <code>"Addresses": []</code> </p> </li> <li> <p>Array with one address: <code>"Addresses": ["192.0.2.44/32"]</code> </p> </li> <li> <p>Array with three addresses: <code>"Addresses": ["192.0.2.44/32", "192.0.2.0/24", "192.0.0.0/16"]</code> </p> </li> <li> <p>INVALID specification: <code>"Addresses": [""]</code> INVALID </p> </li> </ul>',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('An array of key:value pairs to associate with the resource.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateIPSetRequest' }),
)

export type CreateIPSetRequest = v.InferOutput<typeof CreateIPSetRequestSchema>

export const WAFDuplicateItemExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WAFDuplicateItemException' }),
)

export type WAFDuplicateItemException = v.InferOutput<typeof WAFDuplicateItemExceptionSchema>

export const WAFOptimisticLockExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WAFOptimisticLockException' }),
)

export type WAFOptimisticLockException = v.InferOutput<typeof WAFOptimisticLockExceptionSchema>

export const WAFTagOperationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WAFTagOperationException' }),
)

export type WAFTagOperationException = v.InferOutput<typeof WAFTagOperationExceptionSchema>

export const WAFTagOperationInternalErrorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WAFTagOperationInternalErrorException' }),
)

export type WAFTagOperationInternalErrorException = v.InferOutput<
  typeof WAFTagOperationInternalErrorExceptionSchema
>

export const RegexPatternSetSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          EntityNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the data type instance. You cannot change the name after you create the instance.',
            ),
          ),
        ]),
        Id: v.intersect([
          EntityIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
            ),
          ),
        ]),
        Description: v.intersect([
          EntityDescriptionSchema,
          v.pipe(
            v.any(),
            v.description('A description of the set that helps with identification. '),
          ),
        ]),
        LockToken: v.intersect([
          LockTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
            ),
          ),
        ]),
        ARN: v.intersect([
          ResourceArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the entity.')),
        ]),
      }),
    ),
    v.description(
      'High-level information about a <a>RegexPatternSet</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>RegexPatternSet</code>, and the ARN, that you provide to the <a>RegexPatternSetReferenceStatement</a> to use the pattern set in a <a>Rule</a>.',
    ),
  ),
  v.metadata({ ref: 'RegexPatternSetSummary' }),
)

export type RegexPatternSetSummary = v.InferOutput<typeof RegexPatternSetSummarySchema>

export const CreateRegexPatternSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      Summary: v.intersect([
        RegexPatternSetSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'High-level information about a <a>RegexPatternSet</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>RegexPatternSet</code>, and the ARN, that you provide to the <a>RegexPatternSetReferenceStatement</a> to use the pattern set in a <a>Rule</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateRegexPatternSetResponse' }),
)

export type CreateRegexPatternSetResponse = v.InferOutput<
  typeof CreateRegexPatternSetResponseSchema
>

export const RegexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RegexString: v.intersect([
          RegexPatternStringSchema,
          v.pipe(v.any(), v.description('The string representing the regular expression.')),
        ]),
      }),
    ),
    v.description('A single regular expression. This is used in a <a>RegexPatternSet</a>.'),
  ),
  v.metadata({ ref: 'Regex' }),
)

export type Regex = v.InferOutput<typeof RegexSchema>

export const RegularExpressionListSchema = v.pipe(
  v.array(RegexSchema),
  v.metadata({ ref: 'RegularExpressionList' }),
)

export type RegularExpressionList = v.InferOutput<typeof RegularExpressionListSchema>

export const CreateRegexPatternSetRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the set. You cannot change the name after you create the set.'),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        EntityDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the set that helps with identification. ')),
      ]),
    ),
    RegularExpressionList: v.intersect([
      RegularExpressionListSchema,
      v.pipe(v.any(), v.description('Array of regular expression strings. ')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('An array of key:value pairs to associate with the resource.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateRegexPatternSetRequest' }),
)

export type CreateRegexPatternSetRequest = v.InferOutput<typeof CreateRegexPatternSetRequestSchema>

export const RuleGroupSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          EntityNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the data type instance. You cannot change the name after you create the instance.',
            ),
          ),
        ]),
        Id: v.intersect([
          EntityIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A unique identifier for the rule group. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
            ),
          ),
        ]),
        Description: v.intersect([
          EntityDescriptionSchema,
          v.pipe(
            v.any(),
            v.description('A description of the rule group that helps with identification. '),
          ),
        ]),
        LockToken: v.intersect([
          LockTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
            ),
          ),
        ]),
        ARN: v.intersect([
          ResourceArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the entity.')),
        ]),
      }),
    ),
    v.description(
      'High-level information about a <a>RuleGroup</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>RuleGroup</code>, and the ARN, that you provide to the <a>RuleGroupReferenceStatement</a> to use the rule group in a <a>Rule</a>.',
    ),
  ),
  v.metadata({ ref: 'RuleGroupSummary' }),
)

export type RuleGroupSummary = v.InferOutput<typeof RuleGroupSummarySchema>

export const CreateRuleGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      Summary: v.intersect([
        RuleGroupSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'High-level information about a <a>RuleGroup</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>RuleGroup</code>, and the ARN, that you provide to the <a>RuleGroupReferenceStatement</a> to use the rule group in a <a>Rule</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateRuleGroupResponse' }),
)

export type CreateRuleGroupResponse = v.InferOutput<typeof CreateRuleGroupResponseSchema>

export const CapacityUnitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'CapacityUnit' }),
)

export type CapacityUnit = v.InferOutput<typeof CapacityUnitSchema>

export const ResponseContentTypeSchema = v.pipe(
  v.picklist(['TEXT_PLAIN', 'TEXT_HTML', 'APPLICATION_JSON']),
  v.metadata({ ref: 'ResponseContentType' }),
)

export type ResponseContentType = v.InferOutput<typeof ResponseContentTypeSchema>

export const ResponseContentSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(10240)),
  v.metadata({ ref: 'ResponseContent' }),
)

export type ResponseContent = v.InferOutput<typeof ResponseContentSchema>

export const CustomResponseBodySchema = v.pipe(
  v.pipe(
    v.object({
      ContentType: v.intersect([
        ResponseContentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of content in the payload that you are defining in the <code>Content</code> string.',
          ),
        ),
      ]),
      Content: v.intersect([
        ResponseContentSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The payload of the custom response. </p> <p>You can use JSON escape strings in JSON content. To do this, you must specify JSON content in the <code>ContentType</code> setting. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
          ),
        ),
      ]),
    }),
    v.description(
      'The response body to use in a custom response to a web request. This is referenced by key from <a>CustomResponse</a> <code>CustomResponseBodyKey</code>.',
    ),
  ),
  v.metadata({ ref: 'CustomResponseBody' }),
)

export type CustomResponseBody = v.InferOutput<typeof CustomResponseBodySchema>

export const CustomResponseBodiesSchema = v.pipe(
  v.record(v.string(), CustomResponseBodySchema),
  v.metadata({ ref: 'CustomResponseBodies' }),
)

export type CustomResponseBodies = v.InferOutput<typeof CustomResponseBodiesSchema>

export const CreateRuleGroupRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the rule group. You cannot change the name of a rule group after you create it.',
        ),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    Capacity: v.intersect([
      CapacityUnitSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The web ACL capacity units (WCUs) required for this rule group.</p> <p>When you create your own rule group, you define this, and you cannot change it after creation. When you add or modify the rules in a rule group, WAF enforces this limit. You can check the capacity for a set of rules using <a>CheckCapacity</a>.</p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        EntityDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('A description of the rule group that helps with identification. '),
        ),
      ]),
    ),
    Rules: v.optional(
      v.intersect([
        RulesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
          ),
        ),
      ]),
    ),
    VisibilityConfig: v.intersect([
      VisibilityConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('An array of key:value pairs to associate with the resource.'),
        ),
      ]),
    ),
    CustomResponseBodies: v.optional(
      v.intersect([
        CustomResponseBodiesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the rule group, and then use them in the rules that you define in the rule group. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateRuleGroupRequest' }),
)

export type CreateRuleGroupRequest = v.InferOutput<typeof CreateRuleGroupRequestSchema>

export const WebACLSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          EntityNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
            ),
          ),
        ]),
        Id: v.intersect([
          EntityIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique identifier for the web ACL. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
            ),
          ),
        ]),
        Description: v.intersect([
          EntityDescriptionSchema,
          v.pipe(
            v.any(),
            v.description('A description of the web ACL that helps with identification. '),
          ),
        ]),
        LockToken: v.intersect([
          LockTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
            ),
          ),
        ]),
        ARN: v.intersect([
          ResourceArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the entity.')),
        ]),
      }),
    ),
    v.description(
      'High-level information about a <a>WebACL</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>WebACL</code>, and the ARN, that you provide to operations like <a>AssociateWebACL</a>.',
    ),
  ),
  v.metadata({ ref: 'WebACLSummary' }),
)

export type WebACLSummary = v.InferOutput<typeof WebACLSummarySchema>

export const CreateWebACLResponseSchema = v.pipe(
  v.partial(
    v.object({
      Summary: v.intersect([
        WebACLSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'High-level information about a <a>WebACL</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>WebACL</code>, and the ARN, that you provide to operations like <a>AssociateWebACL</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateWebACLResponse' }),
)

export type CreateWebACLResponse = v.InferOutput<typeof CreateWebACLResponseSchema>

export const DefaultActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Block: v.intersect([
          BlockActionSchema,
          v.pipe(v.any(), v.description('Specifies that WAF should block requests by default. ')),
        ]),
        Allow: v.intersect([
          AllowActionSchema,
          v.pipe(v.any(), v.description('Specifies that WAF should allow requests by default.')),
        ]),
      }),
    ),
    v.description(
      "In a <a>WebACL</a>, this is the action that you want WAF to perform when a web request doesn't match any of the rules in the <code>WebACL</code>. The default action must be a terminating action.",
    ),
  ),
  v.metadata({ ref: 'DefaultAction' }),
)

export type DefaultAction = v.InferOutput<typeof DefaultActionSchema>

export const TokenDomainsSchema = v.pipe(
  v.array(TokenDomainSchema),
  v.metadata({ ref: 'TokenDomains' }),
)

export type TokenDomains = v.InferOutput<typeof TokenDomainsSchema>

export const SizeInspectionLimitSchema = v.pipe(
  v.picklist(['KB_16', 'KB_32', 'KB_48', 'KB_64']),
  v.metadata({ ref: 'SizeInspectionLimit' }),
)

export type SizeInspectionLimit = v.InferOutput<typeof SizeInspectionLimitSchema>

export const RequestBodyAssociatedResourceTypeConfigSchema = v.pipe(
  v.pipe(
    v.object({
      DefaultSizeInspectionLimit: v.intersect([
        SizeInspectionLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the maximum size of the web request body component that an associated CloudFront distribution should send to WAF for inspection. This applies to statements in the web ACL that inspect the body or JSON body. </p> <p>Default: <code>16 KB (16,384 kilobytes)</code> </p>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Customizes the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default size is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note> <p>This is used in the <code>AssociationConfig</code> of the web ACL. </p>',
    ),
  ),
  v.metadata({ ref: 'RequestBodyAssociatedResourceTypeConfig' }),
)

export type RequestBodyAssociatedResourceTypeConfig = v.InferOutput<
  typeof RequestBodyAssociatedResourceTypeConfigSchema
>

export const RequestBodySchema = v.pipe(
  v.record(v.string(), RequestBodyAssociatedResourceTypeConfigSchema),
  v.metadata({ ref: 'RequestBody' }),
)

export type RequestBody = v.InferOutput<typeof RequestBodySchema>

export const AssociationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RequestBody: v.intersect([
          RequestBodySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Customizes the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default size is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Specifies custom configurations for the associations between the web ACL and protected resources. </p> <p>Use this to customize the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'AssociationConfig' }),
)

export type AssociationConfig = v.InferOutput<typeof AssociationConfigSchema>

export const CreateWebACLRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
        ),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    DefaultAction: v.intersect([
      DefaultActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The action to perform if none of the <code>Rules</code> contained in the <code>WebACL</code> match. ',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        EntityDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('A description of the web ACL that helps with identification. '),
        ),
      ]),
    ),
    Rules: v.optional(
      v.intersect([
        RulesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
          ),
        ),
      ]),
    ),
    VisibilityConfig: v.intersect([
      VisibilityConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('An array of key:value pairs to associate with the resource.'),
        ),
      ]),
    ),
    CustomResponseBodies: v.optional(
      v.intersect([
        CustomResponseBodiesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the web ACL, and then use them in the rules and default actions that you define in the web ACL. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
          ),
        ),
      ]),
    ),
    CaptchaConfig: v.optional(
      v.intersect([
        CaptchaConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies how WAF should handle <code>CAPTCHA</code> evaluations for rules that don't have their own <code>CaptchaConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>CaptchaConfig</code>. ",
          ),
        ),
      ]),
    ),
    ChallengeConfig: v.optional(
      v.intersect([
        ChallengeConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies how WAF should handle challenge evaluations for rules that don't have their own <code>ChallengeConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>ChallengeConfig</code>. ",
          ),
        ),
      ]),
    ),
    TokenDomains: v.optional(
      v.intersect([
        TokenDomainsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the domains that WAF should accept in a web request token. This enables the use of tokens across multiple protected websites. When WAF provides a token, it uses the domain of the Amazon Web Services resource that the web ACL is protecting. If you don\'t specify a list of token domains, WAF accepts tokens only for the domain of the protected resource. With a token domain list, WAF accepts the resource\'s host domain plus all domains in the token domain list, including their prefixed subdomains.</p> <p>Example JSON: <code>"TokenDomains": { "mywebsite.com", "myotherwebsite.com" }</code> </p> <p>Public suffixes aren\'t allowed. For example, you can\'t use <code>usa.gov</code> or <code>co.uk</code> as token domains.</p>',
          ),
        ),
      ]),
    ),
    AssociationConfig: v.optional(
      v.intersect([
        AssociationConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies custom configurations for the associations between the web ACL and protected resources. </p> <p>Use this to customize the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateWebACLRequest' }),
)

export type CreateWebACLRequest = v.InferOutput<typeof CreateWebACLRequestSchema>

export const WAFConfigurationWarningExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WAFConfigurationWarningException' }),
)

export type WAFConfigurationWarningException = v.InferOutput<
  typeof WAFConfigurationWarningExceptionSchema
>

export const DeleteFirewallManagerRuleGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextWebACLLockToken: v.intersect([
        LockTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteFirewallManagerRuleGroupsResponse' }),
)

export type DeleteFirewallManagerRuleGroupsResponse = v.InferOutput<
  typeof DeleteFirewallManagerRuleGroupsResponseSchema
>

export const DeleteFirewallManagerRuleGroupsRequestSchema = v.pipe(
  v.object({
    WebACLArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the web ACL.')),
    ]),
    WebACLLockToken: v.intersect([
      LockTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteFirewallManagerRuleGroupsRequest' }),
)

export type DeleteFirewallManagerRuleGroupsRequest = v.InferOutput<
  typeof DeleteFirewallManagerRuleGroupsRequestSchema
>

export const DeleteIPSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteIPSetResponse' }),
)

export type DeleteIPSetResponse = v.InferOutput<typeof DeleteIPSetResponseSchema>

export const DeleteIPSetRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
        ),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    Id: v.intersect([
      EntityIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        ),
      ),
    ]),
    LockToken: v.intersect([
      LockTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteIPSetRequest' }),
)

export type DeleteIPSetRequest = v.InferOutput<typeof DeleteIPSetRequestSchema>

export const WAFAssociatedItemExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WAFAssociatedItemException' }),
)

export type WAFAssociatedItemException = v.InferOutput<typeof WAFAssociatedItemExceptionSchema>

export const DeleteLoggingConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteLoggingConfigurationResponse' }),
)

export type DeleteLoggingConfigurationResponse = v.InferOutput<
  typeof DeleteLoggingConfigurationResponseSchema
>

export const DeleteLoggingConfigurationRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the web ACL from which you want to delete the <a>LoggingConfiguration</a>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteLoggingConfigurationRequest' }),
)

export type DeleteLoggingConfigurationRequest = v.InferOutput<
  typeof DeleteLoggingConfigurationRequestSchema
>

export const DeletePermissionPolicyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeletePermissionPolicyResponse' }),
)

export type DeletePermissionPolicyResponse = v.InferOutput<
  typeof DeletePermissionPolicyResponseSchema
>

export const DeletePermissionPolicyRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the rule group from which you want to delete the policy.</p> <p>You must be the owner of the rule group to perform this operation.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeletePermissionPolicyRequest' }),
)

export type DeletePermissionPolicyRequest = v.InferOutput<
  typeof DeletePermissionPolicyRequestSchema
>

export const DeleteRegexPatternSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteRegexPatternSetResponse' }),
)

export type DeleteRegexPatternSetResponse = v.InferOutput<
  typeof DeleteRegexPatternSetResponseSchema
>

export const DeleteRegexPatternSetRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the set. You cannot change the name after you create the set.'),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    Id: v.intersect([
      EntityIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        ),
      ),
    ]),
    LockToken: v.intersect([
      LockTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteRegexPatternSetRequest' }),
)

export type DeleteRegexPatternSetRequest = v.InferOutput<typeof DeleteRegexPatternSetRequestSchema>

export const DeleteRuleGroupResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteRuleGroupResponse' }),
)

export type DeleteRuleGroupResponse = v.InferOutput<typeof DeleteRuleGroupResponseSchema>

export const DeleteRuleGroupRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the rule group. You cannot change the name of a rule group after you create it.',
        ),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    Id: v.intersect([
      EntityIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the rule group. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        ),
      ),
    ]),
    LockToken: v.intersect([
      LockTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteRuleGroupRequest' }),
)

export type DeleteRuleGroupRequest = v.InferOutput<typeof DeleteRuleGroupRequestSchema>

export const DeleteWebACLResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteWebACLResponse' }),
)

export type DeleteWebACLResponse = v.InferOutput<typeof DeleteWebACLResponseSchema>

export const DeleteWebACLRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
        ),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    Id: v.intersect([
      EntityIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the web ACL. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        ),
      ),
    ]),
    LockToken: v.intersect([
      LockTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteWebACLRequest' }),
)

export type DeleteWebACLRequest = v.InferOutput<typeof DeleteWebACLRequestSchema>

export const RuleSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          EntityNameSchema,
          v.pipe(v.any(), v.description('The name of the rule. ')),
        ]),
        Action: v.intersect([
          RuleActionSchema,
          v.pipe(
            v.any(),
            v.description(
              "The action that WAF should take on a web request when it matches a rule's statement. Settings at the web ACL level can override the rule action setting. ",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'High-level information about a <a>Rule</a>, returned by operations like <a>DescribeManagedRuleGroup</a>. This provides information like the ID, that you can use to retrieve and manage a <code>RuleGroup</code>, and the ARN, that you provide to the <a>RuleGroupReferenceStatement</a> to use the rule group in a <a>Rule</a>.',
    ),
  ),
  v.metadata({ ref: 'RuleSummary' }),
)

export type RuleSummary = v.InferOutput<typeof RuleSummarySchema>

export const RuleSummariesSchema = v.pipe(
  v.array(RuleSummarySchema),
  v.metadata({ ref: 'RuleSummaries' }),
)

export type RuleSummaries = v.InferOutput<typeof RuleSummariesSchema>

export const LabelSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          LabelNameSchema,
          v.pipe(v.any(), v.description('An individual label specification.')),
        ]),
      }),
    ),
    v.description(
      '<p>List of labels used by one or more of the rules of a <a>RuleGroup</a>. This summary object is used for the following rule group lists: </p> <ul> <li> <p> <code>AvailableLabels</code> - Labels that rules add to matching requests. These labels are defined in the <code>RuleLabels</code> for a <a>Rule</a>. </p> </li> <li> <p> <code>ConsumedLabels</code> - Labels that rules match against. These labels are defined in a <code>LabelMatchStatement</code> specification, in the <a>Statement</a> definition of a rule. </p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'LabelSummary' }),
)

export type LabelSummary = v.InferOutput<typeof LabelSummarySchema>

export const LabelSummariesSchema = v.pipe(
  v.array(LabelSummarySchema),
  v.metadata({ ref: 'LabelSummaries' }),
)

export type LabelSummaries = v.InferOutput<typeof LabelSummariesSchema>

export const DescribeManagedRuleGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      VersionName: v.intersect([
        VersionKeyStringSchema,
        v.pipe(v.any(), v.description("The managed rule group's version. ")),
      ]),
      SnsTopicArn: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon resource name (ARN) of the Amazon Simple Notification Service SNS topic that\'s used to record changes to the managed rule group. You can subscribe to the SNS topic to receive notifications when the managed rule group is modified, such as for new versions and for version expiration. For more information, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/welcome.html">Amazon Simple Notification Service Developer Guide</a>.',
          ),
        ),
      ]),
      Capacity: v.intersect([
        CapacityUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The web ACL capacity units (WCUs) required for this rule group.</p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
          ),
        ),
      ]),
      Rules: v.intersect([RuleSummariesSchema, v.pipe(v.any(), v.description('<p/>'))]),
      LabelNamespace: v.intersect([
        LabelNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The label namespace prefix for this rule group. All labels added by rules in this rule group have this prefix. </p> <ul> <li> <p>The syntax for the label namespace prefix for a managed rule group is the following: </p> <p> <code>awswaf:managed:&lt;vendor&gt;:&lt;rule group name&gt;</code>:</p> </li> <li> <p>When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon: </p> <p> <code>&lt;label namespace&gt;:&lt;label from rule&gt;</code> </p> </li> </ul>',
          ),
        ),
      ]),
      AvailableLabels: v.intersect([
        LabelSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The labels that one or more rules in this rule group add to matching web requests. These labels are defined in the <code>RuleLabels</code> for a <a>Rule</a>.',
          ),
        ),
      ]),
      ConsumedLabels: v.intersect([
        LabelSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The labels that one or more rules in this rule group match against in label match statements. These labels are defined in a <code>LabelMatchStatement</code> specification, in the <a>Statement</a> definition of a rule. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeManagedRuleGroupResponse' }),
)

export type DescribeManagedRuleGroupResponse = v.InferOutput<
  typeof DescribeManagedRuleGroupResponseSchema
>

export const DescribeManagedRuleGroupRequestSchema = v.pipe(
  v.object({
    VendorName: v.intersect([
      VendorNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
        ),
      ),
    ]),
    Name: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
        ),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    VersionName: v.optional(
      v.intersect([
        VersionKeyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The version of the rule group. You can only use a version that is not scheduled for expiration. If you don't provide this, WAF uses the vendor's default version. ",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeManagedRuleGroupRequest' }),
)

export type DescribeManagedRuleGroupRequest = v.InferOutput<
  typeof DescribeManagedRuleGroupRequestSchema
>

export const DisassociateWebACLResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateWebACLResponse' }),
)

export type DisassociateWebACLResponse = v.InferOutput<typeof DisassociateWebACLResponseSchema>

export const DisassociateWebACLRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the resource to disassociate from the web ACL. </p> <p>The ARN must be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:<i>partition</i>:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Amazon API Gateway REST API: <code>arn:<i>partition</i>:apigateway:<i>region</i>::/restapis/<i>api-id</i>/stages/<i>stage-name</i> </code> </p> </li> <li> <p>For an AppSync GraphQL API: <code>arn:<i>partition</i>:appsync:<i>region</i>:<i>account-id</i>:apis/<i>GraphQLApiId</i> </code> </p> </li> <li> <p>For an Amazon Cognito user pool: <code>arn:<i>partition</i>:cognito-idp:<i>region</i>:<i>account-id</i>:userpool/<i>user-pool-id</i> </code> </p> </li> <li> <p>For an App Runner service: <code>arn:<i>partition</i>:apprunner:<i>region</i>:<i>account-id</i>:service/<i>apprunner-service-name</i>/<i>apprunner-service-id</i> </code> </p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DisassociateWebACLRequest' }),
)

export type DisassociateWebACLRequest = v.InferOutput<typeof DisassociateWebACLRequestSchema>

export const DownloadUrlSchema = v.pipe(v.string(), v.metadata({ ref: 'DownloadUrl' }))

export type DownloadUrl = v.InferOutput<typeof DownloadUrlSchema>

export const GenerateMobileSdkReleaseUrlResponseSchema = v.pipe(
  v.partial(
    v.object({
      Url: v.intersect([
        DownloadUrlSchema,
        v.pipe(v.any(), v.description('The presigned download URL for the specified SDK release.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GenerateMobileSdkReleaseUrlResponse' }),
)

export type GenerateMobileSdkReleaseUrlResponse = v.InferOutput<
  typeof GenerateMobileSdkReleaseUrlResponseSchema
>

export const PlatformSchema = v.pipe(
  v.picklist(['IOS', 'ANDROID']),
  v.metadata({ ref: 'Platform' }),
)

export type Platform = v.InferOutput<typeof PlatformSchema>

export const GenerateMobileSdkReleaseUrlRequestSchema = v.pipe(
  v.object({
    Platform: v.intersect([PlatformSchema, v.pipe(v.any(), v.description('The device platform.'))]),
    ReleaseVersion: v.intersect([
      VersionKeyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The release version. For the latest available version, specify <code>LATEST</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GenerateMobileSdkReleaseUrlRequest' }),
)

export type GenerateMobileSdkReleaseUrlRequest = v.InferOutput<
  typeof GenerateMobileSdkReleaseUrlRequestSchema
>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const GetDecryptedAPIKeyResponseSchema = v.pipe(
  v.partial(
    v.object({
      TokenDomains: v.intersect([
        TokenDomainsSchema,
        v.pipe(v.any(), v.description('The token domains that are defined in this API key. ')),
      ]),
      CreationTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the key was created. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDecryptedAPIKeyResponse' }),
)

export type GetDecryptedAPIKeyResponse = v.InferOutput<typeof GetDecryptedAPIKeyResponseSchema>

export const GetDecryptedAPIKeyRequestSchema = v.pipe(
  v.object({
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    APIKey: v.intersect([APIKeySchema, v.pipe(v.any(), v.description('The encrypted API key. '))]),
  }),
  v.metadata({ ref: 'GetDecryptedAPIKeyRequest' }),
)

export type GetDecryptedAPIKeyRequest = v.InferOutput<typeof GetDecryptedAPIKeyRequestSchema>

export const IPSetSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        EntityNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
          ),
        ),
      ]),
      Id: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
          ),
        ),
      ]),
      ARN: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the entity.')),
      ]),
      Description: v.optional(
        v.intersect([
          EntityDescriptionSchema,
          v.pipe(
            v.any(),
            v.description('A description of the IP set that helps with identification. '),
          ),
        ]),
      ),
      IPAddressVersion: v.intersect([
        IPAddressVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the IP addresses, either <code>IPV4</code> or <code>IPV6</code>. ',
          ),
        ),
      ]),
      Addresses: v.intersect([
        IPAddressesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Contains an array of strings that specifies zero or more IP addresses or blocks of IP addresses. All addresses must be specified using Classless Inter-Domain Routing (CIDR) notation. WAF supports all IPv4 and IPv6 CIDR ranges except for <code>/0</code>. </p> <p>Example address strings: </p> <ul> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p> <p>Example JSON <code>Addresses</code> specifications: </p> <ul> <li> <p>Empty array: <code>"Addresses": []</code> </p> </li> <li> <p>Array with one address: <code>"Addresses": ["192.0.2.44/32"]</code> </p> </li> <li> <p>Array with three addresses: <code>"Addresses": ["192.0.2.44/32", "192.0.2.0/24", "192.0.0.0/16"]</code> </p> </li> <li> <p>INVALID specification: <code>"Addresses": [""]</code> INVALID </p> </li> </ul>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Contains zero or more IP addresses or blocks of IP addresses specified in Classless Inter-Domain Routing (CIDR) notation. WAF supports all IPv4 and IPv6 CIDR ranges except for /0. For information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>. </p> <p>WAF assigns an ARN to each <code>IPSet</code> that you create. To use an IP set in a rule, you provide the ARN to the <a>Rule</a> statement <a>IPSetReferenceStatement</a>. </p>',
    ),
  ),
  v.metadata({ ref: 'IPSet' }),
)

export type IPSet = v.InferOutput<typeof IPSetSchema>

export const GetIPSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      IPSet: v.intersect([IPSetSchema, v.pipe(v.any(), v.description('<p/>'))]),
      LockToken: v.intersect([
        LockTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetIPSetResponse' }),
)

export type GetIPSetResponse = v.InferOutput<typeof GetIPSetResponseSchema>

export const GetIPSetRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
        ),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    Id: v.intersect([
      EntityIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetIPSetRequest' }),
)

export type GetIPSetRequest = v.InferOutput<typeof GetIPSetRequestSchema>

export const LogDestinationConfigsSchema = v.pipe(
  v.pipe(v.array(ResourceArnSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'LogDestinationConfigs' }),
)

export type LogDestinationConfigs = v.InferOutput<typeof LogDestinationConfigsSchema>

export const RedactedFieldsSchema = v.pipe(
  v.pipe(v.array(FieldToMatchSchema), v.maxLength(100)),
  v.metadata({ ref: 'RedactedFields' }),
)

export type RedactedFields = v.InferOutput<typeof RedactedFieldsSchema>

export const FilterBehaviorSchema = v.pipe(
  v.picklist(['KEEP', 'DROP']),
  v.metadata({ ref: 'FilterBehavior' }),
)

export type FilterBehavior = v.InferOutput<typeof FilterBehaviorSchema>

export const FilterRequirementSchema = v.pipe(
  v.picklist(['MEETS_ALL', 'MEETS_ANY']),
  v.metadata({ ref: 'FilterRequirement' }),
)

export type FilterRequirement = v.InferOutput<typeof FilterRequirementSchema>

export const ActionValueSchema = v.pipe(
  v.picklist(['ALLOW', 'BLOCK', 'COUNT', 'CAPTCHA', 'CHALLENGE', 'EXCLUDED_AS_COUNT']),
  v.metadata({ ref: 'ActionValue' }),
)

export type ActionValue = v.InferOutput<typeof ActionValueSchema>

export const ActionConditionSchema = v.pipe(
  v.pipe(
    v.object({
      Action: v.intersect([
        ActionValueSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The action setting that a log record must contain in order to meet the condition. This is the action that WAF applied to the web request. </p> <p>For rule groups, this is either the configured rule action setting, or if you've applied a rule action override to the rule, it's the override action. The value <code>EXCLUDED_AS_COUNT</code> matches on excluded rules and also on rules that have a rule action override of Count. </p>",
          ),
        ),
      ]),
    }),
    v.description('A single action condition for a <a>Condition</a> in a logging filter.'),
  ),
  v.metadata({ ref: 'ActionCondition' }),
)

export type ActionCondition = v.InferOutput<typeof ActionConditionSchema>

export const LabelNameConditionSchema = v.pipe(
  v.pipe(
    v.object({
      LabelName: v.intersect([
        LabelNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The label name that a log record must contain in order to meet the condition. This must be a fully qualified label name. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. ',
          ),
        ),
      ]),
    }),
    v.description('A single label name condition for a <a>Condition</a> in a logging filter.'),
  ),
  v.metadata({ ref: 'LabelNameCondition' }),
)

export type LabelNameCondition = v.InferOutput<typeof LabelNameConditionSchema>

export const ConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ActionCondition: v.intersect([
          ActionConditionSchema,
          v.pipe(
            v.any(),
            v.description(
              'A single action condition. This is the action setting that a log record must contain in order to meet the condition.',
            ),
          ),
        ]),
        LabelNameCondition: v.intersect([
          LabelNameConditionSchema,
          v.pipe(
            v.any(),
            v.description(
              'A single label name condition. This is the fully qualified label name that a log record must contain in order to meet the condition. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('A single match condition for a <a>Filter</a>.'),
  ),
  v.metadata({ ref: 'Condition' }),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const ConditionsSchema = v.pipe(
  v.pipe(v.array(ConditionSchema), v.minLength(1)),
  v.metadata({ ref: 'Conditions' }),
)

export type Conditions = v.InferOutput<typeof ConditionsSchema>

export const FilterSchema = v.pipe(
  v.pipe(
    v.object({
      Behavior: v.intersect([
        FilterBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            "How to handle logs that satisfy the filter's conditions and requirement. ",
          ),
        ),
      ]),
      Requirement: v.intersect([
        FilterRequirementSchema,
        v.pipe(
          v.any(),
          v.description(
            'Logic to apply to the filtering conditions. You can specify that, in order to satisfy the filter, a log must match all conditions or must match at least one condition.',
          ),
        ),
      ]),
      Conditions: v.intersect([
        ConditionsSchema,
        v.pipe(v.any(), v.description('Match conditions for the filter.')),
      ]),
    }),
    v.description('A single logging filter, used in <a>LoggingFilter</a>. '),
  ),
  v.metadata({ ref: 'Filter' }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FiltersSchema = v.pipe(
  v.pipe(v.array(FilterSchema), v.minLength(1)),
  v.metadata({ ref: 'Filters' }),
)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const LoggingFilterSchema = v.pipe(
  v.pipe(
    v.object({
      Filters: v.intersect([
        FiltersSchema,
        v.pipe(v.any(), v.description('The filters that you want to apply to the logs. ')),
      ]),
      DefaultBehavior: v.intersect([
        FilterBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            "Default handling for logs that don't match any of the specified filtering conditions. ",
          ),
        ),
      ]),
    }),
    v.description(
      "<p>Filtering that specifies which web requests are kept in the logs and which are dropped, defined for a web ACL's <a>LoggingConfiguration</a>. </p> <p>You can filter on the rule action and on the web request labels that were applied by matching rules during web ACL evaluation. </p>",
    ),
  ),
  v.metadata({ ref: 'LoggingFilter' }),
)

export type LoggingFilter = v.InferOutput<typeof LoggingFilterSchema>

export const LoggingConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the web ACL that you want to associate with <code>LogDestinationConfigs</code>.',
          ),
        ),
      ]),
      LogDestinationConfigs: v.intersect([
        LogDestinationConfigsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The logging destination configuration that you want to associate with the web ACL.</p> <note> <p>You can associate one logging destination to a web ACL.</p> </note>',
          ),
        ),
      ]),
      RedactedFields: v.optional(
        v.intersect([
          RedactedFieldsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The parts of the request that you want to keep out of the logs. For example, if you redact the <code>SingleHeader</code> field, the <code>HEADER</code> field in the logs will be <code>REDACTED</code>. </p> <note> <p>You can specify only the following fields for redaction: <code>UriPath</code>, <code>QueryString</code>, <code>SingleHeader</code>, <code>Method</code>, and <code>JsonBody</code>.</p> </note>',
            ),
          ),
        ]),
      ),
      ManagedByFirewallManager: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the logging configuration was created by Firewall Manager, as part of an WAF policy configuration. If true, only Firewall Manager can modify or delete the configuration. ',
            ),
          ),
        ]),
      ),
      LoggingFilter: v.optional(
        v.intersect([
          LoggingFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filtering that specifies which web requests are kept in the logs and which are dropped. You can filter on the rule action and on the web request labels that were applied by matching rules during web ACL evaluation. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Defines an association between logging destinations and a web ACL resource, for logging from WAF. As part of the association, you can specify parts of the standard logging fields to keep out of the logs and you can specify filters so that you log only a subset of the logging records. </p> <note> <p>You can define one logging destination per web ACL.</p> </note> <p>You can access information about the traffic that WAF inspects using the following steps:</p> <ol> <li> <p>Create your logging destination. You can use an Amazon CloudWatch Logs log group, an Amazon Simple Storage Service (Amazon S3) bucket, or an Amazon Kinesis Data Firehose. </p> <p>The name that you give the destination must start with <code>aws-waf-logs-</code>. Depending on the type of destination, you might need to configure additional settings or permissions. </p> <p>For configuration requirements and pricing information for each destination type, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/logging.html">Logging web ACL traffic</a> in the <i>WAF Developer Guide</i>.</p> </li> <li> <p>Associate your logging destination to your web ACL using a <code>PutLoggingConfiguration</code> request.</p> </li> </ol> <p>When you successfully enable logging using a <code>PutLoggingConfiguration</code> request, WAF creates an additional role or policy that is required to write logs to the logging destination. For an Amazon CloudWatch Logs log group, WAF creates a resource policy on the log group. For an Amazon S3 bucket, WAF creates a bucket policy. For an Amazon Kinesis Data Firehose, WAF creates a service-linked role.</p> <p>For additional information about web ACL logging, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/logging.html">Logging web ACL traffic information</a> in the <i>WAF Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'LoggingConfiguration' }),
)

export type LoggingConfiguration = v.InferOutput<typeof LoggingConfigurationSchema>

export const GetLoggingConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      LoggingConfiguration: v.intersect([
        LoggingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The <a>LoggingConfiguration</a> for the specified web ACL.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetLoggingConfigurationResponse' }),
)

export type GetLoggingConfigurationResponse = v.InferOutput<
  typeof GetLoggingConfigurationResponseSchema
>

export const GetLoggingConfigurationRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the web ACL for which you want to get the <a>LoggingConfiguration</a>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetLoggingConfigurationRequest' }),
)

export type GetLoggingConfigurationRequest = v.InferOutput<
  typeof GetLoggingConfigurationRequestSchema
>

export const TimeWindowDaySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'TimeWindowDay' }),
)

export type TimeWindowDay = v.InferOutput<typeof TimeWindowDaySchema>

export const ManagedRuleSetVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AssociatedRuleGroupArn: v.intersect([
          ResourceArnSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Amazon Resource Name (ARN) of the vendor rule group that's used to define the published version of your managed rule group. ",
            ),
          ),
        ]),
        Capacity: v.intersect([
          CapacityUnitSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The web ACL capacity units (WCUs) required for this rule group.</p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
            ),
          ),
        ]),
        ForecastedLifetime: v.intersect([
          TimeWindowDaySchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of time you expect this version of your managed rule group to last, in days. ',
            ),
          ),
        ]),
        PublishTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The time that you first published this version. </p> <p>Times are in Coordinated Universal Time (UTC) format. UTC format includes the special designator, Z. For example, "2016-09-27T14:50Z". </p>',
            ),
          ),
        ]),
        LastUpdateTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The last time that you updated this version. </p> <p>Times are in Coordinated Universal Time (UTC) format. UTC format includes the special designator, Z. For example, "2016-09-27T14:50Z". </p>',
            ),
          ),
        ]),
        ExpiryTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The time that this version is set to expire.</p> <p>Times are in Coordinated Universal Time (UTC) format. UTC format includes the special designator, Z. For example, "2016-09-27T14:50Z". </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Information for a single version of a managed rule set. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'ManagedRuleSetVersion' }),
)

export type ManagedRuleSetVersion = v.InferOutput<typeof ManagedRuleSetVersionSchema>

export const PublishedVersionsSchema = v.pipe(
  v.record(v.string(), ManagedRuleSetVersionSchema),
  v.metadata({ ref: 'PublishedVersions' }),
)

export type PublishedVersions = v.InferOutput<typeof PublishedVersionsSchema>

export const ManagedRuleSetSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        EntityNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the managed rule set. You use this, along with the rule set ID, to identify the rule set.</p> <p>This name is assigned to the corresponding managed rule group, which your customers can access and use. </p>',
          ),
        ),
      ]),
      Id: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the managed rule set. The ID is returned in the responses to commands like <code>list</code>. You provide it to operations like <code>get</code> and <code>update</code>.',
          ),
        ),
      ]),
      ARN: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the entity.')),
      ]),
      Description: v.optional(
        v.intersect([
          EntityDescriptionSchema,
          v.pipe(
            v.any(),
            v.description('A description of the set that helps with identification. '),
          ),
        ]),
      ),
      PublishedVersions: v.optional(
        v.intersect([
          PublishedVersionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The versions of this managed rule set that are available for use by customers. ',
            ),
          ),
        ]),
      ),
      RecommendedVersion: v.optional(
        v.intersect([
          VersionKeyStringSchema,
          v.pipe(v.any(), v.description('The version that you would like your customers to use.')),
        ]),
      ),
      LabelNamespace: v.optional(
        v.intersect([
          LabelNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The label namespace prefix for the managed rule groups that are offered to customers from this managed rule set. All labels that are added by rules in the managed rule group have this prefix. </p> <ul> <li> <p>The syntax for the label namespace prefix for a managed rule group is the following: </p> <p> <code>awswaf:managed:&lt;vendor&gt;:&lt;rule group name&gt;</code>:</p> </li> <li> <p>When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon: </p> <p> <code>&lt;label namespace&gt;:&lt;label from rule&gt;</code> </p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>A set of rules that is managed by Amazon Web Services and Amazon Web Services Marketplace sellers to provide versioned managed rule groups for customers of WAF.</p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'ManagedRuleSet' }),
)

export type ManagedRuleSet = v.InferOutput<typeof ManagedRuleSetSchema>

export const GetManagedRuleSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      ManagedRuleSet: v.intersect([
        ManagedRuleSetSchema,
        v.pipe(v.any(), v.description('The managed rule set that you requested. ')),
      ]),
      LockToken: v.intersect([
        LockTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetManagedRuleSetResponse' }),
)

export type GetManagedRuleSetResponse = v.InferOutput<typeof GetManagedRuleSetResponseSchema>

export const GetManagedRuleSetRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the managed rule set. You use this, along with the rule set ID, to identify the rule set.</p> <p>This name is assigned to the corresponding managed rule group, which your customers can access and use. </p>',
        ),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    Id: v.intersect([
      EntityIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the managed rule set. The ID is returned in the responses to commands like <code>list</code>. You provide it to operations like <code>get</code> and <code>update</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetManagedRuleSetRequest' }),
)

export type GetManagedRuleSetRequest = v.InferOutput<typeof GetManagedRuleSetRequestSchema>

export const ReleaseNotesSchema = v.pipe(v.string(), v.metadata({ ref: 'ReleaseNotes' }))

export type ReleaseNotes = v.InferOutput<typeof ReleaseNotesSchema>

export const MobileSdkReleaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReleaseVersion: v.intersect([
          VersionKeyStringSchema,
          v.pipe(v.any(), v.description('The release version. ')),
        ]),
        Timestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The timestamp of the release. ')),
        ]),
        ReleaseNotes: v.intersect([
          ReleaseNotesSchema,
          v.pipe(v.any(), v.description('Notes describing the release.')),
        ]),
        Tags: v.intersect([
          TagListSchema,
          v.pipe(v.any(), v.description('Tags that are associated with the release. ')),
        ]),
      }),
    ),
    v.description(
      '<p>Information for a release of the mobile SDK, including release notes and tags.</p> <p>The mobile SDK is not generally available. Customers who have access to the mobile SDK can use it to establish and manage WAF tokens for use in HTTP(S) requests from a mobile device to WAF. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'MobileSdkRelease' }),
)

export type MobileSdkRelease = v.InferOutput<typeof MobileSdkReleaseSchema>

export const GetMobileSdkReleaseResponseSchema = v.pipe(
  v.partial(
    v.object({
      MobileSdkRelease: v.intersect([
        MobileSdkReleaseSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information for a specified SDK release, including release notes and tags.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetMobileSdkReleaseResponse' }),
)

export type GetMobileSdkReleaseResponse = v.InferOutput<typeof GetMobileSdkReleaseResponseSchema>

export const GetMobileSdkReleaseRequestSchema = v.pipe(
  v.object({
    Platform: v.intersect([PlatformSchema, v.pipe(v.any(), v.description('The device platform.'))]),
    ReleaseVersion: v.intersect([
      VersionKeyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The release version. For the latest available version, specify <code>LATEST</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetMobileSdkReleaseRequest' }),
)

export type GetMobileSdkReleaseRequest = v.InferOutput<typeof GetMobileSdkReleaseRequestSchema>

export const PolicyStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(395000)),
  v.metadata({ ref: 'PolicyString' }),
)

export type PolicyString = v.InferOutput<typeof PolicyStringSchema>

export const GetPermissionPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      Policy: v.intersect([
        PolicyStringSchema,
        v.pipe(
          v.any(),
          v.description('The IAM policy that is attached to the specified rule group.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetPermissionPolicyResponse' }),
)

export type GetPermissionPolicyResponse = v.InferOutput<typeof GetPermissionPolicyResponseSchema>

export const GetPermissionPolicyRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the rule group for which you want to get the policy.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetPermissionPolicyRequest' }),
)

export type GetPermissionPolicyRequest = v.InferOutput<typeof GetPermissionPolicyRequestSchema>

export const RateBasedStatementManagedKeysIPSetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IPAddressVersion: v.intersect([
          IPAddressVersionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The version of the IP addresses, either <code>IPV4</code> or <code>IPV6</code>. ',
            ),
          ),
        ]),
        Addresses: v.intersect([
          IPAddressesSchema,
          v.pipe(v.any(), v.description('The IP addresses that are currently blocked.')),
        ]),
      }),
    ),
    v.description(
      'The set of IP addresses that are currently blocked for a <a>RateBasedStatement</a>.',
    ),
  ),
  v.metadata({ ref: 'RateBasedStatementManagedKeysIPSet' }),
)

export type RateBasedStatementManagedKeysIPSet = v.InferOutput<
  typeof RateBasedStatementManagedKeysIPSetSchema
>

export const GetRateBasedStatementManagedKeysResponseSchema = v.pipe(
  v.partial(
    v.object({
      ManagedKeysIPV4: v.intersect([
        RateBasedStatementManagedKeysIPSetSchema,
        v.pipe(v.any(), v.description('The keys that are of Internet Protocol version 4 (IPv4). ')),
      ]),
      ManagedKeysIPV6: v.intersect([
        RateBasedStatementManagedKeysIPSetSchema,
        v.pipe(v.any(), v.description('The keys that are of Internet Protocol version 6 (IPv6). ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRateBasedStatementManagedKeysResponse' }),
)

export type GetRateBasedStatementManagedKeysResponse = v.InferOutput<
  typeof GetRateBasedStatementManagedKeysResponseSchema
>

export const GetRateBasedStatementManagedKeysRequestSchema = v.pipe(
  v.object({
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    WebACLName: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
        ),
      ),
    ]),
    WebACLId: v.intersect([
      EntityIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the web ACL. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        ),
      ),
    ]),
    RuleGroupRuleName: v.optional(
      v.intersect([
        EntityNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the rule group reference statement in your web ACL. This is required only when you have the rate-based rule nested inside a rule group. ',
          ),
        ),
      ]),
    ),
    RuleName: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The name of the rate-based rule to get the keys for. If you have the rule defined inside a rule group that you're using in your web ACL, also provide the name of the rule group reference statement in the request parameter <code>RuleGroupRuleName</code>.",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetRateBasedStatementManagedKeysRequest' }),
)

export type GetRateBasedStatementManagedKeysRequest = v.InferOutput<
  typeof GetRateBasedStatementManagedKeysRequestSchema
>

export const RegexPatternSetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          EntityNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the set. You cannot change the name after you create the set.',
            ),
          ),
        ]),
        Id: v.intersect([
          EntityIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
            ),
          ),
        ]),
        ARN: v.intersect([
          ResourceArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the entity.')),
        ]),
        Description: v.intersect([
          EntityDescriptionSchema,
          v.pipe(
            v.any(),
            v.description('A description of the set that helps with identification. '),
          ),
        ]),
        RegularExpressionList: v.intersect([
          RegularExpressionListSchema,
          v.pipe(v.any(), v.description('The regular expression patterns in the set.')),
        ]),
      }),
    ),
    v.description(
      '<p>Contains one or more regular expressions. </p> <p>WAF assigns an ARN to each <code>RegexPatternSet</code> that you create. To use a set in a rule, you provide the ARN to the <a>Rule</a> statement <a>RegexPatternSetReferenceStatement</a>. </p>',
    ),
  ),
  v.metadata({ ref: 'RegexPatternSet' }),
)

export type RegexPatternSet = v.InferOutput<typeof RegexPatternSetSchema>

export const GetRegexPatternSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      RegexPatternSet: v.intersect([RegexPatternSetSchema, v.pipe(v.any(), v.description('<p/>'))]),
      LockToken: v.intersect([
        LockTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRegexPatternSetResponse' }),
)

export type GetRegexPatternSetResponse = v.InferOutput<typeof GetRegexPatternSetResponseSchema>

export const GetRegexPatternSetRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the set. You cannot change the name after you create the set.'),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    Id: v.intersect([
      EntityIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetRegexPatternSetRequest' }),
)

export type GetRegexPatternSetRequest = v.InferOutput<typeof GetRegexPatternSetRequestSchema>

export const RuleGroupSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        EntityNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the rule group. You cannot change the name of a rule group after you create it.',
          ),
        ),
      ]),
      Id: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the rule group. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
          ),
        ),
      ]),
      Capacity: v.intersect([
        CapacityUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The web ACL capacity units (WCUs) required for this rule group.</p> <p>When you create your own rule group, you define this, and you cannot change it after creation. When you add or modify the rules in a rule group, WAF enforces this limit. You can check the capacity for a set of rules using <a>CheckCapacity</a>.</p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
          ),
        ),
      ]),
      ARN: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the entity.')),
      ]),
      Description: v.optional(
        v.intersect([
          EntityDescriptionSchema,
          v.pipe(
            v.any(),
            v.description('A description of the rule group that helps with identification. '),
          ),
        ]),
      ),
      Rules: v.optional(
        v.intersect([
          RulesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
            ),
          ),
        ]),
      ),
      VisibilityConfig: v.intersect([
        VisibilityConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
          ),
        ),
      ]),
      LabelNamespace: v.optional(
        v.intersect([
          LabelNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The label namespace prefix for this rule group. All labels added by rules in this rule group have this prefix. </p> <ul> <li> <p>The syntax for the label namespace prefix for your rule groups is the following: </p> <p> <code>awswaf:&lt;account ID&gt;:rulegroup:&lt;rule group name&gt;:</code> </p> </li> <li> <p>When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon: </p> <p> <code>&lt;label namespace&gt;:&lt;label from rule&gt;</code> </p> </li> </ul>',
            ),
          ),
        ]),
      ),
      CustomResponseBodies: v.optional(
        v.intersect([
          CustomResponseBodiesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the rule group, and then use them in the rules that you define in the rule group. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
            ),
          ),
        ]),
      ),
      AvailableLabels: v.optional(
        v.intersect([
          LabelSummariesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The labels that one or more rules in this rule group add to matching web requests. These labels are defined in the <code>RuleLabels</code> for a <a>Rule</a>.',
            ),
          ),
        ]),
      ),
      ConsumedLabels: v.optional(
        v.intersect([
          LabelSummariesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The labels that one or more rules in this rule group match against in label match statements. These labels are defined in a <code>LabelMatchStatement</code> specification, in the <a>Statement</a> definition of a rule. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      ' A rule group defines a collection of rules to inspect and control web requests that you can use in a <a>WebACL</a>. When you create a rule group, you define an immutable capacity limit. If you update a rule group, you must stay within the capacity. This allows others to reuse the rule group with confidence in its capacity requirements. ',
    ),
  ),
  v.metadata({ ref: 'RuleGroup' }),
)

export type RuleGroup = v.InferOutput<typeof RuleGroupSchema>

export const GetRuleGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      RuleGroup: v.intersect([RuleGroupSchema, v.pipe(v.any(), v.description('<p/>'))]),
      LockToken: v.intersect([
        LockTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRuleGroupResponse' }),
)

export type GetRuleGroupResponse = v.InferOutput<typeof GetRuleGroupResponseSchema>

export const GetRuleGroupRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        EntityNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the rule group. You cannot change the name of a rule group after you create it.',
          ),
        ),
      ]),
      Scope: v.intersect([
        ScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
          ),
        ),
      ]),
      Id: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the rule group. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
          ),
        ),
      ]),
      ARN: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the entity.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRuleGroupRequest' }),
)

export type GetRuleGroupRequest = v.InferOutput<typeof GetRuleGroupRequestSchema>

export const IPStringSchema = v.pipe(v.string(), v.metadata({ ref: 'IPString' }))

export type IPString = v.InferOutput<typeof IPStringSchema>

export const CountrySchema = v.pipe(v.string(), v.metadata({ ref: 'Country' }))

export type Country = v.InferOutput<typeof CountrySchema>

export const URIStringSchema = v.pipe(v.string(), v.metadata({ ref: 'URIString' }))

export type URIString = v.InferOutput<typeof URIStringSchema>

export const HTTPMethodSchema = v.pipe(v.string(), v.metadata({ ref: 'HTTPMethod' }))

export type HTTPMethod = v.InferOutput<typeof HTTPMethodSchema>

export const HTTPVersionSchema = v.pipe(v.string(), v.metadata({ ref: 'HTTPVersion' }))

export type HTTPVersion = v.InferOutput<typeof HTTPVersionSchema>

export const HeaderNameSchema = v.pipe(v.string(), v.metadata({ ref: 'HeaderName' }))

export type HeaderName = v.InferOutput<typeof HeaderNameSchema>

export const HeaderValueSchema = v.pipe(v.string(), v.metadata({ ref: 'HeaderValue' }))

export type HeaderValue = v.InferOutput<typeof HeaderValueSchema>

export const HTTPHeaderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          HeaderNameSchema,
          v.pipe(v.any(), v.description('The name of the HTTP header.')),
        ]),
        Value: v.intersect([
          HeaderValueSchema,
          v.pipe(v.any(), v.description('The value of the HTTP header.')),
        ]),
      }),
    ),
    v.description(
      'Part of the response from <a>GetSampledRequests</a>. This is a complex type that appears as <code>Headers</code> in the response syntax. <code>HTTPHeader</code> contains the names and values of all of the headers that appear in one of the web requests. ',
    ),
  ),
  v.metadata({ ref: 'HTTPHeader' }),
)

export type HTTPHeader = v.InferOutput<typeof HTTPHeaderSchema>

export const HTTPHeadersSchema = v.pipe(
  v.array(HTTPHeaderSchema),
  v.metadata({ ref: 'HTTPHeaders' }),
)

export type HTTPHeaders = v.InferOutput<typeof HTTPHeadersSchema>

export const HTTPRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ClientIP: v.intersect([
          IPStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The IP address that the request originated from. If the web ACL is associated with a CloudFront distribution, this is the value of one of the following fields in CloudFront access logs:</p> <ul> <li> <p> <code>c-ip</code>, if the viewer did not use an HTTP proxy or a load balancer to send the request</p> </li> <li> <p> <code>x-forwarded-for</code>, if the viewer did use an HTTP proxy or a load balancer to send the request</p> </li> </ul>',
            ),
          ),
        ]),
        Country: v.intersect([
          CountrySchema,
          v.pipe(
            v.any(),
            v.description(
              'The two-letter country code for the country that the request originated from. For a current list of country codes, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2">ISO 3166-1 alpha-2</a>.',
            ),
          ),
        ]),
        URI: v.intersect([
          URIStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The URI path of the request, which identifies the resource, for example, <code>/images/daily-ad.jpg</code>.',
            ),
          ),
        ]),
        Method: v.intersect([
          HTTPMethodSchema,
          v.pipe(v.any(), v.description('The HTTP method specified in the sampled web request. ')),
        ]),
        HTTPVersion: v.intersect([
          HTTPVersionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The HTTP version specified in the sampled web request, for example, <code>HTTP/1.1</code>.',
            ),
          ),
        ]),
        Headers: v.intersect([
          HTTPHeadersSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that contains the name and value for each header in the sampled web request.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Part of the response from <a>GetSampledRequests</a>. This is a complex type that appears as <code>Request</code> in the response syntax. <code>HTTPRequest</code> contains information about one of the web requests. ',
    ),
  ),
  v.metadata({ ref: 'HTTPRequest' }),
)

export type HTTPRequest = v.InferOutput<typeof HTTPRequestSchema>

export const SampleWeightSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'SampleWeight' }),
)

export type SampleWeight = v.InferOutput<typeof SampleWeightSchema>

export const ActionSchema = v.pipe(v.string(), v.metadata({ ref: 'Action' }))

export type Action = v.InferOutput<typeof ActionSchema>

export const ResponseCodeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ResponseCode' }),
)

export type ResponseCode = v.InferOutput<typeof ResponseCodeSchema>

export const SolveTimestampSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'SolveTimestamp' }),
)

export type SolveTimestamp = v.InferOutput<typeof SolveTimestampSchema>

export const FailureReasonSchema = v.pipe(
  v.picklist(['TOKEN_MISSING', 'TOKEN_EXPIRED', 'TOKEN_INVALID', 'TOKEN_DOMAIN_MISMATCH']),
  v.metadata({ ref: 'FailureReason' }),
)

export type FailureReason = v.InferOutput<typeof FailureReasonSchema>

export const CaptchaResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResponseCode: v.intersect([
          ResponseCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The HTTP response code indicating the status of the <code>CAPTCHA</code> token in the web request. If the token is missing, invalid, or expired, this code is <code>405 Method Not Allowed</code>.',
            ),
          ),
        ]),
        SolveTimestamp: v.intersect([
          SolveTimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time that the <code>CAPTCHA</code> was last solved for the supplied token. ',
            ),
          ),
        ]),
        FailureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(
            v.any(),
            v.description(
              'The reason for failure, populated when the evaluation of the token fails.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The result from the inspection of the web request for a valid <code>CAPTCHA</code> token. ',
    ),
  ),
  v.metadata({ ref: 'CaptchaResponse' }),
)

export type CaptchaResponse = v.InferOutput<typeof CaptchaResponseSchema>

export const ChallengeResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResponseCode: v.intersect([
          ResponseCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The HTTP response code indicating the status of the challenge token in the web request. If the token is missing, invalid, or expired, this code is <code>202 Request Accepted</code>.',
            ),
          ),
        ]),
        SolveTimestamp: v.intersect([
          SolveTimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time that the challenge was last solved for the supplied token. '),
          ),
        ]),
        FailureReason: v.intersect([
          FailureReasonSchema,
          v.pipe(
            v.any(),
            v.description(
              'The reason for failure, populated when the evaluation of the token fails.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The result from the inspection of the web request for a valid challenge token. ',
    ),
  ),
  v.metadata({ ref: 'ChallengeResponse' }),
)

export type ChallengeResponse = v.InferOutput<typeof ChallengeResponseSchema>

export const SampledHTTPRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Request: v.intersect([
        HTTPRequestSchema,
        v.pipe(
          v.any(),
          v.description('A complex type that contains detailed information about the request.'),
        ),
      ]),
      Weight: v.intersect([
        SampleWeightSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates how one result in the response relates proportionally to other results in the response. For example, a result that has a weight of <code>2</code> represents roughly twice as many web requests as a result that has a weight of <code>1</code>.',
          ),
        ),
      ]),
      Timestamp: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time at which WAF received the request from your Amazon Web Services resource, in Unix time format (in seconds).',
            ),
          ),
        ]),
      ),
      Action: v.optional(
        v.intersect([
          ActionSchema,
          v.pipe(v.any(), v.description('The action that WAF applied to the request.')),
        ]),
      ),
      RuleNameWithinRuleGroup: v.optional(
        v.intersect([
          EntityNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the <code>Rule</code> that the request matched. For managed rule groups, the format for this name is <code>&lt;vendor name&gt;#&lt;managed rule group name&gt;#&lt;rule name&gt;</code>. For your own rule groups, the format for this name is <code>&lt;rule group name&gt;#&lt;rule name&gt;</code>. If the rule is not in a rule group, this field is absent. ',
            ),
          ),
        ]),
      ),
      RequestHeadersInserted: v.optional(
        v.intersect([
          HTTPHeadersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Custom request headers inserted by WAF into the request, according to the custom request configuration for the matching rule action.',
            ),
          ),
        ]),
      ),
      ResponseCodeSent: v.optional(
        v.intersect([
          ResponseStatusCodeSchema,
          v.pipe(v.any(), v.description('The response code that was sent for the request.')),
        ]),
      ),
      Labels: v.optional(
        v.intersect([
          LabelsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Labels applied to the web request by matching rules. WAF applies fully qualified labels to matching web requests. A fully qualified label is the concatenation of a label namespace and a rule label. The rule's rule group or web ACL defines the label namespace. </p> <p>For example, <code>awswaf:111122223333:myRuleGroup:testRules:testNS1:testNS2:labelNameA</code> or <code>awswaf:managed:aws:managed-rule-set:header:encoding:utf8</code>. </p>",
            ),
          ),
        ]),
      ),
      CaptchaResponse: v.optional(
        v.intersect([
          CaptchaResponseSchema,
          v.pipe(v.any(), v.description('The <code>CAPTCHA</code> response for the request.')),
        ]),
      ),
      ChallengeResponse: v.optional(
        v.intersect([
          ChallengeResponseSchema,
          v.pipe(v.any(), v.description('The <code>Challenge</code> response for the request.')),
        ]),
      ),
      OverriddenAction: v.optional(
        v.intersect([
          ActionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Used only for rule group rules that have a rule action override in place in the web ACL. This is the action that the rule group rule is configured for, and not the action that was applied to the request. The action that WAF applied is the <code>Action</code> value. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Represents a single sampled web request. The response from <a>GetSampledRequests</a> includes a <code>SampledHTTPRequests</code> complex type that appears as <code>SampledRequests</code> in the response syntax. <code>SampledHTTPRequests</code> contains an array of <code>SampledHTTPRequest</code> objects.',
    ),
  ),
  v.metadata({ ref: 'SampledHTTPRequest' }),
)

export type SampledHTTPRequest = v.InferOutput<typeof SampledHTTPRequestSchema>

export const SampledHTTPRequestsSchema = v.pipe(
  v.array(SampledHTTPRequestSchema),
  v.metadata({ ref: 'SampledHTTPRequests' }),
)

export type SampledHTTPRequests = v.InferOutput<typeof SampledHTTPRequestsSchema>

export const PopulationSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'PopulationSize' }),
)

export type PopulationSize = v.InferOutput<typeof PopulationSizeSchema>

export const TimeWindowSchema = v.pipe(
  v.pipe(
    v.object({
      StartTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The beginning of the time range from which you want <code>GetSampledRequests</code> to return a sample of the requests that your Amazon Web Services resource received. You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours.',
          ),
        ),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The end of the time range from which you want <code>GetSampledRequests</code> to return a sample of the requests that your Amazon Web Services resource received. You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>In a <a>GetSampledRequests</a> request, the <code>StartTime</code> and <code>EndTime</code> objects specify the time range for which you want WAF to return a sample of web requests.</p> <p>You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours.</p> <p>In a <a>GetSampledRequests</a> response, the <code>StartTime</code> and <code>EndTime</code> objects specify the time range for which WAF actually returned a sample of web requests. WAF gets the specified number of requests from among the first 5,000 requests that your Amazon Web Services resource receives during the specified time period. If your resource receives more than 5,000 requests during that period, WAF stops sampling after the 5,000th request. In that case, <code>EndTime</code> is the time that WAF received the 5,000th request.</p>',
    ),
  ),
  v.metadata({ ref: 'TimeWindow' }),
)

export type TimeWindow = v.InferOutput<typeof TimeWindowSchema>

export const GetSampledRequestsResponseSchema = v.pipe(
  v.partial(
    v.object({
      SampledRequests: v.intersect([
        SampledHTTPRequestsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains detailed information about each of the requests in the sample.',
          ),
        ),
      ]),
      PopulationSize: v.intersect([
        PopulationSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of requests from which <code>GetSampledRequests</code> got a sample of <code>MaxItems</code> requests. If <code>PopulationSize</code> is less than <code>MaxItems</code>, the sample includes every request that your Amazon Web Services resource received during the specified time range.',
          ),
        ),
      ]),
      TimeWindow: v.intersect([
        TimeWindowSchema,
        v.pipe(
          v.any(),
          v.description(
            'Usually, <code>TimeWindow</code> is the time range that you specified in the <code>GetSampledRequests</code> request. However, if your Amazon Web Services resource received more than 5,000 requests during the time range that you specified in the request, <code>GetSampledRequests</code> returns the time range for the first 5,000 requests. Times are in Coordinated Universal Time (UTC) format.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSampledRequestsResponse' }),
)

export type GetSampledRequestsResponse = v.InferOutput<typeof GetSampledRequestsResponseSchema>

export const ListMaxItemsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
  v.metadata({ ref: 'ListMaxItems' }),
)

export type ListMaxItems = v.InferOutput<typeof ListMaxItemsSchema>

export const GetSampledRequestsRequestSchema = v.pipe(
  v.object({
    WebAclArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon resource name (ARN) of the <code>WebACL</code> for which you want a sample of requests.',
        ),
      ),
    ]),
    RuleMetricName: v.intersect([
      MetricNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The metric name assigned to the <code>Rule</code> or <code>RuleGroup</code> dimension for which you want a sample of requests.',
        ),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    TimeWindow: v.intersect([
      TimeWindowSchema,
      v.pipe(
        v.any(),
        v.description(
          'The start date and time and the end date and time of the range for which you want <code>GetSampledRequests</code> to return a sample of requests. You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours. If you specify a start time that\'s earlier than three hours ago, WAF sets it to three hours ago.',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      ListMaxItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of requests that you want WAF to return from among the first 5,000 requests that your Amazon Web Services resource received during the time range. If your resource received fewer requests than the value of <code>MaxItems</code>, <code>GetSampledRequests</code> returns information about all of them. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetSampledRequestsRequest' }),
)

export type GetSampledRequestsRequest = v.InferOutput<typeof GetSampledRequestsRequestSchema>

export const FirewallManagerStatementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ManagedRuleGroupStatement: v.intersect([
          ManagedRuleGroupStatementSchema,
          v.pipe(
            v.any(),
            v.description(
              'A statement used by Firewall Manager to run the rules that are defined in a managed rule group. This is managed by Firewall Manager for an Firewall Manager WAF policy.',
            ),
          ),
        ]),
        RuleGroupReferenceStatement: v.intersect([
          RuleGroupReferenceStatementSchema,
          v.pipe(
            v.any(),
            v.description(
              'A statement used by Firewall Manager to run the rules that are defined in a rule group. This is managed by Firewall Manager for an Firewall Manager WAF policy.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The processing guidance for an Firewall Manager rule. This is like a regular rule <a>Statement</a>, but it can only contain a single rule group reference.',
    ),
  ),
  v.metadata({ ref: 'FirewallManagerStatement' }),
)

export type FirewallManagerStatement = v.InferOutput<typeof FirewallManagerStatementSchema>

export const FirewallManagerRuleGroupSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        EntityNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the rule group. You cannot change the name of a rule group after you create it.',
          ),
        ),
      ]),
      Priority: v.intersect([
        RulePrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            "If you define more than one rule group in the first or last Firewall Manager rule groups, WAF evaluates each request against the rule groups in order, starting from the lowest priority setting. The priorities don't need to be consecutive, but they must all be different.",
          ),
        ),
      ]),
      FirewallManagerStatement: v.intersect([
        FirewallManagerStatementSchema,
        v.pipe(
          v.any(),
          v.description(
            'The processing guidance for an Firewall Manager rule. This is like a regular rule <a>Statement</a>, but it can only contain a rule group reference.',
          ),
        ),
      ]),
      OverrideAction: v.intersect([
        OverrideActionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The action to use in the place of the action that results from the rule group evaluation. Set the override action to none to leave the result of the rule group alone. Set it to count to override the result to count only. </p> <p>You can only use this for rule statements that reference a rule group, like <code>RuleGroupReferenceStatement</code> and <code>ManagedRuleGroupStatement</code>. </p> <note> <p>This option is usually set to none. It does not affect how the rules in the rule group are evaluated. If you want the rules in the rule group to only count matches, do not use this and instead use the rule action override option, with <code>Count</code> action, in your rule group reference statement settings. </p> </note>',
          ),
        ),
      ]),
      VisibilityConfig: v.intersect([
        VisibilityConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
          ),
        ),
      ]),
    }),
    v.description("A rule group that's defined for an Firewall Manager WAF policy."),
  ),
  v.metadata({ ref: 'FirewallManagerRuleGroup' }),
)

export type FirewallManagerRuleGroup = v.InferOutput<typeof FirewallManagerRuleGroupSchema>

export const FirewallManagerRuleGroupsSchema = v.pipe(
  v.array(FirewallManagerRuleGroupSchema),
  v.metadata({ ref: 'FirewallManagerRuleGroups' }),
)

export type FirewallManagerRuleGroups = v.InferOutput<typeof FirewallManagerRuleGroupsSchema>

export const WebACLSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        EntityNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
          ),
        ),
      ]),
      Id: v.intersect([
        EntityIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the <code>WebACL</code>. This ID is returned in the responses to create and list commands. You use this ID to do things like get, update, and delete a <code>WebACL</code>.',
          ),
        ),
      ]),
      ARN: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the web ACL that you want to associate with the resource.',
          ),
        ),
      ]),
      DefaultAction: v.intersect([
        DefaultActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The action to perform if none of the <code>Rules</code> contained in the <code>WebACL</code> match. ',
          ),
        ),
      ]),
      Description: v.optional(
        v.intersect([
          EntityDescriptionSchema,
          v.pipe(
            v.any(),
            v.description('A description of the web ACL that helps with identification. '),
          ),
        ]),
      ),
      Rules: v.optional(
        v.intersect([
          RulesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
            ),
          ),
        ]),
      ),
      VisibilityConfig: v.intersect([
        VisibilityConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
          ),
        ),
      ]),
      Capacity: v.optional(
        v.intersect([
          ConsumedCapacitySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The web ACL capacity units (WCUs) currently being used by this web ACL. </p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
            ),
          ),
        ]),
      ),
      PreProcessFirewallManagerRuleGroups: v.optional(
        v.intersect([
          FirewallManagerRuleGroupsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The first set of rules for WAF to process in the web ACL. This is defined in an Firewall Manager WAF policy and contains only rule group references. You can't alter these. Any rules and rule groups that you define for the web ACL are prioritized after these. </p> <p>In the Firewall Manager WAF policy, the Firewall Manager administrator can define a set of rule groups to run first in the web ACL and a set of rule groups to run last. Within each set, the administrator prioritizes the rule groups, to determine their relative processing order.</p>",
            ),
          ),
        ]),
      ),
      PostProcessFirewallManagerRuleGroups: v.optional(
        v.intersect([
          FirewallManagerRuleGroupsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The last set of rules for WAF to process in the web ACL. This is defined in an Firewall Manager WAF policy and contains only rule group references. You can't alter these. Any rules and rule groups that you define for the web ACL are prioritized before these. </p> <p>In the Firewall Manager WAF policy, the Firewall Manager administrator can define a set of rule groups to run first in the web ACL and a set of rule groups to run last. Within each set, the administrator prioritizes the rule groups, to determine their relative processing order.</p>",
            ),
          ),
        ]),
      ),
      ManagedByFirewallManager: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether this web ACL is managed by Firewall Manager. If true, then only Firewall Manager can delete the web ACL or any Firewall Manager rule groups in the web ACL. ',
            ),
          ),
        ]),
      ),
      LabelNamespace: v.optional(
        v.intersect([
          LabelNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The label namespace prefix for this web ACL. All labels added by rules in this web ACL have this prefix. </p> <ul> <li> <p>The syntax for the label namespace prefix for a web ACL is the following: </p> <p> <code>awswaf:&lt;account ID&gt;:webacl:&lt;web ACL name&gt;:</code> </p> </li> <li> <p>When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon: </p> <p> <code>&lt;label namespace&gt;:&lt;label from rule&gt;</code> </p> </li> </ul>',
            ),
          ),
        ]),
      ),
      CustomResponseBodies: v.optional(
        v.intersect([
          CustomResponseBodiesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the web ACL, and then use them in the rules and default actions that you define in the web ACL. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
            ),
          ),
        ]),
      ),
      CaptchaConfig: v.optional(
        v.intersect([
          CaptchaConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies how WAF should handle <code>CAPTCHA</code> evaluations for rules that don't have their own <code>CaptchaConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>CaptchaConfig</code>. ",
            ),
          ),
        ]),
      ),
      ChallengeConfig: v.optional(
        v.intersect([
          ChallengeConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies how WAF should handle challenge evaluations for rules that don't have their own <code>ChallengeConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>ChallengeConfig</code>. ",
            ),
          ),
        ]),
      ),
      TokenDomains: v.optional(
        v.intersect([
          TokenDomainsSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies the domains that WAF should accept in a web request token. This enables the use of tokens across multiple protected websites. When WAF provides a token, it uses the domain of the Amazon Web Services resource that the web ACL is protecting. If you don't specify a list of token domains, WAF accepts tokens only for the domain of the protected resource. With a token domain list, WAF accepts the resource's host domain plus all domains in the token domain list, including their prefixed subdomains.",
            ),
          ),
        ]),
      ),
      AssociationConfig: v.optional(
        v.intersect([
          AssociationConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies custom configurations for the associations between the web ACL and protected resources. </p> <p>Use this to customize the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      ' A web ACL defines a collection of rules to use to inspect and control web requests. Each rule has an action defined (allow, block, or count) for requests that match the statement of the rule. In the web ACL, you assign a default action to take (allow, block) for any request that does not match any of the rules. The rules in a web ACL can be a combination of the types <a>Rule</a>, <a>RuleGroup</a>, and managed rule group. You can associate a web ACL with one or more Amazon Web Services resources to protect. The resources can be an Amazon CloudFront distribution, an Amazon API Gateway REST API, an Application Load Balancer, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. ',
    ),
  ),
  v.metadata({ ref: 'WebACL' }),
)

export type WebACL = v.InferOutput<typeof WebACLSchema>

export const OutputUrlSchema = v.pipe(v.string(), v.metadata({ ref: 'OutputUrl' }))

export type OutputUrl = v.InferOutput<typeof OutputUrlSchema>

export const GetWebACLResponseSchema = v.pipe(
  v.partial(
    v.object({
      WebACL: v.intersect([
        WebACLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The web ACL specification. You can modify the settings in this web ACL and use it to update this web ACL or create a new one.',
          ),
        ),
      ]),
      LockToken: v.intersect([
        LockTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
          ),
        ),
      ]),
      ApplicationIntegrationURL: v.intersect([
        OutputUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL to use in SDK integrations with Amazon Web Services managed rule groups. For example, you can use the integration SDKs with the account takeover prevention managed rule group <code>AWSManagedRulesATPRuleSet</code>. This is only populated if you are using a rule group in your web ACL that integrates with your applications in this way. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetWebACLResponse' }),
)

export type GetWebACLResponse = v.InferOutput<typeof GetWebACLResponseSchema>

export const GetWebACLRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
        ),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    Id: v.intersect([
      EntityIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the web ACL. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetWebACLRequest' }),
)

export type GetWebACLRequest = v.InferOutput<typeof GetWebACLRequestSchema>

export const GetWebACLForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      WebACL: v.intersect([
        WebACLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The web ACL that is associated with the resource. If there is no associated resource, WAF returns a null web ACL.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetWebACLForResourceResponse' }),
)

export type GetWebACLForResourceResponse = v.InferOutput<typeof GetWebACLForResourceResponseSchema>

export const GetWebACLForResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the resource whose web ACL you want to retrieve. </p> <p>The ARN must be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:<i>partition</i>:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Amazon API Gateway REST API: <code>arn:<i>partition</i>:apigateway:<i>region</i>::/restapis/<i>api-id</i>/stages/<i>stage-name</i> </code> </p> </li> <li> <p>For an AppSync GraphQL API: <code>arn:<i>partition</i>:appsync:<i>region</i>:<i>account-id</i>:apis/<i>GraphQLApiId</i> </code> </p> </li> <li> <p>For an Amazon Cognito user pool: <code>arn:<i>partition</i>:cognito-idp:<i>region</i>:<i>account-id</i>:userpool/<i>user-pool-id</i> </code> </p> </li> <li> <p>For an App Runner service: <code>arn:<i>partition</i>:apprunner:<i>region</i>:<i>account-id</i>:service/<i>apprunner-service-name</i>/<i>apprunner-service-id</i> </code> </p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetWebACLForResourceRequest' }),
)

export type GetWebACLForResourceRequest = v.InferOutput<typeof GetWebACLForResourceRequestSchema>

export const NextMarkerSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'NextMarker' }),
)

export type NextMarker = v.InferOutput<typeof NextMarkerSchema>

export const APIKeyVersionSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'APIKeyVersion' }),
)

export type APIKeyVersion = v.InferOutput<typeof APIKeyVersionSchema>

export const APIKeySummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TokenDomains: v.intersect([
          TokenDomainsSchema,
          v.pipe(v.any(), v.description('The token domains that are defined in this API key. ')),
        ]),
        APIKey: v.intersect([
          APIKeySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The generated, encrypted API key. You can copy this for use in your JavaScript CAPTCHA integration. </p> <p>For information about how to use this in your CAPTCHA JavaScript integration, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
            ),
          ),
        ]),
        CreationTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the key was created. ')),
        ]),
        Version: v.intersect([
          APIKeyVersionSchema,
          v.pipe(v.any(), v.description('Internal value used by WAF to manage the key. ')),
        ]),
      }),
    ),
    v.description('Information for a single API key. '),
  ),
  v.metadata({ ref: 'APIKeySummary' }),
)

export type APIKeySummary = v.InferOutput<typeof APIKeySummarySchema>

export const APIKeySummariesSchema = v.pipe(
  v.array(APIKeySummarySchema),
  v.metadata({ ref: 'APIKeySummaries' }),
)

export type APIKeySummaries = v.InferOutput<typeof APIKeySummariesSchema>

export const ListAPIKeysResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextMarker: v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
      APIKeySummaries: v.intersect([
        APIKeySummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The array of key summaries. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
          ),
        ),
      ]),
      ApplicationIntegrationURL: v.intersect([
        OutputUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The CAPTCHA application integration URL, for use in your JavaScript implementation. </p> <p>For information about how to use this in your CAPTCHA JavaScript integration, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAPIKeysResponse' }),
)

export type ListAPIKeysResponse = v.InferOutput<typeof ListAPIKeysResponseSchema>

export const PaginationLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'PaginationLimit' }),
)

export type PaginationLimit = v.InferOutput<typeof PaginationLimitSchema>

export const ListAPIKeysRequestSchema = v.pipe(
  v.object({
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    NextMarker: v.optional(
      v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        PaginationLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAPIKeysRequest' }),
)

export type ListAPIKeysRequest = v.InferOutput<typeof ListAPIKeysRequestSchema>

export const ManagedRuleGroupVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          VersionKeyStringSchema,
          v.pipe(v.any(), v.description('The version name. ')),
        ]),
        LastUpdateTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time that the managed rule group owner updated the rule group version information. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes a single version of a managed rule group. '),
  ),
  v.metadata({ ref: 'ManagedRuleGroupVersion' }),
)

export type ManagedRuleGroupVersion = v.InferOutput<typeof ManagedRuleGroupVersionSchema>

export const ManagedRuleGroupVersionsSchema = v.pipe(
  v.array(ManagedRuleGroupVersionSchema),
  v.metadata({ ref: 'ManagedRuleGroupVersions' }),
)

export type ManagedRuleGroupVersions = v.InferOutput<typeof ManagedRuleGroupVersionsSchema>

export const ListAvailableManagedRuleGroupVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextMarker: v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
      Versions: v.intersect([
        ManagedRuleGroupVersionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The versions that are currently available for the specified managed rule group. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
          ),
        ),
      ]),
      CurrentDefaultVersion: v.intersect([
        VersionKeyStringSchema,
        v.pipe(
          v.any(),
          v.description("The name of the version that's currently set as the default. "),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAvailableManagedRuleGroupVersionsResponse' }),
)

export type ListAvailableManagedRuleGroupVersionsResponse = v.InferOutput<
  typeof ListAvailableManagedRuleGroupVersionsResponseSchema
>

export const ListAvailableManagedRuleGroupVersionsRequestSchema = v.pipe(
  v.object({
    VendorName: v.intersect([
      VendorNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
        ),
      ),
    ]),
    Name: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
        ),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    NextMarker: v.optional(
      v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        PaginationLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAvailableManagedRuleGroupVersionsRequest' }),
)

export type ListAvailableManagedRuleGroupVersionsRequest = v.InferOutput<
  typeof ListAvailableManagedRuleGroupVersionsRequestSchema
>

export const ManagedRuleGroupSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        VendorName: v.intersect([
          VendorNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
            ),
          ),
        ]),
        Name: v.intersect([
          EntityNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
            ),
          ),
        ]),
        VersioningSupported: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the managed rule group is versioned. If it is, you can retrieve the versions list by calling <a>ListAvailableManagedRuleGroupVersions</a>. ',
            ),
          ),
        ]),
        Description: v.intersect([
          EntityDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The description of the managed rule group, provided by Amazon Web Services Managed Rules or the Amazon Web Services Marketplace seller who manages it.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'High-level information about a managed rule group, returned by <a>ListAvailableManagedRuleGroups</a>. This provides information like the name and vendor name, that you provide when you add a <a>ManagedRuleGroupStatement</a> to a web ACL. Managed rule groups include Amazon Web Services Managed Rules rule groups, which are free of charge to WAF customers, and Amazon Web Services Marketplace managed rule groups, which you can subscribe to through Amazon Web Services Marketplace. ',
    ),
  ),
  v.metadata({ ref: 'ManagedRuleGroupSummary' }),
)

export type ManagedRuleGroupSummary = v.InferOutput<typeof ManagedRuleGroupSummarySchema>

export const ManagedRuleGroupSummariesSchema = v.pipe(
  v.array(ManagedRuleGroupSummarySchema),
  v.metadata({ ref: 'ManagedRuleGroupSummaries' }),
)

export type ManagedRuleGroupSummaries = v.InferOutput<typeof ManagedRuleGroupSummariesSchema>

export const ListAvailableManagedRuleGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextMarker: v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
      ManagedRuleGroups: v.intersect([
        ManagedRuleGroupSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Array of managed rule groups that you can use. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAvailableManagedRuleGroupsResponse' }),
)

export type ListAvailableManagedRuleGroupsResponse = v.InferOutput<
  typeof ListAvailableManagedRuleGroupsResponseSchema
>

export const ListAvailableManagedRuleGroupsRequestSchema = v.pipe(
  v.object({
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    NextMarker: v.optional(
      v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        PaginationLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAvailableManagedRuleGroupsRequest' }),
)

export type ListAvailableManagedRuleGroupsRequest = v.InferOutput<
  typeof ListAvailableManagedRuleGroupsRequestSchema
>

export const IPSetSummariesSchema = v.pipe(
  v.array(IPSetSummarySchema),
  v.metadata({ ref: 'IPSetSummaries' }),
)

export type IPSetSummaries = v.InferOutput<typeof IPSetSummariesSchema>

export const ListIPSetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextMarker: v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
      IPSets: v.intersect([
        IPSetSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Array of IPSets. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListIPSetsResponse' }),
)

export type ListIPSetsResponse = v.InferOutput<typeof ListIPSetsResponseSchema>

export const ListIPSetsRequestSchema = v.pipe(
  v.object({
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    NextMarker: v.optional(
      v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        PaginationLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListIPSetsRequest' }),
)

export type ListIPSetsRequest = v.InferOutput<typeof ListIPSetsRequestSchema>

export const LoggingConfigurationsSchema = v.pipe(
  v.array(LoggingConfigurationSchema),
  v.metadata({ ref: 'LoggingConfigurations' }),
)

export type LoggingConfigurations = v.InferOutput<typeof LoggingConfigurationsSchema>

export const ListLoggingConfigurationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      LoggingConfigurations: v.intersect([
        LoggingConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Array of logging configurations. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
          ),
        ),
      ]),
      NextMarker: v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListLoggingConfigurationsResponse' }),
)

export type ListLoggingConfigurationsResponse = v.InferOutput<
  typeof ListLoggingConfigurationsResponseSchema
>

export const ListLoggingConfigurationsRequestSchema = v.pipe(
  v.object({
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    NextMarker: v.optional(
      v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        PaginationLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListLoggingConfigurationsRequest' }),
)

export type ListLoggingConfigurationsRequest = v.InferOutput<
  typeof ListLoggingConfigurationsRequestSchema
>

export const ManagedRuleSetSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          EntityNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the managed rule set. You use this, along with the rule set ID, to identify the rule set.</p> <p>This name is assigned to the corresponding managed rule group, which your customers can access and use. </p>',
            ),
          ),
        ]),
        Id: v.intersect([
          EntityIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A unique identifier for the managed rule set. The ID is returned in the responses to commands like <code>list</code>. You provide it to operations like <code>get</code> and <code>update</code>.',
            ),
          ),
        ]),
        Description: v.intersect([
          EntityDescriptionSchema,
          v.pipe(
            v.any(),
            v.description('A description of the set that helps with identification. '),
          ),
        ]),
        LockToken: v.intersect([
          LockTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
            ),
          ),
        ]),
        ARN: v.intersect([
          ResourceArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the entity.')),
        ]),
        LabelNamespace: v.intersect([
          LabelNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The label namespace prefix for the managed rule groups that are offered to customers from this managed rule set. All labels that are added by rules in the managed rule group have this prefix. </p> <ul> <li> <p>The syntax for the label namespace prefix for a managed rule group is the following: </p> <p> <code>awswaf:managed:&lt;vendor&gt;:&lt;rule group name&gt;</code>:</p> </li> <li> <p>When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon: </p> <p> <code>&lt;label namespace&gt;:&lt;label from rule&gt;</code> </p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>High-level information for a managed rule set. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'ManagedRuleSetSummary' }),
)

export type ManagedRuleSetSummary = v.InferOutput<typeof ManagedRuleSetSummarySchema>

export const ManagedRuleSetSummariesSchema = v.pipe(
  v.array(ManagedRuleSetSummarySchema),
  v.metadata({ ref: 'ManagedRuleSetSummaries' }),
)

export type ManagedRuleSetSummaries = v.InferOutput<typeof ManagedRuleSetSummariesSchema>

export const ListManagedRuleSetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextMarker: v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
      ManagedRuleSets: v.intersect([
        ManagedRuleSetSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Your managed rule sets. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListManagedRuleSetsResponse' }),
)

export type ListManagedRuleSetsResponse = v.InferOutput<typeof ListManagedRuleSetsResponseSchema>

export const ListManagedRuleSetsRequestSchema = v.pipe(
  v.object({
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    NextMarker: v.optional(
      v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        PaginationLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListManagedRuleSetsRequest' }),
)

export type ListManagedRuleSetsRequest = v.InferOutput<typeof ListManagedRuleSetsRequestSchema>

export const ReleaseSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReleaseVersion: v.intersect([
          VersionKeyStringSchema,
          v.pipe(v.any(), v.description('The release version. ')),
        ]),
        Timestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The timestamp of the release. ')),
        ]),
      }),
    ),
    v.description('High level information for an SDK release. '),
  ),
  v.metadata({ ref: 'ReleaseSummary' }),
)

export type ReleaseSummary = v.InferOutput<typeof ReleaseSummarySchema>

export const ReleaseSummariesSchema = v.pipe(
  v.array(ReleaseSummarySchema),
  v.metadata({ ref: 'ReleaseSummaries' }),
)

export type ReleaseSummaries = v.InferOutput<typeof ReleaseSummariesSchema>

export const ListMobileSdkReleasesResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReleaseSummaries: v.intersect([
        ReleaseSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The high level information for the available SDK releases. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
          ),
        ),
      ]),
      NextMarker: v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListMobileSdkReleasesResponse' }),
)

export type ListMobileSdkReleasesResponse = v.InferOutput<
  typeof ListMobileSdkReleasesResponseSchema
>

export const ListMobileSdkReleasesRequestSchema = v.pipe(
  v.object({
    Platform: v.intersect([
      PlatformSchema,
      v.pipe(v.any(), v.description('The device platform to retrieve the list for.')),
    ]),
    NextMarker: v.optional(
      v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        PaginationLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListMobileSdkReleasesRequest' }),
)

export type ListMobileSdkReleasesRequest = v.InferOutput<typeof ListMobileSdkReleasesRequestSchema>

export const RegexPatternSetSummariesSchema = v.pipe(
  v.array(RegexPatternSetSummarySchema),
  v.metadata({ ref: 'RegexPatternSetSummaries' }),
)

export type RegexPatternSetSummaries = v.InferOutput<typeof RegexPatternSetSummariesSchema>

export const ListRegexPatternSetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextMarker: v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
      RegexPatternSets: v.intersect([
        RegexPatternSetSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Array of regex pattern sets. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRegexPatternSetsResponse' }),
)

export type ListRegexPatternSetsResponse = v.InferOutput<typeof ListRegexPatternSetsResponseSchema>

export const ListRegexPatternSetsRequestSchema = v.pipe(
  v.object({
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    NextMarker: v.optional(
      v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        PaginationLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListRegexPatternSetsRequest' }),
)

export type ListRegexPatternSetsRequest = v.InferOutput<typeof ListRegexPatternSetsRequestSchema>

export const ResourceArnsSchema = v.pipe(
  v.array(ResourceArnSchema),
  v.metadata({ ref: 'ResourceArns' }),
)

export type ResourceArns = v.InferOutput<typeof ResourceArnsSchema>

export const ListResourcesForWebACLResponseSchema = v.pipe(
  v.partial(
    v.object({
      ResourceArns: v.intersect([
        ResourceArnsSchema,
        v.pipe(
          v.any(),
          v.description('The array of Amazon Resource Names (ARNs) of the associated resources.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListResourcesForWebACLResponse' }),
)

export type ListResourcesForWebACLResponse = v.InferOutput<
  typeof ListResourcesForWebACLResponseSchema
>

export const ResourceTypeSchema = v.pipe(
  v.picklist([
    'APPLICATION_LOAD_BALANCER',
    'API_GATEWAY',
    'APPSYNC',
    'COGNITO_USER_POOL',
    'APP_RUNNER_SERVICE',
  ]),
  v.metadata({ ref: 'ResourceType' }),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const ListResourcesForWebACLRequestSchema = v.pipe(
  v.object({
    WebACLArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the web ACL.')),
    ]),
    ResourceType: v.optional(
      v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Used for web ACLs that are scoped for regional applications. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <note> <p>If you don't provide a resource type, the call uses the resource type <code>APPLICATION_LOAD_BALANCER</code>. </p> </note> <p>Default: <code>APPLICATION_LOAD_BALANCER</code> </p>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListResourcesForWebACLRequest' }),
)

export type ListResourcesForWebACLRequest = v.InferOutput<
  typeof ListResourcesForWebACLRequestSchema
>

export const RuleGroupSummariesSchema = v.pipe(
  v.array(RuleGroupSummarySchema),
  v.metadata({ ref: 'RuleGroupSummaries' }),
)

export type RuleGroupSummaries = v.InferOutput<typeof RuleGroupSummariesSchema>

export const ListRuleGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextMarker: v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
      RuleGroups: v.intersect([
        RuleGroupSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Array of rule groups. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRuleGroupsResponse' }),
)

export type ListRuleGroupsResponse = v.InferOutput<typeof ListRuleGroupsResponseSchema>

export const ListRuleGroupsRequestSchema = v.pipe(
  v.object({
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    NextMarker: v.optional(
      v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        PaginationLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListRuleGroupsRequest' }),
)

export type ListRuleGroupsRequest = v.InferOutput<typeof ListRuleGroupsRequestSchema>

export const TagInfoForResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceARN: v.intersect([
          ResourceArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
        ]),
        TagList: v.intersect([
          TagListSchema,
          v.pipe(
            v.any(),
            v.description('The array of <a>Tag</a> objects defined for the resource. '),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The collection of tagging definitions for an Amazon Web Services resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing or other management. Typically, the tag key represents a category, such as "environment", and the tag value represents a specific value within that category, such as "test," "development," or "production". Or you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can tag the Amazon Web Services resources that you manage through WAF: web ACLs, rule groups, IP sets, and regex pattern sets. You can\'t manage or view tags through the WAF console. </p>',
    ),
  ),
  v.metadata({ ref: 'TagInfoForResource' }),
)

export type TagInfoForResource = v.InferOutput<typeof TagInfoForResourceSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextMarker: v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
      TagInfoForResource: v.intersect([
        TagInfoForResourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The collection of tagging definitions for the resource. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    NextMarker: v.optional(
      v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        PaginationLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
          ),
        ),
      ]),
    ),
    ResourceARN: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const WebACLSummariesSchema = v.pipe(
  v.array(WebACLSummarySchema),
  v.metadata({ ref: 'WebACLSummaries' }),
)

export type WebACLSummaries = v.InferOutput<typeof WebACLSummariesSchema>

export const ListWebACLsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextMarker: v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
      WebACLs: v.intersect([
        WebACLSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Array of web ACLs. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListWebACLsResponse' }),
)

export type ListWebACLsResponse = v.InferOutput<typeof ListWebACLsResponseSchema>

export const ListWebACLsRequestSchema = v.pipe(
  v.object({
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    NextMarker: v.optional(
      v.intersect([
        NextMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        PaginationLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListWebACLsRequest' }),
)

export type ListWebACLsRequest = v.InferOutput<typeof ListWebACLsRequestSchema>

export const PutLoggingConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      LoggingConfiguration: v.intersect([
        LoggingConfigurationSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutLoggingConfigurationResponse' }),
)

export type PutLoggingConfigurationResponse = v.InferOutput<
  typeof PutLoggingConfigurationResponseSchema
>

export const PutLoggingConfigurationRequestSchema = v.pipe(
  v.object({
    LoggingConfiguration: v.intersect([
      LoggingConfigurationSchema,
      v.pipe(v.any(), v.description('<p/>')),
    ]),
  }),
  v.metadata({ ref: 'PutLoggingConfigurationRequest' }),
)

export type PutLoggingConfigurationRequest = v.InferOutput<
  typeof PutLoggingConfigurationRequestSchema
>

export const WAFServiceLinkedRoleErrorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WAFServiceLinkedRoleErrorException' }),
)

export type WAFServiceLinkedRoleErrorException = v.InferOutput<
  typeof WAFServiceLinkedRoleErrorExceptionSchema
>

export const WAFLogDestinationPermissionIssueExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WAFLogDestinationPermissionIssueException' }),
)

export type WAFLogDestinationPermissionIssueException = v.InferOutput<
  typeof WAFLogDestinationPermissionIssueExceptionSchema
>

export const PutManagedRuleSetVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextLockToken: v.intersect([
        LockTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutManagedRuleSetVersionsResponse' }),
)

export type PutManagedRuleSetVersionsResponse = v.InferOutput<
  typeof PutManagedRuleSetVersionsResponseSchema
>

export const VersionToPublishSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AssociatedRuleGroupArn: v.intersect([
          ResourceArnSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Amazon Resource Name (ARN) of the vendor's rule group that's used in the published managed rule group version. ",
            ),
          ),
        ]),
        ForecastedLifetime: v.intersect([
          TimeWindowDaySchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of time the vendor expects this version of the managed rule group to last, in days. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>A version of the named managed rule group, that the rule group's vendor publishes for use by customers. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>",
    ),
  ),
  v.metadata({ ref: 'VersionToPublish' }),
)

export type VersionToPublish = v.InferOutput<typeof VersionToPublishSchema>

export const VersionsToPublishSchema = v.pipe(
  v.record(v.string(), VersionToPublishSchema),
  v.metadata({ ref: 'VersionsToPublish' }),
)

export type VersionsToPublish = v.InferOutput<typeof VersionsToPublishSchema>

export const PutManagedRuleSetVersionsRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the managed rule set. You use this, along with the rule set ID, to identify the rule set.</p> <p>This name is assigned to the corresponding managed rule group, which your customers can access and use. </p>',
        ),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    Id: v.intersect([
      EntityIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the managed rule set. The ID is returned in the responses to commands like <code>list</code>. You provide it to operations like <code>get</code> and <code>update</code>.',
        ),
      ),
    ]),
    LockToken: v.intersect([
      LockTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        ),
      ),
    ]),
    RecommendedVersion: v.optional(
      v.intersect([
        VersionKeyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The version of the named managed rule group that you'd like your customers to choose, from among your version offerings. ",
          ),
        ),
      ]),
    ),
    VersionsToPublish: v.optional(
      v.intersect([
        VersionsToPublishSchema,
        v.pipe(
          v.any(),
          v.description(
            'The versions of the named managed rule group that you want to offer to your customers. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutManagedRuleSetVersionsRequest' }),
)

export type PutManagedRuleSetVersionsRequest = v.InferOutput<
  typeof PutManagedRuleSetVersionsRequestSchema
>

export const PutPermissionPolicyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutPermissionPolicyResponse' }),
)

export type PutPermissionPolicyResponse = v.InferOutput<typeof PutPermissionPolicyResponseSchema>

export const PutPermissionPolicyRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the <a>RuleGroup</a> to which you want to attach the policy.',
        ),
      ),
    ]),
    Policy: v.intersect([
      PolicyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The policy to attach to the specified rule group. </p> <p>The policy specifications must conform to the following:</p> <ul> <li> <p>The policy must be composed using IAM Policy version 2012-10-17.</p> </li> <li> <p>The policy must include specifications for <code>Effect</code>, <code>Action</code>, and <code>Principal</code>.</p> </li> <li> <p> <code>Effect</code> must specify <code>Allow</code>.</p> </li> <li> <p> <code>Action</code> must specify <code>wafv2:CreateWebACL</code>, <code>wafv2:UpdateWebACL</code>, and <code>wafv2:PutFirewallManagerRuleGroups</code> and may optionally specify <code>wafv2:GetRuleGroup</code>. WAF rejects any extra actions or wildcard actions in the policy.</p> </li> <li> <p>The policy must not include a <code>Resource</code> parameter.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html">IAM Policies</a>. </p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutPermissionPolicyRequest' }),
)

export type PutPermissionPolicyRequest = v.InferOutput<typeof PutPermissionPolicyRequestSchema>

export const WAFInvalidPermissionPolicyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'WAFInvalidPermissionPolicyException' }),
)

export type WAFInvalidPermissionPolicyException = v.InferOutput<
  typeof WAFInvalidPermissionPolicyExceptionSchema
>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('An array of key:value pairs to associate with the resource.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
    ]),
    TagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(
        v.any(),
        v.description('An array of keys identifying the tags to disassociate from the resource.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateIPSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextLockToken: v.intersect([
        LockTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token used for optimistic locking. WAF returns this token to your <code>update</code> requests. You use <code>NextLockToken</code> in the same manner as you use <code>LockToken</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateIPSetResponse' }),
)

export type UpdateIPSetResponse = v.InferOutput<typeof UpdateIPSetResponseSchema>

export const UpdateIPSetRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
        ),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    Id: v.intersect([
      EntityIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        EntityDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('A description of the IP set that helps with identification. '),
        ),
      ]),
    ),
    Addresses: v.intersect([
      IPAddressesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Contains an array of strings that specifies zero or more IP addresses or blocks of IP addresses. All addresses must be specified using Classless Inter-Domain Routing (CIDR) notation. WAF supports all IPv4 and IPv6 CIDR ranges except for <code>/0</code>. </p> <p>Example address strings: </p> <ul> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p> <p>Example JSON <code>Addresses</code> specifications: </p> <ul> <li> <p>Empty array: <code>"Addresses": []</code> </p> </li> <li> <p>Array with one address: <code>"Addresses": ["192.0.2.44/32"]</code> </p> </li> <li> <p>Array with three addresses: <code>"Addresses": ["192.0.2.44/32", "192.0.2.0/24", "192.0.0.0/16"]</code> </p> </li> <li> <p>INVALID specification: <code>"Addresses": [""]</code> INVALID </p> </li> </ul>',
        ),
      ),
    ]),
    LockToken: v.intersect([
      LockTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateIPSetRequest' }),
)

export type UpdateIPSetRequest = v.InferOutput<typeof UpdateIPSetRequestSchema>

export const UpdateManagedRuleSetVersionExpiryDateResponseSchema = v.pipe(
  v.partial(
    v.object({
      ExpiringVersion: v.intersect([
        VersionKeyStringSchema,
        v.pipe(v.any(), v.description('The version that is set to expire. ')),
      ]),
      ExpiryTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The time that the version will expire. </p> <p>Times are in Coordinated Universal Time (UTC) format. UTC format includes the special designator, Z. For example, "2016-09-27T14:50Z". </p>',
          ),
        ),
      ]),
      NextLockToken: v.intersect([
        LockTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateManagedRuleSetVersionExpiryDateResponse' }),
)

export type UpdateManagedRuleSetVersionExpiryDateResponse = v.InferOutput<
  typeof UpdateManagedRuleSetVersionExpiryDateResponseSchema
>

export const UpdateManagedRuleSetVersionExpiryDateRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the managed rule set. You use this, along with the rule set ID, to identify the rule set.</p> <p>This name is assigned to the corresponding managed rule group, which your customers can access and use. </p>',
        ),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    Id: v.intersect([
      EntityIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the managed rule set. The ID is returned in the responses to commands like <code>list</code>. You provide it to operations like <code>get</code> and <code>update</code>.',
        ),
      ),
    ]),
    LockToken: v.intersect([
      LockTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        ),
      ),
    ]),
    VersionToExpire: v.intersect([
      VersionKeyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version that you want to remove from your list of offerings for the named managed rule group. ',
        ),
      ),
    ]),
    ExpiryTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The time that you want the version to expire.</p> <p>Times are in Coordinated Universal Time (UTC) format. UTC format includes the special designator, Z. For example, "2016-09-27T14:50Z". </p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateManagedRuleSetVersionExpiryDateRequest' }),
)

export type UpdateManagedRuleSetVersionExpiryDateRequest = v.InferOutput<
  typeof UpdateManagedRuleSetVersionExpiryDateRequestSchema
>

export const UpdateRegexPatternSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextLockToken: v.intersect([
        LockTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token used for optimistic locking. WAF returns this token to your <code>update</code> requests. You use <code>NextLockToken</code> in the same manner as you use <code>LockToken</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateRegexPatternSetResponse' }),
)

export type UpdateRegexPatternSetResponse = v.InferOutput<
  typeof UpdateRegexPatternSetResponseSchema
>

export const UpdateRegexPatternSetRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the set. You cannot change the name after you create the set.'),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    Id: v.intersect([
      EntityIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        EntityDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the set that helps with identification. ')),
      ]),
    ),
    RegularExpressionList: v.intersect([
      RegularExpressionListSchema,
      v.pipe(v.any(), v.description('<p/>')),
    ]),
    LockToken: v.intersect([
      LockTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateRegexPatternSetRequest' }),
)

export type UpdateRegexPatternSetRequest = v.InferOutput<typeof UpdateRegexPatternSetRequestSchema>

export const UpdateRuleGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextLockToken: v.intersect([
        LockTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token used for optimistic locking. WAF returns this token to your <code>update</code> requests. You use <code>NextLockToken</code> in the same manner as you use <code>LockToken</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateRuleGroupResponse' }),
)

export type UpdateRuleGroupResponse = v.InferOutput<typeof UpdateRuleGroupResponseSchema>

export const UpdateRuleGroupRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the rule group. You cannot change the name of a rule group after you create it.',
        ),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    Id: v.intersect([
      EntityIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the rule group. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        EntityDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('A description of the rule group that helps with identification. '),
        ),
      ]),
    ),
    Rules: v.optional(
      v.intersect([
        RulesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
          ),
        ),
      ]),
    ),
    VisibilityConfig: v.intersect([
      VisibilityConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
        ),
      ),
    ]),
    LockToken: v.intersect([
      LockTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        ),
      ),
    ]),
    CustomResponseBodies: v.optional(
      v.intersect([
        CustomResponseBodiesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the rule group, and then use them in the rules that you define in the rule group. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateRuleGroupRequest' }),
)

export type UpdateRuleGroupRequest = v.InferOutput<typeof UpdateRuleGroupRequestSchema>

export const UpdateWebACLResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextLockToken: v.intersect([
        LockTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token used for optimistic locking. WAF returns this token to your <code>update</code> requests. You use <code>NextLockToken</code> in the same manner as you use <code>LockToken</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateWebACLResponse' }),
)

export type UpdateWebACLResponse = v.InferOutput<typeof UpdateWebACLResponseSchema>

export const UpdateWebACLRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      EntityNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
        ),
      ),
    ]),
    Scope: v.intersect([
      ScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        ),
      ),
    ]),
    Id: v.intersect([
      EntityIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the web ACL. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        ),
      ),
    ]),
    DefaultAction: v.intersect([
      DefaultActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The action to perform if none of the <code>Rules</code> contained in the <code>WebACL</code> match. ',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        EntityDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('A description of the web ACL that helps with identification. '),
        ),
      ]),
    ),
    Rules: v.optional(
      v.intersect([
        RulesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
          ),
        ),
      ]),
    ),
    VisibilityConfig: v.intersect([
      VisibilityConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
        ),
      ),
    ]),
    LockToken: v.intersect([
      LockTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        ),
      ),
    ]),
    CustomResponseBodies: v.optional(
      v.intersect([
        CustomResponseBodiesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the web ACL, and then use them in the rules and default actions that you define in the web ACL. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
          ),
        ),
      ]),
    ),
    CaptchaConfig: v.optional(
      v.intersect([
        CaptchaConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies how WAF should handle <code>CAPTCHA</code> evaluations for rules that don't have their own <code>CaptchaConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>CaptchaConfig</code>. ",
          ),
        ),
      ]),
    ),
    ChallengeConfig: v.optional(
      v.intersect([
        ChallengeConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies how WAF should handle challenge evaluations for rules that don't have their own <code>ChallengeConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>ChallengeConfig</code>. ",
          ),
        ),
      ]),
    ),
    TokenDomains: v.optional(
      v.intersect([
        TokenDomainsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the domains that WAF should accept in a web request token. This enables the use of tokens across multiple protected websites. When WAF provides a token, it uses the domain of the Amazon Web Services resource that the web ACL is protecting. If you don\'t specify a list of token domains, WAF accepts tokens only for the domain of the protected resource. With a token domain list, WAF accepts the resource\'s host domain plus all domains in the token domain list, including their prefixed subdomains.</p> <p>Example JSON: <code>"TokenDomains": { "mywebsite.com", "myotherwebsite.com" }</code> </p> <p>Public suffixes aren\'t allowed. For example, you can\'t use <code>usa.gov</code> or <code>co.uk</code> as token domains.</p>',
          ),
        ),
      ]),
    ),
    AssociationConfig: v.optional(
      v.intersect([
        AssociationConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies custom configurations for the associations between the web ACL and protected resources. </p> <p>Use this to customize the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateWebACLRequest' }),
)

export type UpdateWebACLRequest = v.InferOutput<typeof UpdateWebACLRequestSchema>

export const AssociatedResourceTypeSchema = v.pipe(
  v.literal('CLOUDFRONT'),
  v.metadata({ ref: 'AssociatedResourceType' }),
)

export type AssociatedResourceType = v.InferOutput<typeof AssociatedResourceTypeSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
