import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileTreeSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const v6Router = t.router({
  getV6Deployments: t.procedure
    .input(
      type({
        'app?': type('string').describe('Name of the deployment.'),
        'from?': type('number').describe(
          'Gets the deployment created after this Date timestamp. (default: current time)',
        ),
        'limit?': type('number').describe('Maximum number of deployments to list from a request.'),
        'projectId?': type('string').describe('Filter deployments from the given `projectId`.'),
        'target?': type("'production' | 'preview'").describe(
          'Filter deployments based on the environment.',
        ),
        'to?': type('number').describe(
          'Gets the deployment created before this Date timestamp. (default: current time)',
        ),
        'users?': type('string').describe(
          'Filter out deployments based on users who have created the deployment.',
        ),
        'since?': type('number').describe(
          'Get Deployments created after this JavaScript timestamp.',
        ),
        'until?': type('number').describe(
          'Get Deployments created before this JavaScript timestamp.',
        ),
        'state?': type('string').describe(
          'Filter deployments based on their state (`BUILDING`, `ERROR`, `INITIALIZING`, `QUEUED`, `READY`, `CANCELED`)',
        ),
        'rollbackCandidate?': type('boolean').describe(
          'Filter deployments based on their rollback candidacy',
        ),
        'teamId?': 'string',
      }),
    )
    .output(
      type({
        deployments: type(
          type({
            'aliasAssigned?': 'number | boolean | null',
            'aliasError?': type(type({ code: 'string', message: 'string' }))
              .or('null')
              .describe('An error object in case aliasing of the deployment failed.'),
            'buildingAt?': type('number').describe(
              'Timestamp of when the deployment started building at.',
            ),
            'checksConclusion?': type("'succeeded' | 'failed' | 'skipped' | 'canceled'").describe(
              'Conclusion for checks',
            ),
            'checksState?': type("'registered' | 'running' | 'completed'").describe(
              'State of all registered checks',
            ),
            created: type('number').describe('Timestamp of when the deployment got created.'),
            'createdAt?': type('number').describe('Timestamp of when the deployment got created.'),
            creator: type({
              'email?': type('string').describe('The email address of the user.'),
              'githubLogin?': type('string').describe('The GitHub login of the user.'),
              'gitlabLogin?': type('string').describe('The GitLab login of the user.'),
              uid: type('string').describe('The unique identifier of the user.'),
              'username?': type('string').describe('The username of the user.'),
            }).describe('Metadata information of the user who created the deployment.'),
            inspectorUrl: type('string | null').describe('Vercel URL to inspect the deployment.'),
            'isRollbackCandidate?': type('boolean | null').describe(
              'Deployment can be used for instant rollback',
            ),
            'meta?': type({
              '[string]': type('string').describe("An object containing the deployment's metadata"),
            }).describe("An object containing the deployment's metadata"),
            name: type('string').describe('The name of the deployment.'),
            'ready?': type('number').describe('Timestamp of when the deployment got ready.'),
            'source?': type("'cli' | 'git' | 'import' | 'import/repo' | 'clone/repo'").describe(
              'The source of the deployment.',
            ),
            'state?': type(
              "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'QUEUED' | 'READY' | 'CANCELED'",
            ).describe('In which state is the deployment.'),
            'target?': type("'production' | 'staging' | null").describe(
              'On which environment has the deployment been deployed to.',
            ),
            type: type("'LAMBDAS'").describe('The type of the deployment.'),
            uid: type('string').describe('The unique identifier of the deployment.'),
            url: type('string').describe('The URL of the deployment.'),
          }),
        ).array(),
        pagination: PaginationSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV6DeploymentsIdFiles: t.procedure
    .input(
      type({
        id: type('string').describe('The unique deployment identifier'),
        'teamId?': 'string',
      }),
    )
    .output(type(FileTreeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV6DeploymentsIdFilesFileId: t.procedure
    .input(
      type({
        id: type('string').describe('The unique deployment identifier'),
        fileId: type('string').describe('The unique file identifier'),
        'teamId?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV6DomainsDomain: t.procedure
    .input(
      type({ domain: type('string').describe('The name of the domain.'), 'teamId?': 'string' }),
    )
    .output(type({ uid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV6DomainsDomainConfig: t.procedure
    .input(
      type({ domain: type('string').describe('The name of the domain.'), 'teamId?': 'string' }),
    )
    .output(
      type({
        'acceptedChallenges?': type(
          type("'dns-01' | 'http-01'").describe(
            'Which challenge types the domain can use for issuing certs.',
          ),
        )
          .array()
          .describe('Which challenge types the domain can use for issuing certs.'),
        'configuredBy?': type("'CNAME' | 'A' | 'http' | null").describe(
          "How we see the domain's configuration. - `CNAME`: Domain has a CNAME pointing to Vercel. - `A`: Domain's A record is resolving to Vercel. - `http`: Domain is resolving to Vercel but may be behind a Proxy. - `null`: Domain is not resolving to Vercel.",
        ),
        misconfigured: type('boolean').describe(
          'Whether or not the domain is configured AND we can automatically generate a TLS certificate.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
