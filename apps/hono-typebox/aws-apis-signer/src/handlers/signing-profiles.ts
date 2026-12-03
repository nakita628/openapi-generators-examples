import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        profileName: Type.String({ pattern: '^[a-zA-Z0-9_]{2,}', minLength: 2, maxLength: 64 }),
      }),
    ),
    tbValidator('query', Type.Object({ nextToken: Type.Optional(Type.String()) })),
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
    '/signing-profiles/:profileName/permissions',
    tbValidator(
      'param',
      Type.Object({
        profileName: Type.String({ pattern: '^[a-zA-Z0-9_]{2,}', minLength: 2, maxLength: 64 }),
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
        profileVersion: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9]{10}$',
            minLength: 10,
            maxLength: 10,
            description: 'The version of the signing profile.',
          }),
        ),
        action: Type.String({
          description: 'The AWS Signer action permitted as part of cross-account permissions.',
        }),
        principal: Type.String({
          description:
            'The AWS principal receiving cross-account permissions. This may be an IAM role or another AWS account ID.',
        }),
        revisionId: Type.Optional(
          Type.String({ description: 'A unique identifier for the current profile revision.' }),
        ),
        statementId: Type.String({
          description: 'A unique identifier for the cross-account permission statement.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/signing-profiles/:profileName',
    tbValidator(
      'param',
      Type.Object({
        profileName: Type.String({ pattern: '^[a-zA-Z0-9_]{2,}', minLength: 2, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        profileOwner: Type.Optional(
          Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signing-profiles/:profileName',
    tbValidator(
      'param',
      Type.Object({
        profileName: Type.String({ pattern: '^[a-zA-Z0-9_]{2,}', minLength: 2, maxLength: 64 }),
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
        signingMaterial: Type.Optional(
          Type.Object(
            {
              certificateArn: Type.Optional(
                Type.Intersect([
                  CertificateArnSchema,
                  Type.Any({
                    description:
                      'The Amazon Resource Name (ARN) of the certificates that is used to sign your code.',
                  }),
                ]),
              ),
            },
            { description: 'The ACM certificate that is used to sign your code.' },
          ),
        ),
        signatureValidityPeriod: Type.Optional(
          Type.Object(
            {
              value: Type.Optional(
                Type.Intersect([
                  IntegerSchema,
                  Type.Any({
                    description: 'The numerical value of the time unit for signature validity.',
                  }),
                ]),
              ),
              type: Type.Optional(
                Type.Intersect([
                  ValidityTypeSchema,
                  Type.Any({ description: 'The time unit for signature validity.' }),
                ]),
              ),
            },
            { description: 'The validity period for a signing job.' },
          ),
        ),
        platformId: Type.String({ description: 'The ID of the signing platform to be created.' }),
        overrides: Type.Optional(
          Type.Object(
            {
              signingConfiguration: Type.Optional(
                Type.Intersect([
                  SigningConfigurationOverridesSchema,
                  Type.Any({
                    description:
                      'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
                  }),
                ]),
              ),
              signingImageFormat: Type.Optional(
                Type.Intersect([
                  ImageFormatSchema,
                  Type.Any({
                    description:
                      'A signed image is a JSON object. When overriding the default signing platform configuration, a customer can select either of two signing formats, <code>JSONEmbedded</code> or <code>JSONDetached</code>. (A third format value, <code>JSON</code>, is reserved for future use.) With <code>JSONEmbedded</code>, the signing image has the payload embedded in it. With <code>JSONDetached</code>, the payload is not be embedded in the signing image.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Any overrides that are applied to the signing configuration of a code signing platform.',
            },
          ),
        ),
        signingParameters: Type.Optional(
          Type.Record(Type.String(), SigningParameterValueSchema, {
            description:
              'Map of key-value pairs for signing. These can include any information that you want to use during signing.',
          }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 200,
            description: 'Tags to be associated with the signing profile that is being created.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/signing-profiles/:profileName',
    tbValidator(
      'param',
      Type.Object({
        profileName: Type.String({ pattern: '^[a-zA-Z0-9_]{2,}', minLength: 2, maxLength: 64 }),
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
  .get(
    '/signing-profiles',
    tbValidator(
      'query',
      Type.Object({
        includeCanceled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 25,
              () => 'must be <= 25',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        platformId: Type.Optional(Type.String()),
        statuses: Type.Optional(Type.Array(SigningProfileStatusSchema)),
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
  .delete(
    '/signing-profiles/:profileName/permissions/:statementId#revisionId',
    tbValidator(
      'param',
      Type.Object({
        profileName: Type.String({ pattern: '^[a-zA-Z0-9_]{2,}', minLength: 2, maxLength: 64 }),
        statementId: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ revisionId: Type.String() })),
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
    '/signing-profiles/:profileName/revoke',
    tbValidator(
      'param',
      Type.Object({
        profileName: Type.String({ pattern: '^[a-zA-Z0-9_]{2,}', minLength: 2, maxLength: 64 }),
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
        profileVersion: Type.String({
          pattern: '^[a-zA-Z0-9]{10}$',
          minLength: 10,
          maxLength: 10,
          description: 'The version of the signing profile to be revoked.',
        }),
        reason: Type.String({
          minLength: 1,
          maxLength: 500,
          description: 'The reason for revoking a signing profile.',
        }),
        effectiveTime: Type.String({
          format: 'date-time',
          description:
            'A timestamp for when revocation of a Signing Profile should become effective. Signatures generated using the signing profile after this timestamp are not trusted.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
