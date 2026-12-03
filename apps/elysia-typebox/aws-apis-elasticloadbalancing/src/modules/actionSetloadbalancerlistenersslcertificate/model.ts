import { t, type UnwrapSchema } from 'elysia'

export const ActionSetloadbalancerlistenersslcertificateModel = {
  GET_SetLoadBalancerListenerSSLCertificateQuery: t.Object({
    LoadBalancerName: t.String(),
    LoadBalancerPort: t.Integer({ maximum: 9007199254740991 }),
    SSLCertificateId: t.String(),
    Action: t.Literal('SetLoadBalancerListenerSSLCertificate'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_SetLoadBalancerListenerSSLCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetLoadBalancerListenerSSLCertificateQuery: t.Object({
    Action: t.Literal('SetLoadBalancerListenerSSLCertificate'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_SetLoadBalancerListenerSSLCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetloadbalancerlistenersslcertificateModel = {
  [k in keyof typeof ActionSetloadbalancerlistenersslcertificateModel]: UnwrapSchema<
    (typeof ActionSetloadbalancerlistenersslcertificateModel)[k]
  >
}
