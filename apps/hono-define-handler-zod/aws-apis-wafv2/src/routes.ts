import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AssociateWebACLResponseSchema = z.object({})

export type AssociateWebACLResponse = z.infer<typeof AssociateWebACLResponseSchema>

export const ResourceArnSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(20)
  .max(2048)

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const AssociateWebACLRequestSchema = z.object({
  WebACLArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the web ACL that you want to associate with the resource.',
      }),
  ),
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the resource to associate with the web ACL. </p> <p>The ARN must be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:<i>partition</i>:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Amazon API Gateway REST API: <code>arn:<i>partition</i>:apigateway:<i>region</i>::/restapis/<i>api-id</i>/stages/<i>stage-name</i> </code> </p> </li> <li> <p>For an AppSync GraphQL API: <code>arn:<i>partition</i>:appsync:<i>region</i>:<i>account-id</i>:apis/<i>GraphQLApiId</i> </code> </p> </li> <li> <p>For an Amazon Cognito user pool: <code>arn:<i>partition</i>:cognito-idp:<i>region</i>:<i>account-id</i>:userpool/<i>user-pool-id</i> </code> </p> </li> <li> <p>For an App Runner service: <code>arn:<i>partition</i>:apprunner:<i>region</i>:<i>account-id</i>:service/<i>apprunner-service-name</i>/<i>apprunner-service-id</i> </code> </p> </li> </ul>',
      }),
  ),
})

export type AssociateWebACLRequest = z.infer<typeof AssociateWebACLRequestSchema>

export const WAFInternalErrorExceptionSchema = z.any()

export type WAFInternalErrorException = z.infer<typeof WAFInternalErrorExceptionSchema>

export const WAFInvalidParameterExceptionSchema = z.any()

export type WAFInvalidParameterException = z.infer<typeof WAFInvalidParameterExceptionSchema>

export const WAFNonexistentItemExceptionSchema = z.any()

export type WAFNonexistentItemException = z.infer<typeof WAFNonexistentItemExceptionSchema>

export const WAFUnavailableEntityExceptionSchema = z.any()

export type WAFUnavailableEntityException = z.infer<typeof WAFUnavailableEntityExceptionSchema>

export const WAFInvalidOperationExceptionSchema = z.any()

export type WAFInvalidOperationException = z.infer<typeof WAFInvalidOperationExceptionSchema>

export const ConsumedCapacitySchema = z.int().min(0)

export type ConsumedCapacity = z.infer<typeof ConsumedCapacitySchema>

export const CheckCapacityResponseSchema = z.object({
  Capacity: z
    .intersection(
      ConsumedCapacitySchema,
      z.any().meta({ description: 'The capacity required by the rules and scope.' }),
    )
    .exactOptional(),
})

export type CheckCapacityResponse = z.infer<typeof CheckCapacityResponseSchema>

export const ScopeSchema = z.enum(['CLOUDFRONT', 'REGIONAL'])

export type Scope = z.infer<typeof ScopeSchema>

export const EntityNameSchema = z
  .string()
  .regex(/^[\w\-]+$/)
  .min(1)
  .max(128)

export type EntityName = z.infer<typeof EntityNameSchema>

export const RulePrioritySchema = z.int().min(0)

export type RulePriority = z.infer<typeof RulePrioritySchema>

export const SearchStringSchema = z.string()

export type SearchString = z.infer<typeof SearchStringSchema>

export const FieldToMatchDataSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(64)

export type FieldToMatchData = z.infer<typeof FieldToMatchDataSchema>

export const SingleHeaderSchema = z
  .object({
    Name: z.intersection(
      FieldToMatchDataSchema,
      z.any().meta({ description: 'The name of the query header to inspect.' }),
    ),
  })
  .meta({
    description:
      '<p>Inspect one of the headers in the web request, identified by name, for example, <code>User-Agent</code> or <code>Referer</code>. The name isn\'t case sensitive.</p> <p>You can filter and inspect all headers with the <code>FieldToMatch</code> setting <code>Headers</code>.</p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>Example JSON: <code>"SingleHeader": { "Name": "haystack" }</code> </p>',
  })

export type SingleHeader = z.infer<typeof SingleHeaderSchema>

export const SingleQueryArgumentSchema = z
  .object({
    Name: z.intersection(
      FieldToMatchDataSchema,
      z.any().meta({ description: 'The name of the query argument to inspect.' }),
    ),
  })
  .meta({
    description:
      '<p>Inspect one query argument in the web request, identified by name, for example <i>UserName</i> or <i>SalesRegion</i>. The name isn\'t case sensitive. </p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>Example JSON: <code>"SingleQueryArgument": { "Name": "myArgument" }</code> </p>',
  })

export type SingleQueryArgument = z.infer<typeof SingleQueryArgumentSchema>

export const AllQueryArgumentsSchema = z
  .object({})
  .meta({
    description:
      '<p>Inspect all query arguments of the web request. </p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"AllQueryArguments": {}</code> </p>',
  })

export type AllQueryArguments = z.infer<typeof AllQueryArgumentsSchema>

export const UriPathSchema = z
  .object({})
  .meta({
    description:
      '<p>Inspect the path component of the URI of the web request. This is the part of the web request that identifies a resource. For example, <code>/images/daily-ad.jpg</code>.</p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"UriPath": {}</code> </p>',
  })

export type UriPath = z.infer<typeof UriPathSchema>

export const QueryStringSchema = z
  .object({})
  .meta({
    description:
      '<p>Inspect the query string of the web request. This is the part of a URL that appears after a <code>?</code> character, if any.</p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"QueryString": {}</code> </p>',
  })

export type QueryString = z.infer<typeof QueryStringSchema>

export const OversizeHandlingSchema = z.enum(['CONTINUE', 'MATCH', 'NO_MATCH'])

export type OversizeHandling = z.infer<typeof OversizeHandlingSchema>

