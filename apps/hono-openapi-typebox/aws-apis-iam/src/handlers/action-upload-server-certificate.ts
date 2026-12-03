import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceFailureExceptionSchema,
  EntityAlreadyExistsExceptionSchema,
  ConcurrentModificationExceptionSchema,
  TagSchema,
  UploadServerCertificateResponseSchema,
  MalformedCertificateExceptionSchema,
  KeyPairMismatchExceptionSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const actionUploadServerCertificateHandler = new Hono()
  .get(
    '/#Action=UploadServerCertificate',
    describeRoute({
      operationId: 'GET_UploadServerCertificate',
      description:
        '<p>Uploads a server certificate entity for the Amazon Web Services account. The server certificate entity includes a public key certificate, a private key, and an optional certificate chain, which should all be PEM-encoded.</p> <p>We recommend that you use <a href="https://docs.aws.amazon.com/acm/">Certificate Manager</a> to provision, manage, and deploy your server certificates. With ACM you can request a certificate, deploy it to Amazon Web Services resources, and let ACM handle certificate renewals for you. Certificates provided by ACM are free. For more information about using ACM, see the <a href="https://docs.aws.amazon.com/acm/latest/userguide/">Certificate Manager User Guide</a>.</p> <p>For more information about working with server certificates, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Working with server certificates</a> in the <i>IAM User Guide</i>. This topic includes a list of Amazon Web Services services that can use the server certificates that you manage with IAM.</p> <p>For information about the number of server certificates you can upload, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p> <note> <p>Because the body of the public key certificate, private key, and the certificate chain can be large, you should use POST rather than GET when calling <code>UploadServerCertificate</code>. For information about setting up signatures and authorization through the API, see <a href="https://docs.aws.amazon.com/general/latest/gr/signing_aws_api_requests.html">Signing Amazon Web Services API requests</a> in the <i>Amazon Web Services General Reference</i>. For general information about using the Query API with IAM, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/programming.html">Calling the API by making HTTP query requests</a> in the <i>IAM User Guide</i>.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UploadServerCertificateResponseSchema)),
            },
          },
        },
        '480': {
          description: 'LimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidInputException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
          },
        },
        '482': {
          description: 'EntityAlreadyExistsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EntityAlreadyExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'MalformedCertificateException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(MalformedCertificateExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'KeyPairMismatchException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KeyPairMismatchExceptionSchema)) },
          },
        },
        '485': {
          description: 'ConcurrentModificationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Path: Type.Optional(
            Type.String({
              pattern: '(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)',
              minLength: 1,
              maxLength: 512,
            }),
          ),
          ServerCertificateName: Type.String({
            pattern: '[\\w+=,.@-]+',
            minLength: 1,
            maxLength: 128,
          }),
          CertificateBody: Type.String({
            pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
            minLength: 1,
            maxLength: 16384,
          }),
          PrivateKey: Type.String({
            pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
            minLength: 1,
            maxLength: 16384,
          }),
          CertificateChain: Type.Optional(
            Type.String({
              pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
              minLength: 1,
              maxLength: 2097152,
            }),
          ),
          Tags: Type.Optional(Type.Array(TagSchema, { maxItems: 50 })),
          Action: Type.Literal('UploadServerCertificate'),
          Version: Type.Literal('2010-05-08'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=UploadServerCertificate',
    describeRoute({
      operationId: 'POST_UploadServerCertificate',
      description:
        '<p>Uploads a server certificate entity for the Amazon Web Services account. The server certificate entity includes a public key certificate, a private key, and an optional certificate chain, which should all be PEM-encoded.</p> <p>We recommend that you use <a href="https://docs.aws.amazon.com/acm/">Certificate Manager</a> to provision, manage, and deploy your server certificates. With ACM you can request a certificate, deploy it to Amazon Web Services resources, and let ACM handle certificate renewals for you. Certificates provided by ACM are free. For more information about using ACM, see the <a href="https://docs.aws.amazon.com/acm/latest/userguide/">Certificate Manager User Guide</a>.</p> <p>For more information about working with server certificates, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Working with server certificates</a> in the <i>IAM User Guide</i>. This topic includes a list of Amazon Web Services services that can use the server certificates that you manage with IAM.</p> <p>For information about the number of server certificates you can upload, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p> <note> <p>Because the body of the public key certificate, private key, and the certificate chain can be large, you should use POST rather than GET when calling <code>UploadServerCertificate</code>. For information about setting up signatures and authorization through the API, see <a href="https://docs.aws.amazon.com/general/latest/gr/signing_aws_api_requests.html">Signing Amazon Web Services API requests</a> in the <i>Amazon Web Services General Reference</i>. For general information about using the Query API with IAM, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/programming.html">Calling the API by making HTTP query requests</a> in the <i>IAM User Guide</i>.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UploadServerCertificateResponseSchema)),
            },
          },
        },
        '480': {
          description: 'LimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidInputException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
          },
        },
        '482': {
          description: 'EntityAlreadyExistsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EntityAlreadyExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'MalformedCertificateException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(MalformedCertificateExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'KeyPairMismatchException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KeyPairMismatchExceptionSchema)) },
          },
        },
        '485': {
          description: 'ConcurrentModificationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('UploadServerCertificate'),
          Version: Type.Literal('2010-05-08'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
