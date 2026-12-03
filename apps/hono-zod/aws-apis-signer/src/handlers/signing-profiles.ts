import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  SigningProfileStatusSchema,
  CertificateArnSchema,
  IntegerSchema,
  ValidityTypeSchema,
  SigningConfigurationOverridesSchema,
  ImageFormatSchema,
  SigningParameterValueSchema,
  TagValueSchema,
} from '../components'

export const signingProfilesHandler = new Hono()
  .get(
    '/signing-profiles/:profileName/permissions',
    sValidator(
      'param',
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
      }),
    ),
    sValidator('query', z.object({ nextToken: z.string().exactOptional() })),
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
    '/signing-profiles/:profileName/permissions',
    sValidator(
      'param',
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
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
        profileVersion: z
          .string()
          .regex(/^[a-zA-Z0-9]{10}$/)
          .length(10)
          .meta({ description: 'The version of the signing profile.' })
          .exactOptional(),
        action: z
          .string()
          .meta({
            description: 'The AWS Signer action permitted as part of cross-account permissions.',
          }),
        principal: z
          .string()
          .meta({
            description:
              'The AWS principal receiving cross-account permissions. This may be an IAM role or another AWS account ID.',
          }),
        revisionId: z
          .string()
          .meta({ description: 'A unique identifier for the current profile revision.' })
          .exactOptional(),
        statementId: z
          .string()
          .meta({ description: 'A unique identifier for the cross-account permission statement.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/signing-profiles/:profileName',
    sValidator(
      'param',
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
      }),
    ),
    sValidator(
      'query',
      z.object({
        profileOwner: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12)
          .exactOptional(),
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
    '/signing-profiles/:profileName',
    sValidator(
      'param',
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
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
        signingMaterial: z
          .object({
            certificateArn: z
              .intersection(
                CertificateArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the certificates that is used to sign your code.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The ACM certificate that is used to sign your code.' })
          .exactOptional(),
        signatureValidityPeriod: z
          .object({
            value: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description: 'The numerical value of the time unit for signature validity.',
                  }),
              )
              .exactOptional(),
            type: z
              .intersection(
                ValidityTypeSchema,
                z.any().meta({ description: 'The time unit for signature validity.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The validity period for a signing job.' })
          .exactOptional(),
        platformId: z
          .string()
          .meta({ description: 'The ID of the signing platform to be created.' }),
        overrides: z
          .object({
            signingConfiguration: z
              .intersection(
                SigningConfigurationOverridesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
                  }),
              )
              .exactOptional(),
            signingImageFormat: z
              .intersection(
                ImageFormatSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A signed image is a JSON object. When overriding the default signing platform configuration, a customer can select either of two signing formats, <code>JSONEmbedded</code> or <code>JSONDetached</code>. (A third format value, <code>JSON</code>, is reserved for future use.) With <code>JSONEmbedded</code>, the signing image has the payload embedded in it. With <code>JSONDetached</code>, the payload is not be embedded in the signing image.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Any overrides that are applied to the signing configuration of a code signing platform.',
          })
          .exactOptional(),
        signingParameters: z
          .record(z.string(), SigningParameterValueSchema)
          .meta({
            description:
              'Map of key-value pairs for signing. These can include any information that you want to use during signing.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description: 'Tags to be associated with the signing profile that is being created.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/signing-profiles/:profileName',
    sValidator(
      'param',
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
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
  .get(
    '/signing-profiles',
    sValidator(
      'query',
      z.object({
        includeCanceled: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        platformId: z.string().exactOptional(),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SigningProfileStatusSchema),
          )
          .exactOptional(),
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
  .delete(
    '/signing-profiles/:profileName/permissions/:statementId#revisionId',
    sValidator(
      'param',
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
        statementId: z.string(),
      }),
    ),
    sValidator('query', z.object({ revisionId: z.string() })),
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
    '/signing-profiles/:profileName/revoke',
    sValidator(
      'param',
      z.object({
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64),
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
        profileVersion: z
          .string()
          .regex(/^[a-zA-Z0-9]{10}$/)
          .length(10)
          .meta({ description: 'The version of the signing profile to be revoked.' }),
        reason: z
          .string()
          .min(1)
          .max(500)
          .meta({ description: 'The reason for revoking a signing profile.' }),
        effectiveTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'A timestamp for when revocation of a Signing Profile should become effective. Signatures generated using the signing profile after this timestamp are not trusted.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
