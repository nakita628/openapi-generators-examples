import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeleteCACertificateResponseSchema,
  DescribeCACertificateResponseSchema,
  RegisterCACertificateResponseSchema,
  RoleArnSchema,
  TagSchema,
  TemplateBodySchema,
  TemplateNameSchema,
} from '../components'

const t = initTRPC.create()

export const cacertificateRouter = t.router({
  getCacertificateCaCertificateId: t.procedure
    .input(
      type({
        caCertificateId: type('string')
          .and(/(0x)?[a-fA-F0-9]+/)
          .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
      }),
    )
    .output(DescribeCACertificateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCacertificateCaCertificateId: t.procedure
    .input(
      type({
        caCertificateId: type('string')
          .and(/(0x)?[a-fA-F0-9]+/)
          .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
        'newStatus?': "'ACTIVE' | 'INACTIVE'",
        'newAutoRegistrationStatus?': "'ENABLE' | 'DISABLE'",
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCacertificateCaCertificateId: t.procedure
    .input(
      type({
        caCertificateId: type('string')
          .and(/(0x)?[a-fA-F0-9]+/)
          .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
      }),
    )
    .output(DeleteCACertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCacertificate: t.procedure
    .input(
      type({
        'setAsActive?': 'boolean',
        'allowAutoRegistration?': 'boolean',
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
    )
    .output(RegisterCACertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
