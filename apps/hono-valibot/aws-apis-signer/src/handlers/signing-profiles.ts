import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        profileName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]{2,}/),
          v.minCodePoints(2),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ nextToken: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signing-profiles/:profileName/permissions',
    sValidator(
      'param',
      v.object({
        profileName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]{2,}/),
          v.minCodePoints(2),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        profileVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{10}$/), v.codePoints(10)),
            v.description('The version of the signing profile.'),
          ),
        ),
        action: v.pipe(
          v.string(),
          v.description('The AWS Signer action permitted as part of cross-account permissions.'),
        ),
        principal: v.pipe(
          v.string(),
          v.description(
            'The AWS principal receiving cross-account permissions. This may be an IAM role or another AWS account ID.',
          ),
        ),
        revisionId: v.optional(
          v.pipe(
            v.string(),
            v.description('A unique identifier for the current profile revision.'),
          ),
        ),
        statementId: v.pipe(
          v.string(),
          v.description('A unique identifier for the cross-account permission statement.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/signing-profiles/:profileName',
    sValidator(
      'param',
      v.object({
        profileName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]{2,}/),
          v.minCodePoints(2),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ profileOwner: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signing-profiles/:profileName',
    sValidator(
      'param',
      v.object({
        profileName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]{2,}/),
          v.minCodePoints(2),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        signingMaterial: v.optional(
          v.pipe(
            v.partial(
              v.object({
                certificateArn: v.intersect([
                  CertificateArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of the certificates that is used to sign your code.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The ACM certificate that is used to sign your code.'),
          ),
        ),
        signatureValidityPeriod: v.optional(
          v.pipe(
            v.partial(
              v.object({
                value: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description('The numerical value of the time unit for signature validity.'),
                  ),
                ]),
                type: v.intersect([
                  ValidityTypeSchema,
                  v.pipe(v.any(), v.description('The time unit for signature validity.')),
                ]),
              }),
            ),
            v.description('The validity period for a signing job.'),
          ),
        ),
        platformId: v.pipe(
          v.string(),
          v.description('The ID of the signing platform to be created.'),
        ),
        overrides: v.optional(
          v.pipe(
            v.partial(
              v.object({
                signingConfiguration: v.intersect([
                  SigningConfigurationOverridesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
                    ),
                  ),
                ]),
                signingImageFormat: v.intersect([
                  ImageFormatSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A signed image is a JSON object. When overriding the default signing platform configuration, a customer can select either of two signing formats, <code>JSONEmbedded</code> or <code>JSONDetached</code>. (A third format value, <code>JSON</code>, is reserved for future use.) With <code>JSONEmbedded</code>, the signing image has the payload embedded in it. With <code>JSONDetached</code>, the payload is not be embedded in the signing image.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Any overrides that are applied to the signing configuration of a code signing platform.',
            ),
          ),
        ),
        signingParameters: v.optional(
          v.pipe(
            v.record(v.string(), SigningParameterValueSchema),
            v.description(
              'Map of key-value pairs for signing. These can include any information that you want to use during signing.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('Tags to be associated with the signing profile that is being created.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/signing-profiles/:profileName',
    sValidator(
      'param',
      v.object({
        profileName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]{2,}/),
          v.minCodePoints(2),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/signing-profiles',
    sValidator(
      'query',
      v.partial(
        v.object({
          includeCanceled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(25),
          ),
          nextToken: v.string(),
          platformId: v.string(),
          statuses: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SigningProfileStatusSchema),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/signing-profiles/:profileName/permissions/:statementId#revisionId',
    sValidator(
      'param',
      v.object({
        profileName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]{2,}/),
          v.minCodePoints(2),
          v.maxCodePoints(64),
        ),
        statementId: v.string(),
      }),
    ),
    sValidator('query', v.object({ revisionId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signing-profiles/:profileName/revoke',
    sValidator(
      'param',
      v.object({
        profileName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]{2,}/),
          v.minCodePoints(2),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        profileVersion: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{10}$/), v.codePoints(10)),
          v.description('The version of the signing profile to be revoked.'),
        ),
        reason: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description('The reason for revoking a signing profile.'),
        ),
        effectiveTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'A timestamp for when revocation of a Signing Profile should become effective. Signatures generated using the signing profile after this timestamp are not trusted.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
