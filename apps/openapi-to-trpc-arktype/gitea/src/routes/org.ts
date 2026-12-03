import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ObjectFormatNameSchema, RepositorySchema } from '../components'

const t = initTRPC.create()

export const orgRouter = t.router({
  postOrgOrgRepos: t.procedure
    .input(
      type({
        org: 'string',
        'auto_init?': type('boolean').describe(
          'Whether the repository should be auto-initialized?',
        ),
        'default_branch?': type('string').describe(
          'DefaultBranch of the repository (used when initializes and in template)',
        ),
        'description?': type('string').describe('Description of the repository to create'),
        'gitignores?': type('string').describe('Gitignores to use'),
        'issue_labels?': type('string').describe('Label-Set to use'),
        'license?': type('string').describe('License to use'),
        name: type('string').describe('Name of the repository to create'),
        'object_format_name?': ObjectFormatNameSchema.describe(
          'ObjectFormatName of the underlying git repository, empty string for default (sha1)',
        ),
        'private?': type('boolean').describe('Whether the repository is private'),
        'readme?': type('string').describe('Readme of the repository to create'),
        'template?': type('boolean').describe('Whether the repository is template'),
        'trust_model?': type(
          "'default' | 'collaborator' | 'committer' | 'collaboratorcommitter'",
        ).describe('TrustModel of the repository'),
      }),
    )
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
