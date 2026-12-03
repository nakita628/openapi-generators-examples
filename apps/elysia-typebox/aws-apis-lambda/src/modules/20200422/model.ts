import { t, type UnwrapSchema } from 'elysia'
import { CodeSigningPolicySchema, SigningProfileVersionArnsSchema } from '../../components/schemas'

export const _20200422Model = {
  ListCodeSigningConfigsQuery: t.Object({
    Marker: t.Optional(t.String()),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 10000 })),
  }),
  ListCodeSigningConfigsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateCodeSigningConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateCodeSigningConfigBody: t.Object({
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 256,
        description: 'Descriptive name for this code signing configuration.',
      }),
    ),
    AllowedPublishers: t.Object(
      {
        SigningProfileVersionArns: t.Optional(
          t.Intersect([SigningProfileVersionArnsSchema, t.Unknown()]),
        ),
      },
      { description: 'List of signing profiles that can sign a code package. ' },
    ),
    CodeSigningPolicies: t.Optional(
      t.Object(
        {
          UntrustedArtifactOnDeployment: t.Optional(
            t.Intersect([CodeSigningPolicySchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Code signing configuration <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html#config-codesigning-policies">policies</a> specify the validation failure action for signature mismatch or expiry.',
        },
      ),
    ),
  }),
  GetCodeSigningConfigParams: t.Object({
    CodeSigningConfigArn: t.String({
      pattern:
        'arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}',
      maxLength: 200,
    }),
  }),
  GetCodeSigningConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateCodeSigningConfigParams: t.Object({
    CodeSigningConfigArn: t.String({
      pattern:
        'arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}',
      maxLength: 200,
    }),
  }),
  UpdateCodeSigningConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateCodeSigningConfigBody: t.Object({
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 256,
        description: 'Descriptive name for this code signing configuration.',
      }),
    ),
    AllowedPublishers: t.Optional(
      t.Object(
        {
          SigningProfileVersionArns: t.Optional(
            t.Intersect([SigningProfileVersionArnsSchema, t.Unknown()]),
          ),
        },
        { description: 'List of signing profiles that can sign a code package. ' },
      ),
    ),
    CodeSigningPolicies: t.Optional(
      t.Object(
        {
          UntrustedArtifactOnDeployment: t.Optional(
            t.Intersect([CodeSigningPolicySchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Code signing configuration <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html#config-codesigning-policies">policies</a> specify the validation failure action for signature mismatch or expiry.',
        },
      ),
    ),
  }),
  DeleteCodeSigningConfigParams: t.Object({
    CodeSigningConfigArn: t.String({
      pattern:
        'arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}',
      maxLength: 200,
    }),
  }),
  DeleteCodeSigningConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListFunctionsByCodeSigningConfigParams: t.Object({
    CodeSigningConfigArn: t.String({
      pattern:
        'arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}',
      maxLength: 200,
    }),
  }),
  ListFunctionsByCodeSigningConfigQuery: t.Object({
    Marker: t.Optional(t.String()),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 10000 })),
  }),
  ListFunctionsByCodeSigningConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type _20200422Model = {
  [k in keyof typeof _20200422Model]: UnwrapSchema<(typeof _20200422Model)[k]>
}
