import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        ProviderType: Type.Optional(Type.Array(ProviderTypeSchema, { minItems: 1, maxItems: 3 })),
        State: Type.Optional(
          Type.Array(RepositoryAssociationStateSchema, { minItems: 1, maxItems: 5 }),
        ),
        Name: Type.Optional(Type.Array(NameSchema, { minItems: 1, maxItems: 3 })),
        Owner: Type.Optional(Type.Array(OwnerSchema, { minItems: 1, maxItems: 3 })),
        MaxResults: Type.Optional(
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
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        NextToken: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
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
  .post(
    '/associations',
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
        Repository: Type.Object(
          {
            CodeCommit: Type.Optional(
              Type.Intersect([
                CodeCommitRepositorySchema,
                Type.Any({
                  description: 'Information about an Amazon Web Services CodeCommit repository.',
                }),
              ]),
            ),
            Bitbucket: Type.Optional(
              Type.Intersect([
                ThirdPartySourceRepositorySchema,
                Type.Any({ description: ' Information about a Bitbucket repository. ' }),
              ]),
            ),
            GitHubEnterpriseServer: Type.Optional(
              Type.Intersect([
                ThirdPartySourceRepositorySchema,
                Type.Any({
                  description: 'Information about a GitHub Enterprise Server repository.',
                }),
              ]),
            ),
            S3Bucket: Type.Optional(S3RepositorySchema),
          },
          {
            description:
              'Information about an associated Amazon Web Services CodeCommit repository or an associated repository that is managed by Amazon Web Services CodeStar Connections (for example, Bitbucket). This <code>Repository</code> object is not used if your source code is in an associated GitHub repository.',
          },
        ),
        ClientRequestToken: Type.Optional(
          Type.String({
            pattern: '^[\\w-]+$',
            minLength: 1,
            maxLength: 64,
            description:
              'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate repository associations if there are failures and retries.',
          }),
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description:
              '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
          }),
        ),
        KMSKeyDetails: Type.Optional(
          Type.Object(
            {
              KMSKeyId: Type.Optional(
                Type.Intersect([
                  KMSKeyIdSchema,
                  Type.Any({
                    description:
                      'The ID of the Amazon Web Services KMS key that is associated with a repository association.',
                  }),
                ]),
              ),
              EncryptionOption: Type.Optional(
                Type.Intersect([
                  EncryptionOptionSchema,
                  Type.Any({
                    description:
                      'The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).',
                  }),
                ]),
              ),
            },
            {
              description:
                '<p>An object that contains:</p> <ul> <li> <p>The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with a repository association.</p> </li> </ul>',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/associations/:AssociationArn',
    tbValidator(
      'param',
      Type.Object({
        AssociationArn: Type.String({
          pattern:
            '^arn:aws[^:\\s]*:codeguru-reviewer:[^:\\s]+:[\\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 1,
          maxLength: 1600,
        }),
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
    '/associations/:AssociationArn',
    tbValidator(
      'param',
      Type.Object({
        AssociationArn: Type.String({
          pattern:
            '^arn:aws[^:\\s]*:codeguru-reviewer:[^:\\s]+:[\\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 1,
          maxLength: 1600,
        }),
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
