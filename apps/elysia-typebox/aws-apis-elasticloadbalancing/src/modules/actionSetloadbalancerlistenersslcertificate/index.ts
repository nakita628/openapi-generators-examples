import { Elysia, t } from 'elysia'
import { ActionSetloadbalancerlistenersslcertificateModel } from './model'

export const actionSetloadbalancerlistenersslcertificate = new Elysia()
  .get('/#Action=SetLoadBalancerListenerSSLCertificate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionSetloadbalancerlistenersslcertificateModel.GET_SetLoadBalancerListenerSSLCertificateQuery,
    headers:
      ActionSetloadbalancerlistenersslcertificateModel.GET_SetLoadBalancerListenerSSLCertificateHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Sets the certificate that terminates the specified listener\'s SSL connections. The specified certificate replaces any prior certificate that was used on the same load balancer and port.</p> <p>For more information about updating your SSL certificate, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-update-ssl-cert.html">Replace the SSL Certificate for Your Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'GET_SetLoadBalancerListenerSSLCertificate',
    },
  })
  .post('/#Action=SetLoadBalancerListenerSSLCertificate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionSetloadbalancerlistenersslcertificateModel.POST_SetLoadBalancerListenerSSLCertificateQuery,
    headers:
      ActionSetloadbalancerlistenersslcertificateModel.POST_SetLoadBalancerListenerSSLCertificateHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Sets the certificate that terminates the specified listener\'s SSL connections. The specified certificate replaces any prior certificate that was used on the same load balancer and port.</p> <p>For more information about updating your SSL certificate, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-update-ssl-cert.html">Replace the SSL Certificate for Your Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'POST_SetLoadBalancerListenerSSLCertificate',
    },
  })
