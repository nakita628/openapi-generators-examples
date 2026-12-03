import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PaginationSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const v7Handler = new Hono()
  .post(
    '/v7/domains',
    describeRoute({
      description:
        'This endpoint is used for adding a new apex domain name with Vercel for the authenticating user. Note: This endpoint is no longer used for initiating domain transfers from external registrars to Vercel. For this, please use the endpoint [Transfer-in a domain](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/transfer-in-a-domain).',
      operationId: 'createOrTransferDomain',
      security: [{ bearerToken: [] }],
      summary: 'Add an existing domain to the Vercel platform',
      tags: ['domains'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    domain: Type.Object({
                      boughtAt: Type.Union([
                        Type.Number({
                          description:
                            'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
                          examples: [1613602938882],
                        }),
                        Type.Null(),
                      ]),
                      createdAt: Type.Number({
                        description:
                          'Timestamp in milliseconds when the domain was created in the registry.',
                        examples: [1613602938882],
                      }),
                      creator: Type.Object(
                        {
                          customerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          email: Type.String(),
                          id: Type.String(),
                          isDomainReseller: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          username: Type.String(),
                        },
                        {
                          description:
                            "An object containing information of the domain creator, including the user's id, username, and email.",
                          examples: [
                            {
                              id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                              username: 'vercel_user',
                              email: 'demo@example.com',
                            },
                          ],
                        },
                      ),
                      customNameservers: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
                          examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
                        }),
                      ),
                      echMode: Type.Union(
                        [Type.Literal('auto'), Type.Literal('disabled'), Type.Literal('enabled')],
                        {
                          description:
                            'Whether the domain is enrolled in Encrypted Client Hello. `auto` leaves the decision to Vercel, `enabled` always enrolls, and `disabled` never enrolls and opts out of automatic enrollment.',
                          examples: ['auto'],
                        },
                      ),
                      expiresAt: Type.Union([
                        Type.Number({
                          description:
                            'Timestamp in milliseconds at which the domain is set to expire. null if not bought with Vercel.',
                        }),
                        Type.Null(),
                      ]),
                      id: Type.String({
                        description: 'The unique identifier of the domain.',
                        examples: ['EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1'],
                      }),
                      intendedNameservers: Type.Array(Type.String(), {
                        description:
                          'A list of the intended nameservers for the domain to point to Vercel DNS.',
                        examples: [['ns1.vercel-dns.com', 'ns2.vercel-dns.com']],
                      }),
                      name: Type.String({
                        description: 'The domain name.',
                        examples: ['example.com'],
                      }),
                      nameservers: Type.Array(Type.String(), {
                        description: 'A list of the current nameservers of the domain.',
                        examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
                      }),
                      renew: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description:
                            'Indicates whether the domain is set to automatically renew.',
                          examples: [true],
                        }),
                      ),
                      serviceType: Type.Union(
                        [Type.Literal('external'), Type.Literal('na'), Type.Literal('zeit.world')],
                        {
                          description:
                            'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
                          examples: ['zeit.world'],
                        },
                      ),
                      teamId: Type.Union([Type.String(), Type.Null()]),
                      transferredAt: Type.Optional(
                        Type.Union([
                          Type.Number({
                            description:
                              'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
                            examples: [1613602938882],
                          }),
                          Type.Null(),
                        ]),
                      ),
                      transferStartedAt: Type.Optional(
                        Type.Number({
                          description:
                            'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
                          examples: [1613602938882],
                        }),
                      ),
                      userId: Type.String(),
                      verified: Type.Union([Type.Literal(false), Type.Literal(true)], {
                        description: 'If the domain has the ownership verified.',
                        examples: [true],
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: 'The domain is not allowed to be used' },
        '410': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            {
              name: Type.String({
                description: 'The domain name you want to add.',
                examples: ['example.com'],
              }),
              cdnEnabled: Type.Optional(
                Type.Boolean({
                  description: 'Whether the domain has the Vercel CDN enabled or not.',
                  examples: [true],
                }),
              ),
              zone: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether to create a DNS zone on Vercel. Set `true` if using Vercel nameservers.',
                }),
              ),
              method: Type.Optional(
                Type.String({ description: 'The domain operation to perform.', examples: ['add'] }),
              ),
            },
            { additionalProperties: false, description: 'add' },
          ),
          Type.Object(
            {
              name: Type.String({
                description: 'The domain name you want to add.',
                examples: ['example.com'],
              }),
              method: Type.String({
                description: 'The domain operation to perform.',
                examples: ['move-in'],
              }),
              token: Type.Optional(
                Type.String({
                  description: 'The move-in token from Move Requested email.',
                  examples: ['fdhfr820ad#@FAdlj$$'],
                }),
              ),
            },
            { additionalProperties: false, description: 'move-in' },
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v7/deployments',
    describeRoute({
      description:
        'List deployments under the authenticated user or team. If a deployment hasn\'t finished uploading (is incomplete), the `url` property will have a value of `null`. To filter by a metadata key, add `meta-<key>=<value>` to the query string. For example, send `meta-prId=42` to get deployments that have `meta.prId` equal to `"42"`.',
      operationId: 'getDeployments',
      security: [{ bearerToken: [] }],
      summary: 'List deployments',
      tags: ['deployments'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    deployments: Type.Array(
                      Type.Object({
                        aliasAssigned: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Number(),
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        aliasError: Type.Optional(
                          Type.Union([
                            Type.Object(
                              { code: Type.String(), message: Type.String() },
                              {
                                description:
                                  'An error object in case aliasing of the deployment failed.',
                              },
                            ),
                            Type.Null(),
                          ]),
                        ),
                        attribution: Type.Optional(
                          Type.Object(
                            {
                              commitMeta: Type.Optional(
                                Type.Object(
                                  {
                                    email: Type.Optional(
                                      Type.String({ description: 'Email from git commit author' }),
                                    ),
                                    isVerified: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)], {
                                        description:
                                          'Whether the commit was signed/verified (GitHub only, others return undefined)',
                                      }),
                                    ),
                                    name: Type.Optional(
                                      Type.String({ description: 'Name from git commit author' }),
                                    ),
                                  },
                                  { description: 'Commit metadata from the git commit author' },
                                ),
                              ),
                              gitUser: Type.Optional(
                                Type.Object(
                                  {
                                    id: Type.Union([Type.String(), Type.Number()]),
                                    login: Type.String({
                                      description: 'Git provider username/login',
                                    }),
                                    provider: Type.Optional(
                                      Type.String({
                                        description: 'The git provider (github, gitlab, bitbucket)',
                                      }),
                                    ),
                                    type: Type.Optional(Type.String({ description: 'User type' })),
                                  },
                                  {
                                    description:
                                      'Git provider user associated with the commit author email (only set if resolved)',
                                  },
                                ),
                              ),
                              vercelUser: Type.Optional(
                                Type.Object(
                                  {
                                    id: Type.String({ description: 'Vercel user ID' }),
                                    teamRoles: Type.Optional(
                                      Type.Array(Type.String(), {
                                        description: 'Team roles at time of deployment',
                                      }),
                                    ),
                                    username: Type.String({ description: 'Vercel username' }),
                                  },
                                  {
                                    description:
                                      'Vercel user linked to the git provider account (only set if resolved)',
                                  },
                                ),
                              ),
                            },
                            { description: 'Commit attribution metadata' },
                          ),
                        ),
                        buildingAt: Type.Optional(
                          Type.Number({
                            description: 'Timestamp of when the deployment started building at.',
                            examples: [1609492210000],
                          }),
                        ),
                        checks: Type.Optional(
                          Type.Object(
                            {
                              'deployment-alias': Type.Object({
                                completedAt: Type.Optional(Type.Number()),
                                startedAt: Type.Number(),
                                state: Type.Union([
                                  Type.Literal('failed'),
                                  Type.Literal('pending'),
                                  Type.Literal('succeeded'),
                                ]),
                              }),
                            },
                            {
                              description:
                                'Detailed information about v2 deployment checks. Includes information about blocked workflows in the deployment lifecycle.',
                            },
                          ),
                        ),
                        checksConclusion: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('canceled'),
                              Type.Literal('failed'),
                              Type.Literal('skipped'),
                              Type.Literal('succeeded'),
                            ],
                            { description: 'Conclusion for checks' },
                          ),
                        ),
                        checksState: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('completed'),
                              Type.Literal('registered'),
                              Type.Literal('running'),
                            ],
                            { description: 'State of all registered checks' },
                          ),
                        ),
                        connectBuildsEnabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'The flag saying if Secure Compute network is used for builds',
                          }),
                        ),
                        connectConfigurationId: Type.Optional(
                          Type.String({
                            description:
                              'The ID of Secure Compute network used for this deployment',
                          }),
                        ),
                        created: Type.Number({
                          description: 'Timestamp of when the deployment got created.',
                          examples: [1609492210000],
                        }),
                        createdAt: Type.Number(),
                        creator: Type.Object(
                          {
                            email: Type.Optional(
                              Type.String({
                                description: 'The email address of the user.',
                                examples: ['example@example.com'],
                              }),
                            ),
                            githubLogin: Type.Optional(
                              Type.String({
                                description: 'The GitHub login of the user.',
                                examples: ['johndoe'],
                              }),
                            ),
                            gitlabLogin: Type.Optional(
                              Type.String({
                                description: 'The GitLab login of the user.',
                                examples: ['johndoe'],
                              }),
                            ),
                            type: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('app'),
                                  Type.Literal('integration'),
                                  Type.Literal('project'),
                                  Type.Literal('system'),
                                  Type.Literal('user'),
                                ],
                                {
                                  description:
                                    'Principal type of the deployment creator. Defaults to `"user"` if absent (legacy deployments created before principal attribution was recorded).',
                                },
                              ),
                            ),
                            uid: Type.String({
                              description:
                                'Stable creator id across principal types. This may be a user ID, an app ID, an integration configuration ID, or `system`.',
                              examples: ['eLrCnEgbKhsHyfbiNR7E8496'],
                            }),
                            username: Type.Optional(
                              Type.String({
                                description: 'The username of the user.',
                                examples: ['johndoe'],
                              }),
                            ),
                          },
                          { description: 'Metadata information of the deployment creator.' },
                        ),
                        customEnvironment: Type.Optional(
                          Type.Object(
                            { id: Type.String(), slug: Type.Optional(Type.String()) },
                            {
                              description:
                                'The custom environment used for this deployment, if any',
                            },
                          ),
                        ),
                        defaultRoute: Type.Optional(
                          Type.String({
                            description:
                              'The default route that should be used for screenshots and links if configured with microfrontends.',
                            examples: ['/docs'],
                          }),
                        ),
                        deleted: Type.Optional(
                          Type.Number({
                            description: 'Timestamp of when the deployment got deleted.',
                            examples: [1609492210000],
                          }),
                        ),
                        errorCode: Type.Optional(
                          Type.String({
                            description: 'Error code when the deployment is in an error state.',
                            examples: ['BUILD_FAILED'],
                          }),
                        ),
                        errorMessage: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'Error message when the deployment is in an canceled or error state.',
                              examples: [
                                'The Deployment has been canceled because this project was not affected',
                              ],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        expiration: Type.Optional(
                          Type.Number({
                            description:
                              'The expiration configured by the project retention policy',
                          }),
                        ),
                        inspectorUrl: Type.Union([
                          Type.String({
                            description: 'Vercel URL to inspect the deployment.',
                            examples: [
                              'https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq',
                            ],
                          }),
                          Type.Null(),
                        ]),
                        isRollbackCandidate: Type.Optional(
                          Type.Union([
                            Type.Union([Type.Literal(false), Type.Literal(true)], {
                              description: 'Deployment can be used for instant rollback',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        manualProvisioning: Type.Optional(
                          Type.Object({
                            completedAt: Type.Optional(
                              Type.Number({
                                description: 'Timestamp when manual provisioning completed',
                              }),
                            ),
                            state: Type.Union(
                              [
                                Type.Literal('COMPLETE'),
                                Type.Literal('PENDING'),
                                Type.Literal('TIMEOUT'),
                              ],
                              { description: 'Current provisioning state' },
                            ),
                          }),
                        ),
                        meta: Type.Optional(
                          Type.Record(
                            Type.String(),
                            Type.String({
                              description: 'Metadata information from the Git provider.',
                            }),
                            { description: 'Metadata information from the Git provider.' },
                          ),
                        ),
                        name: Type.String({
                          description: 'The name of the deployment.',
                          examples: ['docs'],
                        }),
                        oomReport: Type.Optional(
                          Type.Literal('out-of-memory', {
                            description:
                              'Indicates if the deployment encountered an out-of-memory error.',
                            examples: ['out-of-memory'],
                          }),
                        ),
                        passiveConnectConfigurationId: Type.Optional(
                          Type.String({
                            description:
                              "The ID of Secure Compute network used for this deployment's passive functions",
                          }),
                        ),
                        platform: Type.Optional(
                          Type.Object(
                            {
                              creator: Type.Object(
                                {
                                  avatar: Type.Optional(
                                    Type.String({
                                      description: "URL of the platform user's avatar image.",
                                    }),
                                  ),
                                  name: Type.String({
                                    description: 'Display name of the platform user.',
                                  }),
                                },
                                {
                                  description:
                                    'The user on the external platform who triggered the deployment.',
                                },
                              ),
                              meta: Type.Optional(
                                Type.Record(Type.String(), Type.String(), {
                                  description:
                                    'Arbitrary key-value metadata provided by the platform.',
                                }),
                              ),
                              origin: Type.Object(
                                {
                                  type: Type.Union([Type.Literal('id'), Type.Literal('url')], {
                                    description:
                                      'Whether the value is an opaque identifier or a URL.',
                                  }),
                                  value: Type.String({
                                    description:
                                      'The identifier or URL pointing to the originating entity.',
                                  }),
                                },
                                {
                                  description:
                                    'Reference back to the entity on the platform that initiated the deployment.',
                                },
                              ),
                              source: Type.Object(
                                {
                                  name: Type.String({
                                    description: 'Display name of the platform.',
                                  }),
                                },
                                {
                                  description:
                                    'The external platform that created the deployment (e.g. its display name).',
                                },
                              ),
                            },
                            {
                              description:
                                'Metadata about the source platform that triggered the deployment.',
                            },
                          ),
                        ),
                        prebuilt: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        projectId: Type.String({ description: 'The project ID of the deployment' }),
                        projectSettings: Type.Optional(
                          Type.Object(
                            {
                              buildCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              commandForIgnoringBuildStep: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              createdAt: Type.Optional(Type.Number()),
                              customerSupportCodeVisibility: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              devCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              framework: Type.Optional(
                                Type.Union([
                                  Type.Union([
                                    Type.Literal('actix-web'),
                                    Type.Literal('angular'),
                                    Type.Literal('ash'),
                                    Type.Literal('astro'),
                                    Type.Literal('axum'),
                                    Type.Literal('blitzjs'),
                                    Type.Literal('brunch'),
                                    Type.Literal('bun'),
                                    Type.Literal('container'),
                                    Type.Literal('create-react-app'),
                                    Type.Literal('django'),
                                    Type.Literal('docusaurus'),
                                    Type.Literal('docusaurus-2'),
                                    Type.Literal('dojo'),
                                    Type.Literal('eleventy'),
                                    Type.Literal('elysia'),
                                    Type.Literal('ember'),
                                    Type.Literal('eve'),
                                    Type.Literal('express'),
                                    Type.Literal('factory-eve'),
                                    Type.Literal('fastapi'),
                                    Type.Literal('fasthtml'),
                                    Type.Literal('fastify'),
                                    Type.Literal('flask'),
                                    Type.Literal('gatsby'),
                                    Type.Literal('go'),
                                    Type.Literal('gridsome'),
                                    Type.Literal('h3'),
                                    Type.Literal('hexo'),
                                    Type.Literal('hono'),
                                    Type.Literal('hugo'),
                                    Type.Literal('hydrogen'),
                                    Type.Literal('ionic-angular'),
                                    Type.Literal('ionic-react'),
                                    Type.Literal('jekyll'),
                                    Type.Literal('koa'),
                                    Type.Literal('mastra'),
                                    Type.Literal('middleman'),
                                    Type.Literal('nestjs'),
                                    Type.Literal('nextjs'),
                                    Type.Literal('nitro'),
                                    Type.Literal('node'),
                                    Type.Literal('nuxtjs'),
                                    Type.Literal('parcel'),
                                    Type.Literal('polymer'),
                                    Type.Literal('preact'),
                                    Type.Literal('python'),
                                    Type.Literal('react-router'),
                                    Type.Literal('redwoodjs'),
                                    Type.Literal('remix'),
                                    Type.Literal('ruby'),
                                    Type.Literal('rust'),
                                    Type.Literal('saber'),
                                    Type.Literal('sanity'),
                                    Type.Literal('sanity-v2'),
                                    Type.Literal('sapper'),
                                    Type.Literal('scully'),
                                    Type.Literal('services'),
                                    Type.Literal('solidstart'),
                                    Type.Literal('solidstart-1'),
                                    Type.Literal('stencil'),
                                    Type.Literal('storybook'),
                                    Type.Literal('svelte'),
                                    Type.Literal('sveltekit'),
                                    Type.Literal('sveltekit-1'),
                                    Type.Literal('tanstack-start'),
                                    Type.Literal('tanstack-start-lovable'),
                                    Type.Literal('umijs'),
                                    Type.Literal('vite'),
                                    Type.Literal('vitepress'),
                                    Type.Literal('vue'),
                                    Type.Literal('vuepress'),
                                    Type.Literal('xmcp'),
                                    Type.Literal('zola'),
                                  ]),
                                  Type.Null(),
                                ]),
                              ),
                              gitComments: Type.Optional(
                                Type.Object(
                                  {
                                    onCommit: Type.Union(
                                      [Type.Literal(false), Type.Literal(true)],
                                      {
                                        description:
                                          'Whether the Vercel bot should comment on commits',
                                      },
                                    ),
                                    onPullRequest: Type.Union(
                                      [Type.Literal(false), Type.Literal(true)],
                                      {
                                        description: 'Whether the Vercel bot should comment on PRs',
                                      },
                                    ),
                                  },
                                  { description: "Since June '23" },
                                ),
                              ),
                              gitForkProtection: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              gitLFS: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              installCommand: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              nodeVersion: Type.Optional(
                                Type.Union([
                                  Type.Literal('10.x'),
                                  Type.Literal('12.x'),
                                  Type.Literal('14.x'),
                                  Type.Literal('16.x'),
                                  Type.Literal('18.x'),
                                  Type.Literal('20.x'),
                                  Type.Literal('22.x'),
                                  Type.Literal('24.x'),
                                  Type.Literal('26.x'),
                                  Type.Literal('8.10.x'),
                                ]),
                              ),
                              outputDirectory: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              rootDirectory: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              skipGitConnectDuringLink: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              sourceFilesOutsideRootDirectory: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              speedInsights: Type.Optional(
                                Type.Object({
                                  canceledAt: Type.Optional(Type.Number()),
                                  dataReceivedAt: Type.Optional(
                                    Type.Number({
                                      description:
                                        'When the first free (not Speed Insights Plus) production data point was observed, in ms. Set once by subscriber-analytics-events; projects that already had data before this field shipped get it backfilled on their next batch, so it reads "first free data point observed", not necessarily "first ever".',
                                    }),
                                  ),
                                  disabledAt: Type.Optional(Type.Number()),
                                  enabledAt: Type.Optional(Type.Number()),
                                  hasData: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  id: Type.String(),
                                  paidAt: Type.Optional(Type.Number()),
                                }),
                              ),
                              vercelFlags: Type.Optional(
                                Type.Object(
                                  { enabledAt: Type.Optional(Type.Number()) },
                                  {
                                    description:
                                      'Vercel Flags activation metadata copied from the project at deployment creation.',
                                  },
                                ),
                              ),
                              webAnalytics: Type.Optional(
                                Type.Object({
                                  canceledAt: Type.Optional(Type.Number()),
                                  disabledAt: Type.Optional(Type.Number()),
                                  enabledAt: Type.Optional(Type.Number()),
                                  hasData: Type.Optional(Type.Literal(true)),
                                  id: Type.String(),
                                }),
                              ),
                            },
                            {
                              description:
                                'The project settings which was used for this deployment',
                            },
                          ),
                        ),
                        proposedExpiration: Type.Optional(
                          Type.Number({
                            description:
                              'The expiration proposed to replace the existing expiration',
                          }),
                        ),
                        ready: Type.Optional(
                          Type.Number({
                            description: 'Timestamp of when the deployment got ready.',
                            examples: [1609492210000],
                          }),
                        ),
                        readyState: Type.Union(
                          [
                            Type.Literal('BLOCKED'),
                            Type.Literal('BUILDING'),
                            Type.Literal('CANCELED'),
                            Type.Literal('DELETED'),
                            Type.Literal('ERROR'),
                            Type.Literal('INITIALIZING'),
                            Type.Literal('QUEUED'),
                            Type.Literal('READY'),
                          ],
                          {
                            description:
                              'The state of the deployment. `READY` shows that the build is ready. `READY` does not show that production serves the deployment. A new production deployment starts to serve production traffic when `readySubstate` changes to `PROMOTED`.',
                            examples: ['READY'],
                          },
                        ),
                        readySubstate: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('PROMOTED'),
                              Type.Literal('ROLLING'),
                              Type.Literal('STAGED'),
                            ],
                            {
                              description:
                                'The substate of a deployment when `readyState` is `READY`: - `STAGED`: production does not serve the deployment. - `ROLLING`: a rolling release sends part of the production traffic to the deployment. - `PROMOTED`: Vercel promoted the deployment to serve production traffic. The value stays after a newer deployment takes production.',
                            },
                          ),
                        ),
                        seatBlock: Type.Optional(
                          Type.Object(
                            {
                              blockCode: Type.Union(
                                [
                                  Type.Literal('COMMIT_AUTHOR_REQUIRED'),
                                  Type.Literal('TEAM_ACCESS_REQUIRED'),
                                ],
                                {
                                  description:
                                    'The NSNB decision code for the seat block. TODO: We should consolidate block types.',
                                },
                              ),
                              gitProvider: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('bitbucket'),
                                    Type.Literal('github'),
                                    Type.Literal('gitlab'),
                                  ],
                                  {
                                    description: 'The git provider type associated with gitUserId.',
                                  },
                                ),
                              ),
                              gitUserId: Type.Optional(Type.Union([Type.String(), Type.Number()])),
                              isVerified: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)], {
                                  description:
                                    'Determines if the user was verified during the block. In the git integration case, the commit sender was the author.',
                                }),
                              ),
                              userId: Type.Optional(
                                Type.String({ description: 'The blocked vercel user ID.' }),
                              ),
                            },
                            { description: 'NSNB Blocked metadata' },
                          ),
                        ),
                        softDeletedByRetention: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Optional flag to indicate if the deployment was soft deleted by retention policy.',
                            examples: [true],
                          }),
                        ),
                        source: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('api-trigger-git-deploy'),
                              Type.Literal('cli'),
                              Type.Literal('clone/repo'),
                              Type.Literal('drop'),
                              Type.Literal('git'),
                              Type.Literal('git-deploy-hook'),
                              Type.Literal('import'),
                              Type.Literal('import/repo'),
                              Type.Literal('redeploy'),
                              Type.Literal('v0-web'),
                            ],
                            { description: 'The source of the deployment.', examples: ['cli'] },
                          ),
                        ),
                        state: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('BLOCKED'),
                              Type.Literal('BUILDING'),
                              Type.Literal('CANCELED'),
                              Type.Literal('DELETED'),
                              Type.Literal('ERROR'),
                              Type.Literal('INITIALIZING'),
                              Type.Literal('QUEUED'),
                              Type.Literal('READY'),
                            ],
                            {
                              description: 'In which state is the deployment.',
                              examples: ['READY'],
                            },
                          ),
                        ),
                        target: Type.Optional(
                          Type.Union([
                            Type.Union([Type.Literal('production'), Type.Literal('staging')], {
                              description:
                                'On which environment has the deployment been deployed to.',
                              examples: ['production'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        type: Type.Literal('LAMBDAS', {
                          description: 'The type of the deployment.',
                          examples: ['LAMBDAS'],
                        }),
                        uid: Type.String({
                          description:
                            'The deployment ID. `GET /v13/deployments/{idOrUrl}` and `POST /v13/deployments` return this value in the `id` field. Send this value where other deployment endpoints ask for a deployment ID.',
                          examples: ['dpl_2euZBFqxYdDMDG1jTrHFnNZ2eUVa'],
                        }),
                        undeleted: Type.Optional(
                          Type.Number({
                            description: 'Timestamp of when the deployment was undeleted.',
                            examples: [1609492210000],
                          }),
                        ),
                        url: Type.String({
                          description: 'The URL of the deployment.',
                          examples: ['docs-9jaeg38me.vercel.app'],
                        }),
                      }),
                    ),
                    pagination: PaginationSchema,
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          app: Type.Optional(
            Type.String({ description: 'Name of the deployment.', examples: ['docs'] }),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          projectId: Type.Optional(
            Type.String({
              description: 'Filter deployments from the given ID or name.',
              examples: ['QmXGTs7mvAMMC7WW5ebrM33qKG32QK3h4vmQMjmY'],
            }),
          ),
          projectIds: Type.Optional(
            Type.Array(Type.String(), {
              minItems: 1,
              maxItems: 20,
              description:
                'Filter deployments from the given project IDs. Cannot be used when projectId is specified.',
              examples: [['prj_123', 'prj_456']],
            }),
          ),
          target: Type.Optional(
            Type.String({
              description: 'Filter deployments based on the environment.',
              examples: ['production'],
            }),
          ),
          to: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          users: Type.Optional(
            Type.String({
              description: 'Filter out deployments based on users who have created the deployment.',
              examples: ['kr1PsOIzqEL5Xg6M4VZcZosf,K4amb7K9dAt5R2vBJWF32bmY'],
            }),
          ),
          since: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          until: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Type.Optional(
            Type.String({
              description:
                'Filter deployments based on their state (`BUILDING`, `ERROR`, `INITIALIZING`, `QUEUED`, `READY`, `CANCELED`, `BLOCKED`)',
              examples: ['BUILDING,READY'],
            }),
          ),
          rollbackCandidate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          branch: Type.Optional(
            Type.String({
              description:
                'Filter deployments by branch name. This filter matches `gitSource.ref`, `meta.githubCommitRef`, `meta.gitlabCommitRef`, `meta.bitbucketCommitRef`, `meta.cursorOriginCommitRef`, or `meta.gitCommitRef`.',
            }),
          ),
          sha: Type.Optional(
            Type.String({
              description:
                'Filter deployments by commit SHA. This filter matches `gitSource.sha`, `meta.githubCommitSha`, `meta.gitlabCommitSha`, `meta.bitbucketCommitSha`, `meta.cursorOriginCommitSha`, or `meta.gitCommitSha`.',
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