export const BodySchema = z
  .object({
    OversizeHandling: z
      .intersection(
        OversizeHandlingSchema,
        z
          .any()
          .meta({
            description:
              '<p>What WAF should do if the body is larger than WAF can inspect. WAF does not support inspecting the entire contents of the web request body if the body exceeds the limit for the resource type. If the body is larger than the limit, the underlying host service only forwards the contents that are below the limit to WAF for inspection. </p> <p>The default limit is 8 KB (8,192 kilobytes) for regional resources and 16 KB (16,384 kilobytes) for CloudFront distributions. For CloudFront distributions, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional processing fees. </p> <p>The options for oversize handling are the following:</p> <ul> <li> <p> <code>CONTINUE</code> - Inspect the body normally, according to the rule inspection criteria. </p> </li> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul> <p>You can combine the <code>MATCH</code> or <code>NO_MATCH</code> settings for oversize handling with your rule and web ACL action settings, so that you block any request whose body is over the limit. </p> <p>Default: <code>CONTINUE</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Inspect the body of the web request. The body immediately follows the request headers.</p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p>',
  })

export type Body = z.infer<typeof BodySchema>

export const MethodSchema = z
  .object({})
  .meta({
    description:
      '<p>Inspect the HTTP method of the web request. The method indicates the type of operation that the request is asking the origin to perform. </p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"Method": {}</code> </p>',
  })

export type Method = z.infer<typeof MethodSchema>

export const AllSchema = z
  .object({})
  .meta({
    description:
      '<p>Inspect all of the elements that WAF has parsed and extracted from the web request component that you\'ve identified in your <a>FieldToMatch</a> specifications. </p> <p>This is used only in the <a>FieldToMatch</a> specification for some web request component types. </p> <p>JSON specification: <code>"All": {}</code> </p>',
  })

export type All = z.infer<typeof AllSchema>

export const JsonPointerPathSchema = z
  .string()
  .regex(/([\/])|([\/](([^~])|(~[01]))+)/)
  .min(1)
  .max(512)

export type JsonPointerPath = z.infer<typeof JsonPointerPathSchema>

export const JsonPointerPathsSchema = z.array(JsonPointerPathSchema).min(1)

export type JsonPointerPaths = z.infer<typeof JsonPointerPathsSchema>

export const JsonMatchPatternSchema = z
  .object({
    All: z
      .intersection(
        AllSchema,
        z
          .any()
          .meta({
            description:
              '<p>Match all of the elements. See also <code>MatchScope</code> in <a>JsonBody</a>. </p> <p>You must specify either this setting or the <code>IncludedPaths</code> setting, but not both.</p>',
          }),
      )
      .exactOptional(),
    IncludedPaths: z
      .intersection(
        JsonPointerPathsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Match only the specified include paths. See also <code>MatchScope</code> in <a>JsonBody</a>. </p> <p>Provide the include paths using JSON Pointer syntax. For example, <code>"IncludedPaths": ["/dogs/0/name", "/dogs/1/name"]</code>. For information about this syntax, see the Internet Engineering Task Force (IETF) documentation <a href="https://tools.ietf.org/html/rfc6901">JavaScript Object Notation (JSON) Pointer</a>. </p> <p>You must specify either this setting or the <code>All</code> setting, but not both.</p> <note> <p>Don\'t use this option to include all paths. Instead, use the <code>All</code> setting. </p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The patterns to look for in the JSON body. WAF inspects the results of these pattern matches against the rule inspection criteria. This is used with the <a>FieldToMatch</a> option <code>JsonBody</code>. ',
  })

export type JsonMatchPattern = z.infer<typeof JsonMatchPatternSchema>

export const JsonMatchScopeSchema = z.enum(['ALL', 'KEY', 'VALUE'])

export type JsonMatchScope = z.infer<typeof JsonMatchScopeSchema>

export const BodyParsingFallbackBehaviorSchema = z.enum(['MATCH', 'NO_MATCH', 'EVALUATE_AS_STRING'])

export type BodyParsingFallbackBehavior = z.infer<typeof BodyParsingFallbackBehaviorSchema>

export const JsonBodySchema = z
  .object({
    MatchPattern: z.intersection(
      JsonMatchPatternSchema,
      z
        .any()
        .meta({
          description:
            'The patterns to look for in the JSON body. WAF inspects the results of these pattern matches against the rule inspection criteria. ',
        }),
    ),
    MatchScope: z.intersection(
      JsonMatchScopeSchema,
      z
        .any()
        .meta({
          description:
            'The parts of the JSON to match against using the <code>MatchPattern</code>. If you specify <code>All</code>, WAF matches against keys and values. ',
        }),
    ),
    InvalidFallbackBehavior: z
      .intersection(
        BodyParsingFallbackBehaviorSchema,
        z
          .any()
          .meta({
            description:
              '<p>What WAF should do if it fails to completely parse the JSON body. The options are the following:</p> <ul> <li> <p> <code>EVALUATE_AS_STRING</code> - Inspect the body as plain text. WAF applies the text transformations and inspection criteria that you defined for the JSON inspection to the body text string.</p> </li> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul> <p>If you don\'t provide this setting, WAF parses and evaluates the content only up to the first parsing failure that it encounters. </p> <p>WAF does its best to parse the entire JSON body, but might be forced to stop for reasons such as invalid characters, duplicate keys, truncation, and any content whose root node isn\'t an object or an array. </p> <p>WAF parses the JSON in the following examples as two valid key, value pairs: </p> <ul> <li> <p>Missing comma: <code>{"key1":"value1""key2":"value2"}</code> </p> </li> <li> <p>Missing colon: <code>{"key1":"value1","key2""value2"}</code> </p> </li> <li> <p>Extra colons: <code>{"key1"::"value1","key2""value2"}</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    OversizeHandling: z
      .intersection(
        OversizeHandlingSchema,
        z
          .any()
          .meta({
            description:
              '<p>What WAF should do if the body is larger than WAF can inspect. WAF does not support inspecting the entire contents of the web request body if the body exceeds the limit for the resource type. If the body is larger than the limit, the underlying host service only forwards the contents that are below the limit to WAF for inspection. </p> <p>The default limit is 8 KB (8,192 kilobytes) for regional resources and 16 KB (16,384 kilobytes) for CloudFront distributions. For CloudFront distributions, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional processing fees. </p> <p>The options for oversize handling are the following:</p> <ul> <li> <p> <code>CONTINUE</code> - Inspect the body normally, according to the rule inspection criteria. </p> </li> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul> <p>You can combine the <code>MATCH</code> or <code>NO_MATCH</code> settings for oversize handling with your rule and web ACL action settings, so that you block any request whose body is over the limit. </p> <p>Default: <code>CONTINUE</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Inspect the body of the web request as JSON. The body immediately follows the request headers. </p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>Use the specifications in this object to indicate which parts of the JSON body to inspect using the rule\'s inspection criteria. WAF inspects only the parts of the JSON that result from the matches that you indicate. </p> <p>Example JSON: <code>"JsonBody": { "MatchPattern": { "All": {} }, "MatchScope": "ALL" }</code> </p>',
  })

export type JsonBody = z.infer<typeof JsonBodySchema>

export const HeaderNamesSchema = z.array(FieldToMatchDataSchema).min(1).max(199)

export type HeaderNames = z.infer<typeof HeaderNamesSchema>

export const HeaderMatchPatternSchema = z
  .object({
    All: z
      .intersection(AllSchema, z.any().meta({ description: 'Inspect all headers. ' }))
      .exactOptional(),
    IncludedHeaders: z
      .intersection(
        HeaderNamesSchema,
        z
          .any()
          .meta({
            description:
              'Inspect only the headers that have a key that matches one of the strings specified here. ',
          }),
      )
      .exactOptional(),
    ExcludedHeaders: z
      .intersection(
        HeaderNamesSchema,
        z
          .any()
          .meta({
            description:
              "Inspect only the headers whose keys don't match any of the strings specified here. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The filter to use to identify the subset of headers to inspect in a web request. </p> <p>You must specify exactly one setting: either <code>All</code>, <code>IncludedHeaders</code>, or <code>ExcludedHeaders</code>.</p> <p>Example JSON: <code>"MatchPattern": { "ExcludedHeaders": {"KeyToExclude1", "KeyToExclude2"} }</code> </p>',
  })

export type HeaderMatchPattern = z.infer<typeof HeaderMatchPatternSchema>

export const MapMatchScopeSchema = z.enum(['ALL', 'KEY', 'VALUE'])

export type MapMatchScope = z.infer<typeof MapMatchScopeSchema>

export const HeadersSchema = z
  .object({
    MatchPattern: z.intersection(
      HeaderMatchPatternSchema,
      z
        .any()
        .meta({
          description:
            '<p>The filter to use to identify the subset of headers to inspect in a web request. </p> <p>You must specify exactly one setting: either <code>All</code>, <code>IncludedHeaders</code>, or <code>ExcludedHeaders</code>.</p> <p>Example JSON: <code>"MatchPattern": { "ExcludedHeaders": {"KeyToExclude1", "KeyToExclude2"} }</code> </p>',
        }),
    ),
    MatchScope: z.intersection(
      MapMatchScopeSchema,
      z
        .any()
        .meta({
          description:
            'The parts of the headers to match with the rule inspection criteria. If you specify <code>All</code>, WAF inspects both keys and values. ',
        }),
    ),
    OversizeHandling: z.intersection(
      OversizeHandlingSchema,
      z
        .any()
        .meta({
          description:
            '<p>What WAF should do if the headers of the request are larger than WAF can inspect. WAF does not support inspecting the entire contents of request headers when they exceed 8 KB (8192 bytes) or 200 total headers. The underlying host service forwards a maximum of 200 headers and at most 8 KB of header contents to WAF. </p> <p>The options for oversize handling are the following:</p> <ul> <li> <p> <code>CONTINUE</code> - Inspect the headers normally, according to the rule inspection criteria. </p> </li> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Inspect all headers in the web request. You can specify the parts of the headers to inspect and you can narrow the set of headers to inspect by including or excluding specific keys.</p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>If you want to inspect just the value of a single header, use the <code>SingleHeader</code> <code>FieldToMatch</code> setting instead.</p> <p>Example JSON: <code>"Headers": { "MatchPattern": { "All": {} }, "MatchScope": "KEY", "OversizeHandling": "MATCH" }</code> </p>',
  })

export type Headers = z.infer<typeof HeadersSchema>

export const SingleCookieNameSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(60)

export type SingleCookieName = z.infer<typeof SingleCookieNameSchema>

export const CookieNamesSchema = z.array(SingleCookieNameSchema).min(1).max(199)

export type CookieNames = z.infer<typeof CookieNamesSchema>

export const CookieMatchPatternSchema = z
  .object({
    All: z
      .intersection(AllSchema, z.any().meta({ description: 'Inspect all cookies. ' }))
      .exactOptional(),
    IncludedCookies: z
      .intersection(
        CookieNamesSchema,
        z
          .any()
          .meta({
            description:
              'Inspect only the cookies that have a key that matches one of the strings specified here. ',
          }),
      )
      .exactOptional(),
    ExcludedCookies: z
      .intersection(
        CookieNamesSchema,
        z
          .any()
          .meta({
            description:
              "Inspect only the cookies whose keys don't match any of the strings specified here. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The filter to use to identify the subset of cookies to inspect in a web request. </p> <p>You must specify exactly one setting: either <code>All</code>, <code>IncludedCookies</code>, or <code>ExcludedCookies</code>.</p> <p>Example JSON: <code>"MatchPattern": { "IncludedCookies": {"KeyToInclude1", "KeyToInclude2", "KeyToInclude3"} }</code> </p>',
  })

export type CookieMatchPattern = z.infer<typeof CookieMatchPatternSchema>

export const CookiesSchema = z
  .object({
    MatchPattern: z.intersection(
      CookieMatchPatternSchema,
      z
        .any()
        .meta({
          description:
            '<p>The filter to use to identify the subset of cookies to inspect in a web request. </p> <p>You must specify exactly one setting: either <code>All</code>, <code>IncludedCookies</code>, or <code>ExcludedCookies</code>.</p> <p>Example JSON: <code>"MatchPattern": { "IncludedCookies": {"KeyToInclude1", "KeyToInclude2", "KeyToInclude3"} }</code> </p>',
        }),
    ),
    MatchScope: z.intersection(
      MapMatchScopeSchema,
      z
        .any()
        .meta({
          description:
            'The parts of the cookies to inspect with the rule inspection criteria. If you specify <code>All</code>, WAF inspects both keys and values. ',
        }),
    ),
    OversizeHandling: z.intersection(
      OversizeHandlingSchema,
      z
        .any()
        .meta({
          description:
            '<p>What WAF should do if the cookies of the request are larger than WAF can inspect. WAF does not support inspecting the entire contents of request cookies when they exceed 8 KB (8192 bytes) or 200 total cookies. The underlying host service forwards a maximum of 200 cookies and at most 8 KB of cookie contents to WAF. </p> <p>The options for oversize handling are the following:</p> <ul> <li> <p> <code>CONTINUE</code> - Inspect the cookies normally, according to the rule inspection criteria. </p> </li> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Inspect the cookies in the web request. You can specify the parts of the cookies to inspect and you can narrow the set of cookies to inspect by including or excluding specific keys.</p> <p>This is used to indicate the web request component to inspect, in the <a>FieldToMatch</a> specification. </p> <p>Example JSON: <code>"Cookies": { "MatchPattern": { "All": {} }, "MatchScope": "KEY", "OversizeHandling": "MATCH" }</code> </p>',
  })

export type Cookies = z.infer<typeof CookiesSchema>

export const FieldToMatchSchema = z
  .object({
    SingleHeader: z
      .intersection(
        SingleHeaderSchema,
        z
          .any()
          .meta({
            description:
              '<p>Inspect a single header. Provide the name of the header to inspect, for example, <code>User-Agent</code> or <code>Referer</code>. This setting isn\'t case sensitive.</p> <p>Example JSON: <code>"SingleHeader": { "Name": "haystack" }</code> </p> <p>Alternately, you can filter and inspect all headers with the <code>Headers</code> <code>FieldToMatch</code> setting. </p>',
          }),
      )
      .exactOptional(),
    SingleQueryArgument: z
      .intersection(
        SingleQueryArgumentSchema,
        z
          .any()
          .meta({
            description:
              '<p>Inspect a single query argument. Provide the name of the query argument to inspect, such as <i>UserName</i> or <i>SalesRegion</i>. The name can be up to 30 characters long and isn\'t case sensitive. </p> <p>Example JSON: <code>"SingleQueryArgument": { "Name": "myArgument" }</code> </p>',
          }),
      )
      .exactOptional(),
    AllQueryArguments: z
      .intersection(
        AllQueryArgumentsSchema,
        z.any().meta({ description: 'Inspect all query arguments. ' }),
      )
      .exactOptional(),
    UriPath: z
      .intersection(
        UriPathSchema,
        z
          .any()
          .meta({
            description:
              'Inspect the request URI path. This is the part of the web request that identifies a resource, for example, <code>/images/daily-ad.jpg</code>.',
          }),
      )
      .exactOptional(),
    QueryString: z
      .intersection(
        QueryStringSchema,
        z
          .any()
          .meta({
            description:
              'Inspect the query string. This is the part of a URL that appears after a <code>?</code> character, if any.',
          }),
      )
      .exactOptional(),
    Body: z
      .intersection(
        BodySchema,
        z
          .any()
          .meta({
            description:
              "<p>Inspect the request body as plain text. The request body immediately follows the request headers. This is the part of a request that contains any additional data that you want to send to your web server as the HTTP request body, such as data from a form. </p> <p>A limited amount of the request body is forwarded to WAF for inspection by the underlying host service. For regional resources, the limit is 8 KB (8,192 kilobytes) and for CloudFront distributions, the limit is 16 KB (16,384 kilobytes). For CloudFront distributions, you can increase the limit in the web ACL's <code>AssociationConfig</code>, for additional processing fees. </p> <p>For information about how to handle oversized request bodies, see the <code>Body</code> object configuration. </p>",
          }),
      )
      .exactOptional(),
    Method: z
      .intersection(
        MethodSchema,
        z
          .any()
          .meta({
            description:
              'Inspect the HTTP method. The method indicates the type of operation that the request is asking the origin to perform. ',
          }),
      )
      .exactOptional(),
    JsonBody: z
      .intersection(
        JsonBodySchema,
        z
          .any()
          .meta({
            description:
              "<p>Inspect the request body as JSON. The request body immediately follows the request headers. This is the part of a request that contains any additional data that you want to send to your web server as the HTTP request body, such as data from a form. </p> <p>A limited amount of the request body is forwarded to WAF for inspection by the underlying host service. For regional resources, the limit is 8 KB (8,192 kilobytes) and for CloudFront distributions, the limit is 16 KB (16,384 kilobytes). For CloudFront distributions, you can increase the limit in the web ACL's <code>AssociationConfig</code>, for additional processing fees. </p> <p>For information about how to handle oversized request bodies, see the <code>JsonBody</code> object configuration. </p>",
          }),
      )
      .exactOptional(),
    Headers: z
      .intersection(
        HeadersSchema,
        z
          .any()
          .meta({
            description:
              "<p>Inspect the request headers. You must configure scope and pattern matching filters in the <code>Headers</code> object, to define the set of headers to and the parts of the headers that WAF inspects. </p> <p>Only the first 8 KB (8192 bytes) of a request's headers and only the first 200 headers are forwarded to WAF for inspection by the underlying host service. You must configure how to handle any oversize header content in the <code>Headers</code> object. WAF applies the pattern matching filters to the headers that it receives from the underlying host service. </p>",
          }),
      )
      .exactOptional(),
    Cookies: z
      .intersection(
        CookiesSchema,
        z
          .any()
          .meta({
            description:
              "<p>Inspect the request cookies. You must configure scope and pattern matching filters in the <code>Cookies</code> object, to define the set of cookies and the parts of the cookies that WAF inspects. </p> <p>Only the first 8 KB (8192 bytes) of a request's cookies and only the first 200 cookies are forwarded to WAF for inspection by the underlying host service. You must configure how to handle any oversize cookie content in the <code>Cookies</code> object. WAF applies the pattern matching filters to the cookies that it receives from the underlying host service. </p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The part of the web request that you want WAF to inspect. Include the single <code>FieldToMatch</code> type that you want to inspect, with additional specifications as needed, according to the type. You specify a single request component in <code>FieldToMatch</code> for each rule statement that requires it. To inspect more than one component of the web request, create a separate rule statement for each component.</p> <p>Example JSON for a <code>QueryString</code> field to match: </p> <p> <code> "FieldToMatch": { "QueryString": {} }</code> </p> <p>Example JSON for a <code>Method</code> field to match specification:</p> <p> <code> "FieldToMatch": { "Method": { "Name": "DELETE" } }</code> </p>',
  })

export type FieldToMatch = z.infer<typeof FieldToMatchSchema>

export const TextTransformationPrioritySchema = z.int().min(0)

export type TextTransformationPriority = z.infer<typeof TextTransformationPrioritySchema>

export const TextTransformationTypeSchema = z.enum([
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
])

export type TextTransformationType = z.infer<typeof TextTransformationTypeSchema>

export const TextTransformationSchema = z
  .object({
    Priority: z.intersection(
      TextTransformationPrioritySchema,
      z
        .any()
        .meta({
          description:
            "Sets the relative processing order for multiple transformations that are defined for a rule statement. WAF processes all transformations, from lowest priority to highest, before inspecting the transformed content. The priorities don't need to be consecutive, but they must all be different. ",
        }),
    ),
    Type: z.intersection(
      TextTransformationTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>You can specify the following transformation types:</p> <p> <b>BASE64_DECODE</b> - Decode a <code>Base64</code>-encoded string.</p> <p> <b>BASE64_DECODE_EXT</b> - Decode a <code>Base64</code>-encoded string, but use a forgiving implementation that ignores characters that aren't valid.</p> <p> <b>CMD_LINE</b> - Command-line transformations. These are helpful in reducing effectiveness of attackers who inject an operating system command-line command and use unusual formatting to disguise some or all of the command. </p> <ul> <li> <p>Delete the following characters: <code>\\ \" ' ^</code> </p> </li> <li> <p>Delete spaces before the following characters: <code>/ (</code> </p> </li> <li> <p>Replace the following characters with a space: <code>, ;</code> </p> </li> <li> <p>Replace multiple spaces with one space</p> </li> <li> <p>Convert uppercase letters (A-Z) to lowercase (a-z)</p> </li> </ul> <p> <b>COMPRESS_WHITE_SPACE</b> - Replace these characters with a space character (decimal 32): </p> <ul> <li> <p> <code>\\f</code>, formfeed, decimal 12</p> </li> <li> <p> <code>\\t</code>, tab, decimal 9</p> </li> <li> <p> <code>\\n</code>, newline, decimal 10</p> </li> <li> <p> <code>\\r</code>, carriage return, decimal 13</p> </li> <li> <p> <code>\\v</code>, vertical tab, decimal 11</p> </li> <li> <p>Non-breaking space, decimal 160</p> </li> </ul> <p> <code>COMPRESS_WHITE_SPACE</code> also replaces multiple spaces with one space.</p> <p> <b>CSS_DECODE</b> - Decode characters that were encoded using CSS 2.x escape rules <code>syndata.html#characters</code>. This function uses up to two bytes in the decoding process, so it can help to uncover ASCII characters that were encoded using CSS encoding that wouldn’t typically be encoded. It's also useful in countering evasion, which is a combination of a backslash and non-hexadecimal characters. For example, <code>ja\\vascript</code> for javascript. </p> <p> <b>ESCAPE_SEQ_DECODE</b> - Decode the following ANSI C escape sequences: <code>\\a</code>, <code>\\b</code>, <code>\\f</code>, <code>\\n</code>, <code>\\r</code>, <code>\\t</code>, <code>\\v</code>, <code>\\\\</code>, <code>\\?</code>, <code>\\'</code>, <code>\\\"</code>, <code>\\xHH</code> (hexadecimal), <code>\\0OOO</code> (octal). Encodings that aren't valid remain in the output. </p> <p> <b>HEX_DECODE</b> - Decode a string of hexadecimal characters into a binary.</p> <p> <b>HTML_ENTITY_DECODE</b> - Replace HTML-encoded characters with unencoded characters. <code>HTML_ENTITY_DECODE</code> performs these operations: </p> <ul> <li> <p>Replaces <code>(ampersand)quot;</code> with <code>\"</code> </p> </li> <li> <p>Replaces <code>(ampersand)nbsp;</code> with a non-breaking space, decimal 160</p> </li> <li> <p>Replaces <code>(ampersand)lt;</code> with a \"less than\" symbol</p> </li> <li> <p>Replaces <code>(ampersand)gt;</code> with <code>&gt;</code> </p> </li> <li> <p>Replaces characters that are represented in hexadecimal format, <code>(ampersand)#xhhhh;</code>, with the corresponding characters</p> </li> <li> <p>Replaces characters that are represented in decimal format, <code>(ampersand)#nnnn;</code>, with the corresponding characters</p> </li> </ul> <p> <b>JS_DECODE</b> - Decode JavaScript escape sequences. If a <code>\\</code> <code>u</code> <code>HHHH</code> code is in the full-width ASCII code range of <code>FF01-FF5E</code>, then the higher byte is used to detect and adjust the lower byte. If not, only the lower byte is used and the higher byte is zeroed, causing a possible loss of information. </p> <p> <b>LOWERCASE</b> - Convert uppercase letters (A-Z) to lowercase (a-z). </p> <p> <b>MD5</b> - Calculate an MD5 hash from the data in the input. The computed hash is in a raw binary form. </p> <p> <b>NONE</b> - Specify <code>NONE</code> if you don't want any text transformations. </p> <p> <b>NORMALIZE_PATH</b> - Remove multiple slashes, directory self-references, and directory back-references that are not at the beginning of the input from an input string. </p> <p> <b>NORMALIZE_PATH_WIN</b> - This is the same as <code>NORMALIZE_PATH</code>, but first converts backslash characters to forward slashes. </p> <p> <b>REMOVE_NULLS</b> - Remove all <code>NULL</code> bytes from the input. </p> <p> <b>REPLACE_COMMENTS</b> - Replace each occurrence of a C-style comment (<code>/* ... */</code>) with a single space. Multiple consecutive occurrences are not compressed. Unterminated comments are also replaced with a space (ASCII 0x20). However, a standalone termination of a comment (<code>*/</code>) is not acted upon. </p> <p> <b>REPLACE_NULLS</b> - Replace NULL bytes in the input with space characters (ASCII <code>0x20</code>). </p> <p> <b>SQL_HEX_DECODE</b> - Decode SQL hex data. Example (<code>0x414243</code>) will be decoded to (<code>ABC</code>).</p> <p> <b>URL_DECODE</b> - Decode a URL-encoded value. </p> <p> <b>URL_DECODE_UNI</b> - Like <code>URL_DECODE</code>, but with support for Microsoft-specific <code>%u</code> encoding. If the code is in the full-width ASCII code range of <code>FF01-FF5E</code>, the higher byte is used to detect and adjust the lower byte. Otherwise, only the lower byte is used and the higher byte is zeroed. </p> <p> <b>UTF8_TO_UNICODE</b> - Convert all UTF-8 character sequences to Unicode. This helps input normalization, and minimizing false-positives and false-negatives for non-English languages.</p>",
        }),
    ),
  })
  .meta({
    description:
      'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. ',
  })

export type TextTransformation = z.infer<typeof TextTransformationSchema>

export const TextTransformationsSchema = z.array(TextTransformationSchema).min(1)

export type TextTransformations = z.infer<typeof TextTransformationsSchema>

export const PositionalConstraintSchema = z.enum([
  'EXACTLY',
  'STARTS_WITH',
  'ENDS_WITH',
  'CONTAINS',
  'CONTAINS_WORD',
])

export type PositionalConstraint = z.infer<typeof PositionalConstraintSchema>

export const ByteMatchStatementSchema = z
  .object({
    SearchString: z.intersection(
      SearchStringSchema,
      z
        .any()
        .meta({
          description:
            "<p>A string value that you want WAF to search for. WAF searches only in the part of web requests that you designate for inspection in <a>FieldToMatch</a>. The maximum length of the value is 200 bytes.</p> <p>Valid values depend on the component that you specify for inspection in <code>FieldToMatch</code>:</p> <ul> <li> <p> <code>Method</code>: The HTTP method that you want WAF to search for. This indicates the type of operation specified in the request. </p> </li> <li> <p> <code>UriPath</code>: The value that you want WAF to search for in the URI path, for example, <code>/images/daily-ad.jpg</code>. </p> </li> </ul> <p>If <code>SearchString</code> includes alphabetic characters A-Z and a-z, note that the value is case sensitive.</p> <p> <b>If you're using the WAF API</b> </p> <p>Specify a base64-encoded version of the value. The maximum length of the value before you base64-encode it is 200 bytes.</p> <p>For example, suppose the value of <code>Type</code> is <code>HEADER</code> and the value of <code>Data</code> is <code>User-Agent</code>. If you want to search the <code>User-Agent</code> header for the value <code>BadBot</code>, you base64-encode <code>BadBot</code> using MIME base64-encoding and include the resulting value, <code>QmFkQm90</code>, in the value of <code>SearchString</code>.</p> <p> <b>If you're using the CLI or one of the Amazon Web Services SDKs</b> </p> <p>The value that you want WAF to search for. The SDK automatically base64 encodes the value.</p>",
        }),
    ),
    FieldToMatch: z.intersection(
      FieldToMatchSchema,
      z.any().meta({ description: 'The part of the web request that you want WAF to inspect. ' }),
    ),
    TextTransformations: z.intersection(
      TextTransformationsSchema,
      z
        .any()
        .meta({
          description:
            'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
        }),
    ),
    PositionalConstraint: z.intersection(
      PositionalConstraintSchema,
      z
        .any()
        .meta({
          description:
            "<p>The area within the portion of the web request that you want WAF to search for <code>SearchString</code>. Valid values include the following:</p> <p> <b>CONTAINS</b> </p> <p>The specified part of the web request must include the value of <code>SearchString</code>, but the location doesn't matter.</p> <p> <b>CONTAINS_WORD</b> </p> <p>The specified part of the web request must include the value of <code>SearchString</code>, and <code>SearchString</code> must contain only alphanumeric characters or underscore (A-Z, a-z, 0-9, or _). In addition, <code>SearchString</code> must be a word, which means that both of the following are true:</p> <ul> <li> <p> <code>SearchString</code> is at the beginning of the specified part of the web request or is preceded by a character other than an alphanumeric character or underscore (_). Examples include the value of a header and <code>;BadBot</code>.</p> </li> <li> <p> <code>SearchString</code> is at the end of the specified part of the web request or is followed by a character other than an alphanumeric character or underscore (_), for example, <code>BadBot;</code> and <code>-BadBot;</code>.</p> </li> </ul> <p> <b>EXACTLY</b> </p> <p>The value of the specified part of the web request must exactly match the value of <code>SearchString</code>.</p> <p> <b>STARTS_WITH</b> </p> <p>The value of <code>SearchString</code> must appear at the beginning of the specified part of the web request.</p> <p> <b>ENDS_WITH</b> </p> <p>The value of <code>SearchString</code> must appear at the end of the specified part of the web request.</p>",
        }),
    ),
  })
  .meta({
    description:
      'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
  })

export type ByteMatchStatement = z.infer<typeof ByteMatchStatementSchema>

export const SensitivityLevelSchema = z.enum(['LOW', 'HIGH'])

export type SensitivityLevel = z.infer<typeof SensitivityLevelSchema>

export const SqliMatchStatementSchema = z
  .object({
    FieldToMatch: z.intersection(
      FieldToMatchSchema,
      z.any().meta({ description: 'The part of the web request that you want WAF to inspect. ' }),
    ),
    TextTransformations: z.intersection(
      TextTransformationsSchema,
      z
        .any()
        .meta({
          description:
            'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
        }),
    ),
    SensitivityLevel: z
      .intersection(
        SensitivityLevelSchema,
        z
          .any()
          .meta({
            description:
              '<p>The sensitivity that you want WAF to use to inspect for SQL injection attacks. </p> <p> <code>HIGH</code> detects more attacks, but might generate more false positives, especially if your web requests frequently contain unusual strings. For information about identifying and mitigating false positives, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-testing.html">Testing and tuning</a> in the <i>WAF Developer Guide</i>.</p> <p> <code>LOW</code> is generally a better choice for resources that already have other protections against SQL injection attacks or that have a low tolerance for false positives. </p> <p>Default: <code>LOW</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
  })

export type SqliMatchStatement = z.infer<typeof SqliMatchStatementSchema>

export const XssMatchStatementSchema = z
  .object({
    FieldToMatch: z.intersection(
      FieldToMatchSchema,
      z.any().meta({ description: 'The part of the web request that you want WAF to inspect. ' }),
    ),
    TextTransformations: z.intersection(
      TextTransformationsSchema,
      z
        .any()
        .meta({
          description:
            'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
        }),
    ),
  })
  .meta({
    description:
      'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
  })

export type XssMatchStatement = z.infer<typeof XssMatchStatementSchema>

export const ComparisonOperatorSchema = z.enum(['EQ', 'NE', 'LE', 'LT', 'GE', 'GT'])

export type ComparisonOperator = z.infer<typeof ComparisonOperatorSchema>

export const SizeSchema = z.int().min(0).max(21474836480)

export type Size = z.infer<typeof SizeSchema>

export const SizeConstraintStatementSchema = z
  .object({
    FieldToMatch: z.intersection(
      FieldToMatchSchema,
      z.any().meta({ description: 'The part of the web request that you want WAF to inspect. ' }),
    ),
    ComparisonOperator: z.intersection(
      ComparisonOperatorSchema,
      z
        .any()
        .meta({
          description: 'The operator to use to compare the request part to the size setting. ',
        }),
    ),
    Size: z.intersection(
      SizeSchema,
      z
        .any()
        .meta({
          description:
            'The size, in byte, to compare to the request part, after any transformations.',
        }),
    ),
    TextTransformations: z.intersection(
      TextTransformationsSchema,
      z
        .any()
        .meta({
          description:
            'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
        }),
    ),
  })
  .meta({
    description:
      '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
  })

export type SizeConstraintStatement = z.infer<typeof SizeConstraintStatementSchema>

export const CountryCodeSchema = z.enum([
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
])

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const CountryCodesSchema = z.array(CountryCodeSchema).min(1)

export type CountryCodes = z.infer<typeof CountryCodesSchema>

export const ForwardedIPHeaderNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-]+$/)
  .min(1)
  .max(255)

export type ForwardedIPHeaderName = z.infer<typeof ForwardedIPHeaderNameSchema>

export const FallbackBehaviorSchema = z.enum(['MATCH', 'NO_MATCH'])

export type FallbackBehavior = z.infer<typeof FallbackBehaviorSchema>

export const ForwardedIPConfigSchema = z
  .object({
    HeaderName: z.intersection(
      ForwardedIPHeaderNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the HTTP header to use for the IP address. For example, to use the X-Forwarded-For (XFF) header, set this to <code>X-Forwarded-For</code>.</p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note>",
        }),
    ),
    FallbackBehavior: z.intersection(
      FallbackBehaviorSchema,
      z
        .any()
        .meta({
          description:
            "<p>The match status to assign to the web request if the request doesn't have a valid IP address in the specified position.</p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>You can specify the following fallback behaviors:</p> <ul> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul>",
        }),
    ),
  })
  .meta({
    description:
      "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This configuration is used for <a>GeoMatchStatement</a> and <a>RateBasedStatement</a>. For <a>IPSetReferenceStatement</a>, use <a>IPSetForwardedIPConfig</a> instead. </p> <p>WAF only evaluates the first IP address found in the specified HTTP header. </p>",
  })

export type ForwardedIPConfig = z.infer<typeof ForwardedIPConfigSchema>

export const GeoMatchStatementSchema = z
  .object({
    CountryCodes: z
      .intersection(
        CountryCodesSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of two-character country codes that you want to match against, for example, <code>[ "US", "CN" ]</code>, from the alpha-2 country ISO codes of the ISO 3166 international standard. </p> <p>When you use a geo match statement just for the region and country labels that it adds to requests, you still have to supply a country code for the rule to evaluate. In this case, you configure the rule to only count matching requests, but it will still generate logging and count metrics for any matches. You can reduce the logging and metrics that the rule produces by specifying a country that\'s unlikely to be a source of traffic to your site.</p>',
          }),
      )
      .exactOptional(),
    ForwardedIPConfig: z
      .intersection(
        ForwardedIPConfigSchema,
        z
          .any()
          .meta({
            description:
              "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
  })

export type GeoMatchStatement = z.infer<typeof GeoMatchStatementSchema>

export const ExcludedRuleSchema = z
  .object({
    Name: z.intersection(
      EntityNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the rule whose action you want to override to <code>Count</code>.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Specifies a single rule in a rule group whose action you want to override to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
  })

export type ExcludedRule = z.infer<typeof ExcludedRuleSchema>

export const ExcludedRulesSchema = z.array(ExcludedRuleSchema).max(100)

export type ExcludedRules = z.infer<typeof ExcludedRulesSchema>

export const ResponseStatusCodeSchema = z.int().min(200).max(599)

export type ResponseStatusCode = z.infer<typeof ResponseStatusCodeSchema>

export const CustomHTTPHeaderNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9._$-]+$/)
  .min(1)
  .max(64)

export type CustomHTTPHeaderName = z.infer<typeof CustomHTTPHeaderNameSchema>

export const CustomHTTPHeaderValueSchema = z.string().regex(/.*/).min(1).max(255)

export type CustomHTTPHeaderValue = z.infer<typeof CustomHTTPHeaderValueSchema>

export const CustomHTTPHeaderSchema = z
  .object({
    Name: z.intersection(
      CustomHTTPHeaderNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the custom header. </p> <p>For custom request header insertion, when WAF inserts the header into the request, it prefixes this name <code>x-amzn-waf-</code>, to avoid confusion with the headers that are already in the request. For example, for the header name <code>sample</code>, WAF inserts the header <code>x-amzn-waf-sample</code>.</p>',
        }),
    ),
    Value: z.intersection(
      CustomHTTPHeaderValueSchema,
      z.any().meta({ description: 'The value of the custom header.' }),
    ),
  })
  .meta({
    description:
      'A custom header for custom request and response handling. This is used in <a>CustomResponse</a> and <a>CustomRequestHandling</a>.',
  })

export type CustomHTTPHeader = z.infer<typeof CustomHTTPHeaderSchema>

export const CustomHTTPHeadersSchema = z.array(CustomHTTPHeaderSchema).min(1)

export type CustomHTTPHeaders = z.infer<typeof CustomHTTPHeadersSchema>

export const CustomResponseSchema = z
  .object({
    ResponseCode: z.intersection(
      ResponseStatusCodeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The HTTP status code to return to the client. </p> <p>For a list of status codes that you can use in your custom responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/customizing-the-response-status-codes.html">Supported status codes for custom response</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
    ),
    CustomResponseBodyKey: z
      .intersection(
        EntityNameSchema,
        z
          .any()
          .meta({
            description:
              'References the response body that you want WAF to return to the web request client. You can define a custom response for a rule action or a default web ACL action that is set to block. To do this, you first define the response body key and value in the <code>CustomResponseBodies</code> setting for the <a>WebACL</a> or <a>RuleGroup</a> where you want to use it. Then, in the rule action or web ACL default action <code>BlockAction</code> setting, you reference the response body using this key. ',
          }),
      )
      .exactOptional(),
    ResponseHeaders: z
      .intersection(
        CustomHTTPHeadersSchema,
        z
          .any()
          .meta({
            description:
              '<p>The HTTP headers to use in the response. Duplicate header names are not allowed. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A custom response to send to the client. You can define a custom response for rule actions and default web ACL actions that are set to <a>BlockAction</a>. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
  })

export type CustomResponse = z.infer<typeof CustomResponseSchema>

export const BlockActionSchema = z
  .object({
    CustomResponse: z
      .intersection(
        CustomResponseSchema,
        z
          .any()
          .meta({
            description:
              '<p>Defines a custom response for the web request.</p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Specifies that WAF should block the request and optionally defines additional custom handling for the response to the web request.</p> <p>This is used in the context of other settings, for example to specify values for <a>RuleAction</a> and web ACL <a>DefaultAction</a>. </p>',
  })

export type BlockAction = z.infer<typeof BlockActionSchema>

export const CustomRequestHandlingSchema = z
  .object({
    InsertHeaders: z.intersection(
      CustomHTTPHeadersSchema,
      z
        .any()
        .meta({
          description:
            '<p>The HTTP headers to insert into the request. Duplicate header names are not allowed. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Custom request handling behavior that inserts custom headers into a web request. You can add custom request handling for WAF to use when the rule action doesn\'t block the request. For example, <code>CaptchaAction</code> for requests with valid t okens, and <code>AllowAction</code>. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
  })

export type CustomRequestHandling = z.infer<typeof CustomRequestHandlingSchema>

export const AllowActionSchema = z
  .object({
    CustomRequestHandling: z
      .intersection(
        CustomRequestHandlingSchema,
        z
          .any()
          .meta({
            description:
              '<p>Defines custom handling for the web request.</p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Specifies that WAF should allow the request and optionally defines additional custom handling for the request.</p> <p>This is used in the context of other settings, for example to specify values for <a>RuleAction</a> and web ACL <a>DefaultAction</a>. </p>',
  })

export type AllowAction = z.infer<typeof AllowActionSchema>

export const CountActionSchema = z
  .object({
    CustomRequestHandling: z
      .intersection(
        CustomRequestHandlingSchema,
        z
          .any()
          .meta({
            description:
              '<p>Defines custom handling for the web request.</p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Specifies that WAF should count the request. Optionally defines additional custom handling for the request.</p> <p>This is used in the context of other settings, for example to specify values for <a>RuleAction</a> and web ACL <a>DefaultAction</a>. </p>',
  })

export type CountAction = z.infer<typeof CountActionSchema>

export const CaptchaActionSchema = z
  .object({
    CustomRequestHandling: z
      .intersection(
        CustomRequestHandlingSchema,
        z
          .any()
          .meta({
            description:
              '<p>Defines custom handling for the web request, used when the <code>CAPTCHA</code> inspection determines that the request\'s token is valid and unexpired.</p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Specifies that WAF should run a <code>CAPTCHA</code> check against the request: </p> <ul> <li> <p>If the request includes a valid, unexpired <code>CAPTCHA</code> token, WAF applies any custom request handling and labels that you've configured and then allows the web request inspection to proceed to the next rule, similar to a <code>CountAction</code>. </p> </li> <li> <p>If the request doesn't include a valid, unexpired token, WAF discontinues the web ACL evaluation of the request and blocks it from going to its intended destination.</p> <p>WAF generates a response that it sends back to the client, which includes the following: </p> <ul> <li> <p>The header <code>x-amzn-waf-action</code> with a value of <code>captcha</code>. </p> </li> <li> <p>The HTTP status code <code>405 Method Not Allowed</code>. </p> </li> <li> <p>If the request contains an <code>Accept</code> header with a value of <code>text/html</code>, the response includes a <code>CAPTCHA</code> JavaScript page interstitial. </p> </li> </ul> </li> </ul> <p>You can configure the expiration time in the <code>CaptchaConfig</code> <code>ImmunityTimeProperty</code> setting at the rule and web ACL level. The rule setting overrides the web ACL setting. </p> <p>This action option is available for rules. It isn't available for web ACL default actions. </p>",
  })

export type CaptchaAction = z.infer<typeof CaptchaActionSchema>

export const ChallengeActionSchema = z
  .object({
    CustomRequestHandling: z
      .intersection(
        CustomRequestHandlingSchema,
        z
          .any()
          .meta({
            description:
              '<p>Defines custom handling for the web request, used when the challenge inspection determines that the request\'s token is valid and unexpired.</p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Specifies that WAF should run a <code>Challenge</code> check against the request to verify that the request is coming from a legitimate client session: </p> <ul> <li> <p>If the request includes a valid, unexpired challenge token, WAF applies any custom request handling and labels that you've configured and then allows the web request inspection to proceed to the next rule, similar to a <code>CountAction</code>. </p> </li> <li> <p>If the request doesn't include a valid, unexpired challenge token, WAF discontinues the web ACL evaluation of the request and blocks it from going to its intended destination.</p> <p>WAF then generates a challenge response that it sends back to the client, which includes the following: </p> <ul> <li> <p>The header <code>x-amzn-waf-action</code> with a value of <code>challenge</code>. </p> </li> <li> <p>The HTTP status code <code>202 Request Accepted</code>. </p> </li> <li> <p>If the request contains an <code>Accept</code> header with a value of <code>text/html</code>, the response includes a JavaScript page interstitial with a challenge script. </p> </li> </ul> <p>Challenges run silent browser interrogations in the background, and don't generally affect the end user experience. </p> <p>A challenge enforces token acquisition using an interstitial JavaScript challenge that inspects the client session for legitimate behavior. The challenge blocks bots or at least increases the cost of operating sophisticated bots. </p> <p>After the client session successfully responds to the challenge, it receives a new token from WAF, which the challenge script uses to resubmit the original request. </p> </li> </ul> <p>You can configure the expiration time in the <code>ChallengeConfig</code> <code>ImmunityTimeProperty</code> setting at the rule and web ACL level. The rule setting overrides the web ACL setting. </p> <p>This action option is available for rules. It isn't available for web ACL default actions. </p>",
  })

export type ChallengeAction = z.infer<typeof ChallengeActionSchema>

export const RuleActionSchema = z
  .object({
    Block: z
      .intersection(
        BlockActionSchema,
        z.any().meta({ description: 'Instructs WAF to block the web request.' }),
      )
      .exactOptional(),
    Allow: z
      .intersection(
        AllowActionSchema,
        z.any().meta({ description: 'Instructs WAF to allow the web request.' }),
      )
      .exactOptional(),
    Count: z
      .intersection(
        CountActionSchema,
        z
          .any()
          .meta({
            description:
              'Instructs WAF to count the web request and then continue evaluating the request using the remaining rules in the web ACL.',
          }),
      )
      .exactOptional(),
    Captcha: z
      .intersection(
        CaptchaActionSchema,
        z
          .any()
          .meta({
            description:
              'Instructs WAF to run a <code>CAPTCHA</code> check against the web request.',
          }),
      )
      .exactOptional(),
    Challenge: z
      .intersection(
        ChallengeActionSchema,
        z
          .any()
          .meta({
            description:
              'Instructs WAF to run a <code>Challenge</code> check against the web request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The action that WAF should take on a web request when it matches a rule's statement. Settings at the web ACL level can override the rule action setting. ",
  })

export type RuleAction = z.infer<typeof RuleActionSchema>

export const RuleActionOverrideSchema = z
  .object({
    Name: z.intersection(
      EntityNameSchema,
      z.any().meta({ description: 'The name of the rule to override.' }),
    ),
    ActionToUse: z.intersection(
      RuleActionSchema,
      z
        .any()
        .meta({
          description:
            'The override action to use, in place of the configured action of the rule in the rule group. ',
        }),
    ),
  })
  .meta({
    description:
      '<p>Action setting to use in the place of a rule action that is configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
  })

export type RuleActionOverride = z.infer<typeof RuleActionOverrideSchema>

export const RuleActionOverridesSchema = z.array(RuleActionOverrideSchema).min(1).max(100)

export type RuleActionOverrides = z.infer<typeof RuleActionOverridesSchema>

export const RuleGroupReferenceStatementSchema = z
  .object({
    ARN: z.intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
    ),
    ExcludedRules: z
      .intersection(
        ExcludedRulesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Rules in the referenced rule group whose actions are set to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    RuleActionOverrides: z
      .intersection(
        RuleActionOverridesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Action settings to use in the place of the rule actions that are configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
  })

export type RuleGroupReferenceStatement = z.infer<typeof RuleGroupReferenceStatementSchema>

export const ForwardedIPPositionSchema = z.enum(['FIRST', 'LAST', 'ANY'])

export type ForwardedIPPosition = z.infer<typeof ForwardedIPPositionSchema>

export const IPSetForwardedIPConfigSchema = z
  .object({
    HeaderName: z.intersection(
      ForwardedIPHeaderNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the HTTP header to use for the IP address. For example, to use the X-Forwarded-For (XFF) header, set this to <code>X-Forwarded-For</code>.</p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note>",
        }),
    ),
    FallbackBehavior: z.intersection(
      FallbackBehaviorSchema,
      z
        .any()
        .meta({
          description:
            "<p>The match status to assign to the web request if the request doesn't have a valid IP address in the specified position.</p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>You can specify the following fallback behaviors:</p> <ul> <li> <p> <code>MATCH</code> - Treat the web request as matching the rule statement. WAF applies the rule action to the request.</p> </li> <li> <p> <code>NO_MATCH</code> - Treat the web request as not matching the rule statement.</p> </li> </ul>",
        }),
    ),
    Position: z.intersection(
      ForwardedIPPositionSchema,
      z
        .any()
        .meta({
          description:
            "<p>The position in the header to search for the IP address. The header can contain IP addresses of the original client and also of proxies. For example, the header value could be <code>10.1.1.1, 127.0.0.0, 10.10.10.10</code> where the first IP address identifies the original client and the rest identify proxies that the request went through. </p> <p>The options for this setting are the following: </p> <ul> <li> <p>FIRST - Inspect the first IP address in the list of IP addresses in the header. This is usually the client's original IP.</p> </li> <li> <p>LAST - Inspect the last IP address in the list of IP addresses in the header.</p> </li> <li> <p>ANY - Inspect all IP addresses in the header for a match. If the header contains more than 10 IP addresses, WAF inspects the last 10.</p> </li> </ul>",
        }),
    ),
  })
  .meta({
    description:
      "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This configuration is used only for <a>IPSetReferenceStatement</a>. For <a>GeoMatchStatement</a> and <a>RateBasedStatement</a>, use <a>ForwardedIPConfig</a> instead. </p>",
  })

export type IPSetForwardedIPConfig = z.infer<typeof IPSetForwardedIPConfigSchema>

export const IPSetReferenceStatementSchema = z
  .object({
    ARN: z.intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the <a>IPSet</a> that this statement references.',
        }),
    ),
    IPSetForwardedIPConfig: z
      .intersection(
        IPSetForwardedIPConfigSchema,
        z
          .any()
          .meta({
            description:
              "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
  })

export type IPSetReferenceStatement = z.infer<typeof IPSetReferenceStatementSchema>

export const RegexPatternSetReferenceStatementSchema = z
  .object({
    ARN: z.intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the <a>RegexPatternSet</a> that this statement references.',
        }),
    ),
    FieldToMatch: z.intersection(
      FieldToMatchSchema,
      z.any().meta({ description: 'The part of the web request that you want WAF to inspect. ' }),
    ),
    TextTransformations: z.intersection(
      TextTransformationsSchema,
      z
        .any()
        .meta({
          description:
            'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
        }),
    ),
  })
  .meta({
    description:
      '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
  })

export type RegexPatternSetReferenceStatement = z.infer<
  typeof RegexPatternSetReferenceStatementSchema
>

export const RateLimitSchema = z.int().min(100).max(2000000000)

export type RateLimit = z.infer<typeof RateLimitSchema>

export const RateBasedStatementAggregateKeyTypeSchema = z.enum(['IP', 'FORWARDED_IP'])

export type RateBasedStatementAggregateKeyType = z.infer<
  typeof RateBasedStatementAggregateKeyTypeSchema
>

export const VendorNameSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(128)

export type VendorName = z.infer<typeof VendorNameSchema>

export const VersionKeyStringSchema = z
  .string()
  .regex(/^[\w#:\.\-\/]+$/)
  .min(1)
  .max(64)

export type VersionKeyString = z.infer<typeof VersionKeyStringSchema>

export const LoginPathStringSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(256)

export type LoginPathString = z.infer<typeof LoginPathStringSchema>

export const PayloadTypeSchema = z.enum(['JSON', 'FORM_ENCODED'])

export type PayloadType = z.infer<typeof PayloadTypeSchema>

export const FieldIdentifierSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(512)

export type FieldIdentifier = z.infer<typeof FieldIdentifierSchema>

export const UsernameFieldSchema = z
  .object({
    Identifier: z.intersection(
      FieldIdentifierSchema,
      z
        .any()
        .meta({
          description: 'The name of the username field. For example <code>/form/username</code>.',
        }),
    ),
  })
  .meta({
    description:
      'Details about your login page username field for request inspection, used in the <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code> configuration.',
  })

export type UsernameField = z.infer<typeof UsernameFieldSchema>

export const PasswordFieldSchema = z
  .object({
    Identifier: z.intersection(
      FieldIdentifierSchema,
      z
        .any()
        .meta({
          description: 'The name of the password field. For example <code>/form/password</code>.',
        }),
    ),
  })
  .meta({
    description:
      'Details about your login page password field for request inspection, used in the <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code> configuration.',
  })

export type PasswordField = z.infer<typeof PasswordFieldSchema>

export const InspectionLevelSchema = z.enum(['COMMON', 'TARGETED'])

export type InspectionLevel = z.infer<typeof InspectionLevelSchema>

export const AWSManagedRulesBotControlRuleSetSchema = z
  .object({
    InspectionLevel: z.intersection(
      InspectionLevelSchema,
      z
        .any()
        .meta({
          description:
            'The inspection level to use for the Bot Control rule group. The common level is the least expensive. The targeted level includes all common level rules and adds rules with more advanced inspection criteria. For details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-managed-rule-groups-bot.html">WAF Bot Control rule group</a> in the <i>WAF Developer Guide</i>.',
        }),
    ),
  })
  .meta({
    description:
      'Details for your use of the Bot Control managed rule group, <code>AWSManagedRulesBotControlRuleSet</code>. This configuration is used in <code>ManagedRuleGroupConfig</code>. ',
  })

export type AWSManagedRulesBotControlRuleSet = z.infer<
  typeof AWSManagedRulesBotControlRuleSetSchema
>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const RequestInspectionSchema = z
  .object({
    PayloadType: z.intersection(
      PayloadTypeSchema,
      z
        .any()
        .meta({
          description: 'The payload type for your login endpoint, either JSON or form encoded.',
        }),
    ),
    UsernameField: z.intersection(
      UsernameFieldSchema,
      z
        .any()
        .meta({
          description:
            '<p>Details about your login page username field. </p> <p>How you specify this depends on the payload type.</p> <ul> <li> <p>For JSON payloads, specify the field name in JSON pointer syntax. For information about the JSON Pointer syntax, see the Internet Engineering Task Force (IETF) documentation <a href="https://tools.ietf.org/html/rfc6901">JavaScript Object Notation (JSON) Pointer</a>. </p> <p>For example, for the JSON payload <code>{ "login": { "username": "THE_USERNAME", "password": "THE_PASSWORD" } }</code>, the username field specification is <code>/login/username</code> and the password field specification is <code>/login/password</code>.</p> </li> <li> <p>For form encoded payload types, use the HTML form names.</p> <p>For example, for an HTML form with input elements named <code>username1</code> and <code>password1</code>, the username field specification is <code>username1</code> and the password field specification is <code>password1</code>.</p> </li> </ul>',
        }),
    ),
    PasswordField: z.intersection(
      PasswordFieldSchema,
      z
        .any()
        .meta({
          description:
            '<p>Details about your login page password field. </p> <p>How you specify this depends on the payload type.</p> <ul> <li> <p>For JSON payloads, specify the field name in JSON pointer syntax. For information about the JSON Pointer syntax, see the Internet Engineering Task Force (IETF) documentation <a href="https://tools.ietf.org/html/rfc6901">JavaScript Object Notation (JSON) Pointer</a>. </p> <p>For example, for the JSON payload <code>{ "login": { "username": "THE_USERNAME", "password": "THE_PASSWORD" } }</code>, the username field specification is <code>/login/username</code> and the password field specification is <code>/login/password</code>.</p> </li> <li> <p>For form encoded payload types, use the HTML form names.</p> <p>For example, for an HTML form with input elements named <code>username1</code> and <code>password1</code>, the username field specification is <code>username1</code> and the password field specification is <code>password1</code>.</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      '<p>The criteria for inspecting login requests, used by the ATP rule group to validate credentials usage. </p> <p>This is part of the <code>AWSManagedRulesATPRuleSet</code> configuration in <code>ManagedRuleGroupConfig</code>.</p> <p>In these settings, you specify how your application accepts login attempts by providing the request payload type and the names of the fields within the request body where the username and password are provided. </p>',
  })

export type RequestInspection = z.infer<typeof RequestInspectionSchema>

export const SuccessCodeSchema = z.int().min(0).max(999)

export type SuccessCode = z.infer<typeof SuccessCodeSchema>

export const ResponseInspectionStatusCodeSuccessCodesSchema = z
  .array(SuccessCodeSchema)
  .min(1)
  .max(10)

export type ResponseInspectionStatusCodeSuccessCodes = z.infer<
  typeof ResponseInspectionStatusCodeSuccessCodesSchema
>

export const FailureCodeSchema = z.int().min(0).max(999)

export type FailureCode = z.infer<typeof FailureCodeSchema>

export const ResponseInspectionStatusCodeFailureCodesSchema = z
  .array(FailureCodeSchema)
  .min(1)
  .max(10)

export type ResponseInspectionStatusCodeFailureCodes = z.infer<
  typeof ResponseInspectionStatusCodeFailureCodesSchema
>

export const ResponseInspectionStatusCodeSchema = z
  .object({
    SuccessCodes: z.intersection(
      ResponseInspectionStatusCodeSuccessCodesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Status codes in the response that indicate a successful login attempt. To be counted as a successful login, the response status code must match one of these. Each code must be unique among the success and failure status codes. </p> <p>JSON example: <code>"SuccessCodes": [ 200, 201 ]</code> </p>',
        }),
    ),
    FailureCodes: z.intersection(
      ResponseInspectionStatusCodeFailureCodesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Status codes in the response that indicate a failed login attempt. To be counted as a failed login, the response status code must match one of these. Each code must be unique among the success and failure status codes. </p> <p>JSON example: <code>"FailureCodes": [ 400, 404 ]</code> </p>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Configures inspection of the response status code. This is part of the <code>ResponseInspection</code> configuration for <code>AWSManagedRulesATPRuleSet</code>. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
  })

export type ResponseInspectionStatusCode = z.infer<typeof ResponseInspectionStatusCodeSchema>

export const ResponseInspectionHeaderNameSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(200)

export type ResponseInspectionHeaderName = z.infer<typeof ResponseInspectionHeaderNameSchema>

export const SuccessValueSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(100)

export type SuccessValue = z.infer<typeof SuccessValueSchema>

export const ResponseInspectionHeaderSuccessValuesSchema = z.array(SuccessValueSchema).min(1).max(3)

export type ResponseInspectionHeaderSuccessValues = z.infer<
  typeof ResponseInspectionHeaderSuccessValuesSchema
>

export const FailureValueSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(100)

export type FailureValue = z.infer<typeof FailureValueSchema>

export const ResponseInspectionHeaderFailureValuesSchema = z.array(FailureValueSchema).min(1).max(3)

export type ResponseInspectionHeaderFailureValues = z.infer<
  typeof ResponseInspectionHeaderFailureValuesSchema
>

export const ResponseInspectionHeaderSchema = z
  .object({
    Name: z.intersection(
      ResponseInspectionHeaderNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the header to match against. The name must be an exact match, including case.</p> <p>JSON example: <code>"Name": [ "LoginResult" ]</code> </p>',
        }),
    ),
    SuccessValues: z.intersection(
      ResponseInspectionHeaderSuccessValuesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Values in the response header with the specified name that indicate a successful login attempt. To be counted as a successful login, the value must be an exact match, including case. Each value must be unique among the success and failure values. </p> <p>JSON example: <code>"SuccessValues": [ "LoginPassed", "Successful login" ]</code> </p>',
        }),
    ),
    FailureValues: z.intersection(
      ResponseInspectionHeaderFailureValuesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Values in the response header with the specified name that indicate a failed login attempt. To be counted as a failed login, the value must be an exact match, including case. Each value must be unique among the success and failure values. </p> <p>JSON example: <code>"FailureValues": [ "LoginFailed", "Failed login" ]</code> </p>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Configures inspection of the response header. This is part of the <code>ResponseInspection</code> configuration for <code>AWSManagedRulesATPRuleSet</code>. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
  })

export type ResponseInspectionHeader = z.infer<typeof ResponseInspectionHeaderSchema>

export const ResponseInspectionBodyContainsSuccessStringsSchema = z
  .array(SuccessValueSchema)
  .min(1)
  .max(5)

export type ResponseInspectionBodyContainsSuccessStrings = z.infer<
  typeof ResponseInspectionBodyContainsSuccessStringsSchema
>

export const ResponseInspectionBodyContainsFailureStringsSchema = z
  .array(FailureValueSchema)
  .min(1)
  .max(5)

export type ResponseInspectionBodyContainsFailureStrings = z.infer<
  typeof ResponseInspectionBodyContainsFailureStringsSchema
>

export const ResponseInspectionBodyContainsSchema = z
  .object({
    SuccessStrings: z.intersection(
      ResponseInspectionBodyContainsSuccessStringsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Strings in the body of the response that indicate a successful login attempt. To be counted as a successful login, the string can be anywhere in the body and must be an exact match, including case. Each string must be unique among the success and failure strings. </p> <p>JSON example: <code>"SuccessStrings": [ "Login successful", "Welcome to our site!" ]</code> </p>',
        }),
    ),
    FailureStrings: z.intersection(
      ResponseInspectionBodyContainsFailureStringsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Strings in the body of the response that indicate a failed login attempt. To be counted as a failed login, the string can be anywhere in the body and must be an exact match, including case. Each string must be unique among the success and failure strings. </p> <p>JSON example: <code>"FailureStrings": [ "Login failed" ]</code> </p>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Configures inspection of the response body. WAF can inspect the first 65,536 bytes (64 KB) of the response body. This is part of the <code>ResponseInspection</code> configuration for <code>AWSManagedRulesATPRuleSet</code>. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
  })

export type ResponseInspectionBodyContains = z.infer<typeof ResponseInspectionBodyContainsSchema>

export const ResponseInspectionJsonSuccessValuesSchema = z.array(SuccessValueSchema).min(1).max(5)

export type ResponseInspectionJsonSuccessValues = z.infer<
  typeof ResponseInspectionJsonSuccessValuesSchema
>

export const ResponseInspectionJsonFailureValuesSchema = z.array(FailureValueSchema).min(1).max(5)

export type ResponseInspectionJsonFailureValues = z.infer<
  typeof ResponseInspectionJsonFailureValuesSchema
>

export const ResponseInspectionJsonSchema = z
  .object({
    Identifier: z.intersection(
      FieldIdentifierSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier for the value to match against in the JSON. The identifier must be an exact match, including case.</p> <p>JSON example: <code>"Identifier": [ "/login/success" ]</code> </p>',
        }),
    ),
    SuccessValues: z.intersection(
      ResponseInspectionJsonSuccessValuesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Values for the specified identifier in the response JSON that indicate a successful login attempt. To be counted as a successful login, the value must be an exact match, including case. Each value must be unique among the success and failure values. </p> <p>JSON example: <code>"SuccessValues": [ "True", "Succeeded" ]</code> </p>',
        }),
    ),
    FailureValues: z.intersection(
      ResponseInspectionJsonFailureValuesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Values for the specified identifier in the response JSON that indicate a failed login attempt. To be counted as a failed login, the value must be an exact match, including case. Each value must be unique among the success and failure values. </p> <p>JSON example: <code>"FailureValues": [ "False", "Failed" ]</code> </p>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Configures inspection of the response JSON. WAF can inspect the first 65,536 bytes (64 KB) of the response JSON. This is part of the <code>ResponseInspection</code> configuration for <code>AWSManagedRulesATPRuleSet</code>. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
  })

export type ResponseInspectionJson = z.infer<typeof ResponseInspectionJsonSchema>

export const ResponseInspectionSchema = z
  .object({
    StatusCode: z
      .intersection(
        ResponseInspectionStatusCodeSchema,
        z.any().meta({ description: 'Configures inspection of the response status code. ' }),
      )
      .exactOptional(),
    Header: z
      .intersection(
        ResponseInspectionHeaderSchema,
        z.any().meta({ description: 'Configures inspection of the response header. ' }),
      )
      .exactOptional(),
    BodyContains: z
      .intersection(
        ResponseInspectionBodyContainsSchema,
        z
          .any()
          .meta({
            description:
              'Configures inspection of the response body. WAF can inspect the first 65,536 bytes (64 KB) of the response body. ',
          }),
      )
      .exactOptional(),
    Json: z
      .intersection(
        ResponseInspectionJsonSchema,
        z
          .any()
          .meta({
            description:
              'Configures inspection of the response JSON. WAF can inspect the first 65,536 bytes (64 KB) of the response JSON. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The criteria for inspecting responses to login requests, used by the ATP rule group to track login failure rates. </p> <p>The ATP rule group evaluates the responses that your protected resources send back to client login attempts, keeping count of successful and failed attempts from each IP address and client session. Using this information, the rule group labels and mitigates requests from client sessions and IP addresses that submit too many failed login attempts in a short amount of time. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note> <p>This is part of the <code>AWSManagedRulesATPRuleSet</code> configuration in <code>ManagedRuleGroupConfig</code>.</p> <p>Enable login response inspection by configuring exactly one component of the response to inspect. You can't configure more than one. If you don't configure any of the response inspection options, response inspection is disabled. </p>",
  })

export type ResponseInspection = z.infer<typeof ResponseInspectionSchema>

export const AWSManagedRulesATPRuleSetSchema = z
  .object({
    LoginPath: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The path of the login endpoint for your application. For example, for the URL <code>https://example.com/web/login</code>, you would provide the path <code>/web/login</code>.</p> <p>The rule group inspects only HTTP <code>POST</code> requests to your specified login endpoint.</p>',
        }),
    ),
    RequestInspection: z
      .intersection(
        RequestInspectionSchema,
        z
          .any()
          .meta({
            description:
              'The criteria for inspecting login requests, used by the ATP rule group to validate credentials usage. ',
          }),
      )
      .exactOptional(),
    ResponseInspection: z
      .intersection(
        ResponseInspectionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The criteria for inspecting responses to login requests, used by the ATP rule group to track login failure rates. </p> <p>The ATP rule group evaluates the responses that your protected resources send back to client login attempts, keeping count of successful and failed attempts from each IP address and client session. Using this information, the rule group labels and mitigates requests from client sessions and IP addresses that submit too many failed login attempts in a short amount of time. </p> <note> <p>Response inspection is available only in web ACLs that protect Amazon CloudFront distributions.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details for your use of the account takeover prevention managed rule group, <code>AWSManagedRulesATPRuleSet</code>. This configuration is used in <code>ManagedRuleGroupConfig</code>. ',
  })

export type AWSManagedRulesATPRuleSet = z.infer<typeof AWSManagedRulesATPRuleSetSchema>

export const ManagedRuleGroupConfigSchema = z
  .object({
    LoginPath: z
      .intersection(
        LoginPathStringSchema,
        z
          .any()
          .meta({
            description:
              '<note> <p>Instead of this setting, provide your configuration under <code>AWSManagedRulesATPRuleSet</code>. </p> </note>Deprecated. Use AWSManagedRulesATPRuleSet LoginPath',
            deprecated: true,
          }),
      )
      .exactOptional(),
    PayloadType: z
      .intersection(
        PayloadTypeSchema,
        z
          .any()
          .meta({
            description:
              '<note> <p>Instead of this setting, provide your configuration under <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code>. </p> </note>Deprecated. Use AWSManagedRulesATPRuleSet RequestInspection PayloadType',
            deprecated: true,
          }),
      )
      .exactOptional(),
    UsernameField: z
      .intersection(
        UsernameFieldSchema,
        z
          .any()
          .meta({
            description:
              '<note> <p>Instead of this setting, provide your configuration under <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code>. </p> </note>Deprecated. Use AWSManagedRulesATPRuleSet RequestInspection UsernameField',
            deprecated: true,
          }),
      )
      .exactOptional(),
    PasswordField: z
      .intersection(
        PasswordFieldSchema,
        z
          .any()
          .meta({
            description:
              '<note> <p>Instead of this setting, provide your configuration under <code>AWSManagedRulesATPRuleSet</code> <code>RequestInspection</code>. </p> </note>Deprecated. Use AWSManagedRulesATPRuleSet RequestInspection PasswordField',
            deprecated: true,
          }),
      )
      .exactOptional(),
    AWSManagedRulesBotControlRuleSet: z
      .intersection(
        AWSManagedRulesBotControlRuleSetSchema,
        z
          .any()
          .meta({
            description:
              'Additional configuration for using the Bot Control managed rule group. Use this to specify the inspection level that you want to use. For information about using the Bot Control managed rule group, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-managed-rule-groups-bot.html">WAF Bot Control rule group</a> and <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-bot-control.html">WAF Bot Control</a> in the <i>WAF Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    AWSManagedRulesATPRuleSet: z
      .intersection(
        AWSManagedRulesATPRuleSetSchema,
        z
          .any()
          .meta({
            description:
              '<p>Additional configuration for using the account takeover prevention (ATP) managed rule group, <code>AWSManagedRulesATPRuleSet</code>. Use this to provide login request information to the rule group. For web ACLs that protect CloudFront distributions, use this to also provide the information about how your distribution responds to login requests. </p> <p>This configuration replaces the individual configuration fields in <code>ManagedRuleGroupConfig</code> and provides additional feature configuration. </p> <p>For information about using the ATP managed rule group, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-managed-rule-groups-atp.html">WAF Fraud Control account takeover prevention (ATP) rule group</a> and <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-atp.html">WAF Fraud Control account takeover prevention (ATP)</a> in the <i>WAF Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>",
  })

export type ManagedRuleGroupConfig = z.infer<typeof ManagedRuleGroupConfigSchema>

export const ManagedRuleGroupConfigsSchema = z.array(ManagedRuleGroupConfigSchema)

export type ManagedRuleGroupConfigs = z.infer<typeof ManagedRuleGroupConfigsSchema>

export const LabelMatchScopeSchema = z.enum(['LABEL', 'NAMESPACE'])

export type LabelMatchScope = z.infer<typeof LabelMatchScopeSchema>

export const LabelMatchKeySchema = z
  .string()
  .regex(/^[0-9A-Za-z_\-:]+$/)
  .min(1)
  .max(1024)

export type LabelMatchKey = z.infer<typeof LabelMatchKeySchema>

export const LabelMatchStatementSchema = z
  .object({
    Scope: z.intersection(
      LabelMatchScopeSchema,
      z
        .any()
        .meta({
          description:
            'Specify whether you want to match using the label name or just the namespace. ',
        }),
    ),
    Key: z.intersection(
      LabelMatchKeySchema,
      z
        .any()
        .meta({
          description:
            "<p>The string to match against. The setting you provide for this depends on the match statement's <code>Scope</code> setting: </p> <ul> <li> <p>If the <code>Scope</code> indicates <code>LABEL</code>, then this specification must include the name and can include any number of preceding namespace specifications and prefix up to providing the fully qualified label name. </p> </li> <li> <p>If the <code>Scope</code> indicates <code>NAMESPACE</code>, then this specification can include any number of contiguous namespace strings, and can include the entire label namespace prefix from the rule group or web ACL where the label originates.</p> </li> </ul> <p>Labels are case sensitive and components of a label must be separated by colon, for example <code>NS1:NS2:name</code>.</p>",
        }),
    ),
  })
  .meta({
    description:
      '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
  })

export type LabelMatchStatement = z.infer<typeof LabelMatchStatementSchema>

export const RegexPatternStringSchema = z.string().regex(/.*/).min(1).max(512)

export type RegexPatternString = z.infer<typeof RegexPatternStringSchema>

export const RegexMatchStatementSchema = z
  .object({
    RegexString: z.intersection(
      RegexPatternStringSchema,
      z.any().meta({ description: 'The string representing the regular expression.' }),
    ),
    FieldToMatch: z.intersection(
      FieldToMatchSchema,
      z.any().meta({ description: 'The part of the web request that you want WAF to inspect. ' }),
    ),
    TextTransformations: z.intersection(
      TextTransformationsSchema,
      z
        .any()
        .meta({
          description:
            'Text transformations eliminate some of the unusual formatting that attackers use in web requests in an effort to bypass detection. If you specify one or more transformations in a rule statement, WAF performs all transformations on the content of the request component identified by <code>FieldToMatch</code>, starting from the lowest priority setting, before inspecting the content for a match.',
        }),
    ),
  })
  .meta({
    description:
      'A rule statement used to search web request components for a match against a single regular expression. ',
  })

export type RegexMatchStatement = z.infer<typeof RegexMatchStatementSchema>

type StatementType = {
  ByteMatchStatement?: z.infer<typeof ByteMatchStatementSchema> & { [key: string]: unknown }
  SqliMatchStatement?: z.infer<typeof SqliMatchStatementSchema> & { [key: string]: unknown }
  XssMatchStatement?: z.infer<typeof XssMatchStatementSchema> & { [key: string]: unknown }
  SizeConstraintStatement?: z.infer<typeof SizeConstraintStatementSchema> & {
    [key: string]: unknown
  }
  GeoMatchStatement?: z.infer<typeof GeoMatchStatementSchema> & { [key: string]: unknown }
  RuleGroupReferenceStatement?: z.infer<typeof RuleGroupReferenceStatementSchema> & {
    [key: string]: unknown
  }
  IPSetReferenceStatement?: z.infer<typeof IPSetReferenceStatementSchema> & {
    [key: string]: unknown
  }
  RegexPatternSetReferenceStatement?: z.infer<typeof RegexPatternSetReferenceStatementSchema> & {
    [key: string]: unknown
  }
  RateBasedStatement?: z.infer<typeof RateBasedStatementSchema> & { [key: string]: unknown }
  AndStatement?: z.infer<typeof AndStatementSchema> & { [key: string]: unknown }
  OrStatement?: z.infer<typeof OrStatementSchema> & { [key: string]: unknown }
  NotStatement?: z.infer<typeof NotStatementSchema> & { [key: string]: unknown }
  ManagedRuleGroupStatement?: z.infer<typeof ManagedRuleGroupStatementSchema> & {
    [key: string]: unknown
  }
  LabelMatchStatement?: z.infer<typeof LabelMatchStatementSchema> & { [key: string]: unknown }
  RegexMatchStatement?: z.infer<typeof RegexMatchStatementSchema> & { [key: string]: unknown }
}

export const StatementSchema: z.ZodType<StatementType> = z
  .object({
    ByteMatchStatement: z
      .intersection(
        ByteMatchStatementSchema,
        z
          .any()
          .meta({
            description:
              'A rule statement that defines a string match search for WAF to apply to web requests. The byte match statement provides the bytes to search for, the location in requests that you want WAF to search, and other settings. The bytes to search for are typically a string that corresponds with ASCII characters. In the WAF console and the developer guide, this is called a string match statement.',
          }),
      )
      .exactOptional(),
    SqliMatchStatement: z
      .intersection(
        SqliMatchStatementSchema,
        z
          .any()
          .meta({
            description:
              'A rule statement that inspects for malicious SQL code. Attackers insert malicious SQL code into web requests to do things like modify your database or extract data from it. ',
          }),
      )
      .exactOptional(),
    XssMatchStatement: z
      .intersection(
        XssMatchStatementSchema,
        z
          .any()
          .meta({
            description:
              'A rule statement that inspects for cross-site scripting (XSS) attacks. In XSS attacks, the attacker uses vulnerabilities in a benign website as a vehicle to inject malicious client-site scripts into other legitimate web browsers. ',
          }),
      )
      .exactOptional(),
    SizeConstraintStatement: z
      .intersection(
        SizeConstraintStatementSchema,
        z
          .any()
          .meta({
            description:
              '<p>A rule statement that compares a number of bytes against the size of a request component, using a comparison operator, such as greater than (&gt;) or less than (&lt;). For example, you can use a size constraint statement to look for query strings that are longer than 100 bytes. </p> <p>If you configure WAF to inspect the request body, WAF inspects only the number of bytes of the body up to the limit for the web ACL. By default, for regional web ACLs, this limit is 8 KB (8,192 kilobytes) and for CloudFront web ACLs, this limit is 16 KB (16,384 kilobytes). For CloudFront web ACLs, you can increase the limit in the web ACL <code>AssociationConfig</code>, for additional fees. If you know that the request body for your web requests should never exceed the inspection limit, you could use a size constraint statement to block requests that have a larger request body size.</p> <p>If you choose URI for the value of Part of the request to filter on, the slash (/) in the URI counts as one character. For example, the URI <code>/logo.jpg</code> is nine characters long.</p>',
          }),
      )
      .exactOptional(),
    GeoMatchStatement: z
      .intersection(
        GeoMatchStatementSchema,
        z
          .any()
          .meta({
            description:
              '<p>A rule statement that labels web requests by country and region and that matches against web requests based on country code. A geo match rule labels every request that it inspects regardless of whether it finds a match.</p> <ul> <li> <p>To manage requests only by country, you can use this statement by itself and specify the countries that you want to match against in the <code>CountryCodes</code> array. </p> </li> <li> <p>Otherwise, configure your geo match rule with Count action so that it only labels requests. Then, add one or more label match rules to run after the geo match rule and configure them to match against the geographic labels and handle the requests as needed. </p> </li> </ul> <p>WAF labels requests using the alpha-2 country and region codes from the International Organization for Standardization (ISO) 3166 standard. WAF determines the codes using either the IP address in the web request origin or, if you specify it, the address in the geo match <code>ForwardedIPConfig</code>. </p> <p>If you use the web request origin, the label formats are <code>awswaf:clientip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:clientip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>If you use a forwarded IP address, the label formats are <code>awswaf:forwardedip:geo:region:&lt;ISO country code&gt;-&lt;ISO region code&gt;</code> and <code>awswaf:forwardedip:geo:country:&lt;ISO country code&gt;</code>.</p> <p>For additional details, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-geo-match.html">Geographic match rule statement</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF Developer Guide</a>. </p>',
          }),
      )
      .exactOptional(),
    RuleGroupReferenceStatement: z
      .intersection(
        RuleGroupReferenceStatementSchema,
        z
          .any()
          .meta({
            description:
              '<p>A rule statement used to run the rules that are defined in a <a>RuleGroup</a>. To use this, create a rule group with your rules, then provide the ARN of the rule group in this statement.</p> <p>You cannot nest a <code>RuleGroupReferenceStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. You can only use a rule group reference statement at the top level inside a web ACL. </p>',
          }),
      )
      .exactOptional(),
    IPSetReferenceStatement: z
      .intersection(
        IPSetReferenceStatementSchema,
        z
          .any()
          .meta({
            description:
              '<p>A rule statement used to detect web requests coming from particular IP addresses or address ranges. To use this, create an <a>IPSet</a> that specifies the addresses you want to detect, then use the ARN of that set in this statement. To create an IP set, see <a>CreateIPSet</a>.</p> <p>Each IP set rule statement references an IP set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
          }),
      )
      .exactOptional(),
    RegexPatternSetReferenceStatement: z
      .intersection(
        RegexPatternSetReferenceStatementSchema,
        z
          .any()
          .meta({
            description:
              '<p>A rule statement used to search web request components for matches with regular expressions. To use this, create a <a>RegexPatternSet</a> that specifies the expressions that you want to detect, then use the ARN of that set in this statement. A web request matches the pattern set rule statement if the request component matches any of the patterns in the set. To create a regex pattern set, see <a>CreateRegexPatternSet</a>.</p> <p>Each regex pattern set rule statement references a regex pattern set. You create and maintain the set independent of your rules. This allows you to use the single set in multiple rules. When you update the referenced set, WAF automatically updates all rules that reference it.</p>',
          }),
      )
      .exactOptional(),
    RateBasedStatement: z
      .intersection(
        z.lazy(() => RateBasedStatementSchema),
        z
          .any()
          .meta({
            description:
              '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
          }),
      )
      .exactOptional(),
    AndStatement: z
      .intersection(
        z.lazy(() => AndStatementSchema),
        z
          .any()
          .meta({
            description:
              'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
          }),
      )
      .exactOptional(),
    OrStatement: z
      .intersection(
        z.lazy(() => OrStatementSchema),
        z
          .any()
          .meta({
            description:
              'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
          }),
      )
      .exactOptional(),
    NotStatement: z
      .intersection(
        z.lazy(() => NotStatementSchema),
        z
          .any()
          .meta({
            description:
              'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
          }),
      )
      .exactOptional(),
    ManagedRuleGroupStatement: z
      .intersection(
        z.lazy(() => ManagedRuleGroupStatementSchema),
        z
          .any()
          .meta({
            description:
              '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    LabelMatchStatement: z
      .intersection(
        LabelMatchStatementSchema,
        z
          .any()
          .meta({
            description:
              '<p>A rule statement to match against labels that have been added to the web request by rules that have already run in the web ACL. </p> <p>The label match statement provides the label or namespace string to search for. The label string can represent a part or all of the fully qualified label name that had been added to the web request. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. If you do not provide the fully qualified name in your label match string, WAF performs the search for labels that were added in the same context as the label match statement. </p>',
          }),
      )
      .exactOptional(),
    RegexMatchStatement: z
      .intersection(
        RegexMatchStatementSchema,
        z
          .any()
          .meta({
            description:
              'A rule statement used to search web request components for a match against a single regular expression. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The processing guidance for a <a>Rule</a>, used by WAF to determine whether a web request matches the rule. </p> <p>For example specifications, see the examples section of <a>CreateWebACL</a>.</p>',
  })

export type Statement = z.infer<typeof StatementSchema>

type RateBasedStatementType = {
  Limit: z.infer<typeof RateLimitSchema> & { [key: string]: unknown }
  AggregateKeyType: z.infer<typeof RateBasedStatementAggregateKeyTypeSchema> & {
    [key: string]: unknown
  }
  ScopeDownStatement?: z.infer<typeof StatementSchema> & { [key: string]: unknown }
  ForwardedIPConfig?: z.infer<typeof ForwardedIPConfigSchema> & { [key: string]: unknown }
}

export const RateBasedStatementSchema: z.ZodType<RateBasedStatementType> = z
  .object({
    Limit: z.intersection(
      RateLimitSchema,
      z
        .any()
        .meta({
          description:
            'The limit on requests per 5-minute period for a single originating IP address. If the statement includes a <code>ScopeDownStatement</code>, this limit is applied only to the requests that match the statement.',
        }),
    ),
    AggregateKeyType: z.intersection(
      RateBasedStatementAggregateKeyTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Setting that indicates how to aggregate the request counts. The options are the following:</p> <ul> <li> <p>IP - Aggregate the request counts on the IP address from the web request origin.</p> </li> <li> <p>FORWARDED_IP - Aggregate the request counts on the first IP address in an HTTP header. If you use this, configure the <code>ForwardedIPConfig</code>, to specify the header to use. </p> </li> </ul>',
        }),
    ),
    ScopeDownStatement: z
      .intersection(
        z.lazy(() => StatementSchema),
        z
          .any()
          .meta({
            description:
              'An optional nested statement that narrows the scope of the web requests that are evaluated by the rate-based statement. Requests are only tracked by the rate-based statement if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
          }),
      )
      .exactOptional(),
    ForwardedIPConfig: z
      .intersection(
        ForwardedIPConfigSchema,
        z
          .any()
          .meta({
            description:
              "<p>The configuration for inspecting IP addresses in an HTTP header that you specify, instead of using the IP address that's reported by the web request origin. Commonly, this is the X-Forwarded-For (XFF) header, but you can specify any header name. </p> <note> <p>If the specified header isn't present in the request, WAF doesn't apply the rule to the web request at all.</p> </note> <p>This is required if <code>AggregateKeyType</code> is set to <code>FORWARDED_IP</code>.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A rate-based rule tracks the rate of requests for each originating IP address, and triggers the rule action when the rate exceeds a limit that you specify on the number of requests in any 5-minute time span. You can use this to put a temporary block on requests from an IP address that is sending excessive requests. </p> <p>WAF tracks and manages web requests separately for each instance of a rate-based rule that you use. For example, if you provide the same rate-based rule settings in two web ACLs, each of the two rule statements represents a separate instance of the rate-based rule and gets its own tracking and management by WAF. If you define a rate-based rule inside a rule group, and then use that rule group in multiple places, each use creates a separate instance of the rate-based rule that gets its own tracking and management by WAF. </p> <p>When the rule action triggers, WAF blocks additional requests from the IP address until the request rate falls below the limit.</p> <p>You can optionally nest another statement inside the rate-based statement, to narrow the scope of the rule so that it only counts requests that match the nested statement. For example, based on recent requests that you have seen from an attacker, you might create a rate-based rule with a nested AND rule statement that contains the following nested statements:</p> <ul> <li> <p>An IP match statement with an IP set that specifies the address 192.0.2.44.</p> </li> <li> <p>A string match statement that searches in the User-Agent header for the string BadBot.</p> </li> </ul> <p>In this rate-based rule, you also define a rate limit. For this example, the rate limit is 1,000. Requests that meet the criteria of both of the nested statements are counted. If the count exceeds 1,000 requests per five minutes, the rule action triggers. Requests that do not meet the criteria of both of the nested statements are not counted towards the rate limit and are not affected by this rule.</p> <p>You cannot nest a <code>RateBasedStatement</code> inside another statement, for example inside a <code>NotStatement</code> or <code>OrStatement</code>. You can define a <code>RateBasedStatement</code> inside a web ACL and inside a rule group. </p>',
  })

export type RateBasedStatement = z.infer<typeof RateBasedStatementSchema>

type AndStatementType = {
  Statements: z.infer<typeof StatementsSchema> & { [key: string]: unknown }
}

export const AndStatementSchema: z.ZodType<AndStatementType> = z
  .object({
    Statements: z.intersection(
      z.lazy(() => StatementsSchema),
      z
        .any()
        .meta({
          description:
            'The statements to combine with AND logic. You can use any statements that can be nested. ',
        }),
    ),
  })
  .meta({
    description:
      'A logical rule statement used to combine other rule statements with AND logic. You provide more than one <a>Statement</a> within the <code>AndStatement</code>. ',
  })

export type AndStatement = z.infer<typeof AndStatementSchema>

type StatementsType = z.infer<typeof StatementSchema>[]

export const StatementsSchema: z.ZodType<StatementsType> = z.array(z.lazy(() => StatementSchema))

export type Statements = z.infer<typeof StatementsSchema>

type OrStatementType = { Statements: z.infer<typeof StatementsSchema> & { [key: string]: unknown } }

export const OrStatementSchema: z.ZodType<OrStatementType> = z
  .object({
    Statements: z.intersection(
      z.lazy(() => StatementsSchema),
      z
        .any()
        .meta({
          description:
            'The statements to combine with OR logic. You can use any statements that can be nested.',
        }),
    ),
  })
  .meta({
    description:
      'A logical rule statement used to combine other rule statements with OR logic. You provide more than one <a>Statement</a> within the <code>OrStatement</code>. ',
  })

export type OrStatement = z.infer<typeof OrStatementSchema>

type NotStatementType = { Statement: z.infer<typeof StatementSchema> & { [key: string]: unknown } }

export const NotStatementSchema: z.ZodType<NotStatementType> = z
  .object({
    Statement: z.intersection(
      z.lazy(() => StatementSchema),
      z
        .any()
        .meta({
          description: 'The statement to negate. You can use any statement that can be nested.',
        }),
    ),
  })
  .meta({
    description:
      'A logical rule statement used to negate the results of another rule statement. You provide one <a>Statement</a> within the <code>NotStatement</code>.',
  })

export type NotStatement = z.infer<typeof NotStatementSchema>

type ManagedRuleGroupStatementType = {
  VendorName: z.infer<typeof VendorNameSchema> & { [key: string]: unknown }
  Name: z.infer<typeof EntityNameSchema> & { [key: string]: unknown }
  Version?: z.infer<typeof VersionKeyStringSchema> & { [key: string]: unknown }
  ExcludedRules?: z.infer<typeof ExcludedRulesSchema> & { [key: string]: unknown }
  ScopeDownStatement?: z.infer<typeof StatementSchema> & { [key: string]: unknown }
  ManagedRuleGroupConfigs?: z.infer<typeof ManagedRuleGroupConfigsSchema> & {
    [key: string]: unknown
  }
  RuleActionOverrides?: z.infer<typeof RuleActionOverridesSchema> & { [key: string]: unknown }
}

export const ManagedRuleGroupStatementSchema: z.ZodType<ManagedRuleGroupStatementType> = z
  .object({
    VendorName: z.intersection(
      VendorNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
        }),
    ),
    Name: z.intersection(
      EntityNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
        }),
    ),
    Version: z
      .intersection(
        VersionKeyStringSchema,
        z
          .any()
          .meta({
            description:
              "The version of the managed rule group to use. If you specify this, the version setting is fixed until you change it. If you don't specify this, WAF uses the vendor's default version, and then keeps the version at the vendor's default when the vendor updates the managed rule group settings. ",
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
              '<p>Rules in the referenced rule group whose actions are set to <code>Count</code>. </p> <note> <p>Instead of this option, use <code>RuleActionOverrides</code>. It accepts any valid action setting, including <code>Count</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    ScopeDownStatement: z
      .intersection(
        z.lazy(() => StatementSchema),
        z
          .any()
          .meta({
            description:
              'An optional nested statement that narrows the scope of the web requests that are evaluated by the managed rule group. Requests are only evaluated by the rule group if they match the scope-down statement. You can use any nestable <a>Statement</a> in the scope-down statement, and you can nest statements at any level, the same as you can for a rule statement. ',
          }),
      )
      .exactOptional(),
    ManagedRuleGroupConfigs: z
      .intersection(
        ManagedRuleGroupConfigsSchema,
        z
          .any()
          .meta({
            description:
              "<p>Additional information that's used by a managed rule group. Many managed rule groups don't require this.</p> <p>Use the <code>AWSManagedRulesATPRuleSet</code> configuration object for the account takeover prevention managed rule group, to provide information such as the sign-in page of your application and the type of content to accept or reject from the client. </p> <p>Use the <code>AWSManagedRulesBotControlRuleSet</code> configuration object to configure the protection level that you want the Bot Control rule group to use. </p>",
          }),
      )
      .exactOptional(),
    RuleActionOverrides: z
      .intersection(
        RuleActionOverridesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Action settings to use in the place of the rule actions that are configured inside the rule group. You specify one override for each rule whose action you want to change. </p> <p>You can use overrides for testing, for example you can override all of rule actions to <code>Count</code> and then monitor the resulting count metrics to understand how the rule group would handle your web traffic. You can also permanently override some or all actions, to modify how the rule group manages your web traffic.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A rule statement used to run the rules that are defined in a managed rule group. To use this, provide the vendor name and the name of the rule group in this statement. You can retrieve the required names by calling <a>ListAvailableManagedRuleGroups</a>.</p> <p>You cannot nest a <code>ManagedRuleGroupStatement</code>, for example for use inside a <code>NotStatement</code> or <code>OrStatement</code>. It can only be referenced as a top-level statement within a rule.</p> <note> <p>You are charged additional fees when you use the WAF Bot Control managed rule group <code>AWSManagedRulesBotControlRuleSet</code> or the WAF Fraud Control account takeover prevention (ATP) managed rule group <code>AWSManagedRulesATPRuleSet</code>. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
  })

export type ManagedRuleGroupStatement = z.infer<typeof ManagedRuleGroupStatementSchema>

export const NoneActionSchema = z
  .object({})
  .meta({
    description:
      '<p>Specifies that WAF should do nothing. This is used for the <code>OverrideAction</code> setting on a <a>Rule</a> when the rule uses a rule group reference statement. </p> <p>This is used in the context of other settings, for example to specify values for <a>RuleAction</a> and web ACL <a>DefaultAction</a>. </p> <p>JSON specification: <code>"None": {}</code> </p>',
  })

export type NoneAction = z.infer<typeof NoneActionSchema>

export const OverrideActionSchema = z
  .object({
    Count: z
      .intersection(
        CountActionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Override the rule group evaluation result to count only. </p> <note> <p>This option is usually set to none. It does not affect how the rules in the rule group are evaluated. If you want the rules in the rule group to only count matches, do not use this and instead use the rule action override option, with <code>Count</code> action, in your rule group reference statement settings. </p> </note>',
          }),
      )
      .exactOptional(),
    None: z
      .intersection(
        NoneActionSchema,
        z
          .any()
          .meta({
            description:
              "Don't override the rule group evaluation result. This is the most common setting.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The action to use in the place of the action that results from the rule group evaluation. Set the override action to none to leave the result of the rule group alone. Set it to count to override the result to count only. </p> <p>You can only use this for rule statements that reference a rule group, like <code>RuleGroupReferenceStatement</code> and <code>ManagedRuleGroupStatement</code>. </p> <note> <p>This option is usually set to none. It does not affect how the rules in the rule group are evaluated. If you want the rules in the rule group to only count matches, do not use this and instead use the rule action override option, with <code>Count</code> action, in your rule group reference statement settings. </p> </note>',
  })

export type OverrideAction = z.infer<typeof OverrideActionSchema>

export const LabelNameSchema = z
  .string()
  .regex(/^[0-9A-Za-z_\-:]+$/)
  .min(1)
  .max(1024)

export type LabelName = z.infer<typeof LabelNameSchema>

export const LabelSchema = z
  .object({
    Name: z.intersection(LabelNameSchema, z.any().meta({ description: 'The label string. ' })),
  })
  .meta({
    description:
      'A single label container. This is used as an element of a label array in multiple contexts, for example, in <code>RuleLabels</code> inside a <a>Rule</a> and in <code>Labels</code> inside a <a>SampledHTTPRequest</a>. ',
  })

export type Label = z.infer<typeof LabelSchema>

export const LabelsSchema = z.array(LabelSchema)

export type Labels = z.infer<typeof LabelsSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const MetricNameSchema = z
  .string()
  .regex(/^[\w#:\.\-\/]+$/)
  .min(1)
  .max(255)

export type MetricName = z.infer<typeof MetricNameSchema>

export const VisibilityConfigSchema = z
  .object({
    SampledRequestsEnabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A boolean indicating whether WAF should store a sampling of the web requests that match the rules. You can view the sampled requests through the WAF console. ',
        }),
    ),
    CloudWatchMetricsEnabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A boolean indicating whether the associated resource sends metrics to Amazon CloudWatch. For the list of available metrics, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/monitoring-cloudwatch.html#waf-metrics">WAF Metrics</a> in the <i>WAF Developer Guide</i>.',
        }),
    ),
    MetricName: z.intersection(
      MetricNameSchema,
      z
        .any()
        .meta({
          description:
            "A name of the Amazon CloudWatch metric dimension. The name can contain only the characters: A-Z, a-z, 0-9, - (hyphen), and _ (underscore). The name can be from one to 128 characters long. It can't contain whitespace or metric names that are reserved for WAF, for example <code>All</code> and <code>Default_Action</code>. ",
        }),
    ),
  })
  .meta({
    description:
      'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
  })

export type VisibilityConfig = z.infer<typeof VisibilityConfigSchema>

export const TimeWindowSecondSchema = z.int().min(60).max(259200)

export type TimeWindowSecond = z.infer<typeof TimeWindowSecondSchema>

export const ImmunityTimePropertySchema = z
  .object({
    ImmunityTime: z.intersection(
      TimeWindowSecondSchema,
      z
        .any()
        .meta({
          description:
            '<p>The amount of time, in seconds, that a <code>CAPTCHA</code> or challenge timestamp is considered valid by WAF. The default setting is 300. </p> <p>For the Challenge action, the minimum setting is 300. </p>',
        }),
    ),
  })
  .meta({
    description:
      'Used for CAPTCHA and challenge token settings. Determines how long a <code>CAPTCHA</code> or challenge timestamp remains valid after WAF updates it for a successful <code>CAPTCHA</code> or challenge response. ',
  })

export type ImmunityTimeProperty = z.infer<typeof ImmunityTimePropertySchema>

export const CaptchaConfigSchema = z
  .object({
    ImmunityTimeProperty: z
      .intersection(
        ImmunityTimePropertySchema,
        z
          .any()
          .meta({
            description:
              'Determines how long a <code>CAPTCHA</code> timestamp in the token remains valid after the client successfully solves a <code>CAPTCHA</code> puzzle. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies how WAF should handle <code>CAPTCHA</code> evaluations. This is available at the web ACL level and in each rule. ',
  })

export type CaptchaConfig = z.infer<typeof CaptchaConfigSchema>

export const ChallengeConfigSchema = z
  .object({
    ImmunityTimeProperty: z
      .intersection(
        ImmunityTimePropertySchema,
        z
          .any()
          .meta({
            description:
              'Determines how long a challenge timestamp in the token remains valid after the client successfully responds to a challenge. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies how WAF should handle <code>Challenge</code> evaluations. This is available at the web ACL level and in each rule. ',
  })

export type ChallengeConfig = z.infer<typeof ChallengeConfigSchema>

export const RuleSchema = z
  .object({
    Name: z.intersection(
      EntityNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the rule. You can't change the name of a <code>Rule</code> after you create it. ",
        }),
    ),
    Priority: z.intersection(
      RulePrioritySchema,
      z
        .any()
        .meta({
          description:
            "If you define more than one <code>Rule</code> in a <code>WebACL</code>, WAF evaluates each request against the <code>Rules</code> in order based on the value of <code>Priority</code>. WAF processes rules with lower priority first. The priorities don't need to be consecutive, but they must all be different.",
        }),
    ),
    Statement: z.intersection(
      StatementSchema,
      z
        .any()
        .meta({
          description:
            'The WAF processing statement for the rule, for example <a>ByteMatchStatement</a> or <a>SizeConstraintStatement</a>. ',
        }),
    ),
    Action: z
      .intersection(
        RuleActionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The action that WAF should take on a web request when it matches the rule statement. Settings at the web ACL level can override the rule action setting. </p> <p>This is used only for rules whose statements do not reference a rule group. Rule statements that reference a rule group include <code>RuleGroupReferenceStatement</code> and <code>ManagedRuleGroupStatement</code>. </p> <p>You must specify either this <code>Action</code> setting or the rule <code>OverrideAction</code> setting, but not both:</p> <ul> <li> <p>If the rule statement does not reference a rule group, use this rule action setting and not the rule override action setting. </p> </li> <li> <p>If the rule statement references a rule group, use the override action setting and not this action setting. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    OverrideAction: z
      .intersection(
        OverrideActionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The action to use in the place of the action that results from the rule group evaluation. Set the override action to none to leave the result of the rule group alone. Set it to count to override the result to count only. </p> <p>You can only use this for rule statements that reference a rule group, like <code>RuleGroupReferenceStatement</code> and <code>ManagedRuleGroupStatement</code>. </p> <note> <p>This option is usually set to none. It does not affect how the rules in the rule group are evaluated. If you want the rules in the rule group to only count matches, do not use this and instead use the rule action override option, with <code>Count</code> action, in your rule group reference statement settings. </p> </note>',
          }),
      )
      .exactOptional(),
    RuleLabels: z
      .intersection(
        LabelsSchema,
        z
          .any()
          .meta({
            description:
              "<p>Labels to apply to web requests that match the rule match statement. WAF applies fully qualified labels to matching web requests. A fully qualified label is the concatenation of a label namespace and a rule label. The rule's rule group or web ACL defines the label namespace. </p> <p>Rules that run after this rule in the web ACL can match against these labels using a <code>LabelMatchStatement</code>.</p> <p>For each label, provide a case-sensitive string containing optional namespaces and a label name, according to the following guidelines:</p> <ul> <li> <p>Separate each component of the label with a colon. </p> </li> <li> <p>Each namespace or name can have up to 128 characters.</p> </li> <li> <p>You can specify up to 5 namespaces in a label.</p> </li> <li> <p>Don't use the following reserved words in your label specification: <code>aws</code>, <code>waf</code>, <code>managed</code>, <code>rulegroup</code>, <code>webacl</code>, <code>regexpatternset</code>, or <code>ipset</code>.</p> </li> </ul> <p>For example, <code>myLabelName</code> or <code>nameSpace1:nameSpace2:myLabelName</code>. </p>",
          }),
      )
      .exactOptional(),
    VisibilityConfig: z.intersection(
      VisibilityConfigSchema,
      z
        .any()
        .meta({
          description:
            'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
        }),
    ),
    CaptchaConfig: z
      .intersection(
        CaptchaConfigSchema,
        z
          .any()
          .meta({
            description:
              "Specifies how WAF should handle <code>CAPTCHA</code> evaluations. If you don't specify this, WAF uses the <code>CAPTCHA</code> configuration that's defined for the web ACL. ",
          }),
      )
      .exactOptional(),
    ChallengeConfig: z
      .intersection(
        ChallengeConfigSchema,
        z
          .any()
          .meta({
            description:
              "Specifies how WAF should handle <code>Challenge</code> evaluations. If you don't specify this, WAF uses the challenge configuration that's defined for the web ACL. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A single rule, which you can use in a <a>WebACL</a> or <a>RuleGroup</a> to identify web requests that you want to allow, block, or count. Each rule includes one top-level <a>Statement</a> that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
  })

export type Rule = z.infer<typeof RuleSchema>

export const RulesSchema = z.array(RuleSchema)

export type Rules = z.infer<typeof RulesSchema>

export const CheckCapacityRequestSchema = z.object({
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  Rules: z.intersection(
    RulesSchema,
    z
      .any()
      .meta({
        description:
          "An array of <a>Rule</a> that you're configuring to use in a rule group or web ACL. ",
      }),
  ),
})

export type CheckCapacityRequest = z.infer<typeof CheckCapacityRequestSchema>

export const WAFLimitsExceededExceptionSchema = z.any()

export type WAFLimitsExceededException = z.infer<typeof WAFLimitsExceededExceptionSchema>

export const WAFInvalidResourceExceptionSchema = z.any()

export type WAFInvalidResourceException = z.infer<typeof WAFInvalidResourceExceptionSchema>

export const WAFSubscriptionNotFoundExceptionSchema = z.any()

export type WAFSubscriptionNotFoundException = z.infer<
  typeof WAFSubscriptionNotFoundExceptionSchema
>

export const WAFExpiredManagedRuleGroupVersionExceptionSchema = z.any()

export type WAFExpiredManagedRuleGroupVersionException = z.infer<
  typeof WAFExpiredManagedRuleGroupVersionExceptionSchema
>

export const APIKeySchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(2048)

export type APIKey = z.infer<typeof APIKeySchema>

export const CreateAPIKeyResponseSchema = z.object({
  APIKey: z
    .intersection(
      APIKeySchema,
      z
        .any()
        .meta({
          description:
            '<p>The generated, encrypted API key. You can copy this for use in your JavaScript CAPTCHA integration. </p> <p>For information about how to use this in your CAPTCHA JavaScript integration, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateAPIKeyResponse = z.infer<typeof CreateAPIKeyResponseSchema>

export const TokenDomainSchema = z
  .string()
  .regex(/^[\w\.\-\/]+$/)
  .min(1)
  .max(253)

export type TokenDomain = z.infer<typeof TokenDomainSchema>

export const APIKeyTokenDomainsSchema = z.array(TokenDomainSchema).min(1)

export type APIKeyTokenDomains = z.infer<typeof APIKeyTokenDomainsSchema>

export const CreateAPIKeyRequestSchema = z.object({
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  TokenDomains: z.intersection(
    APIKeyTokenDomainsSchema,
    z
      .any()
      .meta({
        description: 'The client application domains that you want to use this API key for. ',
      }),
  ),
})

export type CreateAPIKeyRequest = z.infer<typeof CreateAPIKeyRequestSchema>

export const EntityIdSchema = z
  .string()
  .regex(/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/)
  .min(1)
  .max(36)

export type EntityId = z.infer<typeof EntityIdSchema>

export const EntityDescriptionSchema = z
  .string()
  .regex(/^[\w+=:#@\/\-,\.][\w+=:#@\/\-,\.\s]+[\w+=:#@\/\-,\.]$/)
  .min(1)
  .max(256)

export type EntityDescription = z.infer<typeof EntityDescriptionSchema>

export const LockTokenSchema = z
  .string()
  .regex(/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/)
  .min(1)
  .max(36)

export type LockToken = z.infer<typeof LockTokenSchema>

export const IPSetSummarySchema = z
  .object({
    Name: z
      .intersection(
        EntityNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        EntityDescriptionSchema,
        z
          .any()
          .meta({ description: 'A description of the IP set that helps with identification. ' }),
      )
      .exactOptional(),
    LockToken: z
      .intersection(
        LockTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
          }),
      )
      .exactOptional(),
    ARN: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'High-level information about an <a>IPSet</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage an <code>IPSet</code>, and the ARN, that you provide to the <a>IPSetReferenceStatement</a> to use the address set in a <a>Rule</a>.',
  })

export type IPSetSummary = z.infer<typeof IPSetSummarySchema>

export const CreateIPSetResponseSchema = z.object({
  Summary: z
    .intersection(
      IPSetSummarySchema,
      z
        .any()
        .meta({
          description:
            'High-level information about an <a>IPSet</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage an <code>IPSet</code>, and the ARN, that you provide to the <a>IPSetReferenceStatement</a> to use the address set in a <a>Rule</a>.',
        }),
    )
    .exactOptional(),
})

export type CreateIPSetResponse = z.infer<typeof CreateIPSetResponseSchema>

export const IPAddressVersionSchema = z.enum(['IPV4', 'IPV6'])

export type IPAddressVersion = z.infer<typeof IPAddressVersionSchema>

export const IPAddressSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(50)

export type IPAddress = z.infer<typeof IPAddressSchema>

export const IPAddressesSchema = z.array(IPAddressSchema)

export type IPAddresses = z.infer<typeof IPAddressesSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'Part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            'Part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive.',
        }),
    ),
  })
  .meta({
    description:
      '<p>A tag associated with an Amazon Web Services resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing or other management. Typically, the tag key represents a category, such as "environment", and the tag value represents a specific value within that category, such as "test," "development," or "production". Or you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can tag the Amazon Web Services resources that you manage through WAF: web ACLs, rule groups, IP sets, and regex pattern sets. You can\'t manage or view tags through the WAF console. </p>',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(1)

export type TagList = z.infer<typeof TagListSchema>

export const CreateIPSetRequestSchema = z.object({
  Name: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  Description: z
    .intersection(
      EntityDescriptionSchema,
      z.any().meta({ description: 'A description of the IP set that helps with identification. ' }),
    )
    .exactOptional(),
  IPAddressVersion: z.intersection(
    IPAddressVersionSchema,
    z
      .any()
      .meta({
        description:
          'The version of the IP addresses, either <code>IPV4</code> or <code>IPV6</code>. ',
      }),
  ),
  Addresses: z.intersection(
    IPAddressesSchema,
    z
      .any()
      .meta({
        description:
          '<p>Contains an array of strings that specifies zero or more IP addresses or blocks of IP addresses. All addresses must be specified using Classless Inter-Domain Routing (CIDR) notation. WAF supports all IPv4 and IPv6 CIDR ranges except for <code>/0</code>. </p> <p>Example address strings: </p> <ul> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p> <p>Example JSON <code>Addresses</code> specifications: </p> <ul> <li> <p>Empty array: <code>"Addresses": []</code> </p> </li> <li> <p>Array with one address: <code>"Addresses": ["192.0.2.44/32"]</code> </p> </li> <li> <p>Array with three addresses: <code>"Addresses": ["192.0.2.44/32", "192.0.2.0/24", "192.0.0.0/16"]</code> </p> </li> <li> <p>INVALID specification: <code>"Addresses": [""]</code> INVALID </p> </li> </ul>',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'An array of key:value pairs to associate with the resource.' }),
    )
    .exactOptional(),
})

export type CreateIPSetRequest = z.infer<typeof CreateIPSetRequestSchema>

export const WAFDuplicateItemExceptionSchema = z.any()

export type WAFDuplicateItemException = z.infer<typeof WAFDuplicateItemExceptionSchema>

export const WAFOptimisticLockExceptionSchema = z.any()

export type WAFOptimisticLockException = z.infer<typeof WAFOptimisticLockExceptionSchema>

export const WAFTagOperationExceptionSchema = z.any()

export type WAFTagOperationException = z.infer<typeof WAFTagOperationExceptionSchema>

export const WAFTagOperationInternalErrorExceptionSchema = z.any()

export type WAFTagOperationInternalErrorException = z.infer<
  typeof WAFTagOperationInternalErrorExceptionSchema
>

export const RegexPatternSetSummarySchema = z
  .object({
    Name: z
      .intersection(
        EntityNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the data type instance. You cannot change the name after you create the instance.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        EntityDescriptionSchema,
        z.any().meta({ description: 'A description of the set that helps with identification. ' }),
      )
      .exactOptional(),
    LockToken: z
      .intersection(
        LockTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
          }),
      )
      .exactOptional(),
    ARN: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'High-level information about a <a>RegexPatternSet</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>RegexPatternSet</code>, and the ARN, that you provide to the <a>RegexPatternSetReferenceStatement</a> to use the pattern set in a <a>Rule</a>.',
  })

export type RegexPatternSetSummary = z.infer<typeof RegexPatternSetSummarySchema>

export const CreateRegexPatternSetResponseSchema = z.object({
  Summary: z
    .intersection(
      RegexPatternSetSummarySchema,
      z
        .any()
        .meta({
          description:
            'High-level information about a <a>RegexPatternSet</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>RegexPatternSet</code>, and the ARN, that you provide to the <a>RegexPatternSetReferenceStatement</a> to use the pattern set in a <a>Rule</a>.',
        }),
    )
    .exactOptional(),
})

export type CreateRegexPatternSetResponse = z.infer<typeof CreateRegexPatternSetResponseSchema>

export const RegexSchema = z
  .object({
    RegexString: z
      .intersection(
        RegexPatternStringSchema,
        z.any().meta({ description: 'The string representing the regular expression.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A single regular expression. This is used in a <a>RegexPatternSet</a>.' })

export type Regex = z.infer<typeof RegexSchema>

export const RegularExpressionListSchema = z.array(RegexSchema)

export type RegularExpressionList = z.infer<typeof RegularExpressionListSchema>

export const CreateRegexPatternSetRequestSchema = z.object({
  Name: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the set. You cannot change the name after you create the set.',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  Description: z
    .intersection(
      EntityDescriptionSchema,
      z.any().meta({ description: 'A description of the set that helps with identification. ' }),
    )
    .exactOptional(),
  RegularExpressionList: z.intersection(
    RegularExpressionListSchema,
    z.any().meta({ description: 'Array of regular expression strings. ' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'An array of key:value pairs to associate with the resource.' }),
    )
    .exactOptional(),
})

export type CreateRegexPatternSetRequest = z.infer<typeof CreateRegexPatternSetRequestSchema>

export const RuleGroupSummarySchema = z
  .object({
    Name: z
      .intersection(
        EntityNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the data type instance. You cannot change the name after you create the instance.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the rule group. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        EntityDescriptionSchema,
        z
          .any()
          .meta({
            description: 'A description of the rule group that helps with identification. ',
          }),
      )
      .exactOptional(),
    LockToken: z
      .intersection(
        LockTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
          }),
      )
      .exactOptional(),
    ARN: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'High-level information about a <a>RuleGroup</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>RuleGroup</code>, and the ARN, that you provide to the <a>RuleGroupReferenceStatement</a> to use the rule group in a <a>Rule</a>.',
  })

export type RuleGroupSummary = z.infer<typeof RuleGroupSummarySchema>

export const CreateRuleGroupResponseSchema = z.object({
  Summary: z
    .intersection(
      RuleGroupSummarySchema,
      z
        .any()
        .meta({
          description:
            'High-level information about a <a>RuleGroup</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>RuleGroup</code>, and the ARN, that you provide to the <a>RuleGroupReferenceStatement</a> to use the rule group in a <a>Rule</a>.',
        }),
    )
    .exactOptional(),
})

export type CreateRuleGroupResponse = z.infer<typeof CreateRuleGroupResponseSchema>

export const CapacityUnitSchema = z.int().min(1)

export type CapacityUnit = z.infer<typeof CapacityUnitSchema>

export const ResponseContentTypeSchema = z.enum(['TEXT_PLAIN', 'TEXT_HTML', 'APPLICATION_JSON'])

export type ResponseContentType = z.infer<typeof ResponseContentTypeSchema>

export const ResponseContentSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(10240)

export type ResponseContent = z.infer<typeof ResponseContentSchema>

export const CustomResponseBodySchema = z
  .object({
    ContentType: z.intersection(
      ResponseContentTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of content in the payload that you are defining in the <code>Content</code> string.',
        }),
    ),
    Content: z.intersection(
      ResponseContentSchema,
      z
        .any()
        .meta({
          description:
            '<p>The payload of the custom response. </p> <p>You can use JSON escape strings in JSON content. To do this, you must specify JSON content in the <code>ContentType</code> setting. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
    ),
  })
  .meta({
    description:
      'The response body to use in a custom response to a web request. This is referenced by key from <a>CustomResponse</a> <code>CustomResponseBodyKey</code>.',
  })

export type CustomResponseBody = z.infer<typeof CustomResponseBodySchema>

export const CustomResponseBodiesSchema = z.record(z.string(), CustomResponseBodySchema)

export type CustomResponseBodies = z.infer<typeof CustomResponseBodiesSchema>

export const CreateRuleGroupRequestSchema = z.object({
  Name: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the rule group. You cannot change the name of a rule group after you create it.',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  Capacity: z.intersection(
    CapacityUnitSchema,
    z
      .any()
      .meta({
        description:
          '<p>The web ACL capacity units (WCUs) required for this rule group.</p> <p>When you create your own rule group, you define this, and you cannot change it after creation. When you add or modify the rules in a rule group, WAF enforces this limit. You can check the capacity for a set of rules using <a>CheckCapacity</a>.</p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
      }),
  ),
  Description: z
    .intersection(
      EntityDescriptionSchema,
      z
        .any()
        .meta({ description: 'A description of the rule group that helps with identification. ' }),
    )
    .exactOptional(),
  Rules: z
    .intersection(
      RulesSchema,
      z
        .any()
        .meta({
          description:
            'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
        }),
    )
    .exactOptional(),
  VisibilityConfig: z.intersection(
    VisibilityConfigSchema,
    z
      .any()
      .meta({
        description:
          'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'An array of key:value pairs to associate with the resource.' }),
    )
    .exactOptional(),
  CustomResponseBodies: z
    .intersection(
      CustomResponseBodiesSchema,
      z
        .any()
        .meta({
          description:
            '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the rule group, and then use them in the rules that you define in the rule group. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
    )
    .exactOptional(),
})

export type CreateRuleGroupRequest = z.infer<typeof CreateRuleGroupRequestSchema>

export const WebACLSummarySchema = z
  .object({
    Name: z
      .intersection(
        EntityNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the web ACL. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        EntityDescriptionSchema,
        z
          .any()
          .meta({ description: 'A description of the web ACL that helps with identification. ' }),
      )
      .exactOptional(),
    LockToken: z
      .intersection(
        LockTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
          }),
      )
      .exactOptional(),
    ARN: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'High-level information about a <a>WebACL</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>WebACL</code>, and the ARN, that you provide to operations like <a>AssociateWebACL</a>.',
  })

export type WebACLSummary = z.infer<typeof WebACLSummarySchema>

export const CreateWebACLResponseSchema = z.object({
  Summary: z
    .intersection(
      WebACLSummarySchema,
      z
        .any()
        .meta({
          description:
            'High-level information about a <a>WebACL</a>, returned by operations like create and list. This provides information like the ID, that you can use to retrieve and manage a <code>WebACL</code>, and the ARN, that you provide to operations like <a>AssociateWebACL</a>.',
        }),
    )
    .exactOptional(),
})

export type CreateWebACLResponse = z.infer<typeof CreateWebACLResponseSchema>

export const DefaultActionSchema = z
  .object({
    Block: z
      .intersection(
        BlockActionSchema,
        z.any().meta({ description: 'Specifies that WAF should block requests by default. ' }),
      )
      .exactOptional(),
    Allow: z
      .intersection(
        AllowActionSchema,
        z.any().meta({ description: 'Specifies that WAF should allow requests by default.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "In a <a>WebACL</a>, this is the action that you want WAF to perform when a web request doesn't match any of the rules in the <code>WebACL</code>. The default action must be a terminating action.",
  })

export type DefaultAction = z.infer<typeof DefaultActionSchema>

export const TokenDomainsSchema = z.array(TokenDomainSchema)

export type TokenDomains = z.infer<typeof TokenDomainsSchema>

export const SizeInspectionLimitSchema = z.enum(['KB_16', 'KB_32', 'KB_48', 'KB_64'])

export type SizeInspectionLimit = z.infer<typeof SizeInspectionLimitSchema>

export const RequestBodyAssociatedResourceTypeConfigSchema = z
  .object({
    DefaultSizeInspectionLimit: z.intersection(
      SizeInspectionLimitSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the maximum size of the web request body component that an associated CloudFront distribution should send to WAF for inspection. This applies to statements in the web ACL that inspect the body or JSON body. </p> <p>Default: <code>16 KB (16,384 kilobytes)</code> </p>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Customizes the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default size is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note> <p>This is used in the <code>AssociationConfig</code> of the web ACL. </p>',
  })

export type RequestBodyAssociatedResourceTypeConfig = z.infer<
  typeof RequestBodyAssociatedResourceTypeConfigSchema
>

export const RequestBodySchema = z.record(z.string(), RequestBodyAssociatedResourceTypeConfigSchema)

export type RequestBody = z.infer<typeof RequestBodySchema>

export const AssociationConfigSchema = z
  .object({
    RequestBody: z
      .intersection(
        RequestBodySchema,
        z
          .any()
          .meta({
            description:
              '<p>Customizes the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default size is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Specifies custom configurations for the associations between the web ACL and protected resources. </p> <p>Use this to customize the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
  })

export type AssociationConfig = z.infer<typeof AssociationConfigSchema>

export const CreateWebACLRequestSchema = z.object({
  Name: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  DefaultAction: z.intersection(
    DefaultActionSchema,
    z
      .any()
      .meta({
        description:
          'The action to perform if none of the <code>Rules</code> contained in the <code>WebACL</code> match. ',
      }),
  ),
  Description: z
    .intersection(
      EntityDescriptionSchema,
      z
        .any()
        .meta({ description: 'A description of the web ACL that helps with identification. ' }),
    )
    .exactOptional(),
  Rules: z
    .intersection(
      RulesSchema,
      z
        .any()
        .meta({
          description:
            'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
        }),
    )
    .exactOptional(),
  VisibilityConfig: z.intersection(
    VisibilityConfigSchema,
    z
      .any()
      .meta({
        description:
          'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'An array of key:value pairs to associate with the resource.' }),
    )
    .exactOptional(),
  CustomResponseBodies: z
    .intersection(
      CustomResponseBodiesSchema,
      z
        .any()
        .meta({
          description:
            '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the web ACL, and then use them in the rules and default actions that you define in the web ACL. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
    )
    .exactOptional(),
  CaptchaConfig: z
    .intersection(
      CaptchaConfigSchema,
      z
        .any()
        .meta({
          description:
            "Specifies how WAF should handle <code>CAPTCHA</code> evaluations for rules that don't have their own <code>CaptchaConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>CaptchaConfig</code>. ",
        }),
    )
    .exactOptional(),
  ChallengeConfig: z
    .intersection(
      ChallengeConfigSchema,
      z
        .any()
        .meta({
          description:
            "Specifies how WAF should handle challenge evaluations for rules that don't have their own <code>ChallengeConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>ChallengeConfig</code>. ",
        }),
    )
    .exactOptional(),
  TokenDomains: z
    .intersection(
      TokenDomainsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the domains that WAF should accept in a web request token. This enables the use of tokens across multiple protected websites. When WAF provides a token, it uses the domain of the Amazon Web Services resource that the web ACL is protecting. If you don\'t specify a list of token domains, WAF accepts tokens only for the domain of the protected resource. With a token domain list, WAF accepts the resource\'s host domain plus all domains in the token domain list, including their prefixed subdomains.</p> <p>Example JSON: <code>"TokenDomains": { "mywebsite.com", "myotherwebsite.com" }</code> </p> <p>Public suffixes aren\'t allowed. For example, you can\'t use <code>usa.gov</code> or <code>co.uk</code> as token domains.</p>',
        }),
    )
    .exactOptional(),
  AssociationConfig: z
    .intersection(
      AssociationConfigSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies custom configurations for the associations between the web ACL and protected resources. </p> <p>Use this to customize the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreateWebACLRequest = z.infer<typeof CreateWebACLRequestSchema>

export const WAFConfigurationWarningExceptionSchema = z.any()

export type WAFConfigurationWarningException = z.infer<
  typeof WAFConfigurationWarningExceptionSchema
>

export const DeleteFirewallManagerRuleGroupsResponseSchema = z.object({
  NextWebACLLockToken: z
    .intersection(
      LockTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
    )
    .exactOptional(),
})

export type DeleteFirewallManagerRuleGroupsResponse = z.infer<
  typeof DeleteFirewallManagerRuleGroupsResponseSchema
>

export const DeleteFirewallManagerRuleGroupsRequestSchema = z.object({
  WebACLArn: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the web ACL.' }),
  ),
  WebACLLockToken: z.intersection(
    LockTokenSchema,
    z
      .any()
      .meta({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
  ),
})

export type DeleteFirewallManagerRuleGroupsRequest = z.infer<
  typeof DeleteFirewallManagerRuleGroupsRequestSchema
>

export const DeleteIPSetResponseSchema = z.object({})

export type DeleteIPSetResponse = z.infer<typeof DeleteIPSetResponseSchema>

export const DeleteIPSetRequestSchema = z.object({
  Name: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  Id: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
  ),
  LockToken: z.intersection(
    LockTokenSchema,
    z
      .any()
      .meta({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
  ),
})

export type DeleteIPSetRequest = z.infer<typeof DeleteIPSetRequestSchema>

export const WAFAssociatedItemExceptionSchema = z.any()

export type WAFAssociatedItemException = z.infer<typeof WAFAssociatedItemExceptionSchema>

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
          '<p>The Amazon Resource Name (ARN) of the rule group from which you want to delete the policy.</p> <p>You must be the owner of the rule group to perform this operation.</p>',
      }),
  ),
})

export type DeletePermissionPolicyRequest = z.infer<typeof DeletePermissionPolicyRequestSchema>

export const DeleteRegexPatternSetResponseSchema = z.object({})

export type DeleteRegexPatternSetResponse = z.infer<typeof DeleteRegexPatternSetResponseSchema>

export const DeleteRegexPatternSetRequestSchema = z.object({
  Name: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the set. You cannot change the name after you create the set.',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  Id: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
  ),
  LockToken: z.intersection(
    LockTokenSchema,
    z
      .any()
      .meta({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
  ),
})

export type DeleteRegexPatternSetRequest = z.infer<typeof DeleteRegexPatternSetRequestSchema>

export const DeleteRuleGroupResponseSchema = z.object({})

export type DeleteRuleGroupResponse = z.infer<typeof DeleteRuleGroupResponseSchema>

export const DeleteRuleGroupRequestSchema = z.object({
  Name: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the rule group. You cannot change the name of a rule group after you create it.',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  Id: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the rule group. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
  ),
  LockToken: z.intersection(
    LockTokenSchema,
    z
      .any()
      .meta({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
  ),
})

export type DeleteRuleGroupRequest = z.infer<typeof DeleteRuleGroupRequestSchema>

export const DeleteWebACLResponseSchema = z.object({})

export type DeleteWebACLResponse = z.infer<typeof DeleteWebACLResponseSchema>

export const DeleteWebACLRequestSchema = z.object({
  Name: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  Id: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier for the web ACL. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
  ),
  LockToken: z.intersection(
    LockTokenSchema,
    z
      .any()
      .meta({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
  ),
})

export type DeleteWebACLRequest = z.infer<typeof DeleteWebACLRequestSchema>

export const RuleSummarySchema = z
  .object({
    Name: z
      .intersection(EntityNameSchema, z.any().meta({ description: 'The name of the rule. ' }))
      .exactOptional(),
    Action: z
      .intersection(
        RuleActionSchema,
        z
          .any()
          .meta({
            description:
              "The action that WAF should take on a web request when it matches a rule's statement. Settings at the web ACL level can override the rule action setting. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'High-level information about a <a>Rule</a>, returned by operations like <a>DescribeManagedRuleGroup</a>. This provides information like the ID, that you can use to retrieve and manage a <code>RuleGroup</code>, and the ARN, that you provide to the <a>RuleGroupReferenceStatement</a> to use the rule group in a <a>Rule</a>.',
  })

export type RuleSummary = z.infer<typeof RuleSummarySchema>

export const RuleSummariesSchema = z.array(RuleSummarySchema)

export type RuleSummaries = z.infer<typeof RuleSummariesSchema>

export const LabelSummarySchema = z
  .object({
    Name: z
      .intersection(
        LabelNameSchema,
        z.any().meta({ description: 'An individual label specification.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>List of labels used by one or more of the rules of a <a>RuleGroup</a>. This summary object is used for the following rule group lists: </p> <ul> <li> <p> <code>AvailableLabels</code> - Labels that rules add to matching requests. These labels are defined in the <code>RuleLabels</code> for a <a>Rule</a>. </p> </li> <li> <p> <code>ConsumedLabels</code> - Labels that rules match against. These labels are defined in a <code>LabelMatchStatement</code> specification, in the <a>Statement</a> definition of a rule. </p> </li> </ul>',
  })

export type LabelSummary = z.infer<typeof LabelSummarySchema>

export const LabelSummariesSchema = z.array(LabelSummarySchema)

export type LabelSummaries = z.infer<typeof LabelSummariesSchema>

export const DescribeManagedRuleGroupResponseSchema = z.object({
  VersionName: z
    .intersection(
      VersionKeyStringSchema,
      z.any().meta({ description: "The managed rule group's version. " }),
    )
    .exactOptional(),
  SnsTopicArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon resource name (ARN) of the Amazon Simple Notification Service SNS topic that\'s used to record changes to the managed rule group. You can subscribe to the SNS topic to receive notifications when the managed rule group is modified, such as for new versions and for version expiration. For more information, see the <a href="https://docs.aws.amazon.com/sns/latest/dg/welcome.html">Amazon Simple Notification Service Developer Guide</a>.',
        }),
    )
    .exactOptional(),
  Capacity: z
    .intersection(
      CapacityUnitSchema,
      z
        .any()
        .meta({
          description:
            '<p>The web ACL capacity units (WCUs) required for this rule group.</p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
    )
    .exactOptional(),
  Rules: z.intersection(RuleSummariesSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
  LabelNamespace: z
    .intersection(
      LabelNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The label namespace prefix for this rule group. All labels added by rules in this rule group have this prefix. </p> <ul> <li> <p>The syntax for the label namespace prefix for a managed rule group is the following: </p> <p> <code>awswaf:managed:&lt;vendor&gt;:&lt;rule group name&gt;</code>:</p> </li> <li> <p>When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon: </p> <p> <code>&lt;label namespace&gt;:&lt;label from rule&gt;</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  AvailableLabels: z
    .intersection(
      LabelSummariesSchema,
      z
        .any()
        .meta({
          description:
            'The labels that one or more rules in this rule group add to matching web requests. These labels are defined in the <code>RuleLabels</code> for a <a>Rule</a>.',
        }),
    )
    .exactOptional(),
  ConsumedLabels: z
    .intersection(
      LabelSummariesSchema,
      z
        .any()
        .meta({
          description:
            'The labels that one or more rules in this rule group match against in label match statements. These labels are defined in a <code>LabelMatchStatement</code> specification, in the <a>Statement</a> definition of a rule. ',
        }),
    )
    .exactOptional(),
})

export type DescribeManagedRuleGroupResponse = z.infer<
  typeof DescribeManagedRuleGroupResponseSchema
>

export const DescribeManagedRuleGroupRequestSchema = z.object({
  VendorName: z.intersection(
    VendorNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
      }),
  ),
  Name: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  VersionName: z
    .intersection(
      VersionKeyStringSchema,
      z
        .any()
        .meta({
          description:
            "The version of the rule group. You can only use a version that is not scheduled for expiration. If you don't provide this, WAF uses the vendor's default version. ",
        }),
    )
    .exactOptional(),
})

export type DescribeManagedRuleGroupRequest = z.infer<typeof DescribeManagedRuleGroupRequestSchema>

export const DisassociateWebACLResponseSchema = z.object({})

export type DisassociateWebACLResponse = z.infer<typeof DisassociateWebACLResponseSchema>

export const DisassociateWebACLRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the resource to disassociate from the web ACL. </p> <p>The ARN must be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:<i>partition</i>:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Amazon API Gateway REST API: <code>arn:<i>partition</i>:apigateway:<i>region</i>::/restapis/<i>api-id</i>/stages/<i>stage-name</i> </code> </p> </li> <li> <p>For an AppSync GraphQL API: <code>arn:<i>partition</i>:appsync:<i>region</i>:<i>account-id</i>:apis/<i>GraphQLApiId</i> </code> </p> </li> <li> <p>For an Amazon Cognito user pool: <code>arn:<i>partition</i>:cognito-idp:<i>region</i>:<i>account-id</i>:userpool/<i>user-pool-id</i> </code> </p> </li> <li> <p>For an App Runner service: <code>arn:<i>partition</i>:apprunner:<i>region</i>:<i>account-id</i>:service/<i>apprunner-service-name</i>/<i>apprunner-service-id</i> </code> </p> </li> </ul>',
      }),
  ),
})

export type DisassociateWebACLRequest = z.infer<typeof DisassociateWebACLRequestSchema>

export const DownloadUrlSchema = z.string()

export type DownloadUrl = z.infer<typeof DownloadUrlSchema>

export const GenerateMobileSdkReleaseUrlResponseSchema = z.object({
  Url: z
    .intersection(
      DownloadUrlSchema,
      z.any().meta({ description: 'The presigned download URL for the specified SDK release.' }),
    )
    .exactOptional(),
})

export type GenerateMobileSdkReleaseUrlResponse = z.infer<
  typeof GenerateMobileSdkReleaseUrlResponseSchema
>

export const PlatformSchema = z.enum(['IOS', 'ANDROID'])

export type Platform = z.infer<typeof PlatformSchema>

export const GenerateMobileSdkReleaseUrlRequestSchema = z.object({
  Platform: z.intersection(PlatformSchema, z.any().meta({ description: 'The device platform.' })),
  ReleaseVersion: z.intersection(
    VersionKeyStringSchema,
    z
      .any()
      .meta({
        description:
          'The release version. For the latest available version, specify <code>LATEST</code>.',
      }),
  ),
})

export type GenerateMobileSdkReleaseUrlRequest = z.infer<
  typeof GenerateMobileSdkReleaseUrlRequestSchema
>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const GetDecryptedAPIKeyResponseSchema = z.object({
  TokenDomains: z
    .intersection(
      TokenDomainsSchema,
      z.any().meta({ description: 'The token domains that are defined in this API key. ' }),
    )
    .exactOptional(),
  CreationTimestamp: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time that the key was created. ' }),
    )
    .exactOptional(),
})

export type GetDecryptedAPIKeyResponse = z.infer<typeof GetDecryptedAPIKeyResponseSchema>

export const GetDecryptedAPIKeyRequestSchema = z.object({
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  APIKey: z.intersection(APIKeySchema, z.any().meta({ description: 'The encrypted API key. ' })),
})

export type GetDecryptedAPIKeyRequest = z.infer<typeof GetDecryptedAPIKeyRequestSchema>

export const IPSetSchema = z
  .object({
    Name: z.intersection(
      EntityNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
        }),
    ),
    Id: z.intersection(
      EntityIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        }),
    ),
    ARN: z.intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
    ),
    Description: z
      .intersection(
        EntityDescriptionSchema,
        z
          .any()
          .meta({ description: 'A description of the IP set that helps with identification. ' }),
      )
      .exactOptional(),
    IPAddressVersion: z.intersection(
      IPAddressVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the IP addresses, either <code>IPV4</code> or <code>IPV6</code>. ',
        }),
    ),
    Addresses: z.intersection(
      IPAddressesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Contains an array of strings that specifies zero or more IP addresses or blocks of IP addresses. All addresses must be specified using Classless Inter-Domain Routing (CIDR) notation. WAF supports all IPv4 and IPv6 CIDR ranges except for <code>/0</code>. </p> <p>Example address strings: </p> <ul> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p> <p>Example JSON <code>Addresses</code> specifications: </p> <ul> <li> <p>Empty array: <code>"Addresses": []</code> </p> </li> <li> <p>Array with one address: <code>"Addresses": ["192.0.2.44/32"]</code> </p> </li> <li> <p>Array with three addresses: <code>"Addresses": ["192.0.2.44/32", "192.0.2.0/24", "192.0.0.0/16"]</code> </p> </li> <li> <p>INVALID specification: <code>"Addresses": [""]</code> INVALID </p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Contains zero or more IP addresses or blocks of IP addresses specified in Classless Inter-Domain Routing (CIDR) notation. WAF supports all IPv4 and IPv6 CIDR ranges except for /0. For information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>. </p> <p>WAF assigns an ARN to each <code>IPSet</code> that you create. To use an IP set in a rule, you provide the ARN to the <a>Rule</a> statement <a>IPSetReferenceStatement</a>. </p>',
  })

export type IPSet = z.infer<typeof IPSetSchema>

export const GetIPSetResponseSchema = z.object({
  IPSet: z.intersection(IPSetSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
  LockToken: z
    .intersection(
      LockTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
    )
    .exactOptional(),
})

export type GetIPSetResponse = z.infer<typeof GetIPSetResponseSchema>

export const GetIPSetRequestSchema = z.object({
  Name: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  Id: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
  ),
})

export type GetIPSetRequest = z.infer<typeof GetIPSetRequestSchema>

export const LogDestinationConfigsSchema = z.array(ResourceArnSchema).min(1).max(100)

export type LogDestinationConfigs = z.infer<typeof LogDestinationConfigsSchema>

export const RedactedFieldsSchema = z.array(FieldToMatchSchema).max(100)

export type RedactedFields = z.infer<typeof RedactedFieldsSchema>

export const FilterBehaviorSchema = z.enum(['KEEP', 'DROP'])

export type FilterBehavior = z.infer<typeof FilterBehaviorSchema>

export const FilterRequirementSchema = z.enum(['MEETS_ALL', 'MEETS_ANY'])

export type FilterRequirement = z.infer<typeof FilterRequirementSchema>

export const ActionValueSchema = z.enum([
  'ALLOW',
  'BLOCK',
  'COUNT',
  'CAPTCHA',
  'CHALLENGE',
  'EXCLUDED_AS_COUNT',
])

export type ActionValue = z.infer<typeof ActionValueSchema>

export const ActionConditionSchema = z
  .object({
    Action: z.intersection(
      ActionValueSchema,
      z
        .any()
        .meta({
          description:
            "<p>The action setting that a log record must contain in order to meet the condition. This is the action that WAF applied to the web request. </p> <p>For rule groups, this is either the configured rule action setting, or if you've applied a rule action override to the rule, it's the override action. The value <code>EXCLUDED_AS_COUNT</code> matches on excluded rules and also on rules that have a rule action override of Count. </p>",
        }),
    ),
  })
  .meta({ description: 'A single action condition for a <a>Condition</a> in a logging filter.' })

export type ActionCondition = z.infer<typeof ActionConditionSchema>

export const LabelNameConditionSchema = z
  .object({
    LabelName: z.intersection(
      LabelNameSchema,
      z
        .any()
        .meta({
          description:
            'The label name that a log record must contain in order to meet the condition. This must be a fully qualified label name. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. ',
        }),
    ),
  })
  .meta({
    description: 'A single label name condition for a <a>Condition</a> in a logging filter.',
  })

export type LabelNameCondition = z.infer<typeof LabelNameConditionSchema>

export const ConditionSchema = z
  .object({
    ActionCondition: z
      .intersection(
        ActionConditionSchema,
        z
          .any()
          .meta({
            description:
              'A single action condition. This is the action setting that a log record must contain in order to meet the condition.',
          }),
      )
      .exactOptional(),
    LabelNameCondition: z
      .intersection(
        LabelNameConditionSchema,
        z
          .any()
          .meta({
            description:
              'A single label name condition. This is the fully qualified label name that a log record must contain in order to meet the condition. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A single match condition for a <a>Filter</a>.' })

export type Condition = z.infer<typeof ConditionSchema>

export const ConditionsSchema = z.array(ConditionSchema).min(1)

export type Conditions = z.infer<typeof ConditionsSchema>

export const FilterSchema = z
  .object({
    Behavior: z.intersection(
      FilterBehaviorSchema,
      z
        .any()
        .meta({
          description: "How to handle logs that satisfy the filter's conditions and requirement. ",
        }),
    ),
    Requirement: z.intersection(
      FilterRequirementSchema,
      z
        .any()
        .meta({
          description:
            'Logic to apply to the filtering conditions. You can specify that, in order to satisfy the filter, a log must match all conditions or must match at least one condition.',
        }),
    ),
    Conditions: z.intersection(
      ConditionsSchema,
      z.any().meta({ description: 'Match conditions for the filter.' }),
    ),
  })
  .meta({ description: 'A single logging filter, used in <a>LoggingFilter</a>. ' })

export type Filter = z.infer<typeof FilterSchema>

export const FiltersSchema = z.array(FilterSchema).min(1)

export type Filters = z.infer<typeof FiltersSchema>

export const LoggingFilterSchema = z
  .object({
    Filters: z.intersection(
      FiltersSchema,
      z.any().meta({ description: 'The filters that you want to apply to the logs. ' }),
    ),
    DefaultBehavior: z.intersection(
      FilterBehaviorSchema,
      z
        .any()
        .meta({
          description:
            "Default handling for logs that don't match any of the specified filtering conditions. ",
        }),
    ),
  })
  .meta({
    description:
      "<p>Filtering that specifies which web requests are kept in the logs and which are dropped, defined for a web ACL's <a>LoggingConfiguration</a>. </p> <p>You can filter on the rule action and on the web request labels that were applied by matching rules during web ACL evaluation. </p>",
  })

export type LoggingFilter = z.infer<typeof LoggingFilterSchema>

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
      z
        .any()
        .meta({
          description:
            '<p>The logging destination configuration that you want to associate with the web ACL.</p> <note> <p>You can associate one logging destination to a web ACL.</p> </note>',
        }),
    ),
    RedactedFields: z
      .intersection(
        RedactedFieldsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The parts of the request that you want to keep out of the logs. For example, if you redact the <code>SingleHeader</code> field, the <code>HEADER</code> field in the logs will be <code>REDACTED</code>. </p> <note> <p>You can specify only the following fields for redaction: <code>UriPath</code>, <code>QueryString</code>, <code>SingleHeader</code>, <code>Method</code>, and <code>JsonBody</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    ManagedByFirewallManager: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the logging configuration was created by Firewall Manager, as part of an WAF policy configuration. If true, only Firewall Manager can modify or delete the configuration. ',
          }),
      )
      .exactOptional(),
    LoggingFilter: z
      .intersection(
        LoggingFilterSchema,
        z
          .any()
          .meta({
            description:
              'Filtering that specifies which web requests are kept in the logs and which are dropped. You can filter on the rule action and on the web request labels that were applied by matching rules during web ACL evaluation. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Defines an association between logging destinations and a web ACL resource, for logging from WAF. As part of the association, you can specify parts of the standard logging fields to keep out of the logs and you can specify filters so that you log only a subset of the logging records. </p> <note> <p>You can define one logging destination per web ACL.</p> </note> <p>You can access information about the traffic that WAF inspects using the following steps:</p> <ol> <li> <p>Create your logging destination. You can use an Amazon CloudWatch Logs log group, an Amazon Simple Storage Service (Amazon S3) bucket, or an Amazon Kinesis Data Firehose. </p> <p>The name that you give the destination must start with <code>aws-waf-logs-</code>. Depending on the type of destination, you might need to configure additional settings or permissions. </p> <p>For configuration requirements and pricing information for each destination type, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/logging.html">Logging web ACL traffic</a> in the <i>WAF Developer Guide</i>.</p> </li> <li> <p>Associate your logging destination to your web ACL using a <code>PutLoggingConfiguration</code> request.</p> </li> </ol> <p>When you successfully enable logging using a <code>PutLoggingConfiguration</code> request, WAF creates an additional role or policy that is required to write logs to the logging destination. For an Amazon CloudWatch Logs log group, WAF creates a resource policy on the log group. For an Amazon S3 bucket, WAF creates a bucket policy. For an Amazon Kinesis Data Firehose, WAF creates a service-linked role.</p> <p>For additional information about web ACL logging, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/logging.html">Logging web ACL traffic information</a> in the <i>WAF Developer Guide</i>.</p>',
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

export const TimeWindowDaySchema = z.int().min(1)

export type TimeWindowDay = z.infer<typeof TimeWindowDaySchema>

export const ManagedRuleSetVersionSchema = z
  .object({
    AssociatedRuleGroupArn: z
      .intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of the vendor rule group that's used to define the published version of your managed rule group. ",
          }),
      )
      .exactOptional(),
    Capacity: z
      .intersection(
        CapacityUnitSchema,
        z
          .any()
          .meta({
            description:
              '<p>The web ACL capacity units (WCUs) required for this rule group.</p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
          }),
      )
      .exactOptional(),
    ForecastedLifetime: z
      .intersection(
        TimeWindowDaySchema,
        z
          .any()
          .meta({
            description:
              'The amount of time you expect this version of your managed rule group to last, in days. ',
          }),
      )
      .exactOptional(),
    PublishTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The time that you first published this version. </p> <p>Times are in Coordinated Universal Time (UTC) format. UTC format includes the special designator, Z. For example, "2016-09-27T14:50Z". </p>',
          }),
      )
      .exactOptional(),
    LastUpdateTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The last time that you updated this version. </p> <p>Times are in Coordinated Universal Time (UTC) format. UTC format includes the special designator, Z. For example, "2016-09-27T14:50Z". </p>',
          }),
      )
      .exactOptional(),
    ExpiryTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The time that this version is set to expire.</p> <p>Times are in Coordinated Universal Time (UTC) format. UTC format includes the special designator, Z. For example, "2016-09-27T14:50Z". </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information for a single version of a managed rule set. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
  })

export type ManagedRuleSetVersion = z.infer<typeof ManagedRuleSetVersionSchema>

export const PublishedVersionsSchema = z.record(z.string(), ManagedRuleSetVersionSchema)

export type PublishedVersions = z.infer<typeof PublishedVersionsSchema>

export const ManagedRuleSetSchema = z
  .object({
    Name: z.intersection(
      EntityNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the managed rule set. You use this, along with the rule set ID, to identify the rule set.</p> <p>This name is assigned to the corresponding managed rule group, which your customers can access and use. </p>',
        }),
    ),
    Id: z.intersection(
      EntityIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the managed rule set. The ID is returned in the responses to commands like <code>list</code>. You provide it to operations like <code>get</code> and <code>update</code>.',
        }),
    ),
    ARN: z.intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
    ),
    Description: z
      .intersection(
        EntityDescriptionSchema,
        z.any().meta({ description: 'A description of the set that helps with identification. ' }),
      )
      .exactOptional(),
    PublishedVersions: z
      .intersection(
        PublishedVersionsSchema,
        z
          .any()
          .meta({
            description:
              'The versions of this managed rule set that are available for use by customers. ',
          }),
      )
      .exactOptional(),
    RecommendedVersion: z
      .intersection(
        VersionKeyStringSchema,
        z.any().meta({ description: 'The version that you would like your customers to use.' }),
      )
      .exactOptional(),
    LabelNamespace: z
      .intersection(
        LabelNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The label namespace prefix for the managed rule groups that are offered to customers from this managed rule set. All labels that are added by rules in the managed rule group have this prefix. </p> <ul> <li> <p>The syntax for the label namespace prefix for a managed rule group is the following: </p> <p> <code>awswaf:managed:&lt;vendor&gt;:&lt;rule group name&gt;</code>:</p> </li> <li> <p>When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon: </p> <p> <code>&lt;label namespace&gt;:&lt;label from rule&gt;</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A set of rules that is managed by Amazon Web Services and Amazon Web Services Marketplace sellers to provide versioned managed rule groups for customers of WAF.</p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
  })

export type ManagedRuleSet = z.infer<typeof ManagedRuleSetSchema>

export const GetManagedRuleSetResponseSchema = z.object({
  ManagedRuleSet: z
    .intersection(
      ManagedRuleSetSchema,
      z.any().meta({ description: 'The managed rule set that you requested. ' }),
    )
    .exactOptional(),
  LockToken: z
    .intersection(
      LockTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
    )
    .exactOptional(),
})

export type GetManagedRuleSetResponse = z.infer<typeof GetManagedRuleSetResponseSchema>

export const GetManagedRuleSetRequestSchema = z.object({
  Name: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the managed rule set. You use this, along with the rule set ID, to identify the rule set.</p> <p>This name is assigned to the corresponding managed rule group, which your customers can access and use. </p>',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  Id: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the managed rule set. The ID is returned in the responses to commands like <code>list</code>. You provide it to operations like <code>get</code> and <code>update</code>.',
      }),
  ),
})

export type GetManagedRuleSetRequest = z.infer<typeof GetManagedRuleSetRequestSchema>

export const ReleaseNotesSchema = z.string()

export type ReleaseNotes = z.infer<typeof ReleaseNotesSchema>

export const MobileSdkReleaseSchema = z
  .object({
    ReleaseVersion: z
      .intersection(VersionKeyStringSchema, z.any().meta({ description: 'The release version. ' }))
      .exactOptional(),
    Timestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp of the release. ' }),
      )
      .exactOptional(),
    ReleaseNotes: z
      .intersection(
        ReleaseNotesSchema,
        z.any().meta({ description: 'Notes describing the release.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'Tags that are associated with the release. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information for a release of the mobile SDK, including release notes and tags.</p> <p>The mobile SDK is not generally available. Customers who have access to the mobile SDK can use it to establish and manage WAF tokens for use in HTTP(S) requests from a mobile device to WAF. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
  })

export type MobileSdkRelease = z.infer<typeof MobileSdkReleaseSchema>

export const GetMobileSdkReleaseResponseSchema = z.object({
  MobileSdkRelease: z
    .intersection(
      MobileSdkReleaseSchema,
      z
        .any()
        .meta({
          description: 'Information for a specified SDK release, including release notes and tags.',
        }),
    )
    .exactOptional(),
})

export type GetMobileSdkReleaseResponse = z.infer<typeof GetMobileSdkReleaseResponseSchema>

export const GetMobileSdkReleaseRequestSchema = z.object({
  Platform: z.intersection(PlatformSchema, z.any().meta({ description: 'The device platform.' })),
  ReleaseVersion: z.intersection(
    VersionKeyStringSchema,
    z
      .any()
      .meta({
        description:
          'The release version. For the latest available version, specify <code>LATEST</code>.',
      }),
  ),
})

export type GetMobileSdkReleaseRequest = z.infer<typeof GetMobileSdkReleaseRequestSchema>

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
      z.any().meta({ description: 'The IAM policy that is attached to the specified rule group.' }),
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
          'The Amazon Resource Name (ARN) of the rule group for which you want to get the policy.',
      }),
  ),
})

export type GetPermissionPolicyRequest = z.infer<typeof GetPermissionPolicyRequestSchema>

export const RateBasedStatementManagedKeysIPSetSchema = z
  .object({
    IPAddressVersion: z
      .intersection(
        IPAddressVersionSchema,
        z
          .any()
          .meta({
            description:
              'The version of the IP addresses, either <code>IPV4</code> or <code>IPV6</code>. ',
          }),
      )
      .exactOptional(),
    Addresses: z
      .intersection(
        IPAddressesSchema,
        z.any().meta({ description: 'The IP addresses that are currently blocked.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The set of IP addresses that are currently blocked for a <a>RateBasedStatement</a>.',
  })

export type RateBasedStatementManagedKeysIPSet = z.infer<
  typeof RateBasedStatementManagedKeysIPSetSchema
>

export const GetRateBasedStatementManagedKeysResponseSchema = z.object({
  ManagedKeysIPV4: z
    .intersection(
      RateBasedStatementManagedKeysIPSetSchema,
      z.any().meta({ description: 'The keys that are of Internet Protocol version 4 (IPv4). ' }),
    )
    .exactOptional(),
  ManagedKeysIPV6: z
    .intersection(
      RateBasedStatementManagedKeysIPSetSchema,
      z.any().meta({ description: 'The keys that are of Internet Protocol version 6 (IPv6). ' }),
    )
    .exactOptional(),
})

export type GetRateBasedStatementManagedKeysResponse = z.infer<
  typeof GetRateBasedStatementManagedKeysResponseSchema
>

export const GetRateBasedStatementManagedKeysRequestSchema = z.object({
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  WebACLName: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
      }),
  ),
  WebACLId: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier for the web ACL. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
  ),
  RuleGroupRuleName: z
    .intersection(
      EntityNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the rule group reference statement in your web ACL. This is required only when you have the rate-based rule nested inside a rule group. ',
        }),
    )
    .exactOptional(),
  RuleName: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description:
          "The name of the rate-based rule to get the keys for. If you have the rule defined inside a rule group that you're using in your web ACL, also provide the name of the rule group reference statement in the request parameter <code>RuleGroupRuleName</code>.",
      }),
  ),
})

export type GetRateBasedStatementManagedKeysRequest = z.infer<
  typeof GetRateBasedStatementManagedKeysRequestSchema
>

export const RegexPatternSetSchema = z
  .object({
    Name: z
      .intersection(
        EntityNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the set. You cannot change the name after you create the set.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
          }),
      )
      .exactOptional(),
    ARN: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        EntityDescriptionSchema,
        z.any().meta({ description: 'A description of the set that helps with identification. ' }),
      )
      .exactOptional(),
    RegularExpressionList: z
      .intersection(
        RegularExpressionListSchema,
        z.any().meta({ description: 'The regular expression patterns in the set.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains one or more regular expressions. </p> <p>WAF assigns an ARN to each <code>RegexPatternSet</code> that you create. To use a set in a rule, you provide the ARN to the <a>Rule</a> statement <a>RegexPatternSetReferenceStatement</a>. </p>',
  })

export type RegexPatternSet = z.infer<typeof RegexPatternSetSchema>

export const GetRegexPatternSetResponseSchema = z.object({
  RegexPatternSet: z
    .intersection(RegexPatternSetSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
  LockToken: z
    .intersection(
      LockTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
    )
    .exactOptional(),
})

export type GetRegexPatternSetResponse = z.infer<typeof GetRegexPatternSetResponseSchema>

export const GetRegexPatternSetRequestSchema = z.object({
  Name: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the set. You cannot change the name after you create the set.',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  Id: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
  ),
})

export type GetRegexPatternSetRequest = z.infer<typeof GetRegexPatternSetRequestSchema>

export const RuleGroupSchema = z
  .object({
    Name: z.intersection(
      EntityNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the rule group. You cannot change the name of a rule group after you create it.',
        }),
    ),
    Id: z.intersection(
      EntityIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the rule group. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        }),
    ),
    Capacity: z.intersection(
      CapacityUnitSchema,
      z
        .any()
        .meta({
          description:
            '<p>The web ACL capacity units (WCUs) required for this rule group.</p> <p>When you create your own rule group, you define this, and you cannot change it after creation. When you add or modify the rules in a rule group, WAF enforces this limit. You can check the capacity for a set of rules using <a>CheckCapacity</a>.</p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
    ),
    ARN: z.intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
    ),
    Description: z
      .intersection(
        EntityDescriptionSchema,
        z
          .any()
          .meta({
            description: 'A description of the rule group that helps with identification. ',
          }),
      )
      .exactOptional(),
    Rules: z
      .intersection(
        RulesSchema,
        z
          .any()
          .meta({
            description:
              'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
          }),
      )
      .exactOptional(),
    VisibilityConfig: z.intersection(
      VisibilityConfigSchema,
      z
        .any()
        .meta({
          description:
            'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
        }),
    ),
    LabelNamespace: z
      .intersection(
        LabelNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The label namespace prefix for this rule group. All labels added by rules in this rule group have this prefix. </p> <ul> <li> <p>The syntax for the label namespace prefix for your rule groups is the following: </p> <p> <code>awswaf:&lt;account ID&gt;:rulegroup:&lt;rule group name&gt;:</code> </p> </li> <li> <p>When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon: </p> <p> <code>&lt;label namespace&gt;:&lt;label from rule&gt;</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CustomResponseBodies: z
      .intersection(
        CustomResponseBodiesSchema,
        z
          .any()
          .meta({
            description:
              '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the rule group, and then use them in the rules that you define in the rule group. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
          }),
      )
      .exactOptional(),
    AvailableLabels: z
      .intersection(
        LabelSummariesSchema,
        z
          .any()
          .meta({
            description:
              'The labels that one or more rules in this rule group add to matching web requests. These labels are defined in the <code>RuleLabels</code> for a <a>Rule</a>.',
          }),
      )
      .exactOptional(),
    ConsumedLabels: z
      .intersection(
        LabelSummariesSchema,
        z
          .any()
          .meta({
            description:
              'The labels that one or more rules in this rule group match against in label match statements. These labels are defined in a <code>LabelMatchStatement</code> specification, in the <a>Statement</a> definition of a rule. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A rule group defines a collection of rules to inspect and control web requests that you can use in a <a>WebACL</a>. When you create a rule group, you define an immutable capacity limit. If you update a rule group, you must stay within the capacity. This allows others to reuse the rule group with confidence in its capacity requirements. ',
  })

export type RuleGroup = z.infer<typeof RuleGroupSchema>

export const GetRuleGroupResponseSchema = z.object({
  RuleGroup: z.intersection(RuleGroupSchema, z.any().meta({ description: '<p/>' })).exactOptional(),
  LockToken: z
    .intersection(
      LockTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
    )
    .exactOptional(),
})

export type GetRuleGroupResponse = z.infer<typeof GetRuleGroupResponseSchema>

export const GetRuleGroupRequestSchema = z.object({
  Name: z
    .intersection(
      EntityNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the rule group. You cannot change the name of a rule group after you create it.',
        }),
    )
    .exactOptional(),
  Scope: z
    .intersection(
      ScopeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      EntityIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the rule group. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
        }),
    )
    .exactOptional(),
  ARN: z
    .intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
    )
    .exactOptional(),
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
      .intersection(HeaderNameSchema, z.any().meta({ description: 'The name of the HTTP header.' }))
      .exactOptional(),
    Value: z
      .intersection(
        HeaderValueSchema,
        z.any().meta({ description: 'The value of the HTTP header.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Part of the response from <a>GetSampledRequests</a>. This is a complex type that appears as <code>Headers</code> in the response syntax. <code>HTTPHeader</code> contains the names and values of all of the headers that appear in one of the web requests. ',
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
              '<p>The IP address that the request originated from. If the web ACL is associated with a CloudFront distribution, this is the value of one of the following fields in CloudFront access logs:</p> <ul> <li> <p> <code>c-ip</code>, if the viewer did not use an HTTP proxy or a load balancer to send the request</p> </li> <li> <p> <code>x-forwarded-for</code>, if the viewer did use an HTTP proxy or a load balancer to send the request</p> </li> </ul>',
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
              'The URI path of the request, which identifies the resource, for example, <code>/images/daily-ad.jpg</code>.',
          }),
      )
      .exactOptional(),
    Method: z
      .intersection(
        HTTPMethodSchema,
        z.any().meta({ description: 'The HTTP method specified in the sampled web request. ' }),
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
              'A complex type that contains the name and value for each header in the sampled web request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Part of the response from <a>GetSampledRequests</a>. This is a complex type that appears as <code>Request</code> in the response syntax. <code>HTTPRequest</code> contains information about one of the web requests. ',
  })

export type HTTPRequest = z.infer<typeof HTTPRequestSchema>

export const SampleWeightSchema = z.int().min(0)

export type SampleWeight = z.infer<typeof SampleWeightSchema>

export const ActionSchema = z.string()

export type Action = z.infer<typeof ActionSchema>

export const ResponseCodeSchema = z.int()

export type ResponseCode = z.infer<typeof ResponseCodeSchema>

export const SolveTimestampSchema = z.int()

export type SolveTimestamp = z.infer<typeof SolveTimestampSchema>

export const FailureReasonSchema = z.enum([
  'TOKEN_MISSING',
  'TOKEN_EXPIRED',
  'TOKEN_INVALID',
  'TOKEN_DOMAIN_MISMATCH',
])

export type FailureReason = z.infer<typeof FailureReasonSchema>

export const CaptchaResponseSchema = z
  .object({
    ResponseCode: z
      .intersection(
        ResponseCodeSchema,
        z
          .any()
          .meta({
            description:
              'The HTTP response code indicating the status of the <code>CAPTCHA</code> token in the web request. If the token is missing, invalid, or expired, this code is <code>405 Method Not Allowed</code>.',
          }),
      )
      .exactOptional(),
    SolveTimestamp: z
      .intersection(
        SolveTimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time that the <code>CAPTCHA</code> was last solved for the supplied token. ',
          }),
      )
      .exactOptional(),
    FailureReason: z
      .intersection(
        FailureReasonSchema,
        z
          .any()
          .meta({
            description:
              'The reason for failure, populated when the evaluation of the token fails.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result from the inspection of the web request for a valid <code>CAPTCHA</code> token. ',
  })

export type CaptchaResponse = z.infer<typeof CaptchaResponseSchema>

export const ChallengeResponseSchema = z
  .object({
    ResponseCode: z
      .intersection(
        ResponseCodeSchema,
        z
          .any()
          .meta({
            description:
              'The HTTP response code indicating the status of the challenge token in the web request. If the token is missing, invalid, or expired, this code is <code>202 Request Accepted</code>.',
          }),
      )
      .exactOptional(),
    SolveTimestamp: z
      .intersection(
        SolveTimestampSchema,
        z
          .any()
          .meta({
            description: 'The time that the challenge was last solved for the supplied token. ',
          }),
      )
      .exactOptional(),
    FailureReason: z
      .intersection(
        FailureReasonSchema,
        z
          .any()
          .meta({
            description:
              'The reason for failure, populated when the evaluation of the token fails.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The result from the inspection of the web request for a valid challenge token. ',
  })

export type ChallengeResponse = z.infer<typeof ChallengeResponseSchema>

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
            'A value that indicates how one result in the response relates proportionally to other results in the response. For example, a result that has a weight of <code>2</code> represents roughly twice as many web requests as a result that has a weight of <code>1</code>.',
        }),
    ),
    Timestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time at which WAF received the request from your Amazon Web Services resource, in Unix time format (in seconds).',
          }),
      )
      .exactOptional(),
    Action: z
      .intersection(
        ActionSchema,
        z.any().meta({ description: 'The action that WAF applied to the request.' }),
      )
      .exactOptional(),
    RuleNameWithinRuleGroup: z
      .intersection(
        EntityNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the <code>Rule</code> that the request matched. For managed rule groups, the format for this name is <code>&lt;vendor name&gt;#&lt;managed rule group name&gt;#&lt;rule name&gt;</code>. For your own rule groups, the format for this name is <code>&lt;rule group name&gt;#&lt;rule name&gt;</code>. If the rule is not in a rule group, this field is absent. ',
          }),
      )
      .exactOptional(),
    RequestHeadersInserted: z
      .intersection(
        HTTPHeadersSchema,
        z
          .any()
          .meta({
            description:
              'Custom request headers inserted by WAF into the request, according to the custom request configuration for the matching rule action.',
          }),
      )
      .exactOptional(),
    ResponseCodeSent: z
      .intersection(
        ResponseStatusCodeSchema,
        z.any().meta({ description: 'The response code that was sent for the request.' }),
      )
      .exactOptional(),
    Labels: z
      .intersection(
        LabelsSchema,
        z
          .any()
          .meta({
            description:
              "<p>Labels applied to the web request by matching rules. WAF applies fully qualified labels to matching web requests. A fully qualified label is the concatenation of a label namespace and a rule label. The rule's rule group or web ACL defines the label namespace. </p> <p>For example, <code>awswaf:111122223333:myRuleGroup:testRules:testNS1:testNS2:labelNameA</code> or <code>awswaf:managed:aws:managed-rule-set:header:encoding:utf8</code>. </p>",
          }),
      )
      .exactOptional(),
    CaptchaResponse: z
      .intersection(
        CaptchaResponseSchema,
        z.any().meta({ description: 'The <code>CAPTCHA</code> response for the request.' }),
      )
      .exactOptional(),
    ChallengeResponse: z
      .intersection(
        ChallengeResponseSchema,
        z.any().meta({ description: 'The <code>Challenge</code> response for the request.' }),
      )
      .exactOptional(),
    OverriddenAction: z
      .intersection(
        ActionSchema,
        z
          .any()
          .meta({
            description:
              'Used only for rule group rules that have a rule action override in place in the web ACL. This is the action that the rule group rule is configured for, and not the action that was applied to the request. The action that WAF applied is the <code>Action</code> value. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a single sampled web request. The response from <a>GetSampledRequests</a> includes a <code>SampledHTTPRequests</code> complex type that appears as <code>SampledRequests</code> in the response syntax. <code>SampledHTTPRequests</code> contains an array of <code>SampledHTTPRequest</code> objects.',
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
            'The beginning of the time range from which you want <code>GetSampledRequests</code> to return a sample of the requests that your Amazon Web Services resource received. You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours.',
        }),
    ),
    EndTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The end of the time range from which you want <code>GetSampledRequests</code> to return a sample of the requests that your Amazon Web Services resource received. You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours.',
        }),
    ),
  })
  .meta({
    description:
      '<p>In a <a>GetSampledRequests</a> request, the <code>StartTime</code> and <code>EndTime</code> objects specify the time range for which you want WAF to return a sample of web requests.</p> <p>You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours.</p> <p>In a <a>GetSampledRequests</a> response, the <code>StartTime</code> and <code>EndTime</code> objects specify the time range for which WAF actually returned a sample of web requests. WAF gets the specified number of requests from among the first 5,000 requests that your Amazon Web Services resource receives during the specified time period. If your resource receives more than 5,000 requests during that period, WAF stops sampling after the 5,000th request. In that case, <code>EndTime</code> is the time that WAF received the 5,000th request.</p>',
  })

export type TimeWindow = z.infer<typeof TimeWindowSchema>

export const GetSampledRequestsResponseSchema = z.object({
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
            'The total number of requests from which <code>GetSampledRequests</code> got a sample of <code>MaxItems</code> requests. If <code>PopulationSize</code> is less than <code>MaxItems</code>, the sample includes every request that your Amazon Web Services resource received during the specified time range.',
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
            'Usually, <code>TimeWindow</code> is the time range that you specified in the <code>GetSampledRequests</code> request. However, if your Amazon Web Services resource received more than 5,000 requests during the time range that you specified in the request, <code>GetSampledRequests</code> returns the time range for the first 5,000 requests. Times are in Coordinated Universal Time (UTC) format.',
        }),
    )
    .exactOptional(),
})

export type GetSampledRequestsResponse = z.infer<typeof GetSampledRequestsResponseSchema>

export const ListMaxItemsSchema = z.int().min(1).max(500)

export type ListMaxItems = z.infer<typeof ListMaxItemsSchema>

export const GetSampledRequestsRequestSchema = z.object({
  WebAclArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon resource name (ARN) of the <code>WebACL</code> for which you want a sample of requests.',
      }),
  ),
  RuleMetricName: z.intersection(
    MetricNameSchema,
    z
      .any()
      .meta({
        description:
          'The metric name assigned to the <code>Rule</code> or <code>RuleGroup</code> dimension for which you want a sample of requests.',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  TimeWindow: z.intersection(
    TimeWindowSchema,
    z
      .any()
      .meta({
        description:
          'The start date and time and the end date and time of the range for which you want <code>GetSampledRequests</code> to return a sample of requests. You must specify the times in Coordinated Universal Time (UTC) format. UTC format includes the special designator, <code>Z</code>. For example, <code>"2016-09-27T14:50Z"</code>. You can specify any time range in the previous three hours. If you specify a start time that\'s earlier than three hours ago, WAF sets it to three hours ago.',
      }),
  ),
  MaxItems: z.intersection(
    ListMaxItemsSchema,
    z
      .any()
      .meta({
        description:
          'The number of requests that you want WAF to return from among the first 5,000 requests that your Amazon Web Services resource received during the time range. If your resource received fewer requests than the value of <code>MaxItems</code>, <code>GetSampledRequests</code> returns information about all of them. ',
      }),
  ),
})

export type GetSampledRequestsRequest = z.infer<typeof GetSampledRequestsRequestSchema>

export const FirewallManagerStatementSchema = z
  .object({
    ManagedRuleGroupStatement: z
      .intersection(
        ManagedRuleGroupStatementSchema,
        z
          .any()
          .meta({
            description:
              'A statement used by Firewall Manager to run the rules that are defined in a managed rule group. This is managed by Firewall Manager for an Firewall Manager WAF policy.',
          }),
      )
      .exactOptional(),
    RuleGroupReferenceStatement: z
      .intersection(
        RuleGroupReferenceStatementSchema,
        z
          .any()
          .meta({
            description:
              'A statement used by Firewall Manager to run the rules that are defined in a rule group. This is managed by Firewall Manager for an Firewall Manager WAF policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The processing guidance for an Firewall Manager rule. This is like a regular rule <a>Statement</a>, but it can only contain a single rule group reference.',
  })

export type FirewallManagerStatement = z.infer<typeof FirewallManagerStatementSchema>

export const FirewallManagerRuleGroupSchema = z
  .object({
    Name: z.intersection(
      EntityNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the rule group. You cannot change the name of a rule group after you create it.',
        }),
    ),
    Priority: z.intersection(
      RulePrioritySchema,
      z
        .any()
        .meta({
          description:
            "If you define more than one rule group in the first or last Firewall Manager rule groups, WAF evaluates each request against the rule groups in order, starting from the lowest priority setting. The priorities don't need to be consecutive, but they must all be different.",
        }),
    ),
    FirewallManagerStatement: z.intersection(
      FirewallManagerStatementSchema,
      z
        .any()
        .meta({
          description:
            'The processing guidance for an Firewall Manager rule. This is like a regular rule <a>Statement</a>, but it can only contain a rule group reference.',
        }),
    ),
    OverrideAction: z.intersection(
      OverrideActionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The action to use in the place of the action that results from the rule group evaluation. Set the override action to none to leave the result of the rule group alone. Set it to count to override the result to count only. </p> <p>You can only use this for rule statements that reference a rule group, like <code>RuleGroupReferenceStatement</code> and <code>ManagedRuleGroupStatement</code>. </p> <note> <p>This option is usually set to none. It does not affect how the rules in the rule group are evaluated. If you want the rules in the rule group to only count matches, do not use this and instead use the rule action override option, with <code>Count</code> action, in your rule group reference statement settings. </p> </note>',
        }),
    ),
    VisibilityConfig: z.intersection(
      VisibilityConfigSchema,
      z
        .any()
        .meta({
          description:
            'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
        }),
    ),
  })
  .meta({ description: "A rule group that's defined for an Firewall Manager WAF policy." })

export type FirewallManagerRuleGroup = z.infer<typeof FirewallManagerRuleGroupSchema>

export const FirewallManagerRuleGroupsSchema = z.array(FirewallManagerRuleGroupSchema)

export type FirewallManagerRuleGroups = z.infer<typeof FirewallManagerRuleGroupsSchema>

export const WebACLSchema = z
  .object({
    Name: z.intersection(
      EntityNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
        }),
    ),
    Id: z.intersection(
      EntityIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the <code>WebACL</code>. This ID is returned in the responses to create and list commands. You use this ID to do things like get, update, and delete a <code>WebACL</code>.',
        }),
    ),
    ARN: z.intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the web ACL that you want to associate with the resource.',
        }),
    ),
    DefaultAction: z.intersection(
      DefaultActionSchema,
      z
        .any()
        .meta({
          description:
            'The action to perform if none of the <code>Rules</code> contained in the <code>WebACL</code> match. ',
        }),
    ),
    Description: z
      .intersection(
        EntityDescriptionSchema,
        z
          .any()
          .meta({ description: 'A description of the web ACL that helps with identification. ' }),
      )
      .exactOptional(),
    Rules: z
      .intersection(
        RulesSchema,
        z
          .any()
          .meta({
            description:
              'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
          }),
      )
      .exactOptional(),
    VisibilityConfig: z.intersection(
      VisibilityConfigSchema,
      z
        .any()
        .meta({
          description:
            'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
        }),
    ),
    Capacity: z
      .intersection(
        ConsumedCapacitySchema,
        z
          .any()
          .meta({
            description:
              '<p>The web ACL capacity units (WCUs) currently being used by this web ACL. </p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
          }),
      )
      .exactOptional(),
    PreProcessFirewallManagerRuleGroups: z
      .intersection(
        FirewallManagerRuleGroupsSchema,
        z
          .any()
          .meta({
            description:
              "<p>The first set of rules for WAF to process in the web ACL. This is defined in an Firewall Manager WAF policy and contains only rule group references. You can't alter these. Any rules and rule groups that you define for the web ACL are prioritized after these. </p> <p>In the Firewall Manager WAF policy, the Firewall Manager administrator can define a set of rule groups to run first in the web ACL and a set of rule groups to run last. Within each set, the administrator prioritizes the rule groups, to determine their relative processing order.</p>",
          }),
      )
      .exactOptional(),
    PostProcessFirewallManagerRuleGroups: z
      .intersection(
        FirewallManagerRuleGroupsSchema,
        z
          .any()
          .meta({
            description:
              "<p>The last set of rules for WAF to process in the web ACL. This is defined in an Firewall Manager WAF policy and contains only rule group references. You can't alter these. Any rules and rule groups that you define for the web ACL are prioritized before these. </p> <p>In the Firewall Manager WAF policy, the Firewall Manager administrator can define a set of rule groups to run first in the web ACL and a set of rule groups to run last. Within each set, the administrator prioritizes the rule groups, to determine their relative processing order.</p>",
          }),
      )
      .exactOptional(),
    ManagedByFirewallManager: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether this web ACL is managed by Firewall Manager. If true, then only Firewall Manager can delete the web ACL or any Firewall Manager rule groups in the web ACL. ',
          }),
      )
      .exactOptional(),
    LabelNamespace: z
      .intersection(
        LabelNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The label namespace prefix for this web ACL. All labels added by rules in this web ACL have this prefix. </p> <ul> <li> <p>The syntax for the label namespace prefix for a web ACL is the following: </p> <p> <code>awswaf:&lt;account ID&gt;:webacl:&lt;web ACL name&gt;:</code> </p> </li> <li> <p>When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon: </p> <p> <code>&lt;label namespace&gt;:&lt;label from rule&gt;</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CustomResponseBodies: z
      .intersection(
        CustomResponseBodiesSchema,
        z
          .any()
          .meta({
            description:
              '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the web ACL, and then use them in the rules and default actions that you define in the web ACL. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
          }),
      )
      .exactOptional(),
    CaptchaConfig: z
      .intersection(
        CaptchaConfigSchema,
        z
          .any()
          .meta({
            description:
              "Specifies how WAF should handle <code>CAPTCHA</code> evaluations for rules that don't have their own <code>CaptchaConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>CaptchaConfig</code>. ",
          }),
      )
      .exactOptional(),
    ChallengeConfig: z
      .intersection(
        ChallengeConfigSchema,
        z
          .any()
          .meta({
            description:
              "Specifies how WAF should handle challenge evaluations for rules that don't have their own <code>ChallengeConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>ChallengeConfig</code>. ",
          }),
      )
      .exactOptional(),
    TokenDomains: z
      .intersection(
        TokenDomainsSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the domains that WAF should accept in a web request token. This enables the use of tokens across multiple protected websites. When WAF provides a token, it uses the domain of the Amazon Web Services resource that the web ACL is protecting. If you don't specify a list of token domains, WAF accepts tokens only for the domain of the protected resource. With a token domain list, WAF accepts the resource's host domain plus all domains in the token domain list, including their prefixed subdomains.",
          }),
      )
      .exactOptional(),
    AssociationConfig: z
      .intersection(
        AssociationConfigSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies custom configurations for the associations between the web ACL and protected resources. </p> <p>Use this to customize the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A web ACL defines a collection of rules to use to inspect and control web requests. Each rule has an action defined (allow, block, or count) for requests that match the statement of the rule. In the web ACL, you assign a default action to take (allow, block) for any request that does not match any of the rules. The rules in a web ACL can be a combination of the types <a>Rule</a>, <a>RuleGroup</a>, and managed rule group. You can associate a web ACL with one or more Amazon Web Services resources to protect. The resources can be an Amazon CloudFront distribution, an Amazon API Gateway REST API, an Application Load Balancer, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. ',
  })

export type WebACL = z.infer<typeof WebACLSchema>

export const OutputUrlSchema = z.string()

export type OutputUrl = z.infer<typeof OutputUrlSchema>

export const GetWebACLResponseSchema = z.object({
  WebACL: z
    .intersection(
      WebACLSchema,
      z
        .any()
        .meta({
          description:
            'The web ACL specification. You can modify the settings in this web ACL and use it to update this web ACL or create a new one.',
        }),
    )
    .exactOptional(),
  LockToken: z
    .intersection(
      LockTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
    )
    .exactOptional(),
  ApplicationIntegrationURL: z
    .intersection(
      OutputUrlSchema,
      z
        .any()
        .meta({
          description:
            'The URL to use in SDK integrations with Amazon Web Services managed rule groups. For example, you can use the integration SDKs with the account takeover prevention managed rule group <code>AWSManagedRulesATPRuleSet</code>. This is only populated if you are using a rule group in your web ACL that integrates with your applications in this way. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type GetWebACLResponse = z.infer<typeof GetWebACLResponseSchema>

export const GetWebACLRequestSchema = z.object({
  Name: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  Id: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier for the web ACL. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
  ),
})

export type GetWebACLRequest = z.infer<typeof GetWebACLRequestSchema>

export const GetWebACLForResourceResponseSchema = z.object({
  WebACL: z
    .intersection(
      WebACLSchema,
      z
        .any()
        .meta({
          description:
            'The web ACL that is associated with the resource. If there is no associated resource, WAF returns a null web ACL.',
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
          '<p>The Amazon Resource Name (ARN) of the resource whose web ACL you want to retrieve. </p> <p>The ARN must be in one of the following formats:</p> <ul> <li> <p>For an Application Load Balancer: <code>arn:<i>partition</i>:elasticloadbalancing:<i>region</i>:<i>account-id</i>:loadbalancer/app/<i>load-balancer-name</i>/<i>load-balancer-id</i> </code> </p> </li> <li> <p>For an Amazon API Gateway REST API: <code>arn:<i>partition</i>:apigateway:<i>region</i>::/restapis/<i>api-id</i>/stages/<i>stage-name</i> </code> </p> </li> <li> <p>For an AppSync GraphQL API: <code>arn:<i>partition</i>:appsync:<i>region</i>:<i>account-id</i>:apis/<i>GraphQLApiId</i> </code> </p> </li> <li> <p>For an Amazon Cognito user pool: <code>arn:<i>partition</i>:cognito-idp:<i>region</i>:<i>account-id</i>:userpool/<i>user-pool-id</i> </code> </p> </li> <li> <p>For an App Runner service: <code>arn:<i>partition</i>:apprunner:<i>region</i>:<i>account-id</i>:service/<i>apprunner-service-name</i>/<i>apprunner-service-id</i> </code> </p> </li> </ul>',
      }),
  ),
})

export type GetWebACLForResourceRequest = z.infer<typeof GetWebACLForResourceRequestSchema>

export const NextMarkerSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(256)

export type NextMarker = z.infer<typeof NextMarkerSchema>

export const APIKeyVersionSchema = z.int().min(0)

export type APIKeyVersion = z.infer<typeof APIKeyVersionSchema>

export const APIKeySummarySchema = z
  .object({
    TokenDomains: z
      .intersection(
        TokenDomainsSchema,
        z.any().meta({ description: 'The token domains that are defined in this API key. ' }),
      )
      .exactOptional(),
    APIKey: z
      .intersection(
        APIKeySchema,
        z
          .any()
          .meta({
            description:
              '<p>The generated, encrypted API key. You can copy this for use in your JavaScript CAPTCHA integration. </p> <p>For information about how to use this in your CAPTCHA JavaScript integration, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    CreationTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the key was created. ' }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        APIKeyVersionSchema,
        z.any().meta({ description: 'Internal value used by WAF to manage the key. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information for a single API key. ' })

export type APIKeySummary = z.infer<typeof APIKeySummarySchema>

export const APIKeySummariesSchema = z.array(APIKeySummarySchema)

export type APIKeySummaries = z.infer<typeof APIKeySummariesSchema>

export const ListAPIKeysResponseSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
    )
    .exactOptional(),
  APIKeySummaries: z
    .intersection(
      APIKeySummariesSchema,
      z
        .any()
        .meta({
          description:
            'The array of key summaries. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
        }),
    )
    .exactOptional(),
  ApplicationIntegrationURL: z
    .intersection(
      OutputUrlSchema,
      z
        .any()
        .meta({
          description:
            '<p>The CAPTCHA application integration URL, for use in your JavaScript implementation. </p> <p>For information about how to use this in your CAPTCHA JavaScript integration, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type ListAPIKeysResponse = z.infer<typeof ListAPIKeysResponseSchema>

export const PaginationLimitSchema = z.int().min(1).max(100)

export type PaginationLimit = z.infer<typeof PaginationLimitSchema>

export const ListAPIKeysRequestSchema = z.object({
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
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
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
    )
    .exactOptional(),
})

export type ListAPIKeysRequest = z.infer<typeof ListAPIKeysRequestSchema>

export const ManagedRuleGroupVersionSchema = z
  .object({
    Name: z
      .intersection(VersionKeyStringSchema, z.any().meta({ description: 'The version name. ' }))
      .exactOptional(),
    LastUpdateTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the managed rule group owner updated the rule group version information. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a single version of a managed rule group. ' })

export type ManagedRuleGroupVersion = z.infer<typeof ManagedRuleGroupVersionSchema>

export const ManagedRuleGroupVersionsSchema = z.array(ManagedRuleGroupVersionSchema)

export type ManagedRuleGroupVersions = z.infer<typeof ManagedRuleGroupVersionsSchema>

export const ListAvailableManagedRuleGroupVersionsResponseSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
    )
    .exactOptional(),
  Versions: z
    .intersection(
      ManagedRuleGroupVersionsSchema,
      z
        .any()
        .meta({
          description:
            'The versions that are currently available for the specified managed rule group. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
        }),
    )
    .exactOptional(),
  CurrentDefaultVersion: z
    .intersection(
      VersionKeyStringSchema,
      z
        .any()
        .meta({ description: "The name of the version that's currently set as the default. " }),
    )
    .exactOptional(),
})

export type ListAvailableManagedRuleGroupVersionsResponse = z.infer<
  typeof ListAvailableManagedRuleGroupVersionsResponseSchema
>

export const ListAvailableManagedRuleGroupVersionsRequestSchema = z.object({
  VendorName: z.intersection(
    VendorNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
      }),
  ),
  Name: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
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
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
    )
    .exactOptional(),
})

export type ListAvailableManagedRuleGroupVersionsRequest = z.infer<
  typeof ListAvailableManagedRuleGroupVersionsRequestSchema
>

export const ManagedRuleGroupSummarySchema = z
  .object({
    VendorName: z
      .intersection(
        VendorNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the managed rule group vendor. You use this, along with the rule group name, to identify the rule group.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        EntityNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the managed rule group. You use this, along with the vendor name, to identify the rule group.',
          }),
      )
      .exactOptional(),
    VersioningSupported: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the managed rule group is versioned. If it is, you can retrieve the versions list by calling <a>ListAvailableManagedRuleGroupVersions</a>. ',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        EntityDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The description of the managed rule group, provided by Amazon Web Services Managed Rules or the Amazon Web Services Marketplace seller who manages it.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'High-level information about a managed rule group, returned by <a>ListAvailableManagedRuleGroups</a>. This provides information like the name and vendor name, that you provide when you add a <a>ManagedRuleGroupStatement</a> to a web ACL. Managed rule groups include Amazon Web Services Managed Rules rule groups, which are free of charge to WAF customers, and Amazon Web Services Marketplace managed rule groups, which you can subscribe to through Amazon Web Services Marketplace. ',
  })

export type ManagedRuleGroupSummary = z.infer<typeof ManagedRuleGroupSummarySchema>

export const ManagedRuleGroupSummariesSchema = z.array(ManagedRuleGroupSummarySchema)

export type ManagedRuleGroupSummaries = z.infer<typeof ManagedRuleGroupSummariesSchema>

export const ListAvailableManagedRuleGroupsResponseSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
    )
    .exactOptional(),
  ManagedRuleGroups: z
    .intersection(
      ManagedRuleGroupSummariesSchema,
      z
        .any()
        .meta({
          description:
            'Array of managed rule groups that you can use. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
        }),
    )
    .exactOptional(),
})

export type ListAvailableManagedRuleGroupsResponse = z.infer<
  typeof ListAvailableManagedRuleGroupsResponseSchema
>

export const ListAvailableManagedRuleGroupsRequestSchema = z.object({
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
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
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
    )
    .exactOptional(),
})

export type ListAvailableManagedRuleGroupsRequest = z.infer<
  typeof ListAvailableManagedRuleGroupsRequestSchema
>

export const IPSetSummariesSchema = z.array(IPSetSummarySchema)

export type IPSetSummaries = z.infer<typeof IPSetSummariesSchema>

export const ListIPSetsResponseSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
    )
    .exactOptional(),
  IPSets: z
    .intersection(
      IPSetSummariesSchema,
      z
        .any()
        .meta({
          description:
            'Array of IPSets. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
        }),
    )
    .exactOptional(),
})

export type ListIPSetsResponse = z.infer<typeof ListIPSetsResponseSchema>

export const ListIPSetsRequestSchema = z.object({
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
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
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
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
      z
        .any()
        .meta({
          description:
            'Array of logging configurations. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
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
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
    )
    .exactOptional(),
})

export type ListLoggingConfigurationsResponse = z.infer<
  typeof ListLoggingConfigurationsResponseSchema
>

export const ListLoggingConfigurationsRequestSchema = z.object({
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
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
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
    )
    .exactOptional(),
})

export type ListLoggingConfigurationsRequest = z.infer<
  typeof ListLoggingConfigurationsRequestSchema
>

export const ManagedRuleSetSummarySchema = z
  .object({
    Name: z
      .intersection(
        EntityNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the managed rule set. You use this, along with the rule set ID, to identify the rule set.</p> <p>This name is assigned to the corresponding managed rule group, which your customers can access and use. </p>',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the managed rule set. The ID is returned in the responses to commands like <code>list</code>. You provide it to operations like <code>get</code> and <code>update</code>.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        EntityDescriptionSchema,
        z.any().meta({ description: 'A description of the set that helps with identification. ' }),
      )
      .exactOptional(),
    LockToken: z
      .intersection(
        LockTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
          }),
      )
      .exactOptional(),
    ARN: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the entity.' }),
      )
      .exactOptional(),
    LabelNamespace: z
      .intersection(
        LabelNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The label namespace prefix for the managed rule groups that are offered to customers from this managed rule set. All labels that are added by rules in the managed rule group have this prefix. </p> <ul> <li> <p>The syntax for the label namespace prefix for a managed rule group is the following: </p> <p> <code>awswaf:managed:&lt;vendor&gt;:&lt;rule group name&gt;</code>:</p> </li> <li> <p>When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon: </p> <p> <code>&lt;label namespace&gt;:&lt;label from rule&gt;</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>High-level information for a managed rule set. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
  })

export type ManagedRuleSetSummary = z.infer<typeof ManagedRuleSetSummarySchema>

export const ManagedRuleSetSummariesSchema = z.array(ManagedRuleSetSummarySchema)

export type ManagedRuleSetSummaries = z.infer<typeof ManagedRuleSetSummariesSchema>

export const ListManagedRuleSetsResponseSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
    )
    .exactOptional(),
  ManagedRuleSets: z
    .intersection(
      ManagedRuleSetSummariesSchema,
      z
        .any()
        .meta({
          description:
            'Your managed rule sets. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
        }),
    )
    .exactOptional(),
})

export type ListManagedRuleSetsResponse = z.infer<typeof ListManagedRuleSetsResponseSchema>

export const ListManagedRuleSetsRequestSchema = z.object({
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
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
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
    )
    .exactOptional(),
})

export type ListManagedRuleSetsRequest = z.infer<typeof ListManagedRuleSetsRequestSchema>

export const ReleaseSummarySchema = z
  .object({
    ReleaseVersion: z
      .intersection(VersionKeyStringSchema, z.any().meta({ description: 'The release version. ' }))
      .exactOptional(),
    Timestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp of the release. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'High level information for an SDK release. ' })

export type ReleaseSummary = z.infer<typeof ReleaseSummarySchema>

export const ReleaseSummariesSchema = z.array(ReleaseSummarySchema)

export type ReleaseSummaries = z.infer<typeof ReleaseSummariesSchema>

export const ListMobileSdkReleasesResponseSchema = z.object({
  ReleaseSummaries: z
    .intersection(
      ReleaseSummariesSchema,
      z
        .any()
        .meta({
          description:
            'The high level information for the available SDK releases. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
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
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
    )
    .exactOptional(),
})

export type ListMobileSdkReleasesResponse = z.infer<typeof ListMobileSdkReleasesResponseSchema>

export const ListMobileSdkReleasesRequestSchema = z.object({
  Platform: z.intersection(
    PlatformSchema,
    z.any().meta({ description: 'The device platform to retrieve the list for.' }),
  ),
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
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
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
    )
    .exactOptional(),
})

export type ListMobileSdkReleasesRequest = z.infer<typeof ListMobileSdkReleasesRequestSchema>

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
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
    )
    .exactOptional(),
  RegexPatternSets: z
    .intersection(
      RegexPatternSetSummariesSchema,
      z
        .any()
        .meta({
          description:
            'Array of regex pattern sets. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
        }),
    )
    .exactOptional(),
})

export type ListRegexPatternSetsResponse = z.infer<typeof ListRegexPatternSetsResponseSchema>

export const ListRegexPatternSetsRequestSchema = z.object({
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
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
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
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
          description: 'The array of Amazon Resource Names (ARNs) of the associated resources.',
        }),
    )
    .exactOptional(),
})

