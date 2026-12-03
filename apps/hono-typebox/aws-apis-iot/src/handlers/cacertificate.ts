import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { RoleArnSchema, TagSchema, TemplateBodySchema, TemplateNameSchema } from '../components'

export const cacertificateHandler = new Hono()
  .get(
    '/cacertificate/:caCertificateId',
    tbValidator(
      'param',
      Type.Object({
        caCertificateId: Type.String({
          pattern: '(0x)?[a-fA-F0-9]+',
          minLength: 64,
          maxLength: 64,
        }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cacertificate/:caCertificateId',
    tbValidator(
      'param',
      Type.Object({
        caCertificateId: Type.String({
          pattern: '(0x)?[a-fA-F0-9]+',
          minLength: 64,
          maxLength: 64,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        newStatus: Type.Optional(Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE')])),
        newAutoRegistrationStatus: Type.Optional(
          Type.Union([Type.Literal('ENABLE'), Type.Literal('DISABLE')]),
        ),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        registrationConfig: Type.Optional(
          Type.Object(
            {
              templateBody: Type.Optional(
                Type.Intersect([
                  TemplateBodySchema,
                  Type.Any({ description: 'The template body.' }),
                ]),
              ),
              roleArn: Type.Optional(
                Type.Intersect([RoleArnSchema, Type.Any({ description: 'The ARN of the role.' })]),
              ),
              templateName: Type.Optional(
                Type.Intersect([
                  TemplateNameSchema,
                  Type.Any({ description: 'The name of the provisioning template.' }),
                ]),
              ),
            },
            { description: 'The registration configuration.' },
          ),
        ),
        removeAutoRegistration: Type.Optional(
          Type.Boolean({ description: 'If true, removes auto registration.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cacertificate/:caCertificateId',
    tbValidator(
      'param',
      Type.Object({
        caCertificateId: Type.String({
          pattern: '(0x)?[a-fA-F0-9]+',
          minLength: 64,
          maxLength: 64,
        }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cacertificate',
    tbValidator(
      'query',
      Type.Object({
        setAsActive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        allowAutoRegistration: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        caCertificate: Type.String({
          pattern: '[\\s\\S]*',
          minLength: 1,
          maxLength: 65536,
          description: 'The PEM of a certificate.',
        }),
        verificationCertificate: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 1,
            maxLength: 65536,
            description: 'The PEM of a certificate.',
          }),
        ),
        registrationConfig: Type.Optional(
          Type.Object(
            {
              templateBody: Type.Optional(
                Type.Intersect([
                  TemplateBodySchema,
                  Type.Any({ description: 'The template body.' }),
                ]),
              ),
              roleArn: Type.Optional(
                Type.Intersect([RoleArnSchema, Type.Any({ description: 'The ARN of the role.' })]),
              ),
              templateName: Type.Optional(
                Type.Intersect([
                  TemplateNameSchema,
                  Type.Any({ description: 'The name of the provisioning template.' }),
                ]),
              ),
            },
            { description: 'The registration configuration.' },
          ),
        ),
        tags: Type.Optional(
          Type.Array(TagSchema, {
            description:
              '<p>Metadata which can be used to manage the CA certificate.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          }),
        ),
        certificateMode: Type.Optional(
          Type.Union([Type.Literal('DEFAULT'), Type.Literal('SNI_ONLY')], {
            description:
              'Describes the certificate mode in which the Certificate Authority (CA) will be registered. If the <code>verificationCertificate</code> field is not provided, set <code>certificateMode</code> to be <code>SNI_ONLY</code>. If the <code>verificationCertificate</code> field is provided, set <code>certificateMode</code> to be <code>DEFAULT</code>. When <code>certificateMode</code> is not provided, it defaults to <code>DEFAULT</code>. All the device certificates that are registered using this CA will be registered in the same certificate mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode"> certificate mode</a>. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
