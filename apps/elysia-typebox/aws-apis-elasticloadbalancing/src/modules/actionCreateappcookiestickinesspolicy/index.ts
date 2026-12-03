import { Elysia, t } from 'elysia'
import { ActionCreateappcookiestickinesspolicyModel } from './model'

export const actionCreateappcookiestickinesspolicy = new Elysia()
  .get('/#Action=CreateAppCookieStickinessPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateappcookiestickinesspolicyModel.GET_CreateAppCookieStickinessPolicyQuery,
    headers: ActionCreateappcookiestickinesspolicyModel.GET_CreateAppCookieStickinessPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Generates a stickiness policy with sticky session lifetimes that follow that of an application-generated cookie. This policy can be associated only with HTTP/HTTPS listeners.</p> <p>This policy is similar to the policy created by <a>CreateLBCookieStickinessPolicy</a>, except that the lifetime of the special Elastic Load Balancing cookie, <code>AWSELB</code>, follows the lifetime of the application-generated cookie specified in the policy configuration. The load balancer only inserts a new stickiness cookie when the application response includes a new application cookie.</p> <p>If the application cookie is explicitly removed or expires, the session stops being sticky until a new application cookie is issued.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-sticky-sessions.html#enable-sticky-sessions-application">Application-Controlled Session Stickiness</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'GET_CreateAppCookieStickinessPolicy',
    },
  })
  .post('/#Action=CreateAppCookieStickinessPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateappcookiestickinesspolicyModel.POST_CreateAppCookieStickinessPolicyQuery,
    headers: ActionCreateappcookiestickinesspolicyModel.POST_CreateAppCookieStickinessPolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Generates a stickiness policy with sticky session lifetimes that follow that of an application-generated cookie. This policy can be associated only with HTTP/HTTPS listeners.</p> <p>This policy is similar to the policy created by <a>CreateLBCookieStickinessPolicy</a>, except that the lifetime of the special Elastic Load Balancing cookie, <code>AWSELB</code>, follows the lifetime of the application-generated cookie specified in the policy configuration. The load balancer only inserts a new stickiness cookie when the application response includes a new application cookie.</p> <p>If the application cookie is explicitly removed or expires, the session stops being sticky until a new application cookie is issued.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-sticky-sessions.html#enable-sticky-sessions-application">Application-Controlled Session Stickiness</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'POST_CreateAppCookieStickinessPolicy',
    },
  })
