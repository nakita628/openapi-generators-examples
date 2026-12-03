import { Elysia, t } from 'elysia'
import { CertificateSchema, CertificateArnSchema, DefaultSchema } from '../../components/schemas'
import { ActionAddlistenercertificatesModel } from './model'

export const actionAddlistenercertificates = new Elysia()
  .model({
    Certificate: CertificateSchema,
    CertificateArn: CertificateArnSchema,
    Default: DefaultSchema,
  })
  .get('/#Action=AddListenerCertificates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddlistenercertificatesModel.GET_AddListenerCertificatesQuery,
    headers: ActionAddlistenercertificatesModel.GET_AddListenerCertificatesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds the specified SSL server certificate to the certificate list for the specified HTTPS or TLS listener.</p> <p>If the certificate in already in the certificate list, the call is successful but the certificate is not added again.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html">HTTPS listeners</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html">TLS listeners</a> in the <i>Network Load Balancers Guide</i>.</p>',
      operationId: 'GET_AddListenerCertificates',
    },
  })
  .post('/#Action=AddListenerCertificates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddlistenercertificatesModel.POST_AddListenerCertificatesQuery,
    headers: ActionAddlistenercertificatesModel.POST_AddListenerCertificatesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds the specified SSL server certificate to the certificate list for the specified HTTPS or TLS listener.</p> <p>If the certificate in already in the certificate list, the call is successful but the certificate is not added again.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html">HTTPS listeners</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html">TLS listeners</a> in the <i>Network Load Balancers Guide</i>.</p>',
      operationId: 'POST_AddListenerCertificates',
    },
  })
