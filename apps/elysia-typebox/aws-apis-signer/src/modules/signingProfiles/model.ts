import { t, type UnwrapSchema } from 'elysia'
import {
  CertificateArnSchema,
  ImageFormatSchema,
  IntegerSchema,
  SigningConfigurationOverridesSchema,
  SigningParameterValueSchema,
  TagValueSchema,
  ValidityTypeSchema,
} from '../../components/schemas'

export const SigningProfilesModel = {
  ListProfilePermissionsParams: t.Object({
    profileName: t.String({ pattern: '^[a-zA-Z0-9_]{2,}', minLength: 2, maxLength: 64 }),
  }),
  ListProfilePermissionsQuery: t.Object({ nextToken: t.Optional(t.String()) }),
  ListProfilePermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AddProfilePermissionParams: t.Object({
    profileName: t.String({ pattern: '^[a-zA-Z0-9_]{2,}', minLength: 2, maxLength: 64 }),
  }),
  AddProfilePermissionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AddProfilePermissionBody: t.Object({
    profileVersion: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]{10}$',
        minLength: 10,
        maxLength: 10,
        description: 'The version of the signing profile.',
      }),
    ),
    action: t.String({
      description: 'The AWS Signer action permitted as part of cross-account permissions.',
    }),
    principal: t.String({
      description:
        'The AWS principal receiving cross-account permissions. This may be an IAM role or another AWS account ID.',
    }),
    revisionId: t.Optional(
      t.String({ description: 'A unique identifier for the current profile revision.' }),
    ),
    statementId: t.String({
      description: 'A unique identifier for the cross-account permission statement.',
    }),
  }),
  GetSigningProfileParams: t.Object({
    profileName: t.String({ pattern: '^[a-zA-Z0-9_]{2,}', minLength: 2, maxLength: 64 }),
  }),
  GetSigningProfileQuery: t.Object({
    profileOwner: t.Optional(t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 })),
  }),
  GetSigningProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutSigningProfileParams: t.Object({
    profileName: t.String({ pattern: '^[a-zA-Z0-9_]{2,}', minLength: 2, maxLength: 64 }),
  }),
  PutSigningProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutSigningProfileBody: t.Object({
    signingMaterial: t.Optional(
      t.Object(
        { certificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])) },
        { description: 'The ACM certificate that is used to sign your code.' },
      ),
    ),
    signatureValidityPeriod: t.Optional(
      t.Object(
        {
          value: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          type: t.Optional(t.Intersect([ValidityTypeSchema, t.Unknown()])),
        },
        { description: 'The validity period for a signing job.' },
      ),
    ),
    platformId: t.String({ description: 'The ID of the signing platform to be created.' }),
    overrides: t.Optional(
      t.Object(
        {
          signingConfiguration: t.Optional(
            t.Intersect([SigningConfigurationOverridesSchema, t.Unknown()]),
          ),
          signingImageFormat: t.Optional(t.Intersect([ImageFormatSchema, t.Unknown()])),
        },
        {
          description:
            'Any overrides that are applied to the signing configuration of a code signing platform.',
        },
      ),
    ),
    signingParameters: t.Optional(
      t.Record(t.String(), SigningParameterValueSchema, {
        description:
          'Map of key-value pairs for signing. These can include any information that you want to use during signing.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 200,
        description: 'Tags to be associated with the signing profile that is being created.',
      }),
    ),
  }),
  CancelSigningProfileParams: t.Object({
    profileName: t.String({ pattern: '^[a-zA-Z0-9_]{2,}', minLength: 2, maxLength: 64 }),
  }),
  CancelSigningProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListSigningProfilesQuery: t.Object({
    includeCanceled: t.Optional(t.Boolean()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 25 })),
    nextToken: t.Optional(t.String()),
    platformId: t.Optional(t.String()),
    statuses: t.Optional(
      t.Array(t.UnionEnum(['Active', 'Canceled', 'Revoked'], { default: undefined })),
    ),
  }),
  ListSigningProfilesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RevokeSigningProfileParams: t.Object({
    profileName: t.String({ pattern: '^[a-zA-Z0-9_]{2,}', minLength: 2, maxLength: 64 }),
  }),
  RevokeSigningProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RevokeSigningProfileBody: t.Object({
    profileVersion: t.String({
      pattern: '^[a-zA-Z0-9]{10}$',
      minLength: 10,
      maxLength: 10,
      description: 'The version of the signing profile to be revoked.',
    }),
    reason: t.String({
      minLength: 1,
      maxLength: 500,
      description: 'The reason for revoking a signing profile.',
    }),
    effectiveTime: t.Date({
      description:
        'A timestamp for when revocation of a Signing Profile should become effective. Signatures generated using the signing profile after this timestamp are not trusted.',
    }),
  }),
} as const

export type SigningProfilesModel = {
  [k in keyof typeof SigningProfilesModel]: UnwrapSchema<(typeof SigningProfilesModel)[k]>
}
