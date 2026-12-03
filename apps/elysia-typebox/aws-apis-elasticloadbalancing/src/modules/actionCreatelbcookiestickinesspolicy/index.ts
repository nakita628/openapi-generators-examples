import { Elysia, t } from 'elysia'
import { ActionCreatelbcookiestickinesspolicyModel } from './model'

export const actionCreatelbcookiestickinesspolicy = new Elysia()
  .get('/#Action=CreateLBCookieStickinessPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatelbcookiestickinesspolicyModel.GET_CreateLBCookieStickinessPolicyQuery,
    headers: ActionCreatelbcookiestickinesspolicyModel.GET_CreateLBCookieStickinessPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Generates a stickiness policy with sticky session lifetimes controlled by the lifetime of the browser (user-agent) or a specified expiration period. This policy can be associated only with HTTP/HTTPS listeners.</p> <p>When a load balancer implements this policy, the load balancer uses a special cookie to track the instance for each request. When the load balancer receives a request, it first checks to see if this cookie is present in the request. If so, the load balancer sends the request to the application server specified in the cookie. If not, the load balancer sends the request to a server that is chosen based on the existing load-balancing algorithm.</p> <p>A cookie is inserted into the response for binding subsequent requests from the same user to that server. The validity of the cookie is based on the cookie expiration time, which is specified in the policy configuration.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-sticky-sessions.html#enable-sticky-sessions-duration">Duration-Based Session Stickiness</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'GET_CreateLBCookieStickinessPolicy',
    },
  })
  .post('/#Action=CreateLBCookieStickinessPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatelbcookiestickinesspolicyModel.POST_CreateLBCookieStickinessPolicyQuery,
    headers: ActionCreatelbcookiestickinesspolicyModel.POST_CreateLBCookieStickinessPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Generates a stickiness policy with sticky session lifetimes controlled by the lifetime of the browser (user-agent) or a specified expiration period. This policy can be associated only with HTTP/HTTPS listeners.</p> <p>When a load balancer implements this policy, the load balancer uses a special cookie to track the instance for each request. When the load balancer receives a request, it first checks to see if this cookie is present in the request. If so, the load balancer sends the request to the application server specified in the cookie. If not, the load balancer sends the request to a server that is chosen based on the existing load-balancing algorithm.</p> <p>A cookie is inserted into the response for binding subsequent requests from the same user to that server. The validity of the cookie is based on the cookie expiration time, which is specified in the policy configuration.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-sticky-sessions.html#enable-sticky-sessions-duration">Duration-Based Session Stickiness</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'POST_CreateLBCookieStickinessPolicy',
    },
  })
