import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddProfilePermissionResponseSchema,
  CertificateArnSchema,
  GetSigningProfileResponseSchema,
  ImageFormatSchema,
  IntegerSchema,
  ListProfilePermissionsResponseSchema,
  ListSigningProfilesResponseSchema,
  PutSigningProfileResponseSchema,
  RemoveProfilePermissionResponseSchema,
  SigningConfigurationOverridesSchema,
  SigningParameterValueSchema,
  SigningProfileStatusSchema,
  TagValueSchema,
  ValidityTypeSchema,
} from '../components'

const t = initTRPC.create()

export const signingProfilesRouter = t.router({
  getSigningProfilesProfileNamePermissions: t.procedure
    .input(
      type({
        profileName: type('string')
          .and(/^[a-zA-Z0-9_]{2,}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'nextToken?': 'string',
      }),
    )
    .output(ListProfilePermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSigningProfilesProfileNamePermissions: t.procedure
    .input(
      type({
        profileName: type('string')
          .and(/^[a-zA-Z0-9_]{2,}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'profileVersion?': type('string')
          .and(/^[a-zA-Z0-9]{10}$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
          .describe('The version of the signing profile.'),
        action: type('string').describe(
          'The AWS Signer action permitted as part of cross-account permissions.',
        ),
        principal: type('string').describe(
          'The AWS principal receiving cross-account permissions. This may be an IAM role or another AWS account ID.',
        ),
        'revisionId?': type('string').describe(
          'A unique identifier for the current profile revision.',
        ),
        statementId: type('string').describe(
          'A unique identifier for the cross-account permission statement.',
        ),
      }),
    )
    .output(AddProfilePermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSigningProfilesProfileName: t.procedure
    .input(
      type({
        profileName: type('string')
          .and(/^[a-zA-Z0-9_]{2,}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'profileOwner?': type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      }),
    )
    .output(GetSigningProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSigningProfilesProfileName: t.procedure
    .input(
      type({
        profileName: type('string')
          .and(/^[a-zA-Z0-9_]{2,}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'signingMaterial?': type({
          'certificateArn?': type(CertificateArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of the certificates that is used to sign your code.',
            ),
          ),
        }).describe('The ACM certificate that is used to sign your code.'),
        'signatureValidityPeriod?': type({
          'value?': type(IntegerSchema).and(
            type('unknown').describe(
              'The numerical value of the time unit for signature validity.',
            ),
          ),
          'type?': type(ValidityTypeSchema).and(
            type('unknown').describe('The time unit for signature validity.'),
          ),
        }).describe('The validity period for a signing job.'),
        platformId: type('string').describe('The ID of the signing platform to be created.'),
        'overrides?': type({
          'signingConfiguration?': type(SigningConfigurationOverridesSchema).and(
            type('unknown').describe(
              'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
            ),
          ),
          'signingImageFormat?': type(ImageFormatSchema).and(
            type('unknown').describe(
              'A signed image is a JSON object. When overriding the default signing platform configuration, a customer can select either of two signing formats, <code>JSONEmbedded</code> or <code>JSONDetached</code>. (A third format value, <code>JSON</code>, is reserved for future use.) With <code>JSONEmbedded</code>, the signing image has the payload embedded in it. With <code>JSONDetached</code>, the payload is not be embedded in the signing image.',
            ),
          ),
        }).describe(
          'Any overrides that are applied to the signing configuration of a code signing platform.',
        ),
        'signingParameters?': type({ '[string]': SigningParameterValueSchema }).describe(
          'Map of key-value pairs for signing. These can include any information that you want to use during signing.',
        ),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'Tags to be associated with the signing profile that is being created.',
        ),
      }),
    )
    .output(PutSigningProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSigningProfilesProfileName: t.procedure
    .input(
      type({
        profileName: type('string')
          .and(/^[a-zA-Z0-9_]{2,}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSigningProfiles: t.procedure
    .input(
      type({
        'includeCanceled?': 'boolean',
        'maxResults?': 'number.integer >= 1 & number.integer <= 25',
        'nextToken?': 'string',
        'platformId?': 'string',
        'statuses?': type(SigningProfileStatusSchema).array(),
      }),
    )
    .output(ListSigningProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSigningProfilesProfileNamePermissionsStatementIdRevisionId: t.procedure
    .input(
      type({
        profileName: type('string')
          .and(/^[a-zA-Z0-9_]{2,}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        revisionId: 'string',
        statementId: 'string',
      }),
    )
    .output(RemoveProfilePermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSigningProfilesProfileNameRevoke: t.procedure
    .input(
      type({
        profileName: type('string')
          .and(/^[a-zA-Z0-9_]{2,}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        profileVersion: type('string')
          .and(/^[a-zA-Z0-9]{10}$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
          .describe('The version of the signing profile to be revoked.'),
        reason: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('The reason for revoking a signing profile.'),
        effectiveTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'A timestamp for when revocation of a Signing Profile should become effective. Signatures generated using the signing profile after this timestamp are not trusted.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
