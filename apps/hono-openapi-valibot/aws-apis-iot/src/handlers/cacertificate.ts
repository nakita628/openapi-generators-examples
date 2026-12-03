import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  RoleArnSchema,
  ResourceAlreadyExistsExceptionSchema,
  TagSchema,
  CertificateValidationExceptionSchema,
  DeleteCACertificateResponseSchema,
  CertificateStateExceptionSchema,
  DescribeCACertificateResponseSchema,
  RegisterCACertificateResponseSchema,
  TemplateBodySchema,
  TemplateNameSchema,
  RegistrationCodeValidationExceptionSchema,
} from '../components'

export const cacertificateHandler = new Hono()
  .get(
    '/cacertificate/:caCertificateId',
    describeRoute({
      operationId: 'DescribeCACertificate',
      description:
        '<p>Describes a registered CA certificate.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeCACertificate</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeCACertificateResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '485': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        caCertificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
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
  .put(
    '/cacertificate/:caCertificateId',
    describeRoute({
      operationId: 'UpdateCACertificate',
      description:
        '<p>Updates a registered CA certificate.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateCACertificate</a> action.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        caCertificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          newStatus: v.picklist(['ACTIVE', 'INACTIVE']),
          newAutoRegistrationStatus: v.picklist(['ENABLE', 'DISABLE']),
        }),
      ),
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
    validator(
      'json',
      v.partial(
        v.object({
          registrationConfig: v.pipe(
            v.partial(
              v.object({
                templateBody: v.intersect([
                  TemplateBodySchema,
                  v.pipe(v.any(), v.description('The template body.')),
                ]),
                roleArn: v.intersect([
                  RoleArnSchema,
                  v.pipe(v.any(), v.description('The ARN of the role.')),
                ]),
                templateName: v.intersect([
                  TemplateNameSchema,
                  v.pipe(v.any(), v.description('The name of the provisioning template.')),
                ]),
              }),
            ),
            v.description('The registration configuration.'),
          ),
          removeAutoRegistration: v.pipe(
            v.boolean(),
            v.description('If true, removes auto registration.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cacertificate/:caCertificateId',
    describeRoute({
      operationId: 'DeleteCACertificate',
      description:
        '<p>Deletes a registered CA certificate.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteCACertificate</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteCACertificateResponseSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'CertificateStateException',
          content: { 'application/json': { schema: resolver(CertificateStateExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '486': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        caCertificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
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
    '/cacertificate',
    describeRoute({
      operationId: 'RegisterCACertificate',
      description:
        '<p>Registers a CA certificate with Amazon Web Services IoT Core. There is no limit to the number of CA certificates you can register in your Amazon Web Services account. You can register up to 10 CA certificates with the same <code>CA subject field</code> per Amazon Web Services account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">RegisterCACertificate</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(RegisterCACertificateResponseSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) },
          },
        },
        '482': {
          description: 'RegistrationCodeValidationException',
          content: {
            'application/json': { schema: resolver(RegistrationCodeValidationExceptionSchema) },
          },
        },
        '483': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '484': {
          description: 'CertificateValidationException',
          content: {
            'application/json': { schema: resolver(CertificateValidationExceptionSchema) },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '487': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '488': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '489': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          setAsActive: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          allowAutoRegistration: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator(
      'json',
      v.object({
        caCertificate: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(65536)),
          v.description('The PEM of a certificate.'),
        ),
        verificationCertificate: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(65536)),
            v.description('The PEM of a certificate.'),
          ),
        ),
        registrationConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                templateBody: v.intersect([
                  TemplateBodySchema,
                  v.pipe(v.any(), v.description('The template body.')),
                ]),
                roleArn: v.intersect([
                  RoleArnSchema,
                  v.pipe(v.any(), v.description('The ARN of the role.')),
                ]),
                templateName: v.intersect([
                  TemplateNameSchema,
                  v.pipe(v.any(), v.description('The name of the provisioning template.')),
                ]),
              }),
            ),
            v.description('The registration configuration.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description(
              '<p>Metadata which can be used to manage the CA certificate.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
            ),
          ),
        ),
        certificateMode: v.optional(
          v.pipe(
            v.picklist(['DEFAULT', 'SNI_ONLY']),
            v.description(
              'Describes the certificate mode in which the Certificate Authority (CA) will be registered. If the <code>verificationCertificate</code> field is not provided, set <code>certificateMode</code> to be <code>SNI_ONLY</code>. If the <code>verificationCertificate</code> field is provided, set <code>certificateMode</code> to be <code>DEFAULT</code>. When <code>certificateMode</code> is not provided, it defaults to <code>DEFAULT</code>. All the device certificates that are registered using this CA will be registered in the same certificate mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode"> certificate mode</a>. ',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
