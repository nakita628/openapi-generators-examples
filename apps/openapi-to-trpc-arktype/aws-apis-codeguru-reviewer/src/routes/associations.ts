import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociateRepositoryResponseSchema,
  CodeCommitRepositorySchema,
  DescribeRepositoryAssociationResponseSchema,
  DisassociateRepositoryResponseSchema,
  EncryptionOptionSchema,
  KMSKeyIdSchema,
  ListRepositoryAssociationsResponseSchema,
  NameSchema,
  OwnerSchema,
  ProviderTypeSchema,
  RepositoryAssociationStateSchema,
  S3RepositorySchema,
  TagValueSchema,
  ThirdPartySourceRepositorySchema,
} from '../components'

const t = initTRPC.create()

export const associationsRouter = t.router({
  getAssociations: t.procedure
    .input(
      type({
        'ProviderType?': type(type(ProviderTypeSchema).array()).and(type('1 <= unknown[] <= 3')),
        'State?': type(type(RepositoryAssociationStateSchema).array()).and(
          type('1 <= unknown[] <= 5'),
        ),
        'Name?': type(type(NameSchema).array()).and(type('1 <= unknown[] <= 3')),
        'Owner?': type(type(OwnerSchema).array()).and(type('1 <= unknown[] <= 3')),
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(ListRepositoryAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssociations: t.procedure
    .input(
      type({
        Repository: type({
          'CodeCommit?': type(CodeCommitRepositorySchema).and(
            type('unknown').describe(
              'Information about an Amazon Web Services CodeCommit repository.',
            ),
          ),
          'Bitbucket?': type(ThirdPartySourceRepositorySchema).and(
            type('unknown').describe(' Information about a Bitbucket repository. '),
          ),
          'GitHubEnterpriseServer?': type(ThirdPartySourceRepositorySchema).and(
            type('unknown').describe('Information about a GitHub Enterprise Server repository.'),
          ),
          'S3Bucket?': S3RepositorySchema,
        }).describe(
          'Information about an associated Amazon Web Services CodeCommit repository or an associated repository that is managed by Amazon Web Services CodeStar Connections (for example, Bitbucket). This <code>Repository</code> object is not used if your source code is in an associated GitHub repository.',
        ),
        'ClientRequestToken?': type('string')
          .and(/^[\w-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate repository associations if there are failures and retries.',
          ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
        ),
        'KMSKeyDetails?': type({
          'KMSKeyId?': type(KMSKeyIdSchema).and(
            type('unknown').describe(
              'The ID of the Amazon Web Services KMS key that is associated with a repository association.',
            ),
          ),
          'EncryptionOption?': type(EncryptionOptionSchema).and(
            type('unknown').describe(
              'The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).',
            ),
          ),
        }).describe(
          '<p>An object that contains:</p> <ul> <li> <p>The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with a repository association.</p> </li> </ul>',
        ),
      }),
    )
    .output(AssociateRepositoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationsAssociationArn: t.procedure
    .input(
      type({
        AssociationArn: type('string')
          .and(
            /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      }),
    )
    .output(DescribeRepositoryAssociationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssociationsAssociationArn: t.procedure
    .input(
      type({
        AssociationArn: type('string')
          .and(
            /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      }),
    )
    .output(DisassociateRepositoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
