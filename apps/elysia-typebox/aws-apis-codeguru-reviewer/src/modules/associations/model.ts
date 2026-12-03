import { t, type UnwrapSchema } from 'elysia'
import {
  CodeCommitRepositorySchema,
  EncryptionOptionSchema,
  KMSKeyIdSchema,
  S3RepositorySchema,
  TagValueSchema,
  ThirdPartySourceRepositorySchema,
} from '../../components/schemas'

export const AssociationsModel = {
  ListRepositoryAssociationsQuery: t.Object({
    ProviderType: t.Optional(
      t.Array(
        t.UnionEnum(['CodeCommit', 'GitHub', 'Bitbucket', 'GitHubEnterpriseServer', 'S3Bucket'], {
          default: undefined,
        }),
        { minItems: 1, maxItems: 3 },
      ),
    ),
    State: t.Optional(
      t.Array(
        t.UnionEnum(['Associated', 'Associating', 'Failed', 'Disassociating', 'Disassociated'], {
          default: undefined,
        }),
        { minItems: 1, maxItems: 5 },
      ),
    ),
    Name: t.Optional(
      t.Array(t.String({ pattern: '^\\S[\\w.-]*$', minLength: 1, maxLength: 100 }), {
        minItems: 1,
        maxItems: 3,
      }),
    ),
    Owner: t.Optional(
      t.Array(t.String({ pattern: '^\\S(.*\\S)?$', minLength: 1, maxLength: 100 }), {
        minItems: 1,
        maxItems: 3,
      }),
    ),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
  }),
  ListRepositoryAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateRepositoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateRepositoryBody: t.Object({
    Repository: t.Object(
      {
        CodeCommit: t.Optional(t.Intersect([CodeCommitRepositorySchema, t.Unknown()])),
        Bitbucket: t.Optional(t.Intersect([ThirdPartySourceRepositorySchema, t.Unknown()])),
        GitHubEnterpriseServer: t.Optional(
          t.Intersect([ThirdPartySourceRepositorySchema, t.Unknown()]),
        ),
        S3Bucket: t.Optional(S3RepositorySchema),
      },
      {
        description:
          'Information about an associated Amazon Web Services CodeCommit repository or an associated repository that is managed by Amazon Web Services CodeStar Connections (for example, Bitbucket). This <code>Repository</code> object is not used if your source code is in an associated GitHub repository.',
      },
    ),
    ClientRequestToken: t.Optional(
      t.String({
        pattern: '^[\\w-]+$',
        minLength: 1,
        maxLength: 64,
        description:
          'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate repository associations if there are failures and retries.',
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
      }),
    ),
    KMSKeyDetails: t.Optional(
      t.Object(
        {
          KMSKeyId: t.Optional(t.Intersect([KMSKeyIdSchema, t.Unknown()])),
          EncryptionOption: t.Optional(t.Intersect([EncryptionOptionSchema, t.Unknown()])),
        },
        {
          description:
            '<p>An object that contains:</p> <ul> <li> <p>The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with a repository association.</p> </li> </ul>',
        },
      ),
    ),
  }),
  DescribeRepositoryAssociationParams: t.Object({
    AssociationArn: t.String({
      pattern:
        '^arn:aws[^:\\s]*:codeguru-reviewer:[^:\\s]+:[\\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 1600,
    }),
  }),
  DescribeRepositoryAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateRepositoryParams: t.Object({
    AssociationArn: t.String({
      pattern:
        '^arn:aws[^:\\s]*:codeguru-reviewer:[^:\\s]+:[\\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 1600,
    }),
  }),
  DisassociateRepositoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AssociationsModel = {
  [k in keyof typeof AssociationsModel]: UnwrapSchema<(typeof AssociationsModel)[k]>
}