export type ListResourcesForWebACLResponse = z.infer<typeof ListResourcesForWebACLResponseSchema>

export const ResourceTypeSchema = z.enum([
  'APPLICATION_LOAD_BALANCER',
  'API_GATEWAY',
  'APPSYNC',
  'COGNITO_USER_POOL',
  'APP_RUNNER_SERVICE',
])

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const ListResourcesForWebACLRequestSchema = z.object({
  WebACLArn: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the web ACL.' }),
  ),
  ResourceType: z
    .intersection(
      ResourceTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>Used for web ACLs that are scoped for regional applications. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <note> <p>If you don't provide a resource type, the call uses the resource type <code>APPLICATION_LOAD_BALANCER</code>. </p> </note> <p>Default: <code>APPLICATION_LOAD_BALANCER</code> </p>",
        }),
    )
    .exactOptional(),
})

export type ListResourcesForWebACLRequest = z.infer<typeof ListResourcesForWebACLRequestSchema>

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
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
    )
    .exactOptional(),
  RuleGroups: z
    .intersection(
      RuleGroupSummariesSchema,
      z
        .any()
        .meta({
          description:
            'Array of rule groups. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
        }),
    )
    .exactOptional(),
})

export type ListRuleGroupsResponse = z.infer<typeof ListRuleGroupsResponseSchema>

