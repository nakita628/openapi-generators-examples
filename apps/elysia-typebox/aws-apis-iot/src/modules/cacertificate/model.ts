import { t, type UnwrapSchema } from 'elysia'
import {
  RoleArnSchema,
  TagSchema,
  TemplateBodySchema,
  TemplateNameSchema,
} from '../../components/schemas'

export const CacertificateModel = {
  DescribeCACertificateParams: t.Object({
    caCertificateId: t.String({ pattern: '(0x)?[a-fA-F0-9]+', minLength: 64, maxLength: 64 }),
  }),
  DescribeCACertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateCACertificateParams: t.Object({
    caCertificateId: t.String({ pattern: '(0x)?[a-fA-F0-9]+', minLength: 64, maxLength: 64 }),
  }),
  UpdateCACertificateQuery: t.Object({
    newStatus: t.Optional(t.UnionEnum(['ACTIVE', 'INACTIVE'], { default: undefined })),
    newAutoRegistrationStatus: t.Optional(
      t.UnionEnum(['ENABLE', 'DISABLE'], { default: undefined }),
    ),
  }),
  UpdateCACertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateCACertificateBody: t.Object({
    registrationConfig: t.Optional(
      t.Object(
        {
          templateBody: t.Optional(t.Intersect([TemplateBodySchema, t.Unknown()])),
          roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
          templateName: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
        },
        { description: 'The registration configuration.' },
      ),
    ),
    removeAutoRegistration: t.Optional(
      t.Boolean({ description: 'If true, removes auto registration.' }),
    ),
  }),
  DeleteCACertificateParams: t.Object({
    caCertificateId: t.String({ pattern: '(0x)?[a-fA-F0-9]+', minLength: 64, maxLength: 64 }),
  }),
  DeleteCACertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterCACertificateQuery: t.Object({
    setAsActive: t.Optional(t.Boolean()),
    allowAutoRegistration: t.Optional(t.Boolean()),
  }),
  RegisterCACertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterCACertificateBody: t.Object({
    caCertificate: t.String({
      pattern: '[\\s\\S]*',
      minLength: 1,
      maxLength: 65536,
      description: 'The PEM of a certificate.',
    }),
    verificationCertificate: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 1,
        maxLength: 65536,
        description: 'The PEM of a certificate.',
      }),
    ),
    registrationConfig: t.Optional(
      t.Object(
        {
          templateBody: t.Optional(t.Intersect([TemplateBodySchema, t.Unknown()])),
          roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
          templateName: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
        },
        { description: 'The registration configuration.' },
      ),
    ),
    tags: t.Optional(
      t.Array(TagSchema, {
        description:
          '<p>Metadata which can be used to manage the CA certificate.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
      }),
    ),
    certificateMode: t.Optional(
      t.UnionEnum(['DEFAULT', 'SNI_ONLY'], {
        description:
          'Describes the certificate mode in which the Certificate Authority (CA) will be registered. If the <code>verificationCertificate</code> field is not provided, set <code>certificateMode</code> to be <code>SNI_ONLY</code>. If the <code>verificationCertificate</code> field is provided, set <code>certificateMode</code> to be <code>DEFAULT</code>. When <code>certificateMode</code> is not provided, it defaults to <code>DEFAULT</code>. All the device certificates that are registered using this CA will be registered in the same certificate mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode"> certificate mode</a>. ',
        default: undefined,
      }),
    ),
  }),
} as const

export type CacertificateModel = {
  [k in keyof typeof CacertificateModel]: UnwrapSchema<(typeof CacertificateModel)[k]>
}
