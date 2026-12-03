import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CodeCommitRepositorySchema,
  ThirdPartySourceRepositorySchema,
  S3RepositorySchema,
  TagValueSchema,
  KMSKeyIdSchema,
  EncryptionOptionSchema,
  ProviderTypeSchema,
  NameSchema,
  RepositoryAssociationStateSchema,
  OwnerSchema,
} from '../components'

export const associationsHandler = new Hono()
  .get(
    '/associations',
    sValidator(
      'query',
      v.partial(
        v.object({
          ProviderType: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ProviderTypeSchema),
            v.minLength(1),
            v.maxLength(3),
          ),
          State: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(RepositoryAssociationStateSchema),
            v.minLength(1),
            v.maxLength(5),
          ),
          Name: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NameSchema),
            v.minLength(1),
            v.maxLength(3),
          ),
          Owner: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(OwnerSchema),
            v.minLength(1),
            v.maxLength(3),
          ),
          MaxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          NextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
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
  .post(
    '/associations',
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
        Repository: v.pipe(
          v.partial(
            v.object({
              CodeCommit: v.intersect([
                CodeCommitRepositorySchema,
                v.pipe(
                  v.any(),
                  v.description('Information about an Amazon Web Services CodeCommit repository.'),
                ),
              ]),
              Bitbucket: v.intersect([
                ThirdPartySourceRepositorySchema,
                v.pipe(v.any(), v.description(' Information about a Bitbucket repository. ')),
              ]),
              GitHubEnterpriseServer: v.intersect([
                ThirdPartySourceRepositorySchema,
                v.pipe(
                  v.any(),
                  v.description('Information about a GitHub Enterprise Server repository.'),
                ),
              ]),
              S3Bucket: S3RepositorySchema,
            }),
          ),
          v.description(
            'Information about an associated Amazon Web Services CodeCommit repository or an associated repository that is managed by Amazon Web Services CodeStar Connections (for example, Bitbucket). This <code>Repository</code> object is not used if your source code is in an associated GitHub repository.',
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate repository associations if there are failures and retries.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
            ),
          ),
        ),
        KMSKeyDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                KMSKeyId: v.intersect([
                  KMSKeyIdSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ID of the Amazon Web Services KMS key that is associated with a repository association.',
                    ),
                  ),
                ]),
                EncryptionOption: v.intersect([
                  EncryptionOptionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>An object that contains:</p> <ul> <li> <p>The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with a repository association.</p> </li> </ul>',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/associations/:AssociationArn',
    sValidator(
      'param',
      v.object({
        AssociationArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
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
  .delete(
    '/associations/:AssociationArn',
    sValidator(
      'param',
      v.object({
        AssociationArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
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
