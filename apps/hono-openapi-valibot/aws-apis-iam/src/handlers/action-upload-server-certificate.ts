import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'text/xml': { schema: resolver(UploadServerCertificateResponseSchema) } },
        },
        '480': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'InvalidInputException',
          content: { 'text/xml': { schema: resolver(InvalidInputExceptionSchema) } },
        },
        '482': {
          description: 'EntityAlreadyExistsException',
          content: { 'text/xml': { schema: resolver(EntityAlreadyExistsExceptionSchema) } },
        },
        '483': {
          description: 'MalformedCertificateException',
          content: { 'text/xml': { schema: resolver(MalformedCertificateExceptionSchema) } },
        },
        '484': {
          description: 'KeyPairMismatchException',
          content: { 'text/xml': { schema: resolver(KeyPairMismatchExceptionSchema) } },
        },
        '485': {
          description: 'ConcurrentModificationException',
          content: { 'text/xml': { schema: resolver(ConcurrentModificationExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'text/xml': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Path: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/),
            v.minCodePoints(1),
            v.maxCodePoints(512),
          ),
        ),
        ServerCertificateName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        CertificateBody: v.pipe(
          v.string(),
          v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
          v.minCodePoints(1),
          v.maxCodePoints(16384),
        ),
        PrivateKey: v.pipe(
          v.string(),
          v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
          v.minCodePoints(1),
          v.maxCodePoints(16384),
        ),
        CertificateChain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2097152),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
            v.maxLength(50),
          ),
        ),
        Action: v.literal('UploadServerCertificate'),
        Version: v.literal('2010-05-08'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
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
          content: { 'text/xml': { schema: resolver(UploadServerCertificateResponseSchema) } },
        },
        '480': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'InvalidInputException',
          content: { 'text/xml': { schema: resolver(InvalidInputExceptionSchema) } },
        },
        '482': {
          description: 'EntityAlreadyExistsException',
          content: { 'text/xml': { schema: resolver(EntityAlreadyExistsExceptionSchema) } },
        },
        '483': {
          description: 'MalformedCertificateException',
          content: { 'text/xml': { schema: resolver(MalformedCertificateExceptionSchema) } },
        },
        '484': {
          description: 'KeyPairMismatchException',
          content: { 'text/xml': { schema: resolver(KeyPairMismatchExceptionSchema) } },
        },
        '485': {
          description: 'ConcurrentModificationException',
          content: { 'text/xml': { schema: resolver(ConcurrentModificationExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'text/xml': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('UploadServerCertificate'), Version: v.literal('2010-05-08') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
