import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RoleArnSchema, TagSchema, TemplateBodySchema, TemplateNameSchema } from '../components'

export const cacertificateHandler = new Hono()
  .get(
    '/cacertificate/:caCertificateId',
    sValidator(
      'param',
      type({
        caCertificateId: type('string')
          .and(/(0x)?[a-fA-F0-9]+/)
          .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cacertificate/:caCertificateId',
    sValidator(
      'param',
      type({
        caCertificateId: type('string')
          .and(/(0x)?[a-fA-F0-9]+/)
          .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'newStatus?': "'ACTIVE' | 'INACTIVE'",
        'newAutoRegistrationStatus?': "'ENABLE' | 'DISABLE'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'registrationConfig?': type({
          'templateBody?': type(TemplateBodySchema).and(
            type('unknown').describe('The template body.'),
          ),
          'roleArn?': type(RoleArnSchema).and(type('unknown').describe('The ARN of the role.')),
          'templateName?': type(TemplateNameSchema).and(
            type('unknown').describe('The name of the provisioning template.'),
          ),
        }).describe('The registration configuration.'),
        'removeAutoRegistration?': type('boolean').describe('If true, removes auto registration.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cacertificate/:caCertificateId',
    sValidator(
      'param',
      type({
        caCertificateId: type('string')
          .and(/(0x)?[a-fA-F0-9]+/)
          .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cacertificate',
    sValidator(
      'query',
      type({
        'setAsActive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'allowAutoRegistration?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        caCertificate: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          )
          .describe('The PEM of a certificate.'),
        'verificationCertificate?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          )
          .describe('The PEM of a certificate.'),
        'registrationConfig?': type({
          'templateBody?': type(TemplateBodySchema).and(
            type('unknown').describe('The template body.'),
          ),
          'roleArn?': type(RoleArnSchema).and(type('unknown').describe('The ARN of the role.')),
          'templateName?': type(TemplateNameSchema).and(
            type('unknown').describe('The name of the provisioning template.'),
          ),
        }).describe('The registration configuration.'),
        'tags?': type(TagSchema)
          .array()
          .describe(
            '<p>Metadata which can be used to manage the CA certificate.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          ),
        'certificateMode?': type("'DEFAULT' | 'SNI_ONLY'").describe(
          'Describes the certificate mode in which the Certificate Authority (CA) will be registered. If the <code>verificationCertificate</code> field is not provided, set <code>certificateMode</code> to be <code>SNI_ONLY</code>. If the <code>verificationCertificate</code> field is provided, set <code>certificateMode</code> to be <code>DEFAULT</code>. When <code>certificateMode</code> is not provided, it defaults to <code>DEFAULT</code>. All the device certificates that are registered using this CA will be registered in the same certificate mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode"> certificate mode</a>. ',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
