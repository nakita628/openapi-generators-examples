import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RoleArnSchema, TagSchema, TemplateBodySchema, TemplateNameSchema } from '../components'

export const cacertificateHandler = new Hono()
  .get(
    '/cacertificate/:caCertificateId',
    sValidator(
      'param',
      z.object({
        caCertificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cacertificate/:caCertificateId',
    sValidator(
      'param',
      z.object({
        caCertificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
      }),
    ),
    sValidator(
      'query',
      z.object({
        newStatus: z.enum(['ACTIVE', 'INACTIVE']).exactOptional(),
        newAutoRegistrationStatus: z.enum(['ENABLE', 'DISABLE']).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        registrationConfig: z
          .object({
            templateBody: z
              .intersection(TemplateBodySchema, z.any().meta({ description: 'The template body.' }))
              .exactOptional(),
            roleArn: z
              .intersection(RoleArnSchema, z.any().meta({ description: 'The ARN of the role.' }))
              .exactOptional(),
            templateName: z
              .intersection(
                TemplateNameSchema,
                z.any().meta({ description: 'The name of the provisioning template.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The registration configuration.' })
          .exactOptional(),
        removeAutoRegistration: z
          .boolean()
          .meta({ description: 'If true, removes auto registration.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cacertificate/:caCertificateId',
    sValidator(
      'param',
      z.object({
        caCertificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cacertificate',
    sValidator(
      'query',
      z.object({
        setAsActive: z.stringbool().exactOptional(),
        allowAutoRegistration: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        caCertificate: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(65536)
          .meta({ description: 'The PEM of a certificate.' }),
        verificationCertificate: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(65536)
          .meta({ description: 'The PEM of a certificate.' })
          .exactOptional(),
        registrationConfig: z
          .object({
            templateBody: z
              .intersection(TemplateBodySchema, z.any().meta({ description: 'The template body.' }))
              .exactOptional(),
            roleArn: z
              .intersection(RoleArnSchema, z.any().meta({ description: 'The ARN of the role.' }))
              .exactOptional(),
            templateName: z
              .intersection(
                TemplateNameSchema,
                z.any().meta({ description: 'The name of the provisioning template.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The registration configuration.' })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({
            description:
              '<p>Metadata which can be used to manage the CA certificate.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          })
          .exactOptional(),
        certificateMode: z
          .enum(['DEFAULT', 'SNI_ONLY'])
          .meta({
            description:
              'Describes the certificate mode in which the Certificate Authority (CA) will be registered. If the <code>verificationCertificate</code> field is not provided, set <code>certificateMode</code> to be <code>SNI_ONLY</code>. If the <code>verificationCertificate</code> field is provided, set <code>certificateMode</code> to be <code>DEFAULT</code>. When <code>certificateMode</code> is not provided, it defaults to <code>DEFAULT</code>. All the device certificates that are registered using this CA will be registered in the same certificate mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode"> certificate mode</a>. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