export const ListRuleGroupsRequestSchema = z.object({
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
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
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
    )
    .exactOptional(),
})

export type ListRuleGroupsRequest = z.infer<typeof ListRuleGroupsRequestSchema>

export const TagInfoForResourceSchema = z
  .object({
    ResourceARN: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      )
      .exactOptional(),
    TagList: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The array of <a>Tag</a> objects defined for the resource. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The collection of tagging definitions for an Amazon Web Services resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing or other management. Typically, the tag key represents a category, such as "environment", and the tag value represents a specific value within that category, such as "test," "development," or "production". Or you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can tag the Amazon Web Services resources that you manage through WAF: web ACLs, rule groups, IP sets, and regex pattern sets. You can\'t manage or view tags through the WAF console. </p>',
  })

export type TagInfoForResource = z.infer<typeof TagInfoForResourceSchema>

export const ListTagsForResourceResponseSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
    )
    .exactOptional(),
  TagInfoForResource: z
    .intersection(
      TagInfoForResourceSchema,
      z
        .any()
        .meta({
          description:
            'The collection of tagging definitions for the resource. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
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
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
    )
    .exactOptional(),
  ResourceARN: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const WebACLSummariesSchema = z.array(WebACLSummarySchema)

export type WebACLSummaries = z.infer<typeof WebACLSummariesSchema>

export const ListWebACLsResponseSchema = z.object({
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
    )
    .exactOptional(),
  WebACLs: z
    .intersection(
      WebACLSummariesSchema,
      z
        .any()
        .meta({
          description:
            'Array of web ACLs. If you specified a <code>Limit</code> in your request, this might not be the full list. ',
        }),
    )
    .exactOptional(),
})

export type ListWebACLsResponse = z.infer<typeof ListWebACLsResponseSchema>

export const ListWebACLsRequestSchema = z.object({
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  NextMarker: z
    .intersection(
      NextMarkerSchema,
      z
        .any()
        .meta({
          description:
            'When you request a list of objects with a <code>Limit</code> setting, if the number of objects that are still available for retrieval exceeds the limit, WAF returns a <code>NextMarker</code> value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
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
            'The maximum number of objects that you want WAF to return for this request. If more objects are available, in the response, WAF provides a <code>NextMarker</code> value that you can use in a subsequent call to get the next batch of objects.',
        }),
    )
    .exactOptional(),
})

export type ListWebACLsRequest = z.infer<typeof ListWebACLsRequestSchema>

export const PutLoggingConfigurationResponseSchema = z.object({
  LoggingConfiguration: z
    .intersection(LoggingConfigurationSchema, z.any().meta({ description: '<p/>' }))
    .exactOptional(),
})

export type PutLoggingConfigurationResponse = z.infer<typeof PutLoggingConfigurationResponseSchema>

export const PutLoggingConfigurationRequestSchema = z.object({
  LoggingConfiguration: z.intersection(
    LoggingConfigurationSchema,
    z.any().meta({ description: '<p/>' }),
  ),
})

export type PutLoggingConfigurationRequest = z.infer<typeof PutLoggingConfigurationRequestSchema>

export const WAFServiceLinkedRoleErrorExceptionSchema = z.any()

export type WAFServiceLinkedRoleErrorException = z.infer<
  typeof WAFServiceLinkedRoleErrorExceptionSchema
>

export const WAFLogDestinationPermissionIssueExceptionSchema = z.any()

export type WAFLogDestinationPermissionIssueException = z.infer<
  typeof WAFLogDestinationPermissionIssueExceptionSchema
>

export const PutManagedRuleSetVersionsResponseSchema = z.object({
  NextLockToken: z
    .intersection(
      LockTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
    )
    .exactOptional(),
})

export type PutManagedRuleSetVersionsResponse = z.infer<
  typeof PutManagedRuleSetVersionsResponseSchema
>

export const VersionToPublishSchema = z
  .object({
    AssociatedRuleGroupArn: z
      .intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of the vendor's rule group that's used in the published managed rule group version. ",
          }),
      )
      .exactOptional(),
    ForecastedLifetime: z
      .intersection(
        TimeWindowDaySchema,
        z
          .any()
          .meta({
            description:
              'The amount of time the vendor expects this version of the managed rule group to last, in days. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>A version of the named managed rule group, that the rule group's vendor publishes for use by customers. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>",
  })

export type VersionToPublish = z.infer<typeof VersionToPublishSchema>

export const VersionsToPublishSchema = z.record(z.string(), VersionToPublishSchema)

export type VersionsToPublish = z.infer<typeof VersionsToPublishSchema>

export const PutManagedRuleSetVersionsRequestSchema = z.object({
  Name: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the managed rule set. You use this, along with the rule set ID, to identify the rule set.</p> <p>This name is assigned to the corresponding managed rule group, which your customers can access and use. </p>',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  Id: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the managed rule set. The ID is returned in the responses to commands like <code>list</code>. You provide it to operations like <code>get</code> and <code>update</code>.',
      }),
  ),
  LockToken: z.intersection(
    LockTokenSchema,
    z
      .any()
      .meta({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
  ),
  RecommendedVersion: z
    .intersection(
      VersionKeyStringSchema,
      z
        .any()
        .meta({
          description:
            "The version of the named managed rule group that you'd like your customers to choose, from among your version offerings. ",
        }),
    )
    .exactOptional(),
  VersionsToPublish: z
    .intersection(
      VersionsToPublishSchema,
      z
        .any()
        .meta({
          description:
            'The versions of the named managed rule group that you want to offer to your customers. ',
        }),
    )
    .exactOptional(),
})

