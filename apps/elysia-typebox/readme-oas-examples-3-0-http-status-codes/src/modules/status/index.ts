import { Elysia, t } from 'elysia'
import { StatusModel } from './model'

export const status = new Elysia()
  .get('/status/200', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Successful responses'],
      summary: 'Returns a "200 OK"',
      description:
        'The request has succeeded. The meaning of the success depends on the HTTP method:\n* `GET`: The resource has been fetched and is transmitted in the message body.\n* `HEAD`: The representation headers are included in the response without any message body.\n* `PUT` or `POST`: The resource describing the result of the action is transmitted in the message body.\n* `TRACE`: The message body contains the request message as received by the server.',
      operationId: 'getStatus200',
    },
  })
  .get('/status/201', () => { throw new Error('Not implemented') }, {
    response: { 201: t.Void() },
    detail: {
      tags: ['Successful responses'],
      summary: 'Returns a "201 Created"',
      description:
        'The request has succeeded and a new resource has been created as a result. This is typically the response sent after `POST` requests, or some `PUT` requests.',
      operationId: 'getStatus201',
    },
  })
  .get('/status/202', () => { throw new Error('Not implemented') }, {
    response: { 202: t.Void() },
    detail: {
      tags: ['Successful responses'],
      summary: 'Returns a "202 Accepted"',
      description:
        'The request has been received but not yet acted upon. It is noncommittal, since there is no way in HTTP to later send an asynchronous response indicating the outcome of the request. It is intended for cases where another process or server handles the request, or for batch processing.',
      operationId: 'getStatus202',
    },
  })
  .get('/status/203', () => { throw new Error('Not implemented') }, {
    response: { 203: t.Void() },
    detail: {
      tags: ['Successful responses'],
      summary: 'Returns a "203 Non-Authoritative Information"',
      description:
        'This response code means the returned meta-information is not exactly the same as is available from the origin server, but is collected from a local or a third-party copy. This is mostly used for mirrors or backups of another resource. Except for that specific case, the "200 OK" response is preferred to this status.',
      operationId: 'getStatus203',
    },
  })
  .get('/status/204', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Successful responses'],
      summary: 'Returns a "204 No Content"',
      description:
        'There is no content to send for this request, but the headers may be useful. The user-agent may update its cached headers for this resource with the new ones.',
      operationId: 'getStatus204',
    },
  })
  .get('/status/205', () => { throw new Error('Not implemented') }, {
    response: { 205: t.Void() },
    detail: {
      tags: ['Successful responses'],
      summary: 'Returns a "205 Reset Content"',
      description: 'Tells the user-agent to reset the document which sent this request.',
      operationId: 'getStatus205',
    },
  })
  .get('/status/206', () => { throw new Error('Not implemented') }, {
    response: { 206: t.Void() },
    detail: {
      tags: ['Successful responses'],
      summary: 'Returns a "206 Partial Content"',
      description:
        'This response code is used when the [Range](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Range) header is sent from the client to request only part of a resource.',
      operationId: 'getStatus206',
    },
  })
  .get('/status/207', () => { throw new Error('Not implemented') }, {
    response: { 207: t.Void() },
    detail: {
      tags: ['Successful responses'],
      summary: 'Returns a "200 Multi-Status"',
      description:
        'Conveys information about multiple resources, for situations where multiple status codes might be appropriate.',
      operationId: 'getStatus207',
    },
  })
  .get('/status/208', () => { throw new Error('Not implemented') }, {
    response: { 208: t.Void() },
    detail: {
      tags: ['Successful responses'],
      summary: 'Returns a "208 Already Reported"',
      description:
        'Used inside a `<dav:propstat>` response element to avoid repeatedly enumerating the internal members of multiple bindings to the same collection.',
      operationId: 'getStatus208',
    },
  })
  .get('/status/218', () => { throw new Error('Not implemented') }, {
    response: { 218: t.Void() },
    detail: {
      tags: ['Successful responses'],
      summary: 'Returns a "218 This is fine"',
      operationId: 'getStatus218',
    },
  })
  .get('/status/226', () => { throw new Error('Not implemented') }, {
    response: { 226: t.Void() },
    detail: {
      tags: ['Successful responses'],
      summary: 'Returns a "226 IM Used"',
      description:
        'The server has fulfilled a GET request for the resource, and the response is a representation of the result of one or more instance-manipulations applied to the current instance.',
      operationId: 'getStatus226',
    },
  })
  .get('/status/300', () => { throw new Error('Not implemented') }, {
    response: { 300: t.Void() },
    detail: {
      tags: ['Redirection messages'],
      summary: 'Returns a "300 Multiple Choice"',
      description:
        'The request has more than one possible response. The user-agent or user should choose one of them. (There is no standardized way of choosing one of the responses, but HTML links to the possibilities are recommended so the user can pick.)',
      operationId: 'getStatus300',
    },
  })
  .get('/status/301', () => { throw new Error('Not implemented') }, {
    response: { 301: t.Void() },
    detail: {
      tags: ['Redirection messages'],
      summary: 'Returns a "301 Moved Permanently"',
      description:
        'The URL of the requested resource has been changed permanently. The new URL is given in the response.',
      operationId: 'getStatus301',
    },
  })
  .get('/status/302', () => { throw new Error('Not implemented') }, {
    response: { 302: t.Void() },
    detail: {
      tags: ['Redirection messages'],
      summary: 'Returns a "302 Found"',
      description:
        'This response code means that the URI of requested resource has been changed temporarily. Further changes in the URI might be made in the future. Therefore, this same URI should be used by the client in future requests.',
      operationId: 'getStatus302',
    },
  })
  .get('/status/303', () => { throw new Error('Not implemented') }, {
    response: { 303: t.Void() },
    detail: {
      tags: ['Redirection messages'],
      summary: 'Returns a "303 See Other"',
      description:
        'The server sent this response to direct the client to get the requested resource at another URI with a GET request.',
      operationId: 'getStatus303',
    },
  })
  .get('/status/304', () => { throw new Error('Not implemented') }, {
    response: { 304: t.Void() },
    detail: {
      tags: ['Redirection messages'],
      summary: 'Returns a "304 Not Modified"',
      description:
        'This is used for caching purposes. It tells the client that the response has not been modified, so the client can continue to use the same cached version of the response.',
      operationId: 'getStatus304',
    },
  })
  .get('/status/305', () => { throw new Error('Not implemented') }, {
    response: { 305: t.Void() },
    detail: {
      tags: ['Redirection messages'],
      summary: 'Returns a "305 Use Proxy"',
      description:
        'Defined in a previous version of the HTTP specification to indicate that a requested response must be accessed by a proxy. It has been deprecated due to security concerns regarding in-band configuration of a proxy.',
      operationId: 'getStatus305',
    },
  })
  .get('/status/306', () => { throw new Error('Not implemented') }, {
    response: { 306: t.Void() },
    detail: {
      tags: ['Redirection messages'],
      summary: 'Returns a "306 Switch Proxy"',
      description:
        'This response code is no longer used; it is just reserved. It was used in a previous version of the HTTP/1.1 specification.',
      operationId: 'getStatus306',
    },
  })
  .get('/status/307', () => { throw new Error('Not implemented') }, {
    response: { 307: t.Void() },
    detail: {
      tags: ['Redirection messages'],
      summary: 'Returns a "307 Temporary Redirect"',
      description:
        'The server sends this response to direct the client to get the requested resource at another URI with same method that was used in the prior request. This has the same semantics as the `302 Found` HTTP response code, with the exception that the user agent must not change the HTTP method used: If a `POST` was used in the first request, a `POST` must be used in the second request.',
      operationId: 'getStatus307',
    },
  })
  .get('/status/308', () => { throw new Error('Not implemented') }, {
    response: { 308: t.Void() },
    detail: {
      tags: ['Redirection messages'],
      summary: 'Returns a "308 Permanent Redirect"',
      description:
        'This means that the resource is now permanently located at another URI, specified by the `Location:` HTTP Response header. This has the same semantics as the `301 Moved Permanently` HTTP response code, with the exception that the user agent must not change the HTTP method used: If a `POST` was used in the first request, a `POST` must be used in the second request.',
      operationId: 'getStatus308',
    },
  })
  .get('/status/400', () => { throw new Error('Not implemented') }, {
    response: { 400: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "400 Bad Request"',
      description: 'The server could not understand the request due to invalid syntax.',
      operationId: 'getStatus400',
    },
  })
  .get('/status/401', () => { throw new Error('Not implemented') }, {
    response: { 401: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "401 Unauthorized"',
      description:
        'Although the HTTP standard specifies "unauthorized", semantically this response means "unauthenticated". That is, the client must authenticate itself to get the requested response.',
      operationId: 'getStatus401',
    },
  })
  .get('/status/402', () => { throw new Error('Not implemented') }, {
    response: { 402: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "402 Payment Required"',
      description:
        'This response code is reserved for future use. The initial aim for creating this code was using it for digital payment systems, however this status code is used very rarely and no standard convention exists.',
      operationId: 'getStatus402',
    },
  })
  .get('/status/403', () => { throw new Error('Not implemented') }, {
    response: { 403: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "403 Forbidden"',
      description:
        "The client does not have access rights to the content; that is, it is unauthorized, so the server is refusing to give the requested resource. Unlike 401, the client's identity is known to the server.",
      operationId: 'getStatus403',
    },
  })
  .get('/status/404', () => { throw new Error('Not implemented') }, {
    response: { 404: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "404 Not Found"',
      description:
        'The server can not find the requested resource. In the browser, this means the URL is not recognized. In an API, this can also mean that the endpoint is valid but the resource itself does not exist. Servers may also send this response instead of 403 to hide the existence of a resource from an unauthorized client. This response code is probably the most famous one due to its frequent occurrence on the web.',
      operationId: 'getStatus404',
    },
  })
  .get('/status/405', () => { throw new Error('Not implemented') }, {
    response: { 405: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "405 Method Not Allowed"',
      description:
        'The request method is known by the server but is not supported by the target resource. For example, an API may forbid DELETE-ing a resource.',
      operationId: 'getStatus405',
    },
  })
  .get('/status/406', () => { throw new Error('Not implemented') }, {
    response: { 406: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "406 Not Acceptable"',
      description:
        "This response is sent when the web server, after performing [server-driven content negotiation](https://developer.mozilla.org/en-US/docs/Web/HTTP/Content_negotiation#server-driven_negotiation), doesn't find any content that conforms to the criteria given by the user agent.",
      operationId: 'getStatus406',
    },
  })
  .get('/status/407', () => { throw new Error('Not implemented') }, {
    response: { 407: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "407 Proxy Authentication Required"',
      description: 'This is similar to 401 but authentication is needed to be done by a proxy.',
      operationId: 'getStatus407',
    },
  })
  .get('/status/408', () => { throw new Error('Not implemented') }, {
    response: { 408: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "408 Request Timeout"',
      description:
        'This response is sent on an idle connection by some servers, even without any previous request by the client. It means that the server would like to shut down this unused connection. This response is used much more since some browsers, like Chrome, Firefox 27+, or IE9, use HTTP pre-connection mechanisms to speed up surfing. Also note that some servers merely shut down the connection without sending this message.',
      operationId: 'getStatus408',
    },
  })
  .get('/status/409', () => { throw new Error('Not implemented') }, {
    response: { 409: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "409 Conflict"',
      description:
        'This response is sent when a request conflicts with the current state of the server.',
      operationId: 'getStatus409',
    },
  })
  .get('/status/410', () => { throw new Error('Not implemented') }, {
    response: { 410: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "410 Gone"',
      description:
        'This response is sent when the requested content has been permanently deleted from server, with no forwarding address. Clients are expected to remove their caches and links to the resource. The HTTP specification intends this status code to be used for "limited-time, promotional services". APIs should not feel compelled to indicate resources that have been deleted with this status code.',
      operationId: 'getStatus410',
    },
  })
  .get('/status/411', () => { throw new Error('Not implemented') }, {
    response: { 411: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "411 Length Required"',
      description:
        'Server rejected the request because the `Content-Length` header field is not defined and the server requires it.',
      operationId: 'getStatus411',
    },
  })
  .get('/status/412', () => { throw new Error('Not implemented') }, {
    response: { 412: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "412 Precondition Failed"',
      description:
        'The client has indicated preconditions in its headers which the server does not meet.',
      operationId: 'getStatus412',
    },
  })
  .get('/status/413', () => { throw new Error('Not implemented') }, {
    response: { 413: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "413 Payload Too Large"',
      description:
        'Request entity is larger than limits defined by server; the server might close the connection or return an `Retry-After` header field.',
      operationId: 'getStatus413',
    },
  })
  .get('/status/414', () => { throw new Error('Not implemented') }, {
    response: { 414: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "414 URI Too Long"',
      description:
        'The URI requested by the client is longer than the server is willing to interpret.',
      operationId: 'getStatus414',
    },
  })
  .get('/status/415', () => { throw new Error('Not implemented') }, {
    response: { 415: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "415 Unsupported Media Type"',
      description:
        'The media format of the requested data is not supported by the server, so the server is rejecting the request.',
      operationId: 'getStatus415',
    },
  })
  .get('/status/416', () => { throw new Error('Not implemented') }, {
    response: { 416: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "416 Range Not Satisfiable"',
      description:
        "The range specified by the `Range` header field in the request can't be fulfilled; it's possible that the range is outside the size of the target URI's data.",
      operationId: 'getStatus416',
    },
  })
  .get('/status/417', () => { throw new Error('Not implemented') }, {
    response: { 417: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "417 Expectation Failed"',
      description:
        "This response code means the expectation indicated by the `Expect` request header field can't be met by the server.",
      operationId: 'getStatus417',
    },
  })
  .get('/status/418', () => { throw new Error('Not implemented') }, {
    response: { 418: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "418 I\'m a teapot"',
      description: 'The server refuses the attempt to brew coffee with a teapot.',
      operationId: 'getStatus418',
    },
  })
  .get('/status/419', () => { throw new Error('Not implemented') }, {
    response: { 419: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "419 Page Expired"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus419',
    },
  })
  .get('/status/420', () => { throw new Error('Not implemented') }, {
    response: { 420: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "420 Enhance Your Calm"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus420',
    },
  })
  .get('/status/421', () => { throw new Error('Not implemented') }, {
    response: { 421: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "421 Misdirected Request"',
      description:
        'The request was directed at a server that is not able to produce a response. This can be sent by a server that is not configured to produce responses for the combination of scheme and authority that are included in the request URI.',
      operationId: 'getStatus421',
    },
  })
  .get('/status/422', () => { throw new Error('Not implemented') }, {
    response: { 422: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "422 Unprocessable Entity"',
      description:
        'The request was well-formed but was unable to be followed due to semantic errors.',
      operationId: 'getStatus422',
    },
  })
  .get('/status/423', () => { throw new Error('Not implemented') }, {
    response: { 423: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "423 Locked"',
      description: 'The resource that is being accessed is locked.',
      operationId: 'getStatus423',
    },
  })
  .get('/status/424', () => { throw new Error('Not implemented') }, {
    response: { 424: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "424 Failed Dependency"',
      description: 'The request failed due to failure of a previous request.',
      operationId: 'getStatus424',
    },
  })
  .get('/status/425', () => { throw new Error('Not implemented') }, {
    response: { 425: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "425 Too Early"',
      description:
        'Indicates that the server is unwilling to risk processing a request that might be replayed.',
      operationId: 'getStatus425',
    },
  })
  .get('/status/426', () => { throw new Error('Not implemented') }, {
    response: { 426: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "426 Upgrade Required"',
      description:
        'The server refuses to perform the request using the current protocol but might be willing to do so after the client upgrades to a different protocol. The server sends an [`Upgrade`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Upgrade) header in a 426 response to indicate the required protocol(s).',
      operationId: 'getStatus426',
    },
  })
  .get('/status/428', () => { throw new Error('Not implemented') }, {
    response: { 428: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "428 Precondition Required"',
      description:
        "The origin server requires the request to be conditional. This response is intended to prevent the 'lost update' problem, where a client GETs a resource's state, modifies it, and PUTs it back to the server, when meanwhile a third party has modified the state on the server, leading to a conflict.",
      operationId: 'getStatus428',
    },
  })
  .get('/status/429', () => { throw new Error('Not implemented') }, {
    response: { 429: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "429 Too Many Requests"',
      description:
        'The user has sent too many requests in a given amount of time ("rate limiting").',
      operationId: 'getStatus429',
    },
  })
  .get('/status/430', () => { throw new Error('Not implemented') }, {
    response: { 430: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: '> ⚠️ Unofficial Status Code\nReturns a "430 Request Header Fields Too Large"',
      description:
        'The server is unwilling to process the request because its header fields are too large. The request may be resubmitted after reducing the size of the request header fields.',
      operationId: 'getStatus430',
    },
  })
  .get('/status/431', () => { throw new Error('Not implemented') }, {
    response: { 431: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "431 Request Header Fields Too Large"',
      description:
        'The server is unwilling to process the request because its header fields are too large. The request may be resubmitted after reducing the size of the request header fields.',
      operationId: 'getStatus431',
    },
  })
  .get('/status/440', () => { throw new Error('Not implemented') }, {
    response: { 440: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "440 Login Time-out"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus440',
    },
  })
  .get('/status/444', () => { throw new Error('Not implemented') }, {
    response: { 444: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "444 No Response"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus444',
    },
  })
  .get('/status/449', () => { throw new Error('Not implemented') }, {
    response: { 449: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "449 Retry With"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus449',
    },
  })
  .get('/status/450', () => { throw new Error('Not implemented') }, {
    response: { 450: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "450 Blocked by Windows Parental Controls"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus450',
    },
  })
  .get('/status/451', () => { throw new Error('Not implemented') }, {
    response: { 451: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "451 Unavailable For Legal Reasons"',
      description:
        'The user-agent requested a resource that cannot legally be provided, such as a web page censored by a government.',
      operationId: 'getStatus451',
    },
  })
  .get('/status/494', () => { throw new Error('Not implemented') }, {
    response: { 494: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "494 Request Header Too Large"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus494',
    },
  })
  .get('/status/495', () => { throw new Error('Not implemented') }, {
    response: { 495: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "495 SSL Certificate Error"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus495',
    },
  })
  .get('/status/496', () => { throw new Error('Not implemented') }, {
    response: { 496: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "496 SSL Certificate Required"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus496',
    },
  })
  .get('/status/497', () => { throw new Error('Not implemented') }, {
    response: { 497: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "497 HTTP Request Sent to HTTPS Port"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus497',
    },
  })
  .get('/status/498', () => { throw new Error('Not implemented') }, {
    response: { 498: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "498 Invalid Token"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus498',
    },
  })
  .get('/status/499', () => { throw new Error('Not implemented') }, {
    response: { 499: t.Void() },
    detail: {
      tags: ['Client error responses'],
      summary: 'Returns a "499 Client Error"',
      description: '"Token Request" on ArcGIS, "Client Closed Request" on nginx',
      operationId: 'getStatus499',
    },
  })
  .get('/status/500', () => { throw new Error('Not implemented') }, {
    response: { 500: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "500 Internal Server Error"',
      description: "The server has encountered a situation it doesn't know how to handle.",
      operationId: 'getStatus500',
    },
  })
  .get('/status/501', () => { throw new Error('Not implemented') }, {
    response: { 501: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "501 Not Implemented"',
      description:
        'The request method is not supported by the server and cannot be handled. The only methods that servers are required to support (and therefore that must not return this code) are `GET` and `HEAD`.',
      operationId: 'getStatus501',
    },
  })
  .get('/status/502', () => { throw new Error('Not implemented') }, {
    response: { 502: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "502 Bad Gateway"',
      description:
        'This error response means that the server, while working as a gateway to get a response needed to handle the request, got an invalid response.',
      operationId: 'getStatus502',
    },
  })
  .get('/status/503', () => { throw new Error('Not implemented') }, {
    response: { 503: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "503 Service Unavailable"',
      description:
        'The server is not ready to handle the request. Common causes are a server that is down for maintenance or that is overloaded. Note that together with this response, a user-friendly page explaining the problem should be sent. This response should be used for temporary conditions and the `Retry-After`: HTTP header should, if possible, contain the estimated time before the recovery of the service. The webmaster must also take care about the caching-related headers that are sent along with this response, as these temporary condition responses should usually not be cached.',
      operationId: 'getStatus503',
    },
  })
  .get('/status/504', () => { throw new Error('Not implemented') }, {
    response: { 504: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "504 Gateway Timeout"',
      description:
        'This error response is given when the server is acting as a gateway and cannot get a response in time.',
      operationId: 'getStatus504',
    },
  })
  .get('/status/505', () => { throw new Error('Not implemented') }, {
    response: { 505: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "505 HTTP Version Not Supported"',
      operationId: 'getStatus505',
    },
  })
  .get('/status/506', () => { throw new Error('Not implemented') }, {
    response: { 506: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "506 Variant Also Negotiates"',
      description:
        'The server has an internal configuration error: the chosen variant resource is configured to engage in transparent content negotiation itself, and is therefore not a proper end point in the negotiation process.',
      operationId: 'getStatus506',
    },
  })
  .get('/status/507', () => { throw new Error('Not implemented') }, {
    response: { 507: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "507 Insufficient Storage"',
      description:
        'The method could not be performed on the resource because the server is unable to store the representation needed to successfully complete the request.',
      operationId: 'getStatus507',
    },
  })
  .get('/status/508', () => { throw new Error('Not implemented') }, {
    response: { 508: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "508 Loop Detected"',
      description: 'The server detected an infinite loop while processing the request.',
      operationId: 'getStatus508',
    },
  })
  .get('/status/509', () => { throw new Error('Not implemented') }, {
    response: { 509: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "508 Bandwidth Limit Exceeded"',
      operationId: 'getStatus509',
    },
  })
  .get('/status/510', () => { throw new Error('Not implemented') }, {
    response: { 510: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "510 Not Extended"',
      description: 'Further extensions to the request are required for the server to fulfill it.',
      operationId: 'getStatus510',
    },
  })
  .get('/status/511', () => { throw new Error('Not implemented') }, {
    response: { 511: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "511 Network Authentication Required"',
      description:
        'The 511 status code indicates that the client needs to authenticate to gain network access.',
      operationId: 'getStatus511',
    },
  })
  .get('/status/520', () => { throw new Error('Not implemented') }, {
    response: { 520: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "520 Web Server Returned an Unknown Error"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus520',
    },
  })
  .get('/status/512', () => { throw new Error('Not implemented') }, {
    response: { 521: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "512 Web Server Is Down"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus512',
    },
  })
  .get('/status/522', () => { throw new Error('Not implemented') }, {
    response: { 522: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "522 Connection Timed Out"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus522',
    },
  })
  .get('/status/523', () => { throw new Error('Not implemented') }, {
    response: { 523: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "523 Origin Is Unreachable"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus523',
    },
  })
  .get('/status/524', () => { throw new Error('Not implemented') }, {
    response: { 524: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "524 A Timeout Occurred"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus524',
    },
  })
  .get('/status/525', () => { throw new Error('Not implemented') }, {
    response: { 525: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "525 SSL Handshake Failed"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus525',
    },
  })
  .get('/status/526', () => { throw new Error('Not implemented') }, {
    response: { 526: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "526 Invalid SSL Certificate"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus526',
    },
  })
  .get('/status/527', () => { throw new Error('Not implemented') }, {
    response: { 527: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "527 Railgun Error"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus527',
    },
  })
  .get('/status/529', () => { throw new Error('Not implemented') }, {
    response: { 529: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "529 Site is Overloaded"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus529',
    },
  })
  .get('/status/530', () => { throw new Error('Not implemented') }, {
    response: { 530: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "530 Site is Frozen"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus530',
    },
  })
  .get('/status/598', () => { throw new Error('Not implemented') }, {
    response: { 598: t.Void() },
    detail: {
      tags: ['Server error responses'],
      summary: 'Returns a "598 Network Read Timeout Error"',
      description: '> ⚠️ Unofficial Status Code',
      operationId: 'getStatus598',
    },
  })
  .get('/status/100', () => { throw new Error('Not implemented') }, {
    response: { 100: t.Void() },
    detail: {
      tags: ['Information responses'],
      summary: 'Returns a "100 Continue"',
      description:
        'This interim response indicates that everything so far is OK and that the client should continue the request, or ignore the response if the request is already finished.',
      operationId: 'getStatus100',
    },
  })
  .get('/status/101', () => { throw new Error('Not implemented') }, {
    response: { 101: t.Void() },
    detail: {
      tags: ['Information responses'],
      summary: 'Returns a "101 Switching Protocols"',
      description:
        'This code is sent in response to an [`Upgrade`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Upgrade) request header from the client, and indicates the protocol the server is switching to.',
      operationId: 'getStatus101',
    },
  })
  .get('/status/102', () => { throw new Error('Not implemented') }, {
    response: { 102: t.Void() },
    detail: {
      tags: ['Information responses'],
      summary: 'Returns a "102 Processing"',
      description:
        'This code indicates that the server has received and is processing the request, but no response is available yet.',
      operationId: 'getStatus102',
    },
  })
  .get('/status/103', () => { throw new Error('Not implemented') }, {
    response: { 103: t.Void() },
    detail: {
      tags: ['Information responses'],
      summary: 'Returns a "103 Early Hints"',
      description:
        'This status code is primarily intended to be used with the [`Link`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Link) header, letting the user agent start [preloading](https://developer.mozilla.org/en-US/docs/Web/HTML/Link_types/preload) resources while the server prepares a response.',
      operationId: 'getStatus103',
    },
  })
