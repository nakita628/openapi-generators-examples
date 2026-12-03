import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SigningProfileVersionArnsSchema, CodeSigningPolicySchema } from '../components'

export const _20200422Handler = new Hono()
  .get(
    '/2020-04-22/code-signing-configs/',
    sValidator(
      'query',
      z.object({
        Marker: z.string().exactOptional(),
        MaxItems: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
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
  .post(
    '/2020-04-22/code-signing-configs/',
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
        Description: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: 'Descriptive name for this code signing configuration.' })
          .exactOptional(),
        AllowedPublishers: z
          .object({
            SigningProfileVersionArns: z
              .intersection(
                SigningProfileVersionArnsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) for each of the signing profiles. A signing profile defines a trusted user who can sign a code package. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'List of signing profiles that can sign a code package. ' }),
        CodeSigningPolicies: z
          .object({
            UntrustedArtifactOnDeployment: z
              .intersection(
                CodeSigningPolicySchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Code signing configuration policy for deployment validation failure. If you set the policy to <code>Enforce</code>, Lambda blocks the deployment request if signature validation checks fail. If you set the policy to <code>Warn</code>, Lambda allows the deployment and creates a CloudWatch log. </p> <p>Default value: <code>Warn</code> </p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Code signing configuration <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html#config-codesigning-policies">policies</a> specify the validation failure action for signature mismatch or expiry.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-04-22/code-signing-configs/:CodeSigningConfigArn',
    sValidator(
      'param',
      z.object({
        CodeSigningConfigArn: z
          .string()
          .regex(
            /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
          )
          .max(200),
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
    '/2020-04-22/code-signing-configs/:CodeSigningConfigArn',
    sValidator(
      'param',
      z.object({
        CodeSigningConfigArn: z
          .string()
          .regex(
            /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
          )
          .max(200),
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
        Description: z
          .string()
          .min(0)
          .max(256)
          .meta({ description: 'Descriptive name for this code signing configuration.' })
          .exactOptional(),
        AllowedPublishers: z
          .object({
            SigningProfileVersionArns: z
              .intersection(
                SigningProfileVersionArnsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) for each of the signing profiles. A signing profile defines a trusted user who can sign a code package. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'List of signing profiles that can sign a code package. ' })
          .exactOptional(),
        CodeSigningPolicies: z
          .object({
            UntrustedArtifactOnDeployment: z
              .intersection(
                CodeSigningPolicySchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Code signing configuration policy for deployment validation failure. If you set the policy to <code>Enforce</code>, Lambda blocks the deployment request if signature validation checks fail. If you set the policy to <code>Warn</code>, Lambda allows the deployment and creates a CloudWatch log. </p> <p>Default value: <code>Warn</code> </p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Code signing configuration <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html#config-codesigning-policies">policies</a> specify the validation failure action for signature mismatch or expiry.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2020-04-22/code-signing-configs/:CodeSigningConfigArn',
    sValidator(
      'param',
      z.object({
        CodeSigningConfigArn: z
          .string()
          .regex(
            /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
          )
          .max(200),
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
    '/2020-04-22/code-signing-configs/:CodeSigningConfigArn/functions',
    sValidator(
      'param',
      z.object({
        CodeSigningConfigArn: z
          .string()
          .regex(
            /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
          )
          .max(200),
      }),
    ),
    sValidator(
      'query',
      z.object({
        Marker: z.string().exactOptional(),
        MaxItems: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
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