export type PutManagedRuleSetVersionsRequest = z.infer<
  typeof PutManagedRuleSetVersionsRequestSchema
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
          'The Amazon Resource Name (ARN) of the <a>RuleGroup</a> to which you want to attach the policy.',
      }),
  ),
  Policy: z.intersection(
    PolicyStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The policy to attach to the specified rule group. </p> <p>The policy specifications must conform to the following:</p> <ul> <li> <p>The policy must be composed using IAM Policy version 2012-10-17.</p> </li> <li> <p>The policy must include specifications for <code>Effect</code>, <code>Action</code>, and <code>Principal</code>.</p> </li> <li> <p> <code>Effect</code> must specify <code>Allow</code>.</p> </li> <li> <p> <code>Action</code> must specify <code>wafv2:CreateWebACL</code>, <code>wafv2:UpdateWebACL</code>, and <code>wafv2:PutFirewallManagerRuleGroups</code> and may optionally specify <code>wafv2:GetRuleGroup</code>. WAF rejects any extra actions or wildcard actions in the policy.</p> </li> <li> <p>The policy must not include a <code>Resource</code> parameter.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html">IAM Policies</a>. </p>',
      }),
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
  ResourceARN: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'An array of key:value pairs to associate with the resource.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({
        description: 'An array of keys identifying the tags to disassociate from the resource.',
      }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateIPSetResponseSchema = z.object({
  NextLockToken: z
    .intersection(
      LockTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token used for optimistic locking. WAF returns this token to your <code>update</code> requests. You use <code>NextLockToken</code> in the same manner as you use <code>LockToken</code>. ',
        }),
    )
    .exactOptional(),
})

