import { Elysia } from 'elysia'
import {
  CertificateArnSchema,
  CertificateIdSchema,
  CertificatePemSchema,
  CreateKeysAndCertificateResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  KeyPairSchema,
  PrivateKeySchema,
  PublicKeySchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { KeysAndCertificateModel } from './model'

export const keysAndCertificate = new Elysia()
  .model({
    CertificateArn: CertificateArnSchema,
    CertificateId: CertificateIdSchema,
    CertificatePem: CertificatePemSchema,
    CreateKeysAndCertificateResponse: CreateKeysAndCertificateResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    KeyPair: KeyPairSchema,
    PrivateKey: PrivateKeySchema,
    PublicKey: PublicKeySchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/keys-and-certificate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: KeysAndCertificateModel.CreateKeysAndCertificateQuery,
    headers: KeysAndCertificateModel.CreateKeysAndCertificateHeaders,
    response: {
      200: 'CreateKeysAndCertificateResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'ServiceUnavailableException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a 2048-bit RSA key pair and issues an X.509 certificate using the issued public key. You can also call <code>CreateKeysAndCertificate</code> over MQTT from a device, for more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-wo-cert.html#provision-mqtt-api">Provisioning MQTT API</a>.</p> <p> <b>Note</b> This is the only time IoT issues the private key for this certificate, so it is important to keep it in a secure location.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateKeysAndCertificate</a> action.</p>',
      operationId: 'CreateKeysAndCertificate',
    },
  })
