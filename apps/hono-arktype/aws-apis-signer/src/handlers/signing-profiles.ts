import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        profileName: type('string')
          .and(/^[a-zA-Z0-9_]{2,}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator('query', type({ 'nextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signing-profiles/:profileName/permissions',
    sValidator(
      'param',
      type({
        profileName: type('string')
          .and(/^[a-zA-Z0-9_]{2,}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/signing-profiles/:profileName',
    sValidator(
      'param',
      type({
        profileName: type('string')
          .and(/^[a-zA-Z0-9_]{2,}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'profileOwner?': type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signing-profiles/:profileName',
    sValidator(
      'param',
      type({
        profileName: type('string')
          .and(/^[a-zA-Z0-9_]{2,}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/signing-profiles/:profileName',
    sValidator(
      'param',
      type({
        profileName: type('string')
          .and(/^[a-zA-Z0-9_]{2,}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/signing-profiles',
    sValidator(
      'query',
      type({
        'includeCanceled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 25'),
        'nextToken?': 'string',
        'platformId?': 'string',
        'statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SigningProfileStatusSchema).array(),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/signing-profiles/:profileName/permissions/:statementId#revisionId',
    sValidator(
      'param',
      type({
        profileName: type('string')
          .and(/^[a-zA-Z0-9_]{2,}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        statementId: 'string',
      }),
    ),
    sValidator('query', type({ revisionId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signing-profiles/:profileName/revoke',
    sValidator(
      'param',
      type({
        profileName: type('string')
          .and(/^[a-zA-Z0-9_]{2,}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