export type UpdateIPSetResponse = z.infer<typeof UpdateIPSetResponseSchema>

export const UpdateIPSetRequestSchema = z.object({
  Name: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the IP set. You cannot change the name of an <code>IPSet</code> after you create it.',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  Id: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
  ),
  Description: z
    .intersection(
      EntityDescriptionSchema,
      z.any().meta({ description: 'A description of the IP set that helps with identification. ' }),
    )
    .exactOptional(),
  Addresses: z.intersection(
    IPAddressesSchema,
    z
      .any()
      .meta({
        description:
          '<p>Contains an array of strings that specifies zero or more IP addresses or blocks of IP addresses. All addresses must be specified using Classless Inter-Domain Routing (CIDR) notation. WAF supports all IPv4 and IPv6 CIDR ranges except for <code>/0</code>. </p> <p>Example address strings: </p> <ul> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 192.0.2.44, specify <code>192.0.2.44/32</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses from 192.0.2.0 to 192.0.2.255, specify <code>192.0.2.0/24</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from the IP address 1111:0000:0000:0000:0000:0000:0000:0111, specify <code>1111:0000:0000:0000:0000:0000:0000:0111/128</code>.</p> </li> <li> <p>To configure WAF to allow, block, or count requests that originated from IP addresses 1111:0000:0000:0000:0000:0000:0000:0000 to 1111:0000:0000:0000:ffff:ffff:ffff:ffff, specify <code>1111:0000:0000:0000:0000:0000:0000:0000/64</code>.</p> </li> </ul> <p>For more information about CIDR notation, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>.</p> <p>Example JSON <code>Addresses</code> specifications: </p> <ul> <li> <p>Empty array: <code>"Addresses": []</code> </p> </li> <li> <p>Array with one address: <code>"Addresses": ["192.0.2.44/32"]</code> </p> </li> <li> <p>Array with three addresses: <code>"Addresses": ["192.0.2.44/32", "192.0.2.0/24", "192.0.0.0/16"]</code> </p> </li> <li> <p>INVALID specification: <code>"Addresses": [""]</code> INVALID </p> </li> </ul>',
      }),
  ),
  LockToken: z.intersection(
    LockTokenSchema,
    z
      .any()
      .meta({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
  ),
})

export type UpdateIPSetRequest = z.infer<typeof UpdateIPSetRequestSchema>

export const UpdateManagedRuleSetVersionExpiryDateResponseSchema = z.object({
  ExpiringVersion: z
    .intersection(
      VersionKeyStringSchema,
      z.any().meta({ description: 'The version that is set to expire. ' }),
    )
    .exactOptional(),
  ExpiryTimestamp: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            '<p>The time that the version will expire. </p> <p>Times are in Coordinated Universal Time (UTC) format. UTC format includes the special designator, Z. For example, "2016-09-27T14:50Z". </p>',
        }),
    )
    .exactOptional(),
  NextLockToken: z
    .intersection(
      LockTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
        }),
    )
    .exactOptional(),
})

