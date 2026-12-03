import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(UploadServerCertificateResponseSchema)),
            },
          },
        },
        '480': {
          description: 'LimitExceededException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidInputException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'EntityAlreadyExistsException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EntityAlreadyExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'MalformedCertificateException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MalformedCertificateExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'KeyPairMismatchException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(KeyPairMismatchExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ConcurrentModificationException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Path: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 512, {
                expected: 'a string of at most 512 characters',
              }),
            ),
          ),
          ServerCertificateName: Schema.String.check(
            Schema.isPattern(/[\w+=,.@-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          CertificateBody: Schema.String.check(
            Schema.isPattern(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 16384, {
              expected: 'a string of at most 16384 characters',
            }),
          ),
          PrivateKey: Schema.String.check(
            Schema.isPattern(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 16384, {
              expected: 'a string of at most 16384 characters',
            }),
          ),
          CertificateChain: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2097152, {
                expected: 'a string of at most 2097152 characters',
              }),
            ),
          ),
          Tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TagSchema).check(Schema.isMaxLength(50))),
            ),
          ),
          Action: Schema.Literal('UploadServerCertificate'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(UploadServerCertificateResponseSchema)),
            },
          },
        },
        '480': {
          description: 'LimitExceededException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidInputException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'EntityAlreadyExistsException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EntityAlreadyExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'MalformedCertificateException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MalformedCertificateExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'KeyPairMismatchException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(KeyPairMismatchExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ConcurrentModificationException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('UploadServerCertificate'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
