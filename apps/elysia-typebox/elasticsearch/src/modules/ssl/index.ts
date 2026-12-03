import { Elysia } from 'elysia'
import {
  TypesDateTimeSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesUnitMillisSchema,
  SslCertificatesCertificateInformationSchema,
} from '../../components/schemas'
import { SslModel } from './model'

export const ssl = new Elysia()
  .model({
    TypesDateTime: TypesDateTimeSchema,
    TypesEpochTimeUnitMillis: TypesEpochTimeUnitMillisSchema,
    TypesUnitMillis: TypesUnitMillisSchema,
    SslCertificatesCertificateInformation: SslCertificatesCertificateInformationSchema,
  })
  .get('/_ssl/certificates', () => { throw new Error('Not implemented') }, {
    response: { 200: SslModel.sslCertificatesResponse200 },
    detail: {
      tags: ['security'],
      summary: 'Get SSL certificates',
      description:
        'Get information about the X.509 certificates that are used to encrypt communications in the cluster.\nThe API returns a list that includes certificates from all TLS contexts including:\n\n- Settings for transport and HTTP interfaces\n- TLS settings that are used within authentication realms\n- TLS settings for remote monitoring exporters\n\nThe list includes certificates that are used for configuring trust, such as those configured in the `xpack.security.transport.ssl.truststore` and `xpack.security.transport.ssl.certificate_authorities` settings.\nIt also includes certificates that are used for configuring server identity, such as `xpack.security.http.ssl.keystore` and `xpack.security.http.ssl.certificate settings`.\n\nThe list does not include certificates that are sourced from the default SSL context of the Java Runtime Environment (JRE), even if those certificates are in use within Elasticsearch.\n\nNOTE: When a PKCS#11 token is configured as the truststore of the JRE, the API returns all the certificates that are included in the PKCS#11 token irrespective of whether these are used in the Elasticsearch TLS configuration.\n\nIf Elasticsearch is configured to use a keystore or truststore, the API output includes all certificates in that store, even though some of the certificates might not be in active use within the cluster.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'ssl-certificates',
    },
  })