export type UpdateManagedRuleSetVersionExpiryDateResponse = z.infer<
  typeof UpdateManagedRuleSetVersionExpiryDateResponseSchema
>

export const UpdateManagedRuleSetVersionExpiryDateRequestSchema = z.object({
  Name: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the managed rule set. You use this, along with the rule set ID, to identify the rule set.</p> <p>This name is assigned to the corresponding managed rule group, which your customers can access and use. </p>',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  Id: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the managed rule set. The ID is returned in the responses to commands like <code>list</code>. You provide it to operations like <code>get</code> and <code>update</code>.',
      }),
  ),
  LockToken: z.intersection(
    LockTokenSchema,
    z
      .any()
      .meta({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
  ),
  VersionToExpire: z.intersection(
    VersionKeyStringSchema,
    z
      .any()
      .meta({
        description:
          'The version that you want to remove from your list of offerings for the named managed rule group. ',
      }),
  ),
  ExpiryTimestamp: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          '<p>The time that you want the version to expire.</p> <p>Times are in Coordinated Universal Time (UTC) format. UTC format includes the special designator, Z. For example, "2016-09-27T14:50Z". </p>',
      }),
  ),
})

export type UpdateManagedRuleSetVersionExpiryDateRequest = z.infer<
  typeof UpdateManagedRuleSetVersionExpiryDateRequestSchema
>

export const UpdateRegexPatternSetResponseSchema = z.object({
  NextLockToken: z
    .intersection(
      LockTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token used for optimistic locking. WAF returns this token to your <code>update</code> requests. You use <code>NextLockToken</code> in the same manner as you use <code>LockToken</code>. ',
        }),
    )
    .exactOptional(),
})

export type UpdateRegexPatternSetResponse = z.infer<typeof UpdateRegexPatternSetResponseSchema>

export const UpdateRegexPatternSetRequestSchema = z.object({
  Name: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the set. You cannot change the name after you create the set.',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  Id: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the set. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
  ),
  Description: z
    .intersection(
      EntityDescriptionSchema,
      z.any().meta({ description: 'A description of the set that helps with identification. ' }),
    )
    .exactOptional(),
  RegularExpressionList: z.intersection(
    RegularExpressionListSchema,
    z.any().meta({ description: '<p/>' }),
  ),
  LockToken: z.intersection(
    LockTokenSchema,
    z
      .any()
      .meta({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
  ),
})

export type UpdateRegexPatternSetRequest = z.infer<typeof UpdateRegexPatternSetRequestSchema>

export const UpdateRuleGroupResponseSchema = z.object({
  NextLockToken: z
    .intersection(
      LockTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token used for optimistic locking. WAF returns this token to your <code>update</code> requests. You use <code>NextLockToken</code> in the same manner as you use <code>LockToken</code>. ',
        }),
    )
    .exactOptional(),
})

export type UpdateRuleGroupResponse = z.infer<typeof UpdateRuleGroupResponseSchema>

export const UpdateRuleGroupRequestSchema = z.object({
  Name: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the rule group. You cannot change the name of a rule group after you create it.',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  Id: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the rule group. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
  ),
  Description: z
    .intersection(
      EntityDescriptionSchema,
      z
        .any()
        .meta({ description: 'A description of the rule group that helps with identification. ' }),
    )
    .exactOptional(),
  Rules: z
    .intersection(
      RulesSchema,
      z
        .any()
        .meta({
          description:
            'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
        }),
    )
    .exactOptional(),
  VisibilityConfig: z.intersection(
    VisibilityConfigSchema,
    z
      .any()
      .meta({
        description:
          'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
      }),
  ),
  LockToken: z.intersection(
    LockTokenSchema,
    z
      .any()
      .meta({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
  ),
  CustomResponseBodies: z
    .intersection(
      CustomResponseBodiesSchema,
      z
        .any()
        .meta({
          description:
            '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the rule group, and then use them in the rules that you define in the rule group. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
    )
    .exactOptional(),
})

export type UpdateRuleGroupRequest = z.infer<typeof UpdateRuleGroupRequestSchema>

export const UpdateWebACLResponseSchema = z.object({
  NextLockToken: z
    .intersection(
      LockTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token used for optimistic locking. WAF returns this token to your <code>update</code> requests. You use <code>NextLockToken</code> in the same manner as you use <code>LockToken</code>. ',
        }),
    )
    .exactOptional(),
})

export type UpdateWebACLResponse = z.infer<typeof UpdateWebACLResponseSchema>

export const UpdateWebACLRequestSchema = z.object({
  Name: z.intersection(
    EntityNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the web ACL. You cannot change the name of a web ACL after you create it.',
      }),
  ),
  Scope: z.intersection(
    ScopeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether this is for an Amazon CloudFront distribution or for a regional application. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>To work with CloudFront, you must also specify the Region US East (N. Virginia) as follows: </p> <ul> <li> <p>CLI - Specify the Region when you use the CloudFront scope: <code>--scope=CLOUDFRONT --region=us-east-1</code>. </p> </li> <li> <p>API and SDKs - For all calls, use the Region endpoint us-east-1. </p> </li> </ul>',
      }),
  ),
  Id: z.intersection(
    EntityIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier for the web ACL. This ID is returned in the responses to create and list commands. You provide it to operations like update and delete.',
      }),
  ),
  DefaultAction: z.intersection(
    DefaultActionSchema,
    z
      .any()
      .meta({
        description:
          'The action to perform if none of the <code>Rules</code> contained in the <code>WebACL</code> match. ',
      }),
  ),
  Description: z
    .intersection(
      EntityDescriptionSchema,
      z
        .any()
        .meta({ description: 'A description of the web ACL that helps with identification. ' }),
    )
    .exactOptional(),
  Rules: z
    .intersection(
      RulesSchema,
      z
        .any()
        .meta({
          description:
            'The <a>Rule</a> statements used to identify the web requests that you want to allow, block, or count. Each rule includes one top-level statement that WAF uses to identify matching web requests, and parameters that govern how WAF handles them. ',
        }),
    )
    .exactOptional(),
  VisibilityConfig: z.intersection(
    VisibilityConfigSchema,
    z
      .any()
      .meta({
        description:
          'Defines and enables Amazon CloudWatch metrics and web request sample collection. ',
      }),
  ),
  LockToken: z.intersection(
    LockTokenSchema,
    z
      .any()
      .meta({
        description:
          'A token used for optimistic locking. WAF returns a token to your <code>get</code> and <code>list</code> requests, to mark the state of the entity at the time of the request. To make changes to the entity associated with the token, you provide the token to operations like <code>update</code> and <code>delete</code>. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been made, the update fails with a <code>WAFOptimisticLockException</code>. If this happens, perform another <code>get</code>, and use the new token returned by that operation. ',
      }),
  ),
  CustomResponseBodies: z
    .intersection(
      CustomResponseBodiesSchema,
      z
        .any()
        .meta({
          description:
            '<p>A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web request. You define these for the web ACL, and then use them in the rules and default actions that you define in the web ACL. </p> <p>For information about customizing web requests and responses, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html">Customizing web requests and responses in WAF</a> in the <i>WAF Developer Guide</i>. </p> <p>For information about the limits on count and size for custom request and response settings, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/limits.html">WAF quotas</a> in the <i>WAF Developer Guide</i>. </p>',
        }),
    )
    .exactOptional(),
  CaptchaConfig: z
    .intersection(
      CaptchaConfigSchema,
      z
        .any()
        .meta({
          description:
            "Specifies how WAF should handle <code>CAPTCHA</code> evaluations for rules that don't have their own <code>CaptchaConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>CaptchaConfig</code>. ",
        }),
    )
    .exactOptional(),
  ChallengeConfig: z
    .intersection(
      ChallengeConfigSchema,
      z
        .any()
        .meta({
          description:
            "Specifies how WAF should handle challenge evaluations for rules that don't have their own <code>ChallengeConfig</code> settings. If you don't specify this, WAF uses its default settings for <code>ChallengeConfig</code>. ",
        }),
    )
    .exactOptional(),
  TokenDomains: z
    .intersection(
      TokenDomainsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the domains that WAF should accept in a web request token. This enables the use of tokens across multiple protected websites. When WAF provides a token, it uses the domain of the Amazon Web Services resource that the web ACL is protecting. If you don\'t specify a list of token domains, WAF accepts tokens only for the domain of the protected resource. With a token domain list, WAF accepts the resource\'s host domain plus all domains in the token domain list, including their prefixed subdomains.</p> <p>Example JSON: <code>"TokenDomains": { "mywebsite.com", "myotherwebsite.com" }</code> </p> <p>Public suffixes aren\'t allowed. For example, you can\'t use <code>usa.gov</code> or <code>co.uk</code> as token domains.</p>',
        }),
    )
    .exactOptional(),
  AssociationConfig: z
    .intersection(
      AssociationConfigSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies custom configurations for the associations between the web ACL and protected resources. </p> <p>Use this to customize the maximum size of the request body that your protected CloudFront distributions forward to WAF for inspection. The default is 16 KB (16,384 kilobytes). </p> <note> <p>You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more information, see <a href="http://aws.amazon.com/waf/pricing/">WAF Pricing</a>.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type UpdateWebACLRequest = z.infer<typeof UpdateWebACLRequestSchema>

export const AssociatedResourceTypeSchema = z.literal('CLOUDFRONT')

export type AssociatedResourceType = z.infer<typeof AssociatedResourceTypeSchema>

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

export const postXAmzTargetAWSWAF20190729AssociateWebACLHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.AssociateWebACL'),
  }),
  json: AssociateWebACLRequestSchema,
  response: AssociateWebACLResponseSchema,
})

export const postXAmzTargetAWSWAF20190729CheckCapacityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.CheckCapacity'),
  }),
  json: CheckCapacityRequestSchema,
  response: CheckCapacityResponseSchema,
})

export const postXAmzTargetAWSWAF20190729CreateAPIKeyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.CreateAPIKey'),
  }),
  json: CreateAPIKeyRequestSchema,
  response: CreateAPIKeyResponseSchema,
})

export const postXAmzTargetAWSWAF20190729CreateIPSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.CreateIPSet'),
  }),
  json: CreateIPSetRequestSchema,
  response: CreateIPSetResponseSchema,
})

export const postXAmzTargetAWSWAF20190729CreateRegexPatternSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.CreateRegexPatternSet'),
  }),
  json: CreateRegexPatternSetRequestSchema,
  response: CreateRegexPatternSetResponseSchema,
})

export const postXAmzTargetAWSWAF20190729CreateRuleGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.CreateRuleGroup'),
  }),
  json: CreateRuleGroupRequestSchema,
  response: CreateRuleGroupResponseSchema,
})

export const postXAmzTargetAWSWAF20190729CreateWebACLHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.CreateWebACL'),
  }),
  json: CreateWebACLRequestSchema,
  response: CreateWebACLResponseSchema,
})

export const postXAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.DeleteFirewallManagerRuleGroups'),
  }),
  json: DeleteFirewallManagerRuleGroupsRequestSchema,
  response: DeleteFirewallManagerRuleGroupsResponseSchema,
})

export const postXAmzTargetAWSWAF20190729DeleteIPSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.DeleteIPSet'),
  }),
  json: DeleteIPSetRequestSchema,
  response: DeleteIPSetResponseSchema,
})

export const postXAmzTargetAWSWAF20190729DeleteLoggingConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.DeleteLoggingConfiguration'),
  }),
  json: DeleteLoggingConfigurationRequestSchema,
  response: DeleteLoggingConfigurationResponseSchema,
})

export const postXAmzTargetAWSWAF20190729DeletePermissionPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.DeletePermissionPolicy'),
  }),
  json: DeletePermissionPolicyRequestSchema,
  response: DeletePermissionPolicyResponseSchema,
})

export const postXAmzTargetAWSWAF20190729DeleteRegexPatternSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.DeleteRegexPatternSet'),
  }),
  json: DeleteRegexPatternSetRequestSchema,
  response: DeleteRegexPatternSetResponseSchema,
})

export const postXAmzTargetAWSWAF20190729DeleteRuleGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.DeleteRuleGroup'),
  }),
  json: DeleteRuleGroupRequestSchema,
  response: DeleteRuleGroupResponseSchema,
})

export const postXAmzTargetAWSWAF20190729DeleteWebACLHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.DeleteWebACL'),
  }),
  json: DeleteWebACLRequestSchema,
  response: DeleteWebACLResponseSchema,
})

export const postXAmzTargetAWSWAF20190729DescribeManagedRuleGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.DescribeManagedRuleGroup'),
  }),
  json: DescribeManagedRuleGroupRequestSchema,
  response: DescribeManagedRuleGroupResponseSchema,
})

export const postXAmzTargetAWSWAF20190729DisassociateWebACLHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.DisassociateWebACL'),
  }),
  json: DisassociateWebACLRequestSchema,
  response: DisassociateWebACLResponseSchema,
})

export const postXAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrlHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.GenerateMobileSdkReleaseUrl'),
  }),
  json: GenerateMobileSdkReleaseUrlRequestSchema,
  response: GenerateMobileSdkReleaseUrlResponseSchema,
})

export const postXAmzTargetAWSWAF20190729GetDecryptedAPIKeyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.GetDecryptedAPIKey'),
  }),
  json: GetDecryptedAPIKeyRequestSchema,
  response: GetDecryptedAPIKeyResponseSchema,
})

export const postXAmzTargetAWSWAF20190729GetIPSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.GetIPSet'),
  }),
  json: GetIPSetRequestSchema,
  response: GetIPSetResponseSchema,
})

export const postXAmzTargetAWSWAF20190729GetLoggingConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.GetLoggingConfiguration'),
  }),
  json: GetLoggingConfigurationRequestSchema,
  response: GetLoggingConfigurationResponseSchema,
})

export const postXAmzTargetAWSWAF20190729GetManagedRuleSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.GetManagedRuleSet'),
  }),
  json: GetManagedRuleSetRequestSchema,
  response: GetManagedRuleSetResponseSchema,
})

export const postXAmzTargetAWSWAF20190729GetMobileSdkReleaseHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.GetMobileSdkRelease'),
  }),
  json: GetMobileSdkReleaseRequestSchema,
  response: GetMobileSdkReleaseResponseSchema,
})

export const postXAmzTargetAWSWAF20190729GetPermissionPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.GetPermissionPolicy'),
  }),
  json: GetPermissionPolicyRequestSchema,
  response: GetPermissionPolicyResponseSchema,
})

export const postXAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeysHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.GetRateBasedStatementManagedKeys'),
  }),
  json: GetRateBasedStatementManagedKeysRequestSchema,
  response: GetRateBasedStatementManagedKeysResponseSchema,
})

export const postXAmzTargetAWSWAF20190729GetRegexPatternSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.GetRegexPatternSet'),
  }),
  json: GetRegexPatternSetRequestSchema,
  response: GetRegexPatternSetResponseSchema,
})

export const postXAmzTargetAWSWAF20190729GetRuleGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.GetRuleGroup'),
  }),
  json: GetRuleGroupRequestSchema,
  response: GetRuleGroupResponseSchema,
})

export const postXAmzTargetAWSWAF20190729GetSampledRequestsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.GetSampledRequests'),
  }),
  json: GetSampledRequestsRequestSchema,
  response: GetSampledRequestsResponseSchema,
})

export const postXAmzTargetAWSWAF20190729GetWebACLHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.GetWebACL'),
  }),
  json: GetWebACLRequestSchema,
  response: GetWebACLResponseSchema,
})

export const postXAmzTargetAWSWAF20190729GetWebACLForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.GetWebACLForResource'),
  }),
  json: GetWebACLForResourceRequestSchema,
  response: GetWebACLForResourceResponseSchema,
})

export const postXAmzTargetAWSWAF20190729ListAPIKeysHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.ListAPIKeys'),
  }),
  json: ListAPIKeysRequestSchema,
  response: ListAPIKeysResponseSchema,
})

export const postXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersionsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSWAF_20190729.ListAvailableManagedRuleGroupVersions'),
    }),
    json: ListAvailableManagedRuleGroupVersionsRequestSchema,
    response: ListAvailableManagedRuleGroupVersionsResponseSchema,
  })

export const postXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.ListAvailableManagedRuleGroups'),
  }),
  json: ListAvailableManagedRuleGroupsRequestSchema,
  response: ListAvailableManagedRuleGroupsResponseSchema,
})

export const postXAmzTargetAWSWAF20190729ListIPSetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.ListIPSets'),
  }),
  json: ListIPSetsRequestSchema,
  response: ListIPSetsResponseSchema,
})

export const postXAmzTargetAWSWAF20190729ListLoggingConfigurationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.ListLoggingConfigurations'),
  }),
  json: ListLoggingConfigurationsRequestSchema,
  response: ListLoggingConfigurationsResponseSchema,
})

export const postXAmzTargetAWSWAF20190729ListManagedRuleSetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.ListManagedRuleSets'),
  }),
  json: ListManagedRuleSetsRequestSchema,
  response: ListManagedRuleSetsResponseSchema,
})

export const postXAmzTargetAWSWAF20190729ListMobileSdkReleasesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.ListMobileSdkReleases'),
  }),
  json: ListMobileSdkReleasesRequestSchema,
  response: ListMobileSdkReleasesResponseSchema,
})

export const postXAmzTargetAWSWAF20190729ListRegexPatternSetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.ListRegexPatternSets'),
  }),
  json: ListRegexPatternSetsRequestSchema,
  response: ListRegexPatternSetsResponseSchema,
})

export const postXAmzTargetAWSWAF20190729ListResourcesForWebACLHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.ListResourcesForWebACL'),
  }),
  json: ListResourcesForWebACLRequestSchema,
  response: ListResourcesForWebACLResponseSchema,
})

export const postXAmzTargetAWSWAF20190729ListRuleGroupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.ListRuleGroups'),
  }),
  json: ListRuleGroupsRequestSchema,
  response: ListRuleGroupsResponseSchema,
})

export const postXAmzTargetAWSWAF20190729ListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetAWSWAF20190729ListWebACLsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.ListWebACLs'),
  }),
  json: ListWebACLsRequestSchema,
  response: ListWebACLsResponseSchema,
})

export const postXAmzTargetAWSWAF20190729PutLoggingConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.PutLoggingConfiguration'),
  }),
  json: PutLoggingConfigurationRequestSchema,
  response: PutLoggingConfigurationResponseSchema,
})

export const postXAmzTargetAWSWAF20190729PutManagedRuleSetVersionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.PutManagedRuleSetVersions'),
  }),
  json: PutManagedRuleSetVersionsRequestSchema,
  response: PutManagedRuleSetVersionsResponseSchema,
})

export const postXAmzTargetAWSWAF20190729PutPermissionPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.PutPermissionPolicy'),
  }),
  json: PutPermissionPolicyRequestSchema,
  response: PutPermissionPolicyResponseSchema,
})

export const postXAmzTargetAWSWAF20190729TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAWSWAF20190729UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAWSWAF20190729UpdateIPSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.UpdateIPSet'),
  }),
  json: UpdateIPSetRequestSchema,
  response: UpdateIPSetResponseSchema,
})

export const postXAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDateHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate'),
    }),
    json: UpdateManagedRuleSetVersionExpiryDateRequestSchema,
    response: UpdateManagedRuleSetVersionExpiryDateResponseSchema,
  })

export const postXAmzTargetAWSWAF20190729UpdateRegexPatternSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.UpdateRegexPatternSet'),
  }),
  json: UpdateRegexPatternSetRequestSchema,
  response: UpdateRegexPatternSetResponseSchema,
})

export const postXAmzTargetAWSWAF20190729UpdateRuleGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.UpdateRuleGroup'),
  }),
  json: UpdateRuleGroupRequestSchema,
  response: UpdateRuleGroupResponseSchema,
})

export const postXAmzTargetAWSWAF20190729UpdateWebACLHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSWAF_20190729.UpdateWebACL'),
  }),
  json: UpdateWebACLRequestSchema,
  response: UpdateWebACLResponseSchema,
})
