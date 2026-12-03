import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ConnectCreateConnectorRequestSchema,
  ConnectReplaceTriggerDestinationsRequestSchema,
  ConnectUpsertProjectConnectionRequestSchema,
  TldNameSchema,
  DomainNameSchema,
  NonEmptyTrimmedStringSchema,
  EmailAddressSchema,
  E164PhoneNumberSchema,
  CountryCodeSchema,
  OrderIdSchema,
  NameserverSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/access-groups/:idOrName',
    tbValidator('param', Type.Object({ idOrName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/access-groups/:idOrName',
    tbValidator('param', Type.Object({ idOrName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({
              pattern: '^[A-z0-9_ -]+$',
              maxLength: 50,
              description: 'The name of the access group',
              examples: ['My access group'],
            }),
          ),
          projects: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  projectId: Type.String({
                    maxLength: 256,
                    description: 'The ID of the project.',
                    examples: ['prj_ndlgr43fadlPyCtREAqxxdyFK'],
                  }),
                  role: Type.Union([
                    Type.Union(
                      [
                        Type.Literal('ADMIN'),
                        Type.Literal('PROJECT_VIEWER'),
                        Type.Literal('PROJECT_DEVELOPER'),
                      ],
                      {
                        description:
                          'The project role that will be added to this Access Group. "null" will remove this project level role.',
                        examples: ['ADMIN'],
                      },
                    ),
                    Type.Null(),
                  ]),
                },
                { additionalProperties: false },
              ),
            ),
          ),
          membersToAdd: Type.Optional(
            Type.Array(Type.String(), {
              description: 'List of members to add to the access group.',
              examples: [['usr_1a2b3c4d5e6f7g8h9i0j', 'usr_2b3c4d5e6f7g8h9i0j1k']],
            }),
          ),
          membersToRemove: Type.Optional(
            Type.Array(Type.String(), {
              description: 'List of members to remove from the access group.',
              examples: [['usr_1a2b3c4d5e6f7g8h9i0j', 'usr_2b3c4d5e6f7g8h9i0j1k']],
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/access-groups/:idOrName',
    tbValidator('param', Type.Object({ idOrName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/access-groups/:idOrName/members',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The ID or name of the Access Group.',
          examples: ['ag_pavWOn1iLObbXLRiwVvzmPrTWyTf'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
        next: Type.Optional(
          Type.String({ description: 'Continuation cursor to retrieve the next page of results.' }),
        ),
        search: Type.Optional(
          Type.String({
            description: 'Search project members by their name, username, and email.',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/access-groups',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            description: 'Filter access groups by project.',
            examples: ['prj_pavWOn1iLObbx3RowVvzmPrTWyTf'],
          }),
        ),
        search: Type.Optional(
          Type.String({ description: 'Search for access groups by name.', examples: ['example'] }),
        ),
        membersLimit: Type.Optional(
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
        projectsLimit: Type.Optional(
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
        limit: Type.Optional(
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
        next: Type.Optional(
          Type.String({ description: 'Continuation cursor to retrieve the next page of results.' }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/access-groups',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({
            pattern: '^[A-z0-9_ -]+$',
            maxLength: 50,
            description: 'The name of the access group',
            examples: ['My access group'],
          }),
          projects: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  projectId: Type.String({
                    maxLength: 256,
                    description: 'The ID of the project.',
                    examples: ['prj_ndlgr43fadlPyCtREAqxxdyFK'],
                  }),
                  role: Type.Union([
                    Type.Union(
                      [
                        Type.Literal('ADMIN'),
                        Type.Literal('PROJECT_VIEWER'),
                        Type.Literal('PROJECT_DEVELOPER'),
                      ],
                      {
                        description:
                          'The project role that will be added to this Access Group. "null" will remove this project level role.',
                        examples: ['ADMIN'],
                      },
                    ),
                    Type.Null(),
                  ]),
                },
                { additionalProperties: false },
              ),
            ),
          ),
          membersToAdd: Type.Optional(
            Type.Array(Type.String(), {
              description: 'List of members to add to the access group.',
              examples: [['usr_1a2b3c4d5e6f7g8h9i0j', 'usr_2b3c4d5e6f7g8h9i0j1k']],
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/access-groups/:idOrName/projects',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The ID or name of the Access Group.',
          examples: ['ag_pavWOn1iLObbXLRiwVvzmPrTWyTf'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
        next: Type.Optional(
          Type.String({ description: 'Continuation cursor to retrieve the next page of results.' }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/access-groups/:accessGroupIdOrName/projects',
    tbValidator('param', Type.Object({ accessGroupIdOrName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          projectId: Type.String({
            maxLength: 256,
            description: 'The ID of the project.',
            examples: ['prj_ndlgr43fadlPyCtREAqxxdyFK'],
          }),
          role: Type.Union(
            [
              Type.Literal('ADMIN'),
              Type.Literal('PROJECT_VIEWER'),
              Type.Literal('PROJECT_DEVELOPER'),
            ],
            {
              description: 'The project role that will be added to this Access Group.',
              examples: ['ADMIN'],
            },
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/access-groups/:accessGroupIdOrName/projects/:projectId',
    tbValidator(
      'param',
      Type.Object({ accessGroupIdOrName: Type.String(), projectId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/access-groups/:accessGroupIdOrName/projects/:projectId',
    tbValidator(
      'param',
      Type.Object({ accessGroupIdOrName: Type.String(), projectId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/access-groups/:accessGroupIdOrName/projects/:projectId',
    tbValidator(
      'param',
      Type.Object({ accessGroupIdOrName: Type.String(), projectId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          role: Type.Union(
            [
              Type.Literal('ADMIN'),
              Type.Literal('PROJECT_VIEWER'),
              Type.Literal('PROJECT_DEVELOPER'),
              Type.Null(),
            ],
            {
              description: 'The project role that will be added to this Access Group.',
              examples: ['ADMIN'],
            },
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-gateway/routers',
    tbValidator(
      'query',
      Type.Object({
        ownerId: Type.Optional(
          Type.String({
            description:
              'The owner (team) ID to list routers for. Only trusted-origin callers use this. Public callers select their team with `teamId` or `slug`, and a supplied ownerId never overrides the authenticated team.',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/charges',
    tbValidator(
      'query',
      Type.Object({
        from: Type.String({
          description: 'Inclusive start of the date range as an ISO 8601 date-time string in UTC.',
          examples: ['2025-01-01T00:00:00.000Z'],
        }),
        to: Type.String({
          description: 'Exclusive end of the date range as an ISO 8601 date-time string in UTC.',
          examples: ['2025-01-31T00:00:00.000Z'],
        }),
        orgId: Type.Optional(
          Type.String({
            description:
              'The Organization identifier. Returns charges for every team in the organization, split by team, instead of a single team. Cannot be combined with `teamId` or `slug`. Requires the OrgAdmin or OrgViewer role.',
            examples: ['org_123'],
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/buy',
    tbValidator(
      'query',
      Type.Object({
        source: Type.Optional(
          Type.String({
            description: 'The source of the purchase request. Defaults to `api` if not specified.',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        item: Type.Object({
          type: Type.Literal('credits', { description: 'The type of item to purchase.' }),
          creditType: Type.Union(
            [Type.Literal('v0'), Type.Literal('gateway'), Type.Literal('agent')],
            { description: 'The type of credits to purchase.' },
          ),
          amount: Type.Integer({ minimum: 1, description: 'The amount of credits to purchase.' }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bulk-redirects',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String(),
        versionId: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        diff: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Literal('only'),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 10,
                () => 'must be >= 10',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort_by: Type.Optional(
          Type.Union([
            Type.Literal('source'),
            Type.Literal('destination'),
            Type.Literal('statusCode'),
          ]),
        ),
        sort_order: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/bulk-redirects',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        projectId: Type.String(),
        teamId: Type.String(),
        overwrite: Type.Optional(Type.Boolean()),
        name: Type.Optional(Type.String({ maxLength: 256 })),
        redirects: Type.Optional(
          Type.Array(
            Type.Object({
              source: Type.String({ maxLength: 2048 }),
              destination: Type.String({ maxLength: 2048 }),
              statusCode: Type.Optional(Type.Union([Type.Number(), Type.String()])),
              permanent: Type.Optional(Type.Boolean()),
              caseSensitive: Type.Optional(Type.Boolean()),
              query: Type.Optional(Type.Boolean()),
              preserveQueryParams: Type.Optional(Type.Boolean()),
            }),
            { default: [] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/bulk-redirects',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String(),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ maxLength: 256 })),
        redirects: Type.Array(Type.String(), {
          minItems: 1,
          description:
            'The redirects to delete. The source of the redirect is used to match the redirect to delete.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/bulk-redirects',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String(),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ maxLength: 256 })),
        redirect: Type.Object(
          {
            source: Type.String(),
            destination: Type.Optional(Type.String()),
            statusCode: Type.Optional(Type.Number()),
            permanent: Type.Optional(Type.Boolean()),
            caseSensitive: Type.Optional(Type.Boolean()),
            query: Type.Optional(Type.Boolean()),
            preserveQueryParams: Type.Optional(Type.Boolean()),
          },
          {
            additionalProperties: false,
            description:
              'The redirect object to edit. The source field is used to match the redirect to modify.',
          },
        ),
        restore: Type.Optional(
          Type.Boolean({
            description:
              'If true, restores the redirect from the latest production version to staging.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/bulk-redirects/restore',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String(),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ maxLength: 256 })),
        redirects: Type.Array(Type.String(), {
          minItems: 1,
          maxItems: 100,
          description:
            'The redirects to restore. The source of the redirect is used to match the redirect to restore.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bulk-redirects/versions',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String(),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/bulk-redirects/versions',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String(),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        id: Type.String(),
        action: Type.Union([
          Type.Literal('promote'),
          Type.Literal('restore'),
          Type.Literal('discard'),
        ]),
        name: Type.Optional(Type.String({ maxLength: 256 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/deployments/:deploymentId/checks',
    tbValidator(
      'param',
      Type.Object({
        deploymentId: Type.String({
          description: 'The deployment to get all checks for',
          examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/deployments/:deploymentId/checks',
    tbValidator(
      'param',
      Type.Object({
        deploymentId: Type.String({
          description: 'The deployment to create the check for.',
          examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          maxLength: 100,
          description: 'The name of the check being created',
          examples: ['Performance Check'],
        }),
        path: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'Path of the page that is being checked',
            examples: ['/'],
          }),
        ),
        blocking: Type.Boolean({
          description: 'Whether the check should block a deployment from succeeding',
          examples: [true],
        }),
        detailsUrl: Type.Optional(
          Type.String({
            description: 'URL to display for further details',
            examples: ['http://example.com'],
          }),
        ),
        externalId: Type.Optional(
          Type.String({
            description: 'An identifier that can be used as an external reference',
            examples: ['1234abc'],
          }),
        ),
        rerequestable: Type.Optional(
          Type.Boolean({
            description:
              'Whether a user should be able to request for the check to be rerun if it fails',
            examples: [true],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/deployments/:deploymentId/checks/:checkId',
    tbValidator(
      'param',
      Type.Object({
        deploymentId: Type.String({
          description: 'The deployment to get the check for.',
          examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
        }),
        checkId: Type.String({
          description: 'The check to fetch',
          examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/deployments/:deploymentId/checks/:checkId',
    tbValidator(
      'param',
      Type.Object({
        deploymentId: Type.String({
          description: 'The deployment to update the check for.',
          examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
        }),
        checkId: Type.String({
          description: 'The check being updated',
          examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            maxLength: 100,
            description: 'The name of the check being created',
            examples: ['Performance Check'],
          }),
        ),
        path: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'Path of the page that is being checked',
            examples: ['/'],
          }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('running'), Type.Literal('completed')], {
            description: 'The current status of the check',
          }),
        ),
        conclusion: Type.Optional(
          Type.Union(
            [
              Type.Literal('canceled'),
              Type.Literal('failed'),
              Type.Literal('neutral'),
              Type.Literal('succeeded'),
              Type.Literal('skipped'),
            ],
            { description: 'The result of the check being run' },
          ),
        ),
        detailsUrl: Type.Optional(
          Type.String({
            description: 'A URL a user may visit to see more information about the check',
            examples: ['https://example.com/check/run/1234abc'],
          }),
        ),
        output: Type.Optional(
          Type.Object(
            {
              metrics: Type.Optional(
                Type.Object(
                  {
                    FCP: Type.Object({
                      value: Type.Union([
                        Type.Number({
                          description: 'First Contentful Paint value',
                          examples: [1200],
                        }),
                        Type.Null(),
                      ]),
                      previousValue: Type.Optional(
                        Type.Number({
                          description: 'Previous First Contentful Paint value to display a delta',
                          examples: [900],
                        }),
                      ),
                      source: Type.Literal('web-vitals'),
                    }),
                    LCP: Type.Object({
                      value: Type.Union([
                        Type.Number({
                          description: 'Largest Contentful Paint value',
                          examples: [1200],
                        }),
                        Type.Null(),
                      ]),
                      previousValue: Type.Optional(
                        Type.Number({
                          description: 'Previous Largest Contentful Paint value to display a delta',
                          examples: [1000],
                        }),
                      ),
                      source: Type.Literal('web-vitals'),
                    }),
                    CLS: Type.Object({
                      value: Type.Union([
                        Type.Number({
                          description: 'Cumulative Layout Shift value',
                          examples: [4],
                        }),
                        Type.Null(),
                      ]),
                      previousValue: Type.Optional(
                        Type.Number({
                          description: 'Previous Cumulative Layout Shift value to display a delta',
                          examples: [2],
                        }),
                      ),
                      source: Type.Literal('web-vitals'),
                    }),
                    TBT: Type.Object({
                      value: Type.Union([
                        Type.Number({ description: 'Total Blocking Time value', examples: [3000] }),
                        Type.Null(),
                      ]),
                      previousValue: Type.Optional(
                        Type.Number({
                          description: 'Previous Total Blocking Time value to display a delta',
                          examples: [3500],
                        }),
                      ),
                      source: Type.Literal('web-vitals'),
                    }),
                    virtualExperienceScore: Type.Optional(
                      Type.Object({
                        value: Type.Union([
                          Type.Integer({
                            minimum: 0,
                            maximum: 100,
                            description:
                              'The calculated Virtual Experience Score value, between 0 and 100',
                            examples: [30],
                          }),
                          Type.Null(),
                        ]),
                        previousValue: Type.Optional(
                          Type.Integer({
                            minimum: 0,
                            maximum: 100,
                            description:
                              'A previous Virtual Experience Score value to display a delta, between 0 and 100',
                            examples: [35],
                          }),
                        ),
                        source: Type.Literal('web-vitals'),
                      }),
                    ),
                  },
                  { additionalProperties: false, description: 'Metrics about the page' },
                ),
              ),
            },
            { description: 'The results of the check Run' },
          ),
        ),
        externalId: Type.Optional(
          Type.String({
            description: 'An identifier that can be used as an external reference',
            examples: ['1234abc'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/deployments/:deploymentId/checks/:checkId/rerequest',
    tbValidator(
      'param',
      Type.Object({
        deploymentId: Type.String({
          description: 'The deployment to rerun the check for.',
          examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
        }),
        checkId: Type.String({
          description: 'The check to rerun',
          examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        autoUpdate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connect/networks',
    tbValidator(
      'query',
      Type.Object({
        includeHostedZones: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includePeeringConnections: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeProjects: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'The query to use as a filter for returned networks',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connect/networks',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          awsAvailabilityZoneIds: Type.Optional(
            Type.Array(
              Type.String({
                description: 'An AWS Availability Zone ID to use for the network',
                examples: ['use1-az1'],
              }),
              { minItems: 2, maxItems: 2 },
            ),
          ),
          cidr: Type.String({
            description: 'The CIDR block of the network',
            examples: ['192.168.0.0/16'],
          }),
          name: Type.String({ maxLength: 255, description: 'The name of the network' }),
          region: Type.String({
            description: 'The region where the network will be created',
            examples: ['iad1'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connect/networks/:networkId',
    tbValidator(
      'param',
      Type.Object({
        networkId: Type.String({
          description: 'The unique identifier of the Secure Compute network',
          examples: ['uzrmorq7bn05z-fz'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connect/networks/:networkId',
    tbValidator(
      'param',
      Type.Object({
        networkId: Type.String({
          description: 'The ID of the network to delete',
          examples: ['uzrmorq7bn05z-fz'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/connect/networks/:networkId',
    tbValidator(
      'param',
      Type.Object({
        networkId: Type.String({
          description: 'The unique identifier of the Secure Compute network',
          examples: ['uzrmorq7bn05z-fz'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({
            maxLength: 255,
            description: 'The name of the Secure Compute network',
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/networking/privatelink/endpoints',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          description: 'The project ID to list PrivateLink endpoints for.',
          examples: ['prj_a1b2c3d4e5f6g7h8'],
        }),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/networking/privatelink/endpoints',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          projectId: Type.String({
            description: 'The project ID to create the PrivateLink endpoint for.',
            examples: ['prj_a1b2c3d4e5f6g7h8'],
          }),
          name: Type.String({
            maxLength: 255,
            description:
              'The name of the PrivateLink endpoint, used as its label in the Vercel dashboard.',
            examples: ['payments-db'],
          }),
          vercelRegion: Type.String({
            description:
              'The Vercel region to provision the endpoint in. Advanced Networking must be enabled for the project in that region. The endpoint service itself may live in another AWS region.',
            examples: ['iad1'],
          }),
          awsServiceName: Type.String({
            description:
              'The name of the AWS VPC endpoint service to connect to. Its AWS region is read from the name; when that region differs from the one behind `vercelRegion`, the service must allow cross-region access.',
            examples: ['com.amazonaws.vpce.us-east-1.vpce-svc-0123456789abcdef0'],
          }),
          enablePrivateDns: Type.Optional(
            Type.Boolean({
              description:
                'Whether to resolve the endpoint service through its private DNS names, which are then returned in `privateDnsNames`. Defaults to `false`, in which case the endpoint is reachable through the DNS names in `awsDnsEntries`.',
              examples: [false],
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/networking/privatelink/endpoints/:endpointId',
    tbValidator(
      'param',
      Type.Object({
        endpointId: Type.String({
          description: 'The unique identifier of the PrivateLink endpoint.',
          examples: ['ple_a1b2c3d4e5f6g7h8'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          description: 'The project ID the PrivateLink endpoint belongs to.',
          examples: ['prj_a1b2c3d4e5f6g7h8'],
        }),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/networking/privatelink/endpoints/:endpointId',
    tbValidator(
      'param',
      Type.Object({
        endpointId: Type.String({
          description: 'The unique identifier of the PrivateLink endpoint.',
          examples: ['ple_a1b2c3d4e5f6g7h8'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          description: 'The project ID the PrivateLink endpoint belongs to.',
          examples: ['prj_a1b2c3d4e5f6g7h8'],
        }),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/networking/privatelink/endpoints/:endpointId',
    tbValidator(
      'param',
      Type.Object({
        endpointId: Type.String({
          description: 'The unique identifier of the PrivateLink endpoint.',
          examples: ['ple_a1b2c3d4e5f6g7h8'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          description: 'The project ID the PrivateLink endpoint belongs to.',
          examples: ['prj_a1b2c3d4e5f6g7h8'],
        }),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({
              maxLength: 255,
              description:
                'A new name for the PrivateLink endpoint. When omitted, the current name is kept.',
              examples: ['payments-db'],
            }),
          ),
          enablePrivateDns: Type.Optional(
            Type.Boolean({
              description:
                'When `true`, resolves the endpoint service through its private DNS names, which are then returned in `privateDnsNames`. When `false`, clears them. When omitted, the current setting is kept. At least one of `name` or `enablePrivateDns` must be provided.',
              examples: [false],
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connect/connectors/:connector',
    tbValidator(
      'param',
      Type.Object({
        connector: Type.String({
          description:
            'Stable connector ID or URL-encoded owner-scoped UID. Examples: `scl_abc123` or `slack%2Fmy-bot`.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connect/connectors/:connector',
    tbValidator(
      'param',
      Type.Object({
        connector: Type.String({
          description:
            'Stable connector ID or URL-encoded team-scoped UID. Examples: `scl_abc123` or `slack%2Fmy-bot`.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connect/connectors',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator('json', ConnectCreateConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/connect/connectors/:connector/trigger-destinations',
    tbValidator(
      'param',
      Type.Object({
        connector: Type.String({
          description:
            'Stable connector ID or URL-encoded team-scoped UID. Examples: `scl_abc123` or `slack%2Fmy-bot`.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator('json', ConnectReplaceTriggerDestinationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connect/connectors/:connector/managed/eject',
    tbValidator(
      'param',
      Type.Object({
        connector: Type.String({
          description: 'Stable connector ID or URL-encoded team-scoped UID.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connect/connectors/:connector/projects/:projectId',
    tbValidator(
      'param',
      Type.Object({
        connector: Type.String({
          description:
            'Stable connector ID or URL-encoded team-scoped UID. Examples: `scl_abc123` or `slack%2Fmy-bot`.',
        }),
        projectId: Type.String({ description: 'Vercel project ID.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connect/connectors/:connector/projects/:projectId',
    tbValidator(
      'param',
      Type.Object({
        connector: Type.String({
          description:
            'Stable connector ID or URL-encoded team-scoped UID. Examples: `scl_abc123` or `slack%2Fmy-bot`.',
        }),
        projectId: Type.String({ description: 'Vercel project ID.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator('json', ConnectUpsertProjectConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connect/connectors/:connector/projects/:projectId',
    tbValidator(
      'param',
      Type.Object({
        connector: Type.String({
          description:
            'Stable connector ID or URL-encoded team-scoped UID. Examples: `scl_abc123` or `slack%2Fmy-bot`.',
        }),
        projectId: Type.String({ description: 'Vercel project ID.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connect/connectors/:connector/projects/:projectId/environments/:environment',
    tbValidator(
      'param',
      Type.Object({
        connector: Type.String(),
        projectId: Type.String(),
        environment: Type.Union([Type.String(), Type.String({ pattern: '^env_' })], {
          description:
            'A built-in environment name or the stable env_* ID of a custom environment.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connect/token/:connector',
    tbValidator('param', Type.Object({ connector: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        subject: Type.Optional(
          Type.Union([
            Type.Object({ type: Type.Literal('app') }),
            Type.Object({
              type: Type.Literal('user'),
              id: Type.Optional(Type.String()),
              issuer: Type.Optional(Type.String()),
            }),
            Type.Object({
              type: Type.Literal('jwt-bearer'),
              sub: Type.Optional(Type.String()),
              iss: Type.Optional(Type.String()),
              aud: Type.Optional(Type.String()),
              additionalClaims: Type.Optional(Type.Any()),
            }),
            Type.Object(
              { type: Type.Literal('token'), token: Type.String() },
              { additionalProperties: false },
            ),
            Type.Object({ type: Type.String() }),
          ]),
        ),
        installationId: Type.Optional(Type.String()),
        audience: Type.Optional(Type.Array(Type.String())),
        scopes: Type.Optional(Type.Array(Type.String())),
        resources: Type.Optional(Type.Array(Type.String())),
        authorizationDetails: Type.Optional(
          Type.Array(Type.Object({ type: Type.Optional(Type.String()) })),
        ),
        validityBufferMs: Type.Optional(Type.Number({ minimum: 0 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connect/authorize/:connector',
    tbValidator('param', Type.Object({ connector: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        subject: Type.Optional(
          Type.Union([
            Type.Object({ type: Type.Literal('app') }),
            Type.Object({
              type: Type.Literal('user'),
              id: Type.Optional(Type.String()),
              issuer: Type.Optional(Type.String()),
            }),
            Type.Object({
              type: Type.Literal('jwt-bearer'),
              sub: Type.Optional(Type.String()),
              iss: Type.Optional(Type.String()),
              aud: Type.Optional(Type.String()),
              additionalClaims: Type.Optional(Type.Any()),
            }),
            Type.Object(
              { type: Type.Literal('token'), token: Type.String() },
              { additionalProperties: false },
            ),
            Type.Object({ type: Type.String() }),
          ]),
        ),
        installationId: Type.Optional(Type.String()),
        audience: Type.Optional(Type.Array(Type.String())),
        scopes: Type.Optional(Type.Array(Type.String())),
        resources: Type.Optional(Type.Array(Type.String())),
        authorizationDetails: Type.Optional(
          Type.Array(Type.Object({ type: Type.Optional(Type.String()) })),
        ),
        validityBufferMs: Type.Optional(Type.Number()),
        returnUrl: Type.Optional(Type.String()),
        webhook: Type.Optional(Type.String()),
        prompt: Type.Optional(Type.String()),
        deviceCode: Type.Optional(Type.Boolean()),
        expiresInMs: Type.Optional(Type.Number()),
        additionalParams: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:idOrName/daemons',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'The unique project identifier or the project name' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Type.String({ description: 'Maximum daemons to return (default: 10, max: 100)' }),
        ),
        cursor: Type.Optional(Type.String({ description: 'Pagination cursor' })),
        scopeType: Type.Optional(
          Type.Union(
            [Type.Literal('target'), Type.Literal('branch'), Type.Literal('customEnvironment')],
            { description: 'Filter by scope type' },
          ),
        ),
        scopeValue: Type.Optional(
          Type.String({ description: 'Filter by scope value (requires scopeType)' }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:idOrName/daemons/:daemonName/instances',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'The unique project identifier or the project name' }),
        daemonName: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          description: 'The name of the daemon to scale',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        target: Type.Optional(
          Type.Union([Type.Literal('production'), Type.Literal('preview')], {
            description: 'The deployment target for the daemon configuration.',
            default: 'production',
          }),
        ),
        customEnvironmentId: Type.Optional(
          Type.String({
            pattern: '^env_',
            description: 'The ID of the custom environment of the daemon, instead of `target`.',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Record(
        Type.String(),
        Type.Union([Type.Integer({ minimum: 0, maximum: 100 }), Type.Null()]),
        {
          description:
            'Instance count overrides for the given regions, for example { \\"iad1\\": 1 }. Overrides of regions not in the map are kept. A `null` count removes the region\'s override. An empty map removes all overrides.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:idOrName/daemons/:daemonName/instances/:instanceId/restart',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'The unique project identifier or the project name' }),
        daemonName: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          description: 'The name of the daemon that owns the instance',
        }),
        instanceId: Type.String({
          pattern: '^dmni_[0-9a-hjkmnp-tv-z]{26}$',
          description: 'The ID of the daemon instance to restart',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        customEnvironmentId: Type.Optional(
          Type.String({
            pattern: '^env_',
            description:
              'The ID of the custom environment of the instance. Production instances are restarted when omitted.',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/deployments/:deploymentId/integrations/:integrationConfigurationId/resources/:resourceId/actions/:action',
    tbValidator(
      'param',
      Type.Object({
        deploymentId: Type.String(),
        integrationConfigurationId: Type.String(),
        resourceId: Type.String(),
        action: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          status: Type.Optional(
            Type.Union([
              Type.Literal('running'),
              Type.Literal('succeeded'),
              Type.Literal('failed'),
            ]),
          ),
          statusText: Type.Optional(Type.String()),
          statusUrl: Type.Optional(Type.String({ format: 'uri', pattern: '^https?://|^sso:' })),
          outcomes: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object(
                  {
                    kind: Type.String(),
                    secrets: Type.Array(
                      Type.Object(
                        { name: Type.String(), value: Type.String() },
                        { additionalProperties: false },
                      ),
                    ),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    kind: Type.String(),
                    claimRules: Type.Array(
                      Type.Object(
                        {
                          when: Type.Optional(
                            Type.Object(
                              {
                                role: Type.Optional(
                                  Type.Array(Type.String({ maxLength: 32 }), {
                                    minItems: 1,
                                    maxItems: 32,
                                    description:
                                      'Applies only when the token is minted for one of these roles.',
                                  }),
                                ),
                                environment: Type.Optional(
                                  Type.Array(Type.String(), {
                                    minItems: 1,
                                    maxItems: 32,
                                    description:
                                      'Applies only when the token is minted for one of these environments: `production`, `preview`, `development`, or a custom environment slug. A custom environment also matches `preview`.',
                                  }),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          claims: Type.Record(
                            Type.String(),
                            Type.Union([
                              Type.Union([
                                Type.Union([Type.String(), Type.Number(), Type.Boolean()]),
                                Type.Null(),
                              ]),
                              Type.Array(Type.String()),
                            ]),
                            {
                              description:
                                'Claims to set (string, number, boolean, or array of strings), shallow-merged over earlier rules and over the default claims. `null` removes a claim. Reserved claims cannot be set; `aud` and `sub` can be overridden with a string but not removed.',
                            },
                          ),
                        },
                        { additionalProperties: false },
                      ),
                      {
                        description:
                          'Ordered rules resolved at mint time. Later rules win and shallow-merge over earlier ones.',
                      },
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Claim rules applied after the resource’s own rules when this deployment mints a resource token. Reserved claims cannot be set.',
                  },
                ),
              ]),
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/domains/records/:recordId',
    tbValidator(
      'param',
      Type.Object({
        recordId: Type.String({
          description: 'The id of the DNS record',
          examples: ['rec_2qn7pzrx89yxy34vezpd31y9'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.Union([
              Type.String({ description: 'The name of the DNS record', examples: ['example-1'] }),
              Type.Null(),
            ]),
          ),
          value: Type.Optional(
            Type.Union([
              Type.String({ description: 'The value of the DNS record', examples: ['google.com'] }),
              Type.Null(),
            ]),
          ),
          type: Type.Optional(
            Type.Union([
              Type.Union(
                [
                  Type.Literal('A'),
                  Type.Literal('AAAA'),
                  Type.Literal('ALIAS'),
                  Type.Literal('CAA'),
                  Type.Literal('CNAME'),
                  Type.Literal('HTTPS'),
                  Type.Literal('MX'),
                  Type.Literal('SRV'),
                  Type.Literal('TXT'),
                  Type.Literal('NS'),
                ],
                { description: 'The type of the DNS record', examples: ['A'] },
              ),
              Type.Null(),
            ]),
          ),
          ttl: Type.Optional(
            Type.Union([
              Type.Integer({
                minimum: 60,
                maximum: 2147483647,
                description: 'The Time to live (TTL) value of the DNS record',
                examples: ['60'],
              }),
              Type.Null(),
            ]),
          ),
          mxPriority: Type.Optional(
            Type.Union([
              Type.Integer({ description: 'The MX priority value of the DNS record' }),
              Type.Null(),
            ]),
          ),
          srv: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  target: Type.Union([
                    Type.String({ maxLength: 255, description: '', examples: ['example2.com.'] }),
                    Type.Null(),
                  ]),
                  weight: Type.Union([Type.Integer({ description: '' }), Type.Null()]),
                  port: Type.Union([Type.Integer({ description: '' }), Type.Null()]),
                  priority: Type.Union([Type.Integer({ description: '' }), Type.Null()]),
                },
                { additionalProperties: false },
              ),
              Type.Null(),
            ]),
          ),
          https: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  priority: Type.Union([Type.Integer({ description: '' }), Type.Null()]),
                  target: Type.Union([
                    Type.String({ maxLength: 255, description: '', examples: ['example2.com.'] }),
                    Type.Null(),
                  ]),
                  params: Type.Optional(
                    Type.Union([Type.String({ description: '' }), Type.Null()]),
                  ),
                },
                { additionalProperties: false },
              ),
              Type.Null(),
            ]),
          ),
          comment: Type.Optional(
            Type.String({
              maxLength: 500,
              description: 'A comment to add context on what this DNS record is for',
              examples: ['used to verify ownership of domain'],
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registrar/domains/search',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          domains: Type.Array(DomainNameSchema, {
            minItems: 1,
            maxItems: 200,
            description: 'an array of at most 200 item(s)',
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/registrar/tlds/supported',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/registrar/tlds/:tld',
    tbValidator('param', Type.Object({ tld: TldNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/registrar/tlds/:tld/price',
    tbValidator('param', Type.Object({ tld: TldNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        years: Type.Optional(
          Type.String({
            description:
              'The number of years to get the price for. If not provided, the minimum number of years for the TLD will be used.',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/registrar/domains/:domain/availability',
    tbValidator('param', Type.Object({ domain: DomainNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/registrar/domains/:domain/price',
    tbValidator('param', Type.Object({ domain: DomainNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        years: Type.Optional(
          Type.String({
            description:
              'The number of years to get the price for. If not provided, the minimum number of years for the TLD will be used.',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registrar/domains/price',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          domains: Type.Array(DomainNameSchema, {
            minItems: 1,
            maxItems: 50,
            description: 'an array of at most 50 item(s)',
          }),
          years: Type.Optional(
            Type.Number({
              description:
                'The number of years to get the price for. If not provided, the minimum number of years for the TLD will be used.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registrar/domains/availability',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          domains: Type.Array(DomainNameSchema, {
            minItems: 1,
            maxItems: 50,
            description: 'an array of at most 50 item(s)',
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/registrar/domains/:domain/contact-info/schema',
    tbValidator('param', Type.Object({ domain: DomainNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/registrar/domains/:domain/auth-code',
    tbValidator('param', Type.Object({ domain: DomainNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registrar/domains/:domain/buy',
    tbValidator('param', Type.Object({ domain: DomainNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          autoRenew: Type.Boolean({
            description:
              'Whether the domain should be auto-renewed before it expires. This can be configured later through the Vercel Dashboard or the [Update auto-renew for a domain](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/update-auto-renew-for-a-domain) endpoint.',
          }),
          years: Type.Number({ description: 'The number of years to purchase the domain for.' }),
          expectedPrice: Type.Number({ minimum: 0.01 }),
          contactInformation: Type.Object(
            {
              firstName: NonEmptyTrimmedStringSchema,
              lastName: NonEmptyTrimmedStringSchema,
              email: EmailAddressSchema,
              phone: E164PhoneNumberSchema,
              address1: NonEmptyTrimmedStringSchema,
              address2: Type.Optional(NonEmptyTrimmedStringSchema),
              city: NonEmptyTrimmedStringSchema,
              state: NonEmptyTrimmedStringSchema,
              zip: NonEmptyTrimmedStringSchema,
              country: CountryCodeSchema,
              companyName: Type.Optional(NonEmptyTrimmedStringSchema),
              fax: Type.Optional(E164PhoneNumberSchema),
              additional: Type.Optional(Type.Object({})),
            },
            {
              additionalProperties: false,
              description:
                'The contact information for the domain. Some TLDs require additional contact information. Use the [Get contact info schema](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/get-contact-info-schema) endpoint to retrieve the required fields.',
            },
          ),
          languageCode: Type.Optional(
            Type.String({
              description:
                'The language code for the domain. For punycode domains, this must be provided. The list of supported language codes for a TLD can be retrieved from the [Get TLD](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/get-tld) endpoint.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registrar/domains/buy',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          domains: Type.Array(
            Type.Object(
              {
                domainName: DomainNameSchema,
                autoRenew: Type.Boolean({
                  description:
                    'Whether the domain should be auto-renewed before it expires. This can be configured later through the Vercel Dashboard or the [Update auto-renew for a domain](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/update-auto-renew-for-a-domain) endpoint.',
                }),
                years: Type.Number({
                  description: 'The number of years to purchase the domain for.',
                }),
                expectedPrice: Type.Number({ minimum: 0.01 }),
                languageCode: Type.Optional(
                  Type.String({
                    description:
                      'The language code for the domain. For punycode domains, this must be provided. The list of supported language codes for a TLD can be retrieved from the [Get TLD](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/get-tld) endpoint.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            { minItems: 1 },
          ),
          contactInformation: Type.Object(
            {
              firstName: NonEmptyTrimmedStringSchema,
              lastName: NonEmptyTrimmedStringSchema,
              email: EmailAddressSchema,
              phone: E164PhoneNumberSchema,
              address1: NonEmptyTrimmedStringSchema,
              address2: Type.Optional(NonEmptyTrimmedStringSchema),
              city: NonEmptyTrimmedStringSchema,
              state: NonEmptyTrimmedStringSchema,
              zip: NonEmptyTrimmedStringSchema,
              country: CountryCodeSchema,
              companyName: Type.Optional(NonEmptyTrimmedStringSchema),
              fax: Type.Optional(E164PhoneNumberSchema),
              additional: Type.Optional(Type.Object({})),
            },
            {
              additionalProperties: false,
              description:
                'The contact information for the domain. Some TLDs require additional contact information. Use the [Get contact info schema](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/get-contact-info-schema) endpoint to retrieve the required fields.',
            },
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/registrar/domains/:domain/transfer',
    tbValidator('param', Type.Object({ domain: DomainNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registrar/domains/:domain/transfer',
    tbValidator('param', Type.Object({ domain: DomainNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          authCode: Type.String({
            description:
              'The auth code for the domain. You must obtain this code from the losing registrar.',
          }),
          autoRenew: Type.Boolean({
            description:
              'Whether the domain should be auto-renewed before it expires. This can be configured later through the Vercel Dashboard or the [Update auto-renew for a domain](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/update-auto-renew-for-a-domain) endpoint.',
          }),
          years: Type.Number({
            description:
              'The number of years to renew the domain for once it is transferred in. This must be a valid number of transfer years for the TLD.',
          }),
          expectedPrice: Type.Number({ minimum: 0.01 }),
          contactInformation: Type.Object(
            {
              firstName: NonEmptyTrimmedStringSchema,
              lastName: NonEmptyTrimmedStringSchema,
              email: EmailAddressSchema,
              phone: E164PhoneNumberSchema,
              address1: NonEmptyTrimmedStringSchema,
              address2: Type.Optional(NonEmptyTrimmedStringSchema),
              city: NonEmptyTrimmedStringSchema,
              state: NonEmptyTrimmedStringSchema,
              zip: NonEmptyTrimmedStringSchema,
              country: CountryCodeSchema,
              companyName: Type.Optional(NonEmptyTrimmedStringSchema),
              fax: Type.Optional(E164PhoneNumberSchema),
            },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registrar/domains/:domain/renew',
    tbValidator('param', Type.Object({ domain: DomainNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          years: Type.Number({ description: 'The number of years to renew the domain for.' }),
          expectedPrice: Type.Number({ minimum: 0.01 }),
          contactInformation: Type.Optional(
            Type.Object(
              {
                firstName: NonEmptyTrimmedStringSchema,
                lastName: NonEmptyTrimmedStringSchema,
                email: EmailAddressSchema,
                phone: E164PhoneNumberSchema,
                address1: NonEmptyTrimmedStringSchema,
                address2: Type.Optional(NonEmptyTrimmedStringSchema),
                city: NonEmptyTrimmedStringSchema,
                state: NonEmptyTrimmedStringSchema,
                zip: NonEmptyTrimmedStringSchema,
                country: CountryCodeSchema,
                companyName: Type.Optional(NonEmptyTrimmedStringSchema),
                fax: Type.Optional(E164PhoneNumberSchema),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/registrar/domains/:domain/auto-renew',
    tbValidator('param', Type.Object({ domain: DomainNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ autoRenew: Type.Boolean() }, { additionalProperties: false }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/registrar/domains/:domain/nameservers',
    tbValidator('param', Type.Object({ domain: DomainNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ nameservers: Type.Array(NameserverSchema) }, { additionalProperties: false }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/registrar/domains/:domain/contact-verification',
    tbValidator('param', Type.Object({ domain: DomainNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/registrar/orders/:orderId',
    tbValidator('param', Type.Object({ orderId: OrderIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/domains/:domain/project-domains',
    tbValidator(
      'param',
      Type.Object({
        domain: Type.String({ description: 'The apex domain name.', examples: ['example.com'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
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
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log-drains/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/log-drains/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log-drains',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(Type.String({ pattern: '^[a-zA-z0-9_]+$' })),
        projectIdOrName: Type.Optional(Type.String()),
        includeMetadata: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeDeliveryStats: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/log-drains',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          deliveryFormat: Type.Union([Type.Literal('json'), Type.Literal('ndjson')], {
            description: 'The delivery log format',
            examples: ['json'],
          }),
          url: Type.String({
            format: 'uri',
            pattern: '^(http|https)?://',
            description: 'The log drain url',
          }),
          headers: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description: 'Headers to be sent together with the request',
            }),
          ),
          projectIds: Type.Optional(
            Type.Array(Type.String({ pattern: '^[a-zA-z0-9_]+$' }), { minItems: 1, maxItems: 50 }),
          ),
          sources: Type.Array(
            Type.Union([
              Type.Literal('static'),
              Type.Literal('lambda'),
              Type.Literal('build'),
              Type.Literal('edge'),
              Type.Literal('external'),
              Type.Literal('firewall'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
          environments: Type.Optional(
            Type.Array(Type.Union([Type.Literal('preview'), Type.Literal('production')]), {
              minItems: 1,
              uniqueItems: true,
            }),
          ),
          secret: Type.Optional(Type.String({ description: 'Custom secret of log drain' })),
          samplingRate: Type.Optional(
            Type.Number({
              minimum: 0.01,
              maximum: 1,
              multipleOf: 0.01,
              description:
                'The sampling rate for this log drain. It should be a percentage rate between 0 and 100. With max 2 decimal points',
            }),
          ),
          name: Type.Optional(Type.String({ description: 'The custom name of this log drain.' })),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/drains',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(Type.String()),
        includeMetadata: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeDeliveryStats: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/drains',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String(),
          projects: Type.Union([Type.Literal('some'), Type.Literal('all')]),
          projectIds: Type.Optional(Type.Array(Type.String())),
          filter: Type.Optional(
            Type.Object(
              {
                version: Type.String(),
                filter: Type.Union([
                  Type.Object(
                    {
                      type: Type.String(),
                      project: Type.Optional(
                        Type.Object(
                          { ids: Type.Optional(Type.Array(Type.String())) },
                          { additionalProperties: false },
                        ),
                      ),
                      log: Type.Optional(
                        Type.Object(
                          {
                            sources: Type.Optional(
                              Type.Array(
                                Type.Union([
                                  Type.Literal('build'),
                                  Type.Literal('edge'),
                                  Type.Literal('lambda'),
                                  Type.Literal('static'),
                                  Type.Literal('external'),
                                  Type.Literal('firewall'),
                                  Type.Literal('redirect'),
                                ]),
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      deployment: Type.Optional(
                        Type.Object(
                          {
                            environments: Type.Optional(
                              Type.Array(
                                Type.Union([Type.Literal('production'), Type.Literal('preview')]),
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Object(
                    { type: Type.String(), text: Type.String() },
                    { additionalProperties: false },
                  ),
                ]),
              },
              { additionalProperties: false },
            ),
          ),
          schemas: Type.Record(Type.String(), Type.Object({ version: Type.String() })),
          delivery: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  type: Type.String(),
                  endpoint: Type.String(),
                  compression: Type.Optional(
                    Type.Union([Type.Literal('gzip'), Type.Literal('none')]),
                  ),
                  encoding: Type.Union([Type.Literal('json'), Type.Literal('ndjson')]),
                  headers: Type.Record(Type.String(), Type.String()),
                  secret: Type.Optional(Type.String()),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  type: Type.String(),
                  endpoint: Type.Union([
                    Type.Object({ traces: Type.String() }, { additionalProperties: false }),
                  ]),
                  encoding: Type.Union([Type.Literal('proto'), Type.Literal('json')]),
                  headers: Type.Record(Type.String(), Type.String()),
                  secret: Type.Optional(Type.String()),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  type: Type.String(),
                  endpoint: Type.String(),
                  encoding: Type.Union([Type.Literal('json'), Type.Literal('ndjson')]),
                  compression: Type.Union([Type.Literal('gzip'), Type.Literal('none')]),
                  fileStructure: Type.Literal('hive'),
                  roleArn: Type.String(),
                  region: Type.String(),
                  serverSideEncryption: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('AES256'),
                        Type.Literal('aws:kms'),
                        Type.Literal('aws:kms:dsse'),
                      ],
                      { default: 'AES256' },
                    ),
                  ),
                  kmsKeyId: Type.Optional(Type.String()),
                  objectAcl: Type.Optional(
                    Type.Union([
                      Type.Literal('private'),
                      Type.Literal('bucket-owner-read'),
                      Type.Literal('bucket-owner-full-control'),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          sampling: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  type: Type.String(),
                  rate: Type.Number({
                    minimum: 0,
                    maximum: 1,
                    description: 'Sampling rate from 0 to 1 (e.g., 0.1 for 10%)',
                  }),
                  env: Type.Optional(
                    Type.Union([Type.Literal('production'), Type.Literal('preview')], {
                      description: 'Environment to apply sampling to',
                    }),
                  ),
                  requestPath: Type.Optional(
                    Type.String({
                      description: 'Request path prefix to apply the sampling rule to',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              { maxItems: 10 },
            ),
          ),
          transforms: Type.Optional(Type.Array(Type.Object({ id: Type.String() }))),
          source: Type.Optional(
            Type.Union([
              Type.Union([
                Type.Object(
                  {
                    kind: Type.Optional(Type.String({ default: 'integration' })),
                    externalResourceId: Type.String(),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    kind: Type.Optional(Type.String({ default: 'integration' })),
                    resourceId: Type.String(),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  { kind: Type.Optional(Type.String({ default: 'integration' })) },
                  { additionalProperties: false },
                ),
              ]),
              Type.Object(
                { kind: Type.Optional(Type.String({ default: 'self-served' })) },
                { additionalProperties: false },
              ),
            ]),
          ),
          enableAutoPause: Type.Optional(
            Type.Boolean({
              description:
                'Whether Vercel may pause the drain when most of its deliveries keep failing for 3 days. Defaults to `true`. Failure emails are sent either way.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/drains/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        includeMetadata: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeDeliveryStats: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/drains/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/drains/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(Type.String()),
          projects: Type.Optional(Type.Union([Type.Literal('some'), Type.Literal('all')])),
          projectIds: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
          filter: Type.Optional(
            Type.Union([
              Type.String(),
              Type.Object(
                {
                  version: Type.String(),
                  filter: Type.Union([
                    Type.Object(
                      {
                        type: Type.String(),
                        project: Type.Optional(
                          Type.Object(
                            { ids: Type.Optional(Type.Array(Type.String())) },
                            { additionalProperties: false },
                          ),
                        ),
                        log: Type.Optional(
                          Type.Object(
                            {
                              sources: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Literal('build'),
                                    Type.Literal('edge'),
                                    Type.Literal('lambda'),
                                    Type.Literal('static'),
                                    Type.Literal('external'),
                                    Type.Literal('firewall'),
                                    Type.Literal('redirect'),
                                  ]),
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        deployment: Type.Optional(
                          Type.Object(
                            {
                              environments: Type.Optional(
                                Type.Array(
                                  Type.Union([Type.Literal('production'), Type.Literal('preview')]),
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      { type: Type.String(), text: Type.String() },
                      { additionalProperties: false },
                    ),
                  ]),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          schemas: Type.Optional(
            Type.Record(Type.String(), Type.Object({ version: Type.String() })),
          ),
          delivery: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  type: Type.String(),
                  endpoint: Type.String(),
                  compression: Type.Optional(
                    Type.Union([Type.Literal('gzip'), Type.Literal('none')]),
                  ),
                  encoding: Type.Union([Type.Literal('json'), Type.Literal('ndjson')]),
                  headers: Type.Record(Type.String(), Type.String()),
                  secret: Type.Optional(Type.String()),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  type: Type.String(),
                  endpoint: Type.Union([
                    Type.Object({ traces: Type.String() }, { additionalProperties: false }),
                  ]),
                  encoding: Type.Union([Type.Literal('proto'), Type.Literal('json')]),
                  headers: Type.Record(Type.String(), Type.String()),
                  secret: Type.Optional(Type.String()),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  type: Type.String(),
                  endpoint: Type.String(),
                  encoding: Type.Union([Type.Literal('json'), Type.Literal('ndjson')]),
                  compression: Type.Union([Type.Literal('gzip'), Type.Literal('none')]),
                  fileStructure: Type.Literal('hive'),
                  roleArn: Type.String(),
                  region: Type.String(),
                  serverSideEncryption: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('AES256'),
                        Type.Literal('aws:kms'),
                        Type.Literal('aws:kms:dsse'),
                      ],
                      { default: 'AES256' },
                    ),
                  ),
                  kmsKeyId: Type.Optional(Type.String()),
                  objectAcl: Type.Optional(
                    Type.Union([
                      Type.Literal('private'),
                      Type.Literal('bucket-owner-read'),
                      Type.Literal('bucket-owner-full-control'),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          sampling: Type.Optional(
            Type.Union([
              Type.Array(
                Type.Object(
                  {
                    type: Type.String(),
                    rate: Type.Number({
                      minimum: 0,
                      maximum: 1,
                      description: 'Sampling rate from 0 to 1 (e.g., 0.1 for 10%)',
                    }),
                    env: Type.Optional(
                      Type.Union([Type.Literal('production'), Type.Literal('preview')], {
                        description: 'Environment to apply sampling to',
                      }),
                    ),
                    requestPath: Type.Optional(
                      Type.String({
                        description: 'Request path prefix to apply the sampling rule to',
                      }),
                    ),
                  },
                  { additionalProperties: false },
                ),
                { maxItems: 10 },
              ),
              Type.Null(),
            ]),
          ),
          transforms: Type.Optional(
            Type.Union([Type.Array(Type.Object({ id: Type.String() })), Type.Null()]),
          ),
          status: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
          source: Type.Optional(
            Type.Union([
              Type.Union([
                Type.Object(
                  {
                    kind: Type.Optional(Type.String({ default: 'integration' })),
                    externalResourceId: Type.String(),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    kind: Type.Optional(Type.String({ default: 'integration' })),
                    resourceId: Type.String(),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  { kind: Type.Optional(Type.String({ default: 'integration' })) },
                  { additionalProperties: false },
                ),
              ]),
              Type.Object(
                { kind: Type.Optional(Type.String({ default: 'self-served' })) },
                { additionalProperties: false },
              ),
            ]),
          ),
          enableAutoPause: Type.Optional(
            Type.Boolean({
              description:
                'Whether Vercel may pause the drain when most of its deliveries keep failing for 3 days. Defaults to `true`. Failure emails are sent either way.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/drains/test',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          schemas: Type.Record(Type.String(), Type.Object({ version: Type.String() })),
          delivery: Type.Union([
            Type.Object(
              {
                type: Type.String(),
                endpoint: Type.String(),
                compression: Type.Optional(
                  Type.Union([Type.Literal('gzip'), Type.Literal('none')]),
                ),
                encoding: Type.Union([Type.Literal('json'), Type.Literal('ndjson')]),
                headers: Type.Record(Type.String(), Type.String()),
                secret: Type.Optional(Type.String()),
              },
              { additionalProperties: false },
            ),
            Type.Object(
              {
                type: Type.String(),
                endpoint: Type.Union([
                  Type.Object({ traces: Type.String() }, { additionalProperties: false }),
                ]),
                encoding: Type.Union([Type.Literal('proto'), Type.Literal('json')]),
                headers: Type.Record(Type.String(), Type.String()),
                secret: Type.Optional(Type.String()),
              },
              { additionalProperties: false },
            ),
            Type.Object(
              {
                type: Type.String(),
                endpoint: Type.String(),
                encoding: Type.Union([Type.Literal('json'), Type.Literal('ndjson')]),
                compression: Type.Union([Type.Literal('gzip'), Type.Literal('none')]),
                fileStructure: Type.Literal('hive'),
                roleArn: Type.String(),
                region: Type.String(),
                serverSideEncryption: Type.Optional(
                  Type.Union(
                    [Type.Literal('AES256'), Type.Literal('aws:kms'), Type.Literal('aws:kms:dsse')],
                    { default: 'AES256' },
                  ),
                ),
                kmsKeyId: Type.Optional(Type.String()),
                objectAcl: Type.Optional(
                  Type.Union([
                    Type.Literal('private'),
                    Type.Literal('bucket-owner-read'),
                    Type.Literal('bucket-owner-full-control'),
                  ]),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/drives',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            description:
              'The project ID or name associated with the drives. Required unless using a Vercel OIDC token scoped to a project.',
            examples: ['prj_abc123'],
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '20',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.String({ description: 'Opaque pagination cursor from a previous response.' }),
        ),
        sortBy: Type.Optional(
          Type.Union([Type.Literal('createdAt'), Type.Literal('updatedAt'), Type.Literal('name')], {
            description: 'Field to sort drives by.',
            default: 'createdAt',
          }),
        ),
        namePrefix: Type.Optional(
          Type.String({
            description:
              'Filter drives whose name starts with this prefix. Only valid when sortBy=name.',
          }),
        ),
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description: 'Sort direction for results.',
            default: 'desc',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/drives/:nameOrId',
    tbValidator(
      'param',
      Type.Object({
        nameOrId: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          maxLength: 64,
          description: 'The drive name or ID.',
          examples: ['workspace'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            description:
              'The project ID or name associated with the drive. Required unless using a Vercel OIDC token scoped to a project.',
            examples: ['prj_abc123'],
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/drives/:nameOrId',
    tbValidator(
      'param',
      Type.Object({
        nameOrId: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          maxLength: 64,
          description: 'The drive name or ID.',
          examples: ['workspace'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            description:
              'The project ID or name associated with the drive. Required unless using a Vercel OIDC token scoped to a project.',
            examples: ['prj_abc123'],
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/drives/:name',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          maxLength: 64,
          description:
            'Name for the drive. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores).',
          examples: ['workspace'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          projectId: Type.Optional(
            Type.String({
              description:
                'The project ID or name to associate the drive with. Required unless using a Vercel OIDC token scoped to a project.',
              examples: ['prj_abc123'],
            }),
          ),
          maxSizeBytes: Type.Optional(
            Type.Integer({
              description:
                'Maximum drive size in bytes. Must be a multiple of 4096 bytes. Defaults to 1 TiB when omitted (1 GiB for Hobby). The maximum quota is 16 TiB. Request a quota above 16 TiB at https://vercel.com/help.',
            }),
          ),
          region: Type.Optional(
            Type.Union(
              [
                Type.Literal('iad1'),
                Type.Literal('sfo1'),
                Type.Literal('cle1'),
                Type.Literal('cdg1'),
                Type.Literal('fra1'),
                Type.Literal('arn1'),
                Type.Literal('sin1'),
                Type.Literal('pdx1'),
                Type.Literal('lhr1'),
                Type.Literal('icn1'),
                Type.Literal('bom1'),
                Type.Literal('cpt1'),
                Type.Literal('dub1'),
                Type.Literal('gru1'),
                Type.Literal('hkg1'),
                Type.Literal('syd1'),
                Type.Literal('yul1'),
                Type.Literal('hnd1'),
                Type.Literal('kix1'),
              ],
              {
                description: 'Region where the drive is stored. Defaults to iad1.',
                examples: ['iad1'],
                default: 'iad1',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/drives/:name/fork',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          maxLength: 64,
          description: 'Name of the source drive to fork.',
          examples: ['workspace'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            description:
              'The project ID or name associated with the drive. Required unless using a Vercel OIDC token scoped to a project.',
            examples: ['prj_abc123'],
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({
            pattern: '^[a-zA-Z0-9_-]+$',
            maxLength: 64,
            description:
              'Name for the forked drive. Must be unique per project and URL-safe (alphanumeric, hyphens, underscores).',
            examples: ['workspace-fork'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/edge-cache/invalidate-by-tags',
    tbValidator(
      'query',
      Type.Object({
        projectIdOrName: Type.String(),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          tags: Type.Union([
            Type.Array(Type.String({ maxLength: 256 }), { minItems: 1, maxItems: 16 }),
            Type.String({ maxLength: 8196 }),
          ]),
          target: Type.Optional(Type.Union([Type.Literal('production'), Type.Literal('preview')])),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/edge-cache/dangerously-delete-by-tags',
    tbValidator(
      'query',
      Type.Object({
        projectIdOrName: Type.String(),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          revalidationDeadlineSeconds: Type.Optional(
            Type.Integer({ minimum: 0, maximum: 31536000 }),
          ),
          tags: Type.Union([
            Type.Array(Type.String({ maxLength: 256 }), { minItems: 1, maxItems: 16 }),
            Type.String({ maxLength: 8196 }),
          ]),
          target: Type.Optional(Type.Union([Type.Literal('production'), Type.Literal('preview')])),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/edge-cache/invalidate-by-src-images',
    tbValidator(
      'query',
      Type.Object({
        projectIdOrName: Type.String(),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { srcImages: Type.Array(Type.String(), { minItems: 1, maxItems: 8 }) },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/edge-cache/dangerously-delete-by-src-images',
    tbValidator(
      'query',
      Type.Object({
        projectIdOrName: Type.String(),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          revalidationDeadlineSeconds: Type.Optional(
            Type.Integer({ minimum: 0, maximum: 31536000 }),
          ),
          srcImages: Type.Array(Type.String(), { minItems: 1, maxItems: 8 }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/global-config',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/global-config',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        slug: Type.String({ pattern: '^[\\w-]+$', maxLength: 64 }),
        items: Type.Optional(Type.Record(Type.String(), Type.Any())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/global-config/:edgeConfigId',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/global-config/:edgeConfigId',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ slug: Type.String({ pattern: '^[\\w-]+$', maxLength: 64 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/global-config/:edgeConfigId',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/global-config/:edgeConfigId/items',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String({ pattern: '^ecfg_' }) })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/global-config/:edgeConfigId/items',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String({ pattern: '^ecfg_' }) })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          items: Type.Array(
            Type.Union([
              Type.Union([
                Type.Object({
                  operation: Type.Literal('create'),
                  key: Type.Unknown(),
                  value: Type.Unknown(),
                }),
                Type.Object({
                  operation: Type.Union([Type.Literal('update'), Type.Literal('upsert')]),
                  key: Type.Unknown(),
                  value: Type.Unknown(),
                }),
                Type.Object({
                  operation: Type.Union([Type.Literal('update'), Type.Literal('upsert')]),
                  key: Type.Unknown(),
                  description: Type.Unknown(),
                }),
                Type.Object({ operation: Type.Literal('delete'), key: Type.Unknown() }),
              ]),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/global-config/:edgeConfigId/schema',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/global-config/:edgeConfigId/schema',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        dryRun: Type.Optional(Type.String()),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator('json', Type.Object({ definition: Type.Any() }, { additionalProperties: false })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/global-config/:edgeConfigId/schema',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/global-config/:edgeConfigId/item/:edgeConfigItemKey',
    tbValidator(
      'param',
      Type.Object({
        edgeConfigId: Type.String({ pattern: '^ecfg_' }),
        edgeConfigItemKey: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/global-config/:edgeConfigId/tokens',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/global-config/:edgeConfigId/tokens',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String({ pattern: '^ecfg_' }) })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator('json', Type.Union([Type.Any(), Type.Any()])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/global-config/:edgeConfigId/token/:token',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String(), token: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/global-config/:edgeConfigId/token',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String({ pattern: '^ecfg_' }) })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-vercel-global-config-token': Type.String({
          description: 'The Global Config token to look up.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/global-config/:edgeConfigId/token',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String({ pattern: '^ecfg_' }) })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ label: Type.String({ maxLength: 52 }) }, { additionalProperties: false }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/global-config/:edgeConfigId/backups/:edgeConfigBackupVersionId',
    tbValidator(
      'param',
      Type.Object({ edgeConfigId: Type.String(), edgeConfigBackupVersionId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/global-config/:edgeConfigId/backups/:edgeConfigBackupVersionId/restore',
    tbValidator(
      'param',
      Type.Object({
        edgeConfigId: Type.String({ pattern: '^ecfg_' }),
        edgeConfigBackupVersionId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/global-config/:edgeConfigId/backups',
    tbValidator('param', Type.Object({ edgeConfigId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        next: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        metadata: Type.Optional(Type.String()),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/env',
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        projectId: Type.Optional(
          Type.String({
            description: 'Filter SharedEnvVariables that belong to a project',
            examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'],
          }),
        ),
        ids: Type.Optional(
          Type.String({
            description: 'Filter SharedEnvVariables based on comma separated ids',
            examples: ['env_2WjyKQmM8ZnGcJsPWMrHRHrE,env_2WjyKQmM8ZnGcJsPWMrHRCRV'],
          }),
        ),
        exclude_ids: Type.Optional(
          Type.String({
            description: 'Filter SharedEnvVariables based on comma separated ids',
            examples: ['env_2WjyKQmM8ZnGcJsPWMrHRHrE,env_2WjyKQmM8ZnGcJsPWMrHRCRV'],
          }),
        ),
        'exclude-ids': Type.Optional(
          Type.String({
            description: 'Filter SharedEnvVariables based on comma separated ids',
            examples: ['env_2WjyKQmM8ZnGcJsPWMrHRHrE,env_2WjyKQmM8ZnGcJsPWMrHRCRV'],
          }),
        ),
        exclude_projectId: Type.Optional(
          Type.String({
            description: 'Filter SharedEnvVariables that belong to a project',
            examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'],
          }),
        ),
        'exclude-projectId': Type.Optional(
          Type.String({
            description: 'Filter SharedEnvVariables that belong to a project',
            examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'],
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/env',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator('json', Type.Union([Type.Any(), Type.Any(), Type.Any()])),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/env',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ids: Type.Array(Type.String(), {
          description: 'IDs of the Shared Environment Variables to delete',
          examples: [['env_abc123', 'env_abc124']],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/env',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          updates: Type.Record(
            Type.String(),
            Type.Object(
              {
                key: Type.Optional(
                  Type.String({
                    description: 'The name of the Shared Environment Variable',
                    examples: ['API_URL'],
                  }),
                ),
                value: Type.Optional(
                  Type.String({
                    description: 'The value of the Shared Environment Variable',
                    examples: ['https://api.vercel.com'],
                  }),
                ),
                target: Type.Optional(
                  Type.Array(
                    Type.Union([
                      Type.Literal('production'),
                      Type.Literal('preview'),
                      Type.Literal('development'),
                    ]),
                    {
                      description: 'The target environment of the Shared Environment Variable',
                      examples: [['production', 'preview']],
                    },
                  ),
                ),
                projectId: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Associate a Shared Environment Variable to projects.',
                    examples: [['prj_2WjyKQmM8ZnGcJsPWMrHRHrE', 'prj_2WjyKQmM8ZnGcJsPWMrHRCRV']],
                  }),
                ),
                projectIdUpdates: Type.Optional(
                  Type.Object(
                    {
                      link: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'Project IDs to add to this environment variable',
                          examples: [['prj_2WjyKQmM8ZnGcJsPWMrHRHrE']],
                        }),
                      ),
                      unlink: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'Project IDs to remove from this environment variable',
                          examples: [['prj_2WjyKQmM8ZnGcJsPWMrHRCRV']],
                        }),
                      ),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'Incrementally update project linking without specifying the full list',
                    },
                  ),
                ),
                type: Type.Optional(
                  Type.Union([Type.Literal('encrypted'), Type.Literal('sensitive')], {
                    description: 'The new type of the Shared Environment Variable',
                    examples: ['encrypted'],
                  }),
                ),
                comment: Type.Optional(
                  Type.String({
                    maxLength: 500,
                    description:
                      'A comment to add context on what this Shared Environment Variable is for',
                    examples: ['database connection string for production'],
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            {
              description:
                'An object where each key is an environment variable ID (not the key name) and the value is the update to apply',
              examples: [
                {
                  env_2WjyKQmM8ZnGcJsPWMrHRHrE: {
                    key: 'API_URL',
                    value: 'https://api.vercel.com',
                    target: ['production', 'preview'],
                    projectIdUpdates: { link: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'] },
                  },
                },
              ],
            },
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/env/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          description:
            'The unique ID for the Shared Environment Variable to get the decrypted value.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/env/:id/unlink/:projectId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          description:
            'The unique ID for the Shared Environment Variable to unlink from the project.',
        }),
        projectId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/events/types',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectIdOrName/feature-flags/overrides/sign',
    tbValidator(
      'param',
      Type.Object({ projectIdOrName: Type.String({ description: 'The project id or name' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          overrides: Type.Object(
            {},
            { maxProperties: 100, description: 'The value of each overridden flag, by flag key' },
          ),
          environment: Type.Optional(
            Type.String({
              pattern: '^[a-z0-9-]{1,64}$',
              description:
                'production, preview, development or the slug of a custom environment. Defaults to the environment of a Vercel OIDC token.',
            }),
          ),
          ttl: Type.Optional(
            Type.Integer({
              minimum: 60,
              maximum: 86400,
              description:
                'Seconds until the overrides expire. Defaults to one hour, at most one day.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:projectIdOrName/feature-flags/flags',
    tbValidator(
      'param',
      Type.Object({ projectIdOrName: Type.String({ description: 'The project id or name' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        state: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('archived')], {
            description: 'The state of the flags to retrieve. Defaults to `active`.',
          }),
        ),
        withMetadata: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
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
        cursor: Type.Optional(Type.String({ description: 'Pagination cursor to continue from.' })),
        search: Type.Optional(
          Type.String({
            maxLength: 256,
            description: 'Search flags by their slug or description. Case-insensitive.',
          }),
        ),
        tags: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Filter flags by tag. Repeat the parameter for multiple tags (all must match).',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:projectIdOrName/feature-flags/flags',
    tbValidator(
      'param',
      Type.Object({ projectIdOrName: Type.String({ description: 'The project id or name' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          environments: Type.Object(
            {
              production: Type.Object(
                {
                  active: Type.Boolean(),
                  reuse: Type.Optional(
                    Type.Object(
                      {
                        active: Type.Boolean({ description: 'Whether the reuse is active or not' }),
                        environment: Type.String({ description: 'The environment to link to' }),
                      },
                      {
                        additionalProperties: false,
                        description:
                          "Allows linking this environment to another environment so this flag will be evaluated with the other flag's configuration",
                      },
                    ),
                  ),
                  targets: Type.Optional(
                    Type.Record(
                      Type.String(),
                      Type.Record(
                        Type.String(),
                        Type.Record(
                          Type.String(),
                          Type.Array(
                            Type.Object(
                              { note: Type.Optional(Type.String()), value: Type.String() },
                              { additionalProperties: false },
                            ),
                            { maxItems: 10000 },
                          ),
                        ),
                      ),
                      {
                        description:
                          "Allows assigning targets to variants while bypassing the flag's rules",
                      },
                    ),
                  ),
                  pausedOutcome: Type.Object(
                    { type: Type.Any(), variantId: Type.String() },
                    { additionalProperties: false },
                  ),
                  rules: Type.Array(
                    Type.Object(
                      {
                        id: Type.String(),
                        conditions: Type.Array(
                          Type.Object(
                            {
                              lhs: Type.Union([
                                Type.Object({ type: Type.Any() }, { additionalProperties: false }),
                                Type.Object(
                                  {
                                    type: Type.Any(),
                                    kind: Type.String(),
                                    attribute: Type.String(),
                                  },
                                  { additionalProperties: false },
                                ),
                              ]),
                              cmp: Type.Union([
                                Type.Literal('eq'),
                                Type.Literal('!eq'),
                                Type.Literal('oneOf'),
                                Type.Literal('!oneOf'),
                                Type.Literal('containsAllOf'),
                                Type.Literal('containsAnyOf'),
                                Type.Literal('containsNoneOf'),
                                Type.Literal('startsWith'),
                                Type.Literal('!startsWith'),
                                Type.Literal('endsWith'),
                                Type.Literal('!endsWith'),
                                Type.Literal('contains'),
                                Type.Literal('!contains'),
                                Type.Literal('ex'),
                                Type.Literal('!ex'),
                                Type.Literal('gt'),
                                Type.Literal('gte'),
                                Type.Literal('lt'),
                                Type.Literal('lte'),
                                Type.Literal('regex'),
                                Type.Literal('!regex'),
                                Type.Literal('before'),
                                Type.Literal('after'),
                              ]),
                              rhs: Type.Optional(
                                Type.Union([
                                  Type.Object(
                                    {
                                      type: Type.Union([
                                        Type.Literal('list/inline'),
                                        Type.Literal('list'),
                                      ]),
                                      items: Type.Array(
                                        Type.Union([
                                          Type.Object(
                                            {
                                              label: Type.Optional(Type.String()),
                                              note: Type.Optional(Type.String()),
                                              value: Type.Number(),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          Type.Object(
                                            {
                                              label: Type.Optional(Type.String()),
                                              note: Type.Optional(Type.String()),
                                              value: Type.String(),
                                            },
                                            { additionalProperties: false },
                                          ),
                                        ]),
                                        { maxItems: 10000 },
                                      ),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.Object(
                                    {
                                      type: Type.Any(),
                                      pattern: Type.String(),
                                      flags: Type.String(),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.String(),
                                  Type.Number(),
                                  Type.Boolean(),
                                ]),
                              ),
                              cmpOptions: Type.Optional(
                                Type.Object(
                                  { ignoreCase: Type.Optional(Type.Boolean()) },
                                  { additionalProperties: false },
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        outcome: Type.Union([
                          Type.Object(
                            { type: Type.Any(), variantId: Type.String() },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              type: Type.Any(),
                              base: Type.Object(
                                { type: Type.Any(), kind: Type.String(), attribute: Type.String() },
                                { additionalProperties: false },
                              ),
                              weights: Type.Record(Type.String(), Type.Number(), {
                                description: 'The distribution for each variant',
                              }),
                              defaultVariantId: Type.String({
                                description:
                                  'This variant will be used when the base attribute does not exist',
                              }),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              type: Type.Any(),
                              base: Type.Object(
                                { type: Type.Any(), kind: Type.String(), attribute: Type.String() },
                                { additionalProperties: false },
                              ),
                              startTimestamp: Type.Number({
                                description: 'Epoch ms when the rollout begins',
                              }),
                              rollFromVariantId: Type.String({
                                description: 'The variant to roll away from',
                              }),
                              rollToVariantId: Type.String({
                                description: 'The variant to roll towards',
                              }),
                              defaultVariantId: Type.String({
                                description:
                                  'This variant will be used when the base attribute does not exist',
                              }),
                              slots: Type.Array(
                                Type.Object(
                                  {
                                    promille: Type.Number({
                                      minimum: 0,
                                      maximum: 100000,
                                      description:
                                        'Promille of traffic for rollToVariant (0-100_000, where 1_000 = 1%)',
                                    }),
                                    durationMs: Type.Number({
                                      minimum: 0,
                                      description:
                                        'How long this promille is served in ms before moving to the next slot.',
                                    }),
                                  },
                                  { additionalProperties: false },
                                ),
                                {
                                  minItems: 1,
                                  description:
                                    'Each slot defines a promille and how long it is served for. After all slots expire, finalPromille is served indefinitely (100% when omitted). The final percentage does not need its own slot.',
                                },
                              ),
                              finalPromille: Type.Optional(
                                Type.Number({
                                  minimum: 0,
                                  maximum: 100000,
                                  description:
                                    'Traffic for rollToVariant after all slots expire (0-100_000, where 1_000 = 1%). Defaults to 100_000 (100%). Set 50_000 to end at 50%.',
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ]),
                      },
                      { additionalProperties: false },
                    ),
                    { maxItems: 10000 },
                  ),
                  fallthrough: Type.Union([
                    Type.Object(
                      { type: Type.Any(), variantId: Type.String() },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        type: Type.Any(),
                        base: Type.Object(
                          { type: Type.Any(), kind: Type.String(), attribute: Type.String() },
                          { additionalProperties: false },
                        ),
                        weights: Type.Record(Type.String(), Type.Number(), {
                          description: 'The distribution for each variant',
                        }),
                        defaultVariantId: Type.String({
                          description:
                            'This variant will be used when the base attribute does not exist',
                        }),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        type: Type.Any(),
                        base: Type.Object(
                          { type: Type.Any(), kind: Type.String(), attribute: Type.String() },
                          { additionalProperties: false },
                        ),
                        startTimestamp: Type.Number({
                          description: 'Epoch ms when the rollout begins',
                        }),
                        rollFromVariantId: Type.String({
                          description: 'The variant to roll away from',
                        }),
                        rollToVariantId: Type.String({
                          description: 'The variant to roll towards',
                        }),
                        defaultVariantId: Type.String({
                          description:
                            'This variant will be used when the base attribute does not exist',
                        }),
                        slots: Type.Array(
                          Type.Object(
                            {
                              promille: Type.Number({
                                minimum: 0,
                                maximum: 100000,
                                description:
                                  'Promille of traffic for rollToVariant (0-100_000, where 1_000 = 1%)',
                              }),
                              durationMs: Type.Number({
                                minimum: 0,
                                description:
                                  'How long this promille is served in ms before moving to the next slot.',
                              }),
                            },
                            { additionalProperties: false },
                          ),
                          {
                            minItems: 1,
                            description:
                              'Each slot defines a promille and how long it is served for. After all slots expire, finalPromille is served indefinitely (100% when omitted). The final percentage does not need its own slot.',
                          },
                        ),
                        finalPromille: Type.Optional(
                          Type.Number({
                            minimum: 0,
                            maximum: 100000,
                            description:
                              'Traffic for rollToVariant after all slots expire (0-100_000, where 1_000 = 1%). Defaults to 100_000 (100%). Set 50_000 to end at 50%.',
                          }),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ]),
                  revision: Type.Optional(
                    Type.Number({ description: 'The revision of the environment config' }),
                  ),
                },
                { additionalProperties: false },
              ),
              preview: Type.Object(
                {
                  active: Type.Boolean(),
                  reuse: Type.Optional(
                    Type.Object(
                      {
                        active: Type.Boolean({ description: 'Whether the reuse is active or not' }),
                        environment: Type.String({ description: 'The environment to link to' }),
                      },
                      {
                        additionalProperties: false,
                        description:
                          "Allows linking this environment to another environment so this flag will be evaluated with the other flag's configuration",
                      },
                    ),
                  ),
                  targets: Type.Optional(
                    Type.Record(
                      Type.String(),
                      Type.Record(
                        Type.String(),
                        Type.Record(
                          Type.String(),
                          Type.Array(
                            Type.Object(
                              { note: Type.Optional(Type.String()), value: Type.String() },
                              { additionalProperties: false },
                            ),
                            { maxItems: 10000 },
                          ),
                        ),
                      ),
                      {
                        description:
                          "Allows assigning targets to variants while bypassing the flag's rules",
                      },
                    ),
                  ),
                  pausedOutcome: Type.Object(
                    { type: Type.Any(), variantId: Type.String() },
                    { additionalProperties: false },
                  ),
                  rules: Type.Array(
                    Type.Object(
                      {
                        id: Type.String(),
                        conditions: Type.Array(
                          Type.Object(
                            {
                              lhs: Type.Union([
                                Type.Object({ type: Type.Any() }, { additionalProperties: false }),
                                Type.Object(
                                  {
                                    type: Type.Any(),
                                    kind: Type.String(),
                                    attribute: Type.String(),
                                  },
                                  { additionalProperties: false },
                                ),
                              ]),
                              cmp: Type.Union([
                                Type.Literal('eq'),
                                Type.Literal('!eq'),
                                Type.Literal('oneOf'),
                                Type.Literal('!oneOf'),
                                Type.Literal('containsAllOf'),
                                Type.Literal('containsAnyOf'),
                                Type.Literal('containsNoneOf'),
                                Type.Literal('startsWith'),
                                Type.Literal('!startsWith'),
                                Type.Literal('endsWith'),
                                Type.Literal('!endsWith'),
                                Type.Literal('contains'),
                                Type.Literal('!contains'),
                                Type.Literal('ex'),
                                Type.Literal('!ex'),
                                Type.Literal('gt'),
                                Type.Literal('gte'),
                                Type.Literal('lt'),
                                Type.Literal('lte'),
                                Type.Literal('regex'),
                                Type.Literal('!regex'),
                                Type.Literal('before'),
                                Type.Literal('after'),
                              ]),
                              rhs: Type.Optional(
                                Type.Union([
                                  Type.Object(
                                    {
                                      type: Type.Union([
                                        Type.Literal('list/inline'),
                                        Type.Literal('list'),
                                      ]),
                                      items: Type.Array(
                                        Type.Union([
                                          Type.Object(
                                            {
                                              label: Type.Optional(Type.String()),
                                              note: Type.Optional(Type.String()),
                                              value: Type.Number(),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          Type.Object(
                                            {
                                              label: Type.Optional(Type.String()),
                                              note: Type.Optional(Type.String()),
                                              value: Type.String(),
                                            },
                                            { additionalProperties: false },
                                          ),
                                        ]),
                                        { maxItems: 10000 },
                                      ),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.Object(
                                    {
                                      type: Type.Any(),
                                      pattern: Type.String(),
                                      flags: Type.String(),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.String(),
                                  Type.Number(),
                                  Type.Boolean(),
                                ]),
                              ),
                              cmpOptions: Type.Optional(
                                Type.Object(
                                  { ignoreCase: Type.Optional(Type.Boolean()) },
                                  { additionalProperties: false },
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        outcome: Type.Union([
                          Type.Object(
                            { type: Type.Any(), variantId: Type.String() },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              type: Type.Any(),
                              base: Type.Object(
                                { type: Type.Any(), kind: Type.String(), attribute: Type.String() },
                                { additionalProperties: false },
                              ),
                              weights: Type.Record(Type.String(), Type.Number(), {
                                description: 'The distribution for each variant',
                              }),
                              defaultVariantId: Type.String({
                                description:
                                  'This variant will be used when the base attribute does not exist',
                              }),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              type: Type.Any(),
                              base: Type.Object(
                                { type: Type.Any(), kind: Type.String(), attribute: Type.String() },
                                { additionalProperties: false },
                              ),
                              startTimestamp: Type.Number({
                                description: 'Epoch ms when the rollout begins',
                              }),
                              rollFromVariantId: Type.String({
                                description: 'The variant to roll away from',
                              }),
                              rollToVariantId: Type.String({
                                description: 'The variant to roll towards',
                              }),
                              defaultVariantId: Type.String({
                                description:
                                  'This variant will be used when the base attribute does not exist',
                              }),
                              slots: Type.Array(
                                Type.Object(
                                  {
                                    promille: Type.Number({
                                      minimum: 0,
                                      maximum: 100000,
                                      description:
                                        'Promille of traffic for rollToVariant (0-100_000, where 1_000 = 1%)',
                                    }),
                                    durationMs: Type.Number({
                                      minimum: 0,
                                      description:
                                        'How long this promille is served in ms before moving to the next slot.',
                                    }),
                                  },
                                  { additionalProperties: false },
                                ),
                                {
                                  minItems: 1,
                                  description:
                                    'Each slot defines a promille and how long it is served for. After all slots expire, finalPromille is served indefinitely (100% when omitted). The final percentage does not need its own slot.',
                                },
                              ),
                              finalPromille: Type.Optional(
                                Type.Number({
                                  minimum: 0,
                                  maximum: 100000,
                                  description:
                                    'Traffic for rollToVariant after all slots expire (0-100_000, where 1_000 = 1%). Defaults to 100_000 (100%). Set 50_000 to end at 50%.',
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ]),
                      },
                      { additionalProperties: false },
                    ),
                    { maxItems: 10000 },
                  ),
                  fallthrough: Type.Union([
                    Type.Object(
                      { type: Type.Any(), variantId: Type.String() },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        type: Type.Any(),
                        base: Type.Object(
                          { type: Type.Any(), kind: Type.String(), attribute: Type.String() },
                          { additionalProperties: false },
                        ),
                        weights: Type.Record(Type.String(), Type.Number(), {
                          description: 'The distribution for each variant',
                        }),
                        defaultVariantId: Type.String({
                          description:
                            'This variant will be used when the base attribute does not exist',
                        }),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        type: Type.Any(),
                        base: Type.Object(
                          { type: Type.Any(), kind: Type.String(), attribute: Type.String() },
                          { additionalProperties: false },
                        ),
                        startTimestamp: Type.Number({
                          description: 'Epoch ms when the rollout begins',
                        }),
                        rollFromVariantId: Type.String({
                          description: 'The variant to roll away from',
                        }),
                        rollToVariantId: Type.String({
                          description: 'The variant to roll towards',
                        }),
                        defaultVariantId: Type.String({
                          description:
                            'This variant will be used when the base attribute does not exist',
                        }),
                        slots: Type.Array(
                          Type.Object(
                            {
                              promille: Type.Number({
                                minimum: 0,
                                maximum: 100000,
                                description:
                                  'Promille of traffic for rollToVariant (0-100_000, where 1_000 = 1%)',
                              }),
                              durationMs: Type.Number({
                                minimum: 0,
                                description:
                                  'How long this promille is served in ms before moving to the next slot.',
                              }),
                            },
                            { additionalProperties: false },
                          ),
                          {
                            minItems: 1,
                            description:
                              'Each slot defines a promille and how long it is served for. After all slots expire, finalPromille is served indefinitely (100% when omitted). The final percentage does not need its own slot.',
                          },
                        ),
                        finalPromille: Type.Optional(
                          Type.Number({
                            minimum: 0,
                            maximum: 100000,
                            description:
                              'Traffic for rollToVariant after all slots expire (0-100_000, where 1_000 = 1%). Defaults to 100_000 (100%). Set 50_000 to end at 50%.',
                          }),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ]),
                  revision: Type.Optional(
                    Type.Number({ description: 'The revision of the environment config' }),
                  ),
                },
                { additionalProperties: false },
              ),
              development: Type.Object(
                {
                  active: Type.Boolean(),
                  reuse: Type.Optional(
                    Type.Object(
                      {
                        active: Type.Boolean({ description: 'Whether the reuse is active or not' }),
                        environment: Type.String({ description: 'The environment to link to' }),
                      },
                      {
                        additionalProperties: false,
                        description:
                          "Allows linking this environment to another environment so this flag will be evaluated with the other flag's configuration",
                      },
                    ),
                  ),
                  targets: Type.Optional(
                    Type.Record(
                      Type.String(),
                      Type.Record(
                        Type.String(),
                        Type.Record(
                          Type.String(),
                          Type.Array(
                            Type.Object(
                              { note: Type.Optional(Type.String()), value: Type.String() },
                              { additionalProperties: false },
                            ),
                            { maxItems: 10000 },
                          ),
                        ),
                      ),
                      {
                        description:
                          "Allows assigning targets to variants while bypassing the flag's rules",
                      },
                    ),
                  ),
                  pausedOutcome: Type.Object(
                    { type: Type.Any(), variantId: Type.String() },
                    { additionalProperties: false },
                  ),
                  rules: Type.Array(
                    Type.Object(
                      {
                        id: Type.String(),
                        conditions: Type.Array(
                          Type.Object(
                            {
                              lhs: Type.Union([
                                Type.Object({ type: Type.Any() }, { additionalProperties: false }),
                                Type.Object(
                                  {
                                    type: Type.Any(),
                                    kind: Type.String(),
                                    attribute: Type.String(),
                                  },
                                  { additionalProperties: false },
                                ),
                              ]),
                              cmp: Type.Union([
                                Type.Literal('eq'),
                                Type.Literal('!eq'),
                                Type.Literal('oneOf'),
                                Type.Literal('!oneOf'),
                                Type.Literal('containsAllOf'),
                                Type.Literal('containsAnyOf'),
                                Type.Literal('containsNoneOf'),
                                Type.Literal('startsWith'),
                                Type.Literal('!startsWith'),
                                Type.Literal('endsWith'),
                                Type.Literal('!endsWith'),
                                Type.Literal('contains'),
                                Type.Literal('!contains'),
                                Type.Literal('ex'),
                                Type.Literal('!ex'),
                                Type.Literal('gt'),
                                Type.Literal('gte'),
                                Type.Literal('lt'),
                                Type.Literal('lte'),
                                Type.Literal('regex'),
                                Type.Literal('!regex'),
                                Type.Literal('before'),
                                Type.Literal('after'),
                              ]),
                              rhs: Type.Optional(
                                Type.Union([
                                  Type.Object(
                                    {
                                      type: Type.Union([
                                        Type.Literal('list/inline'),
                                        Type.Literal('list'),
                                      ]),
                                      items: Type.Array(
                                        Type.Union([
                                          Type.Object(
                                            {
                                              label: Type.Optional(Type.String()),
                                              note: Type.Optional(Type.String()),
                                              value: Type.Number(),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          Type.Object(
                                            {
                                              label: Type.Optional(Type.String()),
                                              note: Type.Optional(Type.String()),
                                              value: Type.String(),
                                            },
                                            { additionalProperties: false },
                                          ),
                                        ]),
                                        { maxItems: 10000 },
                                      ),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.Object(
                                    {
                                      type: Type.Any(),
                                      pattern: Type.String(),
                                      flags: Type.String(),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.String(),
                                  Type.Number(),
                                  Type.Boolean(),
                                ]),
                              ),
                              cmpOptions: Type.Optional(
                                Type.Object(
                                  { ignoreCase: Type.Optional(Type.Boolean()) },
                                  { additionalProperties: false },
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        outcome: Type.Union([
                          Type.Object(
                            { type: Type.Any(), variantId: Type.String() },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              type: Type.Any(),
                              base: Type.Object(
                                { type: Type.Any(), kind: Type.String(), attribute: Type.String() },
                                { additionalProperties: false },
                              ),
                              weights: Type.Record(Type.String(), Type.Number(), {
                                description: 'The distribution for each variant',
                              }),
                              defaultVariantId: Type.String({
                                description:
                                  'This variant will be used when the base attribute does not exist',
                              }),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              type: Type.Any(),
                              base: Type.Object(
                                { type: Type.Any(), kind: Type.String(), attribute: Type.String() },
                                { additionalProperties: false },
                              ),
                              startTimestamp: Type.Number({
                                description: 'Epoch ms when the rollout begins',
                              }),
                              rollFromVariantId: Type.String({
                                description: 'The variant to roll away from',
                              }),
                              rollToVariantId: Type.String({
                                description: 'The variant to roll towards',
                              }),
                              defaultVariantId: Type.String({
                                description:
                                  'This variant will be used when the base attribute does not exist',
                              }),
                              slots: Type.Array(
                                Type.Object(
                                  {
                                    promille: Type.Number({
                                      minimum: 0,
                                      maximum: 100000,
                                      description:
                                        'Promille of traffic for rollToVariant (0-100_000, where 1_000 = 1%)',
                                    }),
                                    durationMs: Type.Number({
                                      minimum: 0,
                                      description:
                                        'How long this promille is served in ms before moving to the next slot.',
                                    }),
                                  },
                                  { additionalProperties: false },
                                ),
                                {
                                  minItems: 1,
                                  description:
                                    'Each slot defines a promille and how long it is served for. After all slots expire, finalPromille is served indefinitely (100% when omitted). The final percentage does not need its own slot.',
                                },
                              ),
                              finalPromille: Type.Optional(
                                Type.Number({
                                  minimum: 0,
                                  maximum: 100000,
                                  description:
                                    'Traffic for rollToVariant after all slots expire (0-100_000, where 1_000 = 1%). Defaults to 100_000 (100%). Set 50_000 to end at 50%.',
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ]),
                      },
                      { additionalProperties: false },
                    ),
                    { maxItems: 10000 },
                  ),
                  fallthrough: Type.Union([
                    Type.Object(
                      { type: Type.Any(), variantId: Type.String() },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        type: Type.Any(),
                        base: Type.Object(
                          { type: Type.Any(), kind: Type.String(), attribute: Type.String() },
                          { additionalProperties: false },
                        ),
                        weights: Type.Record(Type.String(), Type.Number(), {
                          description: 'The distribution for each variant',
                        }),
                        defaultVariantId: Type.String({
                          description:
                            'This variant will be used when the base attribute does not exist',
                        }),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        type: Type.Any(),
                        base: Type.Object(
                          { type: Type.Any(), kind: Type.String(), attribute: Type.String() },
                          { additionalProperties: false },
                        ),
                        startTimestamp: Type.Number({
                          description: 'Epoch ms when the rollout begins',
                        }),
                        rollFromVariantId: Type.String({
                          description: 'The variant to roll away from',
                        }),
                        rollToVariantId: Type.String({
                          description: 'The variant to roll towards',
                        }),
                        defaultVariantId: Type.String({
                          description:
                            'This variant will be used when the base attribute does not exist',
                        }),
                        slots: Type.Array(
                          Type.Object(
                            {
                              promille: Type.Number({
                                minimum: 0,
                                maximum: 100000,
                                description:
                                  'Promille of traffic for rollToVariant (0-100_000, where 1_000 = 1%)',
                              }),
                              durationMs: Type.Number({
                                minimum: 0,
                                description:
                                  'How long this promille is served in ms before moving to the next slot.',
                              }),
                            },
                            { additionalProperties: false },
                          ),
                          {
                            minItems: 1,
                            description:
                              'Each slot defines a promille and how long it is served for. After all slots expire, finalPromille is served indefinitely (100% when omitted). The final percentage does not need its own slot.',
                          },
                        ),
                        finalPromille: Type.Optional(
                          Type.Number({
                            minimum: 0,
                            maximum: 100000,
                            description:
                              'Traffic for rollToVariant after all slots expire (0-100_000, where 1_000 = 1%). Defaults to 100_000 (100%). Set 50_000 to end at 50%.',
                          }),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ]),
                  revision: Type.Optional(
                    Type.Number({ description: 'The revision of the environment config' }),
                  ),
                },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false },
          ),
          slug: Type.String({
            pattern: '^[a-zA-Z0-9_-]{1,512}$',
            description:
              'A unique (per project) key for the flag, composed of letters, numbers, dashes, and underscores',
          }),
          kind: Type.Union(
            [
              Type.Literal('boolean'),
              Type.Literal('string'),
              Type.Literal('number'),
              Type.Literal('json'),
            ],
            { description: 'The kind of flag' },
          ),
          variants: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  id: Type.String({ description: 'The id of the variant' }),
                  label: Type.Optional(Type.String({ description: 'A label for the variant' })),
                  description: Type.Optional(
                    Type.String({ description: 'A description of the variant' }),
                  ),
                  value: Type.Union([
                    Type.String(),
                    Type.Number(),
                    Type.Boolean(),
                    Type.Object({}),
                    Type.Array(Type.Any()),
                    Type.String(),
                  ]),
                },
                { additionalProperties: false },
              ),
              { description: 'The variants of the flag' },
            ),
          ),
          seed: Type.Optional(
            Type.Number({
              minimum: 0,
              maximum: 2147483647,
              description:
                'A random seed to prevent split points in different flags from having the same targets',
            }),
          ),
          description: Type.Optional(Type.String({ description: 'A description of the flag' })),
          state: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('archived')])),
          maintainerIds: Type.Optional(
            Type.Array(Type.String({ maxLength: 24 }), {
              maxItems: 5,
              description: 'The user ids of the maintainers of the flag',
            }),
          ),
          permanent: Type.Optional(
            Type.Boolean({
              description:
                'Whether this flag is marked as permanent, indicating it should not be removed',
            }),
          ),
          tags: Type.Optional(
            Type.Array(Type.String({ maxLength: 64 }), {
              maxItems: 20,
              uniqueItems: true,
              description: 'Tags for categorizing the flag',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:projectIdOrName/feature-flags/flags/:flagIdOrSlug',
    tbValidator(
      'param',
      Type.Object({
        projectIdOrName: Type.String({ description: 'The project id or name' }),
        flagIdOrSlug: Type.String({ description: 'The flag id or name' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ifMatch: Type.Optional(
          Type.String({
            description: 'Etag to match, can be used interchangeably with the `if-match` header',
          }),
        ),
        withMetadata: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:projectIdOrName/feature-flags/flags/:flagIdOrSlug',
    tbValidator(
      'param',
      Type.Object({
        projectIdOrName: Type.String({ description: 'The project id or name' }),
        flagIdOrSlug: Type.String({ description: 'The flag id or name' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ifMatch: Type.Optional(
          Type.String({
            description: 'Etag to match, can be used interchangeably with the `if-match` header',
          }),
        ),
        withMetadata: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:projectIdOrName/feature-flags/flags/:flagIdOrSlug',
    tbValidator(
      'param',
      Type.Object({
        projectIdOrName: Type.String({ description: 'The project id or name' }),
        flagIdOrSlug: Type.String({ description: 'The flag id or name' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ifMatch: Type.Optional(
          Type.String({
            description: 'Etag to match, can be used interchangeably with the `if-match` header',
          }),
        ),
        withMetadata: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          createdBy: Type.Optional(Type.String({ description: 'The user who created this patch' })),
          message: Type.Optional(
            Type.String({ description: 'Additional message for this version' }),
          ),
          variants: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  id: Type.String({ description: 'The id of the variant' }),
                  label: Type.Optional(Type.String({ description: 'A label for the variant' })),
                  description: Type.Optional(
                    Type.String({ description: 'A description of the variant' }),
                  ),
                  value: Type.Union([
                    Type.String(),
                    Type.Number(),
                    Type.Boolean(),
                    Type.Object({}),
                    Type.Array(Type.Any()),
                    Type.String(),
                  ]),
                },
                { additionalProperties: false },
              ),
              { description: 'The variants of the flag' },
            ),
          ),
          environments: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Object(
                {
                  active: Type.Boolean(),
                  reuse: Type.Optional(
                    Type.Object(
                      {
                        active: Type.Boolean({ description: 'Whether the reuse is active or not' }),
                        environment: Type.String({ description: 'The environment to link to' }),
                      },
                      {
                        additionalProperties: false,
                        description:
                          "Allows linking this environment to another environment so this flag will be evaluated with the other flag's configuration",
                      },
                    ),
                  ),
                  targets: Type.Optional(
                    Type.Record(
                      Type.String(),
                      Type.Record(
                        Type.String(),
                        Type.Record(
                          Type.String(),
                          Type.Array(
                            Type.Object(
                              { note: Type.Optional(Type.String()), value: Type.String() },
                              { additionalProperties: false },
                            ),
                            { maxItems: 10000 },
                          ),
                        ),
                      ),
                      {
                        description:
                          "Allows assigning targets to variants while bypassing the flag's rules",
                      },
                    ),
                  ),
                  pausedOutcome: Type.Object(
                    { type: Type.Any(), variantId: Type.String() },
                    { additionalProperties: false },
                  ),
                  rules: Type.Array(
                    Type.Object(
                      {
                        id: Type.String(),
                        conditions: Type.Array(
                          Type.Object(
                            {
                              lhs: Type.Union([
                                Type.Object({ type: Type.Any() }, { additionalProperties: false }),
                                Type.Object(
                                  {
                                    type: Type.Any(),
                                    kind: Type.String(),
                                    attribute: Type.String(),
                                  },
                                  { additionalProperties: false },
                                ),
                              ]),
                              cmp: Type.Union([
                                Type.Literal('eq'),
                                Type.Literal('!eq'),
                                Type.Literal('oneOf'),
                                Type.Literal('!oneOf'),
                                Type.Literal('containsAllOf'),
                                Type.Literal('containsAnyOf'),
                                Type.Literal('containsNoneOf'),
                                Type.Literal('startsWith'),
                                Type.Literal('!startsWith'),
                                Type.Literal('endsWith'),
                                Type.Literal('!endsWith'),
                                Type.Literal('contains'),
                                Type.Literal('!contains'),
                                Type.Literal('ex'),
                                Type.Literal('!ex'),
                                Type.Literal('gt'),
                                Type.Literal('gte'),
                                Type.Literal('lt'),
                                Type.Literal('lte'),
                                Type.Literal('regex'),
                                Type.Literal('!regex'),
                                Type.Literal('before'),
                                Type.Literal('after'),
                              ]),
                              rhs: Type.Optional(
                                Type.Union([
                                  Type.Object(
                                    {
                                      type: Type.Union([
                                        Type.Literal('list/inline'),
                                        Type.Literal('list'),
                                      ]),
                                      items: Type.Array(
                                        Type.Union([
                                          Type.Object(
                                            {
                                              label: Type.Optional(Type.String()),
                                              note: Type.Optional(Type.String()),
                                              value: Type.Number(),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          Type.Object(
                                            {
                                              label: Type.Optional(Type.String()),
                                              note: Type.Optional(Type.String()),
                                              value: Type.String(),
                                            },
                                            { additionalProperties: false },
                                          ),
                                        ]),
                                        { maxItems: 10000 },
                                      ),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.Object(
                                    {
                                      type: Type.Any(),
                                      pattern: Type.String(),
                                      flags: Type.String(),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.String(),
                                  Type.Number(),
                                  Type.Boolean(),
                                ]),
                              ),
                              cmpOptions: Type.Optional(
                                Type.Object(
                                  { ignoreCase: Type.Optional(Type.Boolean()) },
                                  { additionalProperties: false },
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        outcome: Type.Union([
                          Type.Object(
                            { type: Type.Any(), variantId: Type.String() },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              type: Type.Any(),
                              base: Type.Object(
                                { type: Type.Any(), kind: Type.String(), attribute: Type.String() },
                                { additionalProperties: false },
                              ),
                              weights: Type.Record(Type.String(), Type.Number(), {
                                description: 'The distribution for each variant',
                              }),
                              defaultVariantId: Type.String({
                                description:
                                  'This variant will be used when the base attribute does not exist',
                              }),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              type: Type.Any(),
                              base: Type.Object(
                                { type: Type.Any(), kind: Type.String(), attribute: Type.String() },
                                { additionalProperties: false },
                              ),
                              startTimestamp: Type.Number({
                                description: 'Epoch ms when the rollout begins',
                              }),
                              rollFromVariantId: Type.String({
                                description: 'The variant to roll away from',
                              }),
                              rollToVariantId: Type.String({
                                description: 'The variant to roll towards',
                              }),
                              defaultVariantId: Type.String({
                                description:
                                  'This variant will be used when the base attribute does not exist',
                              }),
                              slots: Type.Array(
                                Type.Object(
                                  {
                                    promille: Type.Number({
                                      minimum: 0,
                                      maximum: 100000,
                                      description:
                                        'Promille of traffic for rollToVariant (0-100_000, where 1_000 = 1%)',
                                    }),
                                    durationMs: Type.Number({
                                      minimum: 0,
                                      description:
                                        'How long this promille is served in ms before moving to the next slot.',
                                    }),
                                  },
                                  { additionalProperties: false },
                                ),
                                {
                                  minItems: 1,
                                  description:
                                    'Each slot defines a promille and how long it is served for. After all slots expire, finalPromille is served indefinitely (100% when omitted). The final percentage does not need its own slot.',
                                },
                              ),
                              finalPromille: Type.Optional(
                                Type.Number({
                                  minimum: 0,
                                  maximum: 100000,
                                  description:
                                    'Traffic for rollToVariant after all slots expire (0-100_000, where 1_000 = 1%). Defaults to 100_000 (100%). Set 50_000 to end at 50%.',
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ]),
                      },
                      { additionalProperties: false },
                    ),
                    { maxItems: 10000 },
                  ),
                  fallthrough: Type.Union([
                    Type.Object(
                      { type: Type.Any(), variantId: Type.String() },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        type: Type.Any(),
                        base: Type.Object(
                          { type: Type.Any(), kind: Type.String(), attribute: Type.String() },
                          { additionalProperties: false },
                        ),
                        weights: Type.Record(Type.String(), Type.Number(), {
                          description: 'The distribution for each variant',
                        }),
                        defaultVariantId: Type.String({
                          description:
                            'This variant will be used when the base attribute does not exist',
                        }),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Object(
                      {
                        type: Type.Any(),
                        base: Type.Object(
                          { type: Type.Any(), kind: Type.String(), attribute: Type.String() },
                          { additionalProperties: false },
                        ),
                        startTimestamp: Type.Number({
                          description: 'Epoch ms when the rollout begins',
                        }),
                        rollFromVariantId: Type.String({
                          description: 'The variant to roll away from',
                        }),
                        rollToVariantId: Type.String({
                          description: 'The variant to roll towards',
                        }),
                        defaultVariantId: Type.String({
                          description:
                            'This variant will be used when the base attribute does not exist',
                        }),
                        slots: Type.Array(
                          Type.Object(
                            {
                              promille: Type.Number({
                                minimum: 0,
                                maximum: 100000,
                                description:
                                  'Promille of traffic for rollToVariant (0-100_000, where 1_000 = 1%)',
                              }),
                              durationMs: Type.Number({
                                minimum: 0,
                                description:
                                  'How long this promille is served in ms before moving to the next slot.',
                              }),
                            },
                            { additionalProperties: false },
                          ),
                          {
                            minItems: 1,
                            description:
                              'Each slot defines a promille and how long it is served for. After all slots expire, finalPromille is served indefinitely (100% when omitted). The final percentage does not need its own slot.',
                          },
                        ),
                        finalPromille: Type.Optional(
                          Type.Number({
                            minimum: 0,
                            maximum: 100000,
                            description:
                              'Traffic for rollToVariant after all slots expire (0-100_000, where 1_000 = 1%). Defaults to 100_000 (100%). Set 50_000 to end at 50%.',
                          }),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ]),
                  revision: Type.Optional(
                    Type.Number({ description: 'The revision of the environment config' }),
                  ),
                },
                { additionalProperties: false },
              ),
              {
                maxProperties: 10,
                description: 'The configuration for the flag in different environments',
              },
            ),
          ),
          seed: Type.Optional(
            Type.Number({
              minimum: 0,
              maximum: 2147483647,
              description:
                'A random seed to prevent split points in different flags from having the same targets',
            }),
          ),
          description: Type.Optional(Type.String({ description: 'A description of the flag' })),
          state: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('archived')])),
          maintainerIds: Type.Optional(
            Type.Array(Type.String({ maxLength: 24 }), {
              maxItems: 5,
              description: 'The user ids of the maintainers of the flag',
            }),
          ),
          permanent: Type.Optional(
            Type.Boolean({
              description:
                'Whether this flag is marked as permanent, indicating it should not be removed',
            }),
          ),
          tags: Type.Optional(
            Type.Array(Type.String({ maxLength: 64 }), {
              maxItems: 20,
              uniqueItems: true,
              description: 'Tags for categorizing the flag',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:projectIdOrName/feature-flags/flags/:flagIdOrSlug/versions',
    tbValidator(
      'param',
      Type.Object({ projectIdOrName: Type.String(), flagIdOrSlug: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '20',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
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
        cursor: Type.Optional(Type.String({ description: 'Pagination cursor' })),
        environment: Type.Optional(Type.String({ description: 'Environment to filter by' })),
        withMetadata: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:projectIdOrName/feature-flags/settings',
    tbValidator(
      'param',
      Type.Object({ projectIdOrName: Type.String({ description: 'The project id or name' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:projectIdOrName/feature-flags/settings',
    tbValidator(
      'param',
      Type.Object({ projectIdOrName: Type.String({ description: 'The project id or name' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          entities: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  kind: Type.String({ maxLength: 128 }),
                  label: Type.String({ maxLength: 128 }),
                  attributes: Type.Array(
                    Type.Object(
                      {
                        key: Type.String({ maxLength: 128 }),
                        type: Type.String({ maxLength: 128 }),
                        labels: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                label: Type.String({ maxLength: 128 }),
                                value: Type.String({ maxLength: 128 }),
                              },
                              { additionalProperties: false },
                            ),
                            { maxItems: 1000 },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    { maxItems: 32 },
                  ),
                },
                { additionalProperties: false },
              ),
              { maxItems: 32 },
            ),
          ),
          environments: Type.Optional(
            Type.Array(Type.String(), { description: 'The environments to sync' }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:projectIdOrName/feature-flags/labels',
    tbValidator('param', Type.Object({ projectIdOrName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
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
        cursor: Type.Optional(
          Type.String({
            maxLength: 4096,
            description: 'The continuation cursor from the previous response.',
          }),
        ),
        search: Type.Optional(
          Type.String({
            maxLength: 128,
            description: 'Case-insensitive substring search on the value and label.',
          }),
        ),
        entityKind: Type.String({ maxLength: 128 }),
        attributeKey: Type.String({ maxLength: 128 }),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:projectIdOrName/feature-flags/labels/counts',
    tbValidator('param', Type.Object({ projectIdOrName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        entityKind: Type.Optional(Type.String({ maxLength: 128 })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 20,
              () => 'must be <= 20',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.String({
            maxLength: 4096,
            description: 'The continuation cursor from the previous response.',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectIdOrName/feature-flags/labels/lookup',
    tbValidator('param', Type.Object({ projectIdOrName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          items: Type.Array(
            Type.Object(
              {
                value: Type.String({ maxLength: 128 }),
                entityKind: Type.String({ maxLength: 128 }),
                attributeKey: Type.String({ maxLength: 128 }),
              },
              { additionalProperties: false },
            ),
            { minItems: 1, maxItems: 100 },
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:teamId/feature-flags/settings',
    tbValidator(
      'param',
      Type.Object({ teamId: Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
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
        cursor: Type.Optional(Type.String({ description: 'Pagination cursor to continue from.' })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:teamId/feature-flags/flags',
    tbValidator(
      'param',
      Type.Object({ teamId: Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        state: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('archived')], {
            description: 'The state of the flags to retrieve. Defaults to `active`.',
          }),
        ),
        withMetadata: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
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
        cursor: Type.Optional(Type.String({ description: 'Pagination cursor to continue from.' })),
        search: Type.Optional(
          Type.String({
            maxLength: 256,
            description: 'Search flags by their slug or description. Case-insensitive.',
          }),
        ),
        kind: Type.Optional(
          Type.Union(
            [
              Type.Literal('boolean'),
              Type.Literal('string'),
              Type.Literal('number'),
              Type.Literal('json'),
            ],
            { description: 'The kind of flags to retrieve.' },
          ),
        ),
        tags: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Filter flags by tag. Repeat the parameter for multiple tags (all must match).',
          }),
        ),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:projectIdOrName/feature-flags/segments',
    tbValidator(
      'param',
      Type.Object({ projectIdOrName: Type.String({ description: 'The project id or name' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        withMetadata: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:projectIdOrName/feature-flags/segments',
    tbValidator(
      'param',
      Type.Object({ projectIdOrName: Type.String({ description: 'The project id or name' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          slug: Type.String(),
          createdBy: Type.Optional(
            Type.String({ description: 'The entity who created the segment' }),
          ),
          label: Type.String(),
          description: Type.Optional(Type.String()),
          data: Type.Object(
            {
              rules: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      id: Type.String(),
                      conditions: Type.Array(
                        Type.Object(
                          {
                            lhs: Type.Union([
                              Type.Object({ type: Type.Any() }, { additionalProperties: false }),
                              Type.Object(
                                { type: Type.Any(), kind: Type.String(), attribute: Type.String() },
                                { additionalProperties: false },
                              ),
                            ]),
                            cmp: Type.Union([
                              Type.Literal('eq'),
                              Type.Literal('!eq'),
                              Type.Literal('oneOf'),
                              Type.Literal('!oneOf'),
                              Type.Literal('containsAllOf'),
                              Type.Literal('containsAnyOf'),
                              Type.Literal('containsNoneOf'),
                              Type.Literal('startsWith'),
                              Type.Literal('!startsWith'),
                              Type.Literal('endsWith'),
                              Type.Literal('!endsWith'),
                              Type.Literal('contains'),
                              Type.Literal('!contains'),
                              Type.Literal('ex'),
                              Type.Literal('!ex'),
                              Type.Literal('gt'),
                              Type.Literal('gte'),
                              Type.Literal('lt'),
                              Type.Literal('lte'),
                              Type.Literal('regex'),
                              Type.Literal('!regex'),
                              Type.Literal('before'),
                              Type.Literal('after'),
                            ]),
                            rhs: Type.Optional(
                              Type.Union([
                                Type.Object(
                                  {
                                    type: Type.Union([
                                      Type.Literal('list/inline'),
                                      Type.Literal('list'),
                                    ]),
                                    items: Type.Array(
                                      Type.Union([
                                        Type.Object(
                                          {
                                            label: Type.Optional(Type.String()),
                                            note: Type.Optional(Type.String()),
                                            value: Type.Number(),
                                          },
                                          { additionalProperties: false },
                                        ),
                                        Type.Object(
                                          {
                                            label: Type.Optional(Type.String()),
                                            note: Type.Optional(Type.String()),
                                            value: Type.String(),
                                          },
                                          { additionalProperties: false },
                                        ),
                                      ]),
                                      { maxItems: 10000 },
                                    ),
                                  },
                                  { additionalProperties: false },
                                ),
                                Type.Object(
                                  {
                                    type: Type.Any(),
                                    pattern: Type.String(),
                                    flags: Type.String(),
                                  },
                                  { additionalProperties: false },
                                ),
                                Type.String(),
                                Type.Number(),
                                Type.Boolean(),
                              ]),
                            ),
                            cmpOptions: Type.Optional(
                              Type.Object(
                                { ignoreCase: Type.Optional(Type.Boolean()) },
                                { additionalProperties: false },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      outcome: Type.Union([
                        Type.Object({ type: Type.Any() }, { additionalProperties: false }),
                        Type.Object(
                          {
                            type: Type.Any(),
                            base: Type.Object(
                              { type: Type.Any(), kind: Type.String(), attribute: Type.String() },
                              { additionalProperties: false },
                            ),
                            passPromille: Type.Number(),
                          },
                          { additionalProperties: false },
                        ),
                      ]),
                    },
                    { additionalProperties: false },
                  ),
                  { maxItems: 10000 },
                ),
              ),
              include: Type.Optional(
                Type.Record(
                  Type.String(),
                  Type.Record(
                    Type.String(),
                    Type.Array(
                      Type.Object(
                        { note: Type.Optional(Type.String()), value: Type.String() },
                        { additionalProperties: false },
                      ),
                      { maxItems: 10000 },
                    ),
                  ),
                ),
              ),
              exclude: Type.Optional(
                Type.Record(
                  Type.String(),
                  Type.Record(
                    Type.String(),
                    Type.Array(
                      Type.Object(
                        { note: Type.Optional(Type.String()), value: Type.String() },
                        { additionalProperties: false },
                      ),
                      { maxItems: 10000 },
                    ),
                  ),
                ),
              ),
            },
            { additionalProperties: false, description: 'The data of the segment' },
          ),
          hint: Type.String(),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:projectIdOrName/feature-flags/segments/:segmentIdOrSlug',
    tbValidator(
      'param',
      Type.Object({
        projectIdOrName: Type.String({ description: 'The project id or name' }),
        segmentIdOrSlug: Type.String({ description: 'The segment slug' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        withMetadata: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:projectIdOrName/feature-flags/segments/:segmentIdOrSlug',
    tbValidator(
      'param',
      Type.Object({
        projectIdOrName: Type.String({ description: 'The project id or name' }),
        segmentIdOrSlug: Type.String({ description: 'The segment slug' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        withMetadata: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:projectIdOrName/feature-flags/segments/:segmentIdOrSlug',
    tbValidator(
      'param',
      Type.Object({
        projectIdOrName: Type.String({ description: 'The project id or name' }),
        segmentIdOrSlug: Type.String({ description: 'The segment slug' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        withMetadata: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          operations: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  action: Type.Union([Type.Literal('add'), Type.Literal('remove')]),
                  field: Type.Union([Type.Literal('include'), Type.Literal('exclude')]),
                  entity: Type.String(),
                  attribute: Type.String(),
                  value: Type.Object(
                    { note: Type.Optional(Type.String()), value: Type.String() },
                    { additionalProperties: false },
                  ),
                },
                { additionalProperties: false },
              ),
            ),
          ),
          label: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          data: Type.Optional(
            Type.Object(
              {
                rules: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        id: Type.String(),
                        conditions: Type.Array(
                          Type.Object(
                            {
                              lhs: Type.Union([
                                Type.Object({ type: Type.Any() }, { additionalProperties: false }),
                                Type.Object(
                                  {
                                    type: Type.Any(),
                                    kind: Type.String(),
                                    attribute: Type.String(),
                                  },
                                  { additionalProperties: false },
                                ),
                              ]),
                              cmp: Type.Union([
                                Type.Literal('eq'),
                                Type.Literal('!eq'),
                                Type.Literal('oneOf'),
                                Type.Literal('!oneOf'),
                                Type.Literal('containsAllOf'),
                                Type.Literal('containsAnyOf'),
                                Type.Literal('containsNoneOf'),
                                Type.Literal('startsWith'),
                                Type.Literal('!startsWith'),
                                Type.Literal('endsWith'),
                                Type.Literal('!endsWith'),
                                Type.Literal('contains'),
                                Type.Literal('!contains'),
                                Type.Literal('ex'),
                                Type.Literal('!ex'),
                                Type.Literal('gt'),
                                Type.Literal('gte'),
                                Type.Literal('lt'),
                                Type.Literal('lte'),
                                Type.Literal('regex'),
                                Type.Literal('!regex'),
                                Type.Literal('before'),
                                Type.Literal('after'),
                              ]),
                              rhs: Type.Optional(
                                Type.Union([
                                  Type.Object(
                                    {
                                      type: Type.Union([
                                        Type.Literal('list/inline'),
                                        Type.Literal('list'),
                                      ]),
                                      items: Type.Array(
                                        Type.Union([
                                          Type.Object(
                                            {
                                              label: Type.Optional(Type.String()),
                                              note: Type.Optional(Type.String()),
                                              value: Type.Number(),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          Type.Object(
                                            {
                                              label: Type.Optional(Type.String()),
                                              note: Type.Optional(Type.String()),
                                              value: Type.String(),
                                            },
                                            { additionalProperties: false },
                                          ),
                                        ]),
                                        { maxItems: 10000 },
                                      ),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.Object(
                                    {
                                      type: Type.Any(),
                                      pattern: Type.String(),
                                      flags: Type.String(),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.String(),
                                  Type.Number(),
                                  Type.Boolean(),
                                ]),
                              ),
                              cmpOptions: Type.Optional(
                                Type.Object(
                                  { ignoreCase: Type.Optional(Type.Boolean()) },
                                  { additionalProperties: false },
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        outcome: Type.Union([
                          Type.Object({ type: Type.Any() }, { additionalProperties: false }),
                          Type.Object(
                            {
                              type: Type.Any(),
                              base: Type.Object(
                                { type: Type.Any(), kind: Type.String(), attribute: Type.String() },
                                { additionalProperties: false },
                              ),
                              passPromille: Type.Number(),
                            },
                            { additionalProperties: false },
                          ),
                        ]),
                      },
                      { additionalProperties: false },
                    ),
                    { maxItems: 10000 },
                  ),
                ),
                include: Type.Optional(
                  Type.Record(
                    Type.String(),
                    Type.Record(
                      Type.String(),
                      Type.Array(
                        Type.Object(
                          { note: Type.Optional(Type.String()), value: Type.String() },
                          { additionalProperties: false },
                        ),
                        { maxItems: 10000 },
                      ),
                    ),
                  ),
                ),
                exclude: Type.Optional(
                  Type.Record(
                    Type.String(),
                    Type.Record(
                      Type.String(),
                      Type.Array(
                        Type.Object(
                          { note: Type.Optional(Type.String()), value: Type.String() },
                          { additionalProperties: false },
                        ),
                        { maxItems: 10000 },
                      ),
                    ),
                  ),
                ),
              },
              { additionalProperties: false, description: 'The data of the segment' },
            ),
          ),
          hint: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/deployments/:deploymentId/feature-flags',
    tbValidator('param', Type.Object({ deploymentId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:projectIdOrName/feature-flags/sdk-keys',
    tbValidator(
      'param',
      Type.Object({ projectIdOrName: Type.String({ description: 'The project id or name' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:projectIdOrName/feature-flags/sdk-keys',
    tbValidator(
      'param',
      Type.Object({ projectIdOrName: Type.String({ description: 'The project id or name' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          sdkKeyType: Type.Literal('server'),
          environment: Type.String(),
          label: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:projectIdOrName/feature-flags/sdk-keys/:hashKey',
    tbValidator(
      'param',
      Type.Object({
        projectIdOrName: Type.String({ description: 'The project id or name' }),
        hashKey: Type.String({ description: 'The SDK key hash key to delete' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:projectIdOrName/feature-flags/connections',
    tbValidator(
      'param',
      Type.Object({ projectIdOrName: Type.String({ description: 'The project id or name' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        role: Type.Optional(
          Type.Union([Type.Literal('source'), Type.Literal('consumer')], {
            description:
              'List connections where this project is the source (default) or the consumer',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:projectIdOrName/feature-flags/connections',
    tbValidator(
      'param',
      Type.Object({ projectIdOrName: Type.String({ description: 'The project id or name' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          consumerProjectId: Type.String({
            description: 'The project in the same team that may read the flags of this project',
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:projectIdOrName/feature-flags/connections/:consumerProjectId',
    tbValidator(
      'param',
      Type.Object({
        projectIdOrName: Type.String({ description: 'The project id or name' }),
        consumerProjectId: Type.String({ description: 'The connected consumer project id' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/git-namespaces',
    tbValidator(
      'query',
      Type.Object({
        host: Type.Optional(
          Type.String({
            description:
              'The custom Git host if using a custom Git provider, like GitHub Enterprise Server',
            examples: ['ghes-test.now.systems'],
          }),
        ),
        provider: Type.Optional(
          Type.Union([
            Type.Literal('github'),
            Type.Literal('github-limited'),
            Type.Literal('github-custom-host'),
            Type.Literal('gitlab'),
            Type.Literal('bitbucket'),
          ]),
        ),
        viewerMetadata: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/search-repo',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        namespaceId: Type.Optional(
          Type.Union([
            Type.Union([
              Type.String(),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ]),
            Type.Null(),
          ]),
        ),
        provider: Type.Optional(
          Type.Union([
            Type.Literal('github'),
            Type.Literal('github-limited'),
            Type.Literal('github-custom-host'),
            Type.Literal('gitlab'),
            Type.Literal('bitbucket'),
            Type.Literal('cursor-origin'),
          ]),
        ),
        installationId: Type.Optional(Type.String()),
        host: Type.Optional(
          Type.String({
            description:
              'The custom Git host if using a custom Git provider, like GitHub Enterprise Server',
            examples: ['ghes-test.now.systems'],
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/integration/:integrationIdOrSlug/products/:productIdOrSlug/plans',
    tbValidator(
      'param',
      Type.Object({ integrationIdOrSlug: Type.String(), productIdOrSlug: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        integrationConfigurationId: Type.Optional(Type.String()),
        metadata: Type.Optional(Type.String()),
        source: Type.Optional(
          Type.Union([
            Type.Literal('marketplace'),
            Type.Literal('deploy-button'),
            Type.Literal('external'),
            Type.Literal('v0'),
            Type.Literal('resource-claims'),
            Type.Literal('cli'),
            Type.Literal('oauth'),
            Type.Literal('backoffice'),
            Type.Literal('import-recommended-integrations'),
            Type.Literal('project-overview-recommended-integrations'),
            Type.Literal('organization'),
          ]),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/integrations/installations/:integrationConfigurationId/resources/:resourceId/connections',
    tbValidator(
      'param',
      Type.Object({ integrationConfigurationId: Type.String(), resourceId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        projectId: Type.String(),
        envVarEnvironments: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Union([
                Type.Literal('production'),
                Type.Literal('preview'),
                Type.Literal('development'),
              ]),
              Type.String(),
            ]),
          ),
        ),
        makeEnvVarsSensitive: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/installations/:integrationConfigurationId',
    tbValidator('param', Type.Object({ integrationConfigurationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          status: Type.Optional(
            Type.Union([
              Type.Literal('ready'),
              Type.Literal('pending'),
              Type.Literal('onboarding'),
              Type.Literal('suspended'),
              Type.Literal('resumed'),
              Type.Literal('uninstalled'),
              Type.Literal('error'),
            ]),
          ),
          externalId: Type.Optional(Type.String()),
          billingPlan: Type.Optional(
            Type.Object({
              id: Type.String(),
              type: Type.Union([Type.Literal('prepayment'), Type.Literal('subscription')]),
              name: Type.String(),
              description: Type.Optional(Type.String()),
              paymentMethodRequired: Type.Optional(Type.Boolean()),
              cost: Type.Optional(Type.String()),
              details: Type.Optional(
                Type.Array(
                  Type.Object(
                    { label: Type.String(), value: Type.Optional(Type.String()) },
                    { additionalProperties: false },
                  ),
                ),
              ),
              highlightedDetails: Type.Optional(
                Type.Array(
                  Type.Object(
                    { label: Type.String(), value: Type.Optional(Type.String()) },
                    { additionalProperties: false },
                  ),
                ),
              ),
              effectiveDate: Type.Optional(Type.String()),
            }),
          ),
          notification: Type.Optional(
            Type.Union(
              [
                Type.Object({
                  level: Type.Union([
                    Type.Literal('info'),
                    Type.Literal('warn'),
                    Type.Literal('error'),
                  ]),
                  title: Type.String(),
                  message: Type.Optional(Type.String()),
                  href: Type.Optional(Type.String({ format: 'uri', pattern: '^https?://|^sso:' })),
                }),
                Type.String(),
              ],
              {
                description:
                  'A notification to display to your customer. Send `null` to clear the current notification.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/installations/:integrationConfigurationId/account',
    tbValidator('param', Type.Object({ integrationConfigurationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/installations/:integrationConfigurationId/member/:memberId',
    tbValidator(
      'param',
      Type.Object({ integrationConfigurationId: Type.String(), memberId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/installations/:integrationConfigurationId/credentials/rotate',
    tbValidator('param', Type.Object({ integrationConfigurationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { client_secret: Type.String({ maxLength: 512 }), client_id: Type.Optional(Type.String()) },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/installations/:integrationConfigurationId/credentials/revoke',
    tbValidator('param', Type.Object({ integrationConfigurationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          token: Type.String({ maxLength: 512 }),
          client_secret: Type.String({ maxLength: 512 }),
          client_id: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/installations/:integrationConfigurationId/events',
    tbValidator('param', Type.Object({ integrationConfigurationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          event: Type.Union([
            Type.Object(
              {
                type: Type.Literal('installation.updated'),
                billingPlanId: Type.Optional(
                  Type.String({ description: 'The installation-level billing plan ID' }),
                ),
              },
              { additionalProperties: false },
            ),
            Type.Object(
              {
                type: Type.Literal('resource.updated'),
                productId: Type.Optional(
                  Type.String({ description: 'Partner-provided product slug or id' }),
                ),
                resourceId: Type.String({ description: 'Partner provided resource ID' }),
              },
              { additionalProperties: false },
            ),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/installations/:integrationConfigurationId/resources',
    tbValidator('param', Type.Object({ integrationConfigurationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/installations/:integrationConfigurationId/resources/:resourceId',
    tbValidator(
      'param',
      Type.Object({
        integrationConfigurationId: Type.String({
          description:
            'The ID of the integration configuration (installation) the resource belongs to',
        }),
        resourceId: Type.String({
          description: 'The ID provided by the 3rd party provider for the given resource',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/installations/:integrationConfigurationId/resources/:resourceId',
    tbValidator(
      'param',
      Type.Object({ integrationConfigurationId: Type.String(), resourceId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          ownership: Type.Optional(
            Type.Union([Type.Literal('owned'), Type.Literal('linked'), Type.Literal('sandbox')]),
          ),
          productId: Type.String(),
          name: Type.String(),
          status: Type.Union([
            Type.Literal('ready'),
            Type.Literal('pending'),
            Type.Literal('onboarding'),
            Type.Literal('suspended'),
            Type.Literal('resumed'),
            Type.Literal('uninstalled'),
            Type.Literal('error'),
          ]),
          metadata: Type.Optional(Type.Any()),
          billingPlan: Type.Optional(
            Type.Object({
              id: Type.String(),
              type: Type.Union([Type.Literal('prepayment'), Type.Literal('subscription')]),
              name: Type.String(),
              description: Type.Optional(Type.String()),
              paymentMethodRequired: Type.Optional(Type.Boolean()),
              cost: Type.Optional(Type.String()),
              details: Type.Optional(
                Type.Array(
                  Type.Object(
                    { label: Type.String(), value: Type.Optional(Type.String()) },
                    { additionalProperties: false },
                  ),
                ),
              ),
              highlightedDetails: Type.Optional(
                Type.Array(
                  Type.Object(
                    { label: Type.String(), value: Type.Optional(Type.String()) },
                    { additionalProperties: false },
                  ),
                ),
              ),
              effectiveDate: Type.Optional(Type.String()),
            }),
          ),
          notification: Type.Optional(
            Type.Object({
              level: Type.Union([
                Type.Literal('info'),
                Type.Literal('warn'),
                Type.Literal('error'),
              ]),
              title: Type.String(),
              message: Type.Optional(Type.String()),
              href: Type.Optional(Type.String({ format: 'uri', pattern: '^https?://|^sso:' })),
            }),
          ),
          extras: Type.Optional(Type.Any()),
          secrets: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  name: Type.String(),
                  value: Type.String(),
                  prefix: Type.Optional(Type.String()),
                  environmentOverrides: Type.Optional(
                    Type.Object(
                      {
                        development: Type.Optional(
                          Type.String({ description: 'Value used for development environment.' }),
                        ),
                        preview: Type.Optional(
                          Type.String({ description: 'Value used for preview environment.' }),
                        ),
                        production: Type.Optional(
                          Type.String({ description: 'Value used for production environment.' }),
                        ),
                      },
                      {
                        description:
                          'A map of environments to override values for the secret, used for setting different values across deployments in production, preview, and development environments. Note: the same value will be used for all deployments in the given environment.',
                      },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
          ),
          customClaims: Type.Optional(
            Type.Object(
              {
                roles: Type.Optional(
                  Type.Array(Type.String({ maxLength: 32 }), {
                    maxItems: 32,
                    description:
                      'Roles a deployment may request when minting a token. The selected role is emitted as the `role` claim.',
                  }),
                ),
                defaultRole: Type.Optional(
                  Type.String({
                    maxLength: 32,
                    description:
                      'Role used when the deployment does not request one. Required when `roles` is set.',
                  }),
                ),
                claimRules: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        when: Type.Optional(
                          Type.Object(
                            {
                              role: Type.Optional(
                                Type.Array(Type.String({ maxLength: 32 }), {
                                  minItems: 1,
                                  maxItems: 32,
                                  description:
                                    'Applies only when the token is minted for one of these roles.',
                                }),
                              ),
                              environment: Type.Optional(
                                Type.Array(Type.String(), {
                                  minItems: 1,
                                  maxItems: 32,
                                  description:
                                    'Applies only when the token is minted for one of these environments: `production`, `preview`, `development`, or a custom environment slug. A custom environment also matches `preview`.',
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        claims: Type.Record(
                          Type.String(),
                          Type.Union([
                            Type.Union([
                              Type.Union([Type.String(), Type.Number(), Type.Boolean()]),
                              Type.Null(),
                            ]),
                            Type.Array(Type.String()),
                          ]),
                          {
                            description:
                              'Claims to set (string, number, boolean, or array of strings), shallow-merged over earlier rules and over the default claims. `null` removes a claim. Reserved claims cannot be set; `aud` and `sub` can be overridden with a string but not removed.',
                          },
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      description:
                        'Ordered rules resolved at mint time. Later rules win and shallow-merge over earlier ones.',
                    },
                  ),
                ),
              },
              {
                additionalProperties: false,
                description:
                  'Custom claims embedded in the resource tokens Vercel mints for this resource.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/installations/:integrationConfigurationId/resources/:resourceId',
    tbValidator(
      'param',
      Type.Object({ integrationConfigurationId: Type.String(), resourceId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/installations/:integrationConfigurationId/resources/:resourceId',
    tbValidator(
      'param',
      Type.Object({ integrationConfigurationId: Type.String(), resourceId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          ownership: Type.Optional(
            Type.Union([Type.Literal('owned'), Type.Literal('linked'), Type.Literal('sandbox')]),
          ),
          name: Type.Optional(Type.String()),
          status: Type.Optional(
            Type.Union([
              Type.Literal('ready'),
              Type.Literal('pending'),
              Type.Literal('onboarding'),
              Type.Literal('suspended'),
              Type.Literal('resumed'),
              Type.Literal('uninstalled'),
              Type.Literal('error'),
            ]),
          ),
          metadata: Type.Optional(Type.Any()),
          billingPlan: Type.Optional(
            Type.Object({
              id: Type.String(),
              type: Type.Union([Type.Literal('prepayment'), Type.Literal('subscription')]),
              name: Type.String(),
              description: Type.Optional(Type.String()),
              paymentMethodRequired: Type.Optional(Type.Boolean()),
              cost: Type.Optional(Type.String()),
              details: Type.Optional(
                Type.Array(
                  Type.Object(
                    { label: Type.String(), value: Type.Optional(Type.String()) },
                    { additionalProperties: false },
                  ),
                ),
              ),
              highlightedDetails: Type.Optional(
                Type.Array(
                  Type.Object(
                    { label: Type.String(), value: Type.Optional(Type.String()) },
                    { additionalProperties: false },
                  ),
                ),
              ),
              effectiveDate: Type.Optional(Type.String()),
            }),
          ),
          notification: Type.Optional(
            Type.Union([
              Type.Object({
                level: Type.Union([
                  Type.Literal('info'),
                  Type.Literal('warn'),
                  Type.Literal('error'),
                ]),
                title: Type.String(),
                message: Type.Optional(Type.String()),
                href: Type.Optional(Type.String({ format: 'uri', pattern: '^https?://|^sso:' })),
              }),
              Type.String(),
            ]),
          ),
          extras: Type.Optional(Type.Any()),
          secrets: Type.Optional(
            Type.Union([
              Type.Array(
                Type.Object(
                  {
                    name: Type.String(),
                    value: Type.String(),
                    prefix: Type.Optional(Type.String()),
                    environmentOverrides: Type.Optional(
                      Type.Object(
                        {
                          development: Type.Optional(
                            Type.String({ description: 'Value used for development environment.' }),
                          ),
                          preview: Type.Optional(
                            Type.String({ description: 'Value used for preview environment.' }),
                          ),
                          production: Type.Optional(
                            Type.String({ description: 'Value used for production environment.' }),
                          ),
                        },
                        {
                          description:
                            'A map of environments to override values for the secret, used for setting different values across deployments in production, preview, and development environments. Note: the same value will be used for all deployments in the given environment.',
                        },
                      ),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ),
              Type.Object(
                {
                  secrets: Type.Array(
                    Type.Object(
                      {
                        name: Type.String(),
                        value: Type.String(),
                        prefix: Type.Optional(Type.String()),
                        environmentOverrides: Type.Optional(
                          Type.Object(
                            {
                              development: Type.Optional(
                                Type.String({
                                  description: 'Value used for development environment.',
                                }),
                              ),
                              preview: Type.Optional(
                                Type.String({ description: 'Value used for preview environment.' }),
                              ),
                              production: Type.Optional(
                                Type.String({
                                  description: 'Value used for production environment.',
                                }),
                              ),
                            },
                            {
                              description:
                                'A map of environments to override values for the secret, used for setting different values across deployments in production, preview, and development environments. Note: the same value will be used for all deployments in the given environment.',
                            },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                  partial: Type.Optional(
                    Type.Boolean({
                      description:
                        'If true, will only overwrite the provided secrets instead of replacing all secrets.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          customClaims: Type.Optional(
            Type.Object(
              {
                roles: Type.Optional(
                  Type.Array(Type.String({ maxLength: 32 }), {
                    maxItems: 32,
                    description:
                      'Roles a deployment may request when minting a token. The selected role is emitted as the `role` claim.',
                  }),
                ),
                defaultRole: Type.Optional(
                  Type.String({
                    maxLength: 32,
                    description:
                      'Role used when the deployment does not request one. Required when `roles` is set.',
                  }),
                ),
                claimRules: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        when: Type.Optional(
                          Type.Object(
                            {
                              role: Type.Optional(
                                Type.Array(Type.String({ maxLength: 32 }), {
                                  minItems: 1,
                                  maxItems: 32,
                                  description:
                                    'Applies only when the token is minted for one of these roles.',
                                }),
                              ),
                              environment: Type.Optional(
                                Type.Array(Type.String(), {
                                  minItems: 1,
                                  maxItems: 32,
                                  description:
                                    'Applies only when the token is minted for one of these environments: `production`, `preview`, `development`, or a custom environment slug. A custom environment also matches `preview`.',
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        claims: Type.Record(
                          Type.String(),
                          Type.Union([
                            Type.Union([
                              Type.Union([Type.String(), Type.Number(), Type.Boolean()]),
                              Type.Null(),
                            ]),
                            Type.Array(Type.String()),
                          ]),
                          {
                            description:
                              'Claims to set (string, number, boolean, or array of strings), shallow-merged over earlier rules and over the default claims. `null` removes a claim. Reserved claims cannot be set; `aud` and `sub` can be overridden with a string but not removed.',
                          },
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      description:
                        'Ordered rules resolved at mint time. Later rules win and shallow-merge over earlier ones.',
                    },
                  ),
                ),
              },
              {
                additionalProperties: false,
                description:
                  'Custom claims embedded in the resource tokens Vercel mints for this resource.',
              },
            ),
          ),
          credentialTypes: Type.Optional(
            Type.Array(Type.Union([Type.Literal('static'), Type.Literal('oidc')]), {
              minItems: 1,
              maxItems: 2,
              uniqueItems: true,
              description:
                'The credential types the resource accepts: `static` for long-lived secrets, `oidc` for Vercel resource OIDC tokens. Can be set freely while the resource has none. After that, only to confirm a change Vercel requested with a secrets rotation, once it is complete. Without `static`, all long-lived secrets must be expired and removed, and no new ones minted or injected.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/installations/:integrationConfigurationId/billing',
    tbValidator('param', Type.Object({ integrationConfigurationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          timestamp: Type.String({
            format: 'date-time',
            description:
              'Server time of your integration, used to determine the most recent data for race conditions & updates. Only the latest usage data for a given day, week, and month will be kept.',
          }),
          eod: Type.String({
            format: 'date-time',
            description:
              'End of Day, the UTC datetime for when the end of the billing/usage day is in UTC time. This tells us which day the usage data is for, and also allows for your "end of day" to be different from UTC 00:00:00. eod must be within the period dates, and cannot be older than 30 days earlier from our server\'s current time.',
          }),
          period: Type.Object(
            {
              start: Type.String({ format: 'date-time' }),
              end: Type.String({ format: 'date-time' }),
            },
            {
              additionalProperties: false,
              description:
                "Period for the billing cycle. The period end date cannot be older than 30 days earlier than our current server's time.",
            },
          ),
          billing: Type.Union(
            [
              Type.Array(
                Type.Object(
                  {
                    billingPlanId: Type.String({ description: "Partner's billing plan ID." }),
                    resourceId: Type.Optional(
                      Type.String({ description: "Partner's resource ID." }),
                    ),
                    start: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description:
                          "Start and end are only needed if different from the period's start/end.",
                      }),
                    ),
                    end: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description:
                          "Start and end are only needed if different from the period's start/end.",
                      }),
                    ),
                    name: Type.String({ description: 'Line item name.' }),
                    details: Type.Optional(Type.String({ description: 'Line item details.' })),
                    price: Type.String({
                      pattern: '^[0-9]+(\\.[0-9]+)?$',
                      description: 'Price per unit.',
                    }),
                    quantity: Type.Number({ description: 'Quantity of units.' }),
                    units: Type.String({ description: 'Units of the quantity.' }),
                    total: Type.String({
                      pattern: '^[0-9]+(\\.[0-9]+)?$',
                      description: 'Total amount.',
                    }),
                  },
                  { additionalProperties: false },
                ),
              ),
              Type.Object({
                items: Type.Array(
                  Type.Object(
                    {
                      billingPlanId: Type.String({ description: "Partner's billing plan ID." }),
                      resourceId: Type.Optional(
                        Type.String({ description: "Partner's resource ID." }),
                      ),
                      start: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description:
                            "Start and end are only needed if different from the period's start/end.",
                        }),
                      ),
                      end: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description:
                            "Start and end are only needed if different from the period's start/end.",
                        }),
                      ),
                      name: Type.String({ description: 'Line item name.' }),
                      details: Type.Optional(Type.String({ description: 'Line item details.' })),
                      price: Type.String({
                        pattern: '^[0-9]+(\\.[0-9]+)?$',
                        description: 'Price per unit.',
                      }),
                      quantity: Type.Number({ description: 'Quantity of units.' }),
                      units: Type.String({ description: 'Units of the quantity.' }),
                      total: Type.String({
                        pattern: '^[0-9]+(\\.[0-9]+)?$',
                        description: 'Total amount.',
                      }),
                    },
                    { additionalProperties: false },
                  ),
                ),
                discounts: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        billingPlanId: Type.String({ description: "Partner's billing plan ID." }),
                        resourceId: Type.Optional(
                          Type.String({ description: "Partner's resource ID." }),
                        ),
                        start: Type.Optional(
                          Type.String({
                            format: 'date-time',
                            description:
                              "Start and end are only needed if different from the period's start/end.",
                          }),
                        ),
                        end: Type.Optional(
                          Type.String({
                            format: 'date-time',
                            description:
                              "Start and end are only needed if different from the period's start/end.",
                          }),
                        ),
                        name: Type.String({ description: 'Discount name.' }),
                        details: Type.Optional(Type.String({ description: 'Discount details.' })),
                        amount: Type.String({
                          pattern: '^[0-9]+(\\.[0-9]+)?$',
                          description: 'Discount amount.',
                        }),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                ),
              }),
            ],
            { description: 'Billing data (interim invoicing data).' },
          ),
          usage: Type.Array(
            Type.Object(
              {
                resourceId: Type.Optional(Type.String({ description: "Partner's resource ID." })),
                name: Type.String({ description: 'Metric name.' }),
                type: Type.Union(
                  [Type.Literal('total'), Type.Literal('interval'), Type.Literal('rate')],
                  {
                    description:
                      '\n              Type of the metric.\n              - total: measured total value, such as Database size\n              - interval: usage during the period, such as i/o or number of queries.\n              - rate: rate of usage, such as queries per second.\n            ',
                  },
                ),
                units: Type.String({ description: 'Metric units. Example: "GB"' }),
                dayValue: Type.Number({
                  description:
                    'Metric value for the day. Could be a final or an interim value for the day.',
                }),
                periodValue: Type.Number({
                  description:
                    'Metric value for the billing period. Could be a final or an interim value for the period.',
                }),
                planValue: Type.Optional(
                  Type.Number({
                    description:
                      'The limit value of the metric for a billing period, if a limit is defined by the plan.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/installations/:integrationConfigurationId/billing/invoices',
    tbValidator('param', Type.Object({ integrationConfigurationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          externalId: Type.Optional(
            Type.String({
              description:
                'Partner-provided invoice identifier. If provided, it must be unique for this installation.',
            }),
          ),
          invoiceDate: Type.String({
            format: 'date-time',
            description: "Invoice date. Must be within the period's start and end.",
          }),
          memo: Type.Optional(Type.String({ description: 'Additional memo for the invoice.' })),
          period: Type.Object(
            {
              start: Type.String({ format: 'date-time' }),
              end: Type.String({ format: 'date-time' }),
            },
            {
              additionalProperties: false,
              description: 'Subscription period for this billing cycle.',
            },
          ),
          items: Type.Array(
            Type.Object(
              {
                resourceId: Type.Optional(Type.String({ description: "Partner's resource ID." })),
                billingPlanId: Type.String({ description: "Partner's billing plan ID." }),
                start: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      "Start and end are only needed if different from the period's start/end.",
                  }),
                ),
                end: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      "Start and end are only needed if different from the period's start/end.",
                  }),
                ),
                name: Type.String(),
                details: Type.Optional(Type.String()),
                price: Type.String({
                  pattern: '^[0-9]+(\\.[0-9]+)?$',
                  description: 'Currency amount as a decimal string.',
                }),
                quantity: Type.Number(),
                units: Type.String(),
                total: Type.String({
                  pattern: '^[0-9]+(\\.[0-9]+)?$',
                  description: 'Currency amount as a decimal string.',
                }),
              },
              { additionalProperties: false },
            ),
          ),
          discounts: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  resourceId: Type.Optional(Type.String({ description: "Partner's resource ID." })),
                  billingPlanId: Type.String({ description: "Partner's billing plan ID." }),
                  start: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description:
                        "Start and end are only needed if different from the period's start/end.",
                    }),
                  ),
                  end: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description:
                        "Start and end are only needed if different from the period's start/end.",
                    }),
                  ),
                  name: Type.String(),
                  details: Type.Optional(Type.String()),
                  amount: Type.String({
                    pattern: '^[0-9]+(\\.[0-9]+)?$',
                    description: 'Currency amount as a decimal string.',
                  }),
                },
                { additionalProperties: false },
              ),
            ),
          ),
          final: Type.Optional(
            Type.Boolean({
              description:
                'Set this to `true` if this is the final invoice for the installation. Can only be set when the installation is pending deletion.',
            }),
          ),
          test: Type.Optional(
            Type.Object(
              {
                validate: Type.Optional(Type.Boolean()),
                result: Type.Optional(
                  Type.Union([
                    Type.Literal('paid'),
                    Type.Literal('notpaid'),
                    Type.Literal('overdue'),
                  ]),
                ),
              },
              { additionalProperties: false, description: 'Test mode' },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/installations/:integrationConfigurationId/billing/finalize',
    tbValidator('param', Type.Object({ integrationConfigurationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/installations/:integrationConfigurationId/billing/invoices/:invoiceId',
    tbValidator(
      'param',
      Type.Object({ integrationConfigurationId: Type.String(), invoiceId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/installations/:integrationConfigurationId/billing/invoices/:invoiceId/actions',
    tbValidator(
      'param',
      Type.Object({ integrationConfigurationId: Type.String(), invoiceId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object(
          {
            action: Type.Literal('refund'),
            reason: Type.String({ description: 'Refund reason.' }),
            total: Type.String({
              pattern: '^[0-9]+(\\.[0-9]+)?$',
              description:
                'The total amount to be refunded. Must be less than or equal to the total amount of the invoice.',
            }),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/installations/:integrationConfigurationId/billing/balance',
    tbValidator('param', Type.Object({ integrationConfigurationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          timestamp: Type.String({
            format: 'date-time',
            description:
              'Server time of your integration, used to determine the most recent data for race conditions & updates. Only the latest usage data for a given day, week, and month will be kept.',
          }),
          balances: Type.Array(
            Type.Object(
              {
                resourceId: Type.Optional(
                  Type.String({
                    description:
                      "Partner's resource ID, exclude if credits are tied to the installation and not an individual resource.",
                  }),
                ),
                credit: Type.Optional(
                  Type.String({
                    description:
                      'A human-readable description of the credits the user currently has, e.g. "2,000 Tokens"',
                  }),
                ),
                nameLabel: Type.Optional(
                  Type.String({
                    description: 'The name of the credits, for display purposes, e.g. "Tokens"',
                  }),
                ),
                currencyValueInCents: Type.Number({
                  description:
                    'The dollar value of the credit balance, in USD and provided in cents, which is used to trigger automatic purchase thresholds.',
                }),
              },
              {
                additionalProperties: false,
                description: 'A credit balance for a particular token type',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/installations/:integrationConfigurationId/products/:integrationProductIdOrSlug/resources/:resourceId/secrets',
    tbValidator(
      'param',
      Type.Object({
        integrationConfigurationId: Type.String(),
        integrationProductIdOrSlug: Type.String(),
        resourceId: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          secrets: Type.Array(
            Type.Object(
              {
                name: Type.String(),
                value: Type.String(),
                prefix: Type.Optional(Type.String()),
                environmentOverrides: Type.Optional(
                  Type.Object(
                    {
                      development: Type.Optional(
                        Type.String({ description: 'Value used for development environment.' }),
                      ),
                      preview: Type.Optional(
                        Type.String({ description: 'Value used for preview environment.' }),
                      ),
                      production: Type.Optional(
                        Type.String({ description: 'Value used for production environment.' }),
                      ),
                    },
                    {
                      description:
                        'A map of environments to override values for the secret, used for setting different values across deployments in production, preview, and development environments. Note: the same value will be used for all deployments in the given environment.',
                    },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          partial: Type.Optional(
            Type.Boolean({ description: 'If true, will only update the provided secrets' }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/installations/:integrationConfigurationId/resources/:resourceId/secrets',
    tbValidator(
      'param',
      Type.Object({ integrationConfigurationId: Type.String(), resourceId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          secrets: Type.Array(
            Type.Object(
              {
                name: Type.String(),
                value: Type.String(),
                prefix: Type.Optional(Type.String()),
                environmentOverrides: Type.Optional(
                  Type.Object(
                    {
                      development: Type.Optional(
                        Type.String({ description: 'Value used for development environment.' }),
                      ),
                      preview: Type.Optional(
                        Type.String({ description: 'Value used for preview environment.' }),
                      ),
                      production: Type.Optional(
                        Type.String({ description: 'Value used for production environment.' }),
                      ),
                    },
                    {
                      description:
                        'A map of environments to override values for the secret, used for setting different values across deployments in production, preview, and development environments. Note: the same value will be used for all deployments in the given environment.',
                    },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          partial: Type.Optional(
            Type.Boolean({
              description:
                'If true, will only overwrite the provided secrets instead of replacing all secrets.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/configurations',
    tbValidator(
      'query',
      Type.Object({
        view: Type.Union([Type.Literal('account'), Type.Literal('project')]),
        installationType: Type.Optional(
          Type.Union([
            Type.Literal('marketplace'),
            Type.Literal('external'),
            Type.Literal('provisioning'),
          ]),
        ),
        integrationIdOrSlug: Type.Optional(Type.String({ description: 'ID of the integration' })),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/integrations/configuration/resolve',
    tbValidator(
      'json',
      Type.Object(
        {
          client_id: Type.String({ maxLength: 256 }),
          client_secret: Type.String({ maxLength: 512 }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/configuration/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          description: 'ID of the configuration to check',
          examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/integrations/configuration/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/integrations/configuration/:id/products',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          description: 'ID of the integration configuration',
          examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/integrations/sso/token',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          code: Type.String({ description: 'The sensitive code received from Vercel' }),
          state: Type.Optional(
            Type.String({ description: 'The state received from the initialization request' }),
          ),
          client_id: Type.String({ description: 'The integration client id' }),
          client_secret: Type.String({ description: 'The integration client secret' }),
          redirect_uri: Type.Optional(Type.String({ description: 'The integration redirect URI' })),
          grant_type: Type.Literal('authorization_code', {
            description: 'The grant type, when using x-www-form-urlencoded content type',
          }),
        }),
        Type.Object({
          refresh_token: Type.String({
            description: 'The refresh token received from previous token exchange',
          }),
          client_id: Type.String({ description: 'The integration client id' }),
          client_secret: Type.String({ description: 'The integration client secret' }),
          grant_type: Type.Literal('refresh_token', {
            description: 'The grant type, when using x-www-form-urlencoded content type',
          }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/integrations/log-drains/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'ID of the log drain to be deleted' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/kms/issuers/:issuerId/sign/message',
    tbValidator(
      'param',
      Type.Object({ issuerId: Type.String({ description: 'The ID of the issuer.' }) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        message: Type.String({
          pattern: '^[A-Za-z0-9+/]*={0,2}$',
          maxLength: 44000,
          description: 'Base64-encoded message to be signed.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/kms/issuers/:issuerId/sign/token',
    tbValidator(
      'param',
      Type.Object({ issuerId: Type.String({ description: 'The ID of the issuer.' }) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        claims: Type.Optional(
          Type.Object(
            {},
            { maxProperties: 128, description: 'The claims to include in the token.' },
          ),
        ),
        headers: Type.Optional(
          Type.Object(
            {},
            { maxProperties: 64, description: 'Additional headers to include in the token.' },
          ),
        ),
        ttl: Type.Optional(
          Type.Union([
            Type.Number({
              description: 'The time-to-live for the token, in seconds.',
              default: 300,
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/kms/issuers',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
        next: Type.Optional(
          Type.String({
            pattern: '^[A-Za-z0-9_-]+$',
            maxLength: 1024,
            description: 'Continuation cursor to retrieve the next page of results.',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/kms/issuers',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'The name of the issuer.' }),
          algorithm: Type.Optional(
            Type.Union(
              [
                Type.Literal('RS256'),
                Type.Literal('RS384'),
                Type.Literal('RS512'),
                Type.Literal('PS256'),
                Type.Literal('PS384'),
                Type.Literal('PS512'),
                Type.Literal('ES256'),
                Type.Literal('ES384'),
                Type.Literal('ES512'),
              ],
              { description: 'The signing algorithm to use for the issuer.', default: 'RS512' },
            ),
          ),
          claimsSchema: Type.Optional(
            Type.Any({
              description:
                'A JSON Schema used to validate the resolved token claims when signing tokens for this issuer.',
            }),
          ),
          policy: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  kind: Type.Literal('project-grant'),
                  teamId: Type.String({ description: 'The team ID for the project grant policy.' }),
                  projectId: Type.String({
                    description: 'The project ID for the project grant policy.',
                  }),
                  environments: Type.Array(
                    Type.String({ pattern: '^(?:production|preview|development|env_.+)$' }),
                    {
                      minItems: 1,
                      uniqueItems: true,
                      description:
                        'The environments for the project grant policy. Each entry is a system environment (production, preview, development) or a custom environment ID (env_...).',
                    },
                  ),
                  tokenClaims: Type.Optional(
                    Type.Any({
                      description:
                        'The claims that KMS should include in signed JWTs for this policy.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  kind: Type.Literal('connex-grant'),
                  clientId: Type.String({
                    description: 'The Connex client ID for the Connex grant policy.',
                  }),
                  tokenClaims: Type.Optional(
                    Type.Any({
                      description:
                        'The claims that KMS should include in signed JWTs for this policy.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  kind: Type.Literal('integration-tokens-grant'),
                  integrationId: Type.String({
                    description:
                      'The marketplace integration ID for the integration tokens grant policy.',
                  }),
                  tokenClaims: Type.Optional(
                    Type.Any({
                      description:
                        'The claims that KMS should include in signed JWTs for this policy.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          importKey: Type.Optional(
            Type.String({ description: 'The PEM-encoded private key to use for the issuer.' }),
          ),
          importKeyId: Type.Optional(
            Type.String({
              pattern: '^[A-Za-z0-9._-]+$',
              maxLength: 128,
              description:
                "The key id to use as the imported key's JWT/JWKS `kid`. Only allowed when `importKey` is provided. Not required to be unique; the addressable key id is the server-minted `keyId` returned in the response.",
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/kms/issuers/:issuerId/keys',
    tbValidator(
      'param',
      Type.Object({ issuerId: Type.String({ description: 'The ID of the issuer.' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          activation: Type.Optional(
            Type.Union([Type.Literal('automatic'), Type.Literal('manual')], {
              description:
                'Whether the new key is activated automatically after its public key has propagated, or manually via the activate endpoint. Defaults to `automatic`.',
            }),
          ),
          revokePreviousAfterHours: Type.Optional(
            Type.Number({
              minimum: 0,
              description:
                'For automatic activation, how many hours after activation the previous signing key should stop being used. Defaults to a 1 hour grace period so already-issued tokens keep verifying.',
            }),
          ),
          revokePreviousAt: Type.Optional(
            Type.Union([Type.String(), Type.Number()], {
              description:
                'Deprecated. The ISO date string or timestamp when the previous signing key should stop being used. Converted to a relative grace and applied at activation, not creation. Prefer revokePreviousAfterHours.',
            }),
          ),
          importKey: Type.Optional(
            Type.String({ description: 'The PEM-encoded private key to use for the issuer.' }),
          ),
          importKeyId: Type.Optional(
            Type.String({
              pattern: '^[A-Za-z0-9._-]+$',
              maxLength: 128,
              description:
                "The key id to use as the imported key's JWT/JWKS `kid`. Only allowed when `importKey` is provided. Not required to be unique; the addressable key id is the server-minted `keyId` returned in the response.",
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/kms/issuers/:issuerId/keys/:keyId/activate',
    tbValidator(
      'param',
      Type.Object({
        issuerId: Type.String({ description: 'The ID of the issuer.' }),
        keyId: Type.String({ description: 'The ID of the pending signing key to activate.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          revokePreviousAfterHours: Type.Optional(
            Type.Number({
              minimum: 0,
              description:
                'How many hours after activation the previously-active key should stop being used. Defaults to a 1 hour grace period so already-issued tokens keep verifying.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/kms/issuers/:issuerId/keys/:keyId/revoke',
    tbValidator(
      'param',
      Type.Object({
        issuerId: Type.String({ description: 'The ID of the issuer.' }),
        keyId: Type.String({
          description:
            'The ID of the signing key to revoke immediately. The key must already be scheduled for revocation.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/kms/issuers/:issuerId',
    tbValidator(
      'param',
      Type.Object({ issuerId: Type.String({ description: 'The ID of the issuer.' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/kms/issuers/:issuerId',
    tbValidator(
      'param',
      Type.Object({ issuerId: Type.String({ description: 'The ID of the issuer.' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/kms/issuers/:issuerId',
    tbValidator(
      'param',
      Type.Object({ issuerId: Type.String({ description: 'The ID of the issuer.' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(Type.String({ description: 'The name of the issuer.' })),
          claimsSchema: Type.Optional(
            Type.Union([
              Type.Any({
                description:
                  'A JSON Schema used to validate the resolved token claims when signing tokens for this issuer. Pass null to remove it.',
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false, minProperties: 1 },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/kms/issuers/:issuerId/policies',
    tbValidator(
      'param',
      Type.Object({ issuerId: Type.String({ description: 'The ID of the issuer.' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          kind: Type.Literal('project-grant'),
          projectId: Type.String({ description: 'The project ID for the project grant policy.' }),
          environments: Type.Array(
            Type.String({ pattern: '^(?:production|preview|development|env_.+)$' }),
            {
              minItems: 1,
              uniqueItems: true,
              description:
                'The environments for the project grant policy. Each entry is a system environment (production, preview, development) or a custom environment ID (env_...).',
            },
          ),
          tokenClaims: Type.Optional(
            Type.Any({
              description: 'The claims that KMS should include in signed JWTs for this policy.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/kms/issuers/:issuerId/policies/:kind/:policyKey',
    tbValidator(
      'param',
      Type.Object({
        issuerId: Type.String({ description: 'The ID of the issuer.' }),
        kind: Type.Union(
          [
            Type.Literal('project-grant'),
            Type.Literal('connex-grant'),
            Type.Literal('integration-tokens-grant'),
          ],
          { description: 'The issuer policy kind.' },
        ),
        policyKey: Type.String({ description: 'The policy identifier.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/kms/issuers/:issuerId/policies/:kind/:policyKey',
    tbValidator(
      'param',
      Type.Object({
        issuerId: Type.String({ description: 'The ID of the issuer.' }),
        kind: Type.Literal('project-grant', { description: 'The issuer policy kind.' }),
        policyKey: Type.String({ description: 'The policy identifier.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          environments: Type.Optional(
            Type.Array(Type.String({ pattern: '^(?:production|preview|development|env_.+)$' }), {
              minItems: 1,
              uniqueItems: true,
              description:
                'The environments for the project grant policy. Each entry is a system environment (production, preview, development) or a custom environment ID (env_...).',
            }),
          ),
          tokenClaims: Type.Optional(
            Type.Union([
              Type.Any({
                description:
                  'The claims that KMS should include in signed JWTs for this policy. Pass null to remove them.',
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:projectId/deployments/:deploymentId/runtime-logs',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({
          description: 'The ID or name of the project containing the deployment.',
        }),
        deploymentId: Type.String({ description: 'The ID or hostname of the deployment.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/installations/:integrationConfigurationId/resources/:resourceId/experimentation/items',
    tbValidator(
      'param',
      Type.Object({ integrationConfigurationId: Type.String(), resourceId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          items: Type.Array(
            Type.Object(
              {
                id: Type.String({ maxLength: 1024 }),
                slug: Type.String({ maxLength: 1024 }),
                origin: Type.String({ maxLength: 2048 }),
                category: Type.Optional(
                  Type.Union([Type.Literal('experiment'), Type.Literal('flag')]),
                ),
                name: Type.Optional(Type.String({ maxLength: 1024 })),
                description: Type.Optional(Type.String({ maxLength: 1024 })),
                isArchived: Type.Optional(Type.Boolean()),
                createdAt: Type.Optional(Type.Number()),
                updatedAt: Type.Optional(Type.Number()),
              },
              { additionalProperties: false },
            ),
            { maxItems: 50 },
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/installations/:integrationConfigurationId/resources/:resourceId/experimentation/items/:itemId',
    tbValidator(
      'param',
      Type.Object({
        integrationConfigurationId: Type.String(),
        resourceId: Type.String(),
        itemId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/installations/:integrationConfigurationId/resources/:resourceId/experimentation/items/:itemId',
    tbValidator(
      'param',
      Type.Object({
        integrationConfigurationId: Type.String(),
        resourceId: Type.String(),
        itemId: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          slug: Type.String({ maxLength: 1024 }),
          origin: Type.String({ maxLength: 2048 }),
          name: Type.Optional(Type.String({ maxLength: 1024 })),
          category: Type.Optional(Type.Union([Type.Literal('experiment'), Type.Literal('flag')])),
          description: Type.Optional(Type.String({ maxLength: 1024 })),
          isArchived: Type.Optional(Type.Boolean()),
          createdAt: Type.Optional(Type.Number()),
          updatedAt: Type.Optional(Type.Number()),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/installations/:integrationConfigurationId/resources/:resourceId/experimentation/global-config',
    tbValidator(
      'param',
      Type.Object({ integrationConfigurationId: Type.String(), resourceId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/installations/:integrationConfigurationId/resources/:resourceId/experimentation/global-config',
    tbValidator(
      'param',
      Type.Object({ integrationConfigurationId: Type.String(), resourceId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { data: Type.Record(Type.String(), Type.Any()) },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v1/installations/:integrationConfigurationId/resources/:resourceId/experimentation/global-config',
    tbValidator(
      'param',
      Type.Object({ integrationConfigurationId: Type.String(), resourceId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/microfrontends/groups',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/microfrontends/groups/:groupId/projects',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/microfrontends/:deploymentId/config',
    tbValidator(
      'param',
      Type.Object({
        deploymentId: Type.String({ description: 'The unique deployment identifier' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/microfrontends/projects/:projectIdOrName/production-mfe-config',
    tbValidator(
      'param',
      Type.Object({
        projectIdOrName: Type.String({ description: 'The name or ID of the project' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/microfrontends/group',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        groupName: Type.String({
          description:
            'The name of the microfrontends group that will be used to identify the group',
          examples: ['MFE Group 1'],
        }),
        defaultApp: Type.Object(
          {
            projectId: Type.String({
              description:
                'The id of the project that will be used as the default app for the new microfrontend group',
            }),
            defaultRoute: Type.Optional(
              Type.String({
                description: 'The default route for the default app of the new microfrontend group',
              }),
            ),
          },
          { description: 'The default app for the new microfrontend group' },
        ),
        otherApplications: Type.Array(
          Type.Object({
            projectId: Type.String({
              description: 'The id of the project that will be used in the new microfrontend group',
            }),
            defaultRoute: Type.Optional(
              Type.String({
                description: 'The default route for the application in the new microfrontend group',
              }),
            ),
          }),
          {
            description:
              'The list of other applications that will be used in the new microfrontend group',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/observability/manage/configuration/projects',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/observability/manage/configuration/projects/:projectIdOrName',
    tbValidator(
      'param',
      Type.Object({
        projectIdOrName: Type.String({ description: 'The ID or name of the project to update' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          disabled: Type.Boolean({
            description: 'Whether Observability Plus should be disabled for the project',
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/organizations', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/organizations',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          slug: Type.String({
            pattern: '^(?!-)(?:[a-z0-9-]{1,48})(?<!-)$',
            maxLength: 48,
            description: 'The desired slug for the organization.',
          }),
          name: Type.Optional(
            Type.String({
              maxLength: 256,
              description:
                'The desired name for the organization. Generated from the slug if not provided.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          description: 'The ID or slug of the organization to retrieve.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:organizationId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ description: 'The ID of the organization to update.' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          avatar: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[0-9a-f]+$',
                maxLength: 40,
                description:
                  'The hash value of an uploaded image, or `null` to clear the organization avatar. Omit to leave it unchanged.',
              }),
              Type.Null(),
            ]),
          ),
          name: Type.Optional(
            Type.String({
              maxLength: 256,
              description: 'The new display name for the organization.',
            }),
          ),
          slug: Type.Optional(
            Type.String({
              pattern: '^(?!-)(?:[a-z0-9-]{1,48})(?<!-)$',
              maxLength: 48,
              description: 'The new slug for the organization.',
            }),
          ),
        },
        { additionalProperties: false, minProperties: 1 },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/teams',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String({ description: 'The ID of the organization.' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'Pagination cursor.' })),
        includeMemberCount: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:organizationId/teams',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({
          description: 'The ID of the organization to create or add a team under.',
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({ mode: Type.Literal('create'), name: Type.Any(), slug: Type.Unknown() }),
        Type.Any(),
        Type.Any(),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/teams/:targetTeamId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String({ description: 'The ID of the organization.' }),
        targetTeamId: Type.String({ description: 'The ID of the team to remove.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/teams/:targetTeamId/dsync',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), targetTeamId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          dsyncMode: Type.Union([Type.Literal('organization'), Type.Literal('team')], {
            description:
              "Whether the Organization's Directory Sync or the team's own directory governs the team's memberships.",
          }),
          overrideLockout: Type.Optional(
            Type.Boolean({
              description:
                "Change the root team's mode even if it would leave it without an owner or the acting admin without the Owner role on it.",
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/dsync/groups',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String({ description: 'The ID of the organization.' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ description: 'Pagination cursor.' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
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
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:organizationId/dsync/groups/:groupId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), groupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/organizations/:organizationId/dsync/groups/:groupId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), groupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'if-match': Type.Optional(Type.String({ pattern: '^"\\d+"$' })),
        'if-none-match': Type.Optional(Type.Literal('*')),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          assignments: Type.Object(
            {
              organizationPermissions: Type.Optional(
                Type.Array(Type.Literal('OrgAdmin'), { uniqueItems: true }),
              ),
              teamRoles: Type.Optional(
                Type.Array(
                  Type.Union([
                    Type.Literal('OWNER'),
                    Type.Literal('MEMBER'),
                    Type.Literal('DEVELOPER'),
                    Type.Literal('SECURITY'),
                    Type.Literal('BILLING'),
                    Type.Literal('VIEWER'),
                    Type.Literal('VIEWER_FOR_PLUS'),
                    Type.Literal('CONTRIBUTOR'),
                  ]),
                  { uniqueItems: true },
                ),
              ),
              teams: Type.Optional(
                Type.Record(
                  Type.String(),
                  Type.Object(
                    {
                      teamRoles: Type.Array(
                        Type.Union([
                          Type.Literal('OWNER'),
                          Type.Literal('MEMBER'),
                          Type.Literal('DEVELOPER'),
                          Type.Literal('SECURITY'),
                          Type.Literal('BILLING'),
                          Type.Literal('VIEWER'),
                          Type.Literal('VIEWER_FOR_PLUS'),
                          Type.Literal('CONTRIBUTOR'),
                        ]),
                        { minItems: 1, uniqueItems: true },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
            { additionalProperties: false },
          ),
          overrideLockout: Type.Optional(
            Type.Boolean({
              description:
                'Save even if the change would leave the root team without an owner or the acting admin without the Owner role on it.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/organizations/:organizationId/dsync/groups/:groupId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), groupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        overrideLockout: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'if-match': Type.Optional(Type.String({ pattern: '^"\\d+"$' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:idOrName/members',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The ID or name of the Project.',
          examples: ['prj_pavWOn1iLObbXLRiwVvzmPrTWyTf'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
        since: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        until: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(
          Type.String({
            description: 'Search project members by their name, username, and email.',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:idOrName/members',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The ID or name of the Project.',
          examples: ['prj_pavWOn1iLObbXLRiwVvzmPrTWyTf'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator('json', Type.Union([Type.Any(), Type.Any(), Type.Any()])),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:idOrName/members/:uid',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The ID or name of the Project.',
          examples: ['prj_pavWOn1iLObbXLRiwVvzmPrTWyTf'],
        }),
        uid: Type.String({
          description: 'The user ID of the member.',
          examples: ['ndlgr43fadlPyCtREAqxxdyFK'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:projectId/routes',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        versionId: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        filter: Type.Optional(
          Type.Union([
            Type.Literal('rewrite'),
            Type.Literal('redirect'),
            Type.Literal('set_status'),
            Type.Literal('transform'),
          ]),
        ),
        diff: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Literal('only'),
          ]),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:projectId/routes',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        overwrite: Type.Optional(Type.Boolean()),
        routes: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.String({ maxLength: 256 }),
              name: Type.String({ maxLength: 256 }),
              description: Type.Optional(Type.String({ maxLength: 1024 })),
              enabled: Type.Optional(Type.Boolean()),
              route: Type.Object({
                src: Type.String(),
                dest: Type.Optional(Type.String()),
                headers: Type.Optional(Type.Object({})),
                caseSensitive: Type.Optional(Type.Boolean()),
                status: Type.Optional(Type.Integer()),
                has: Type.Optional(
                  Type.Array(
                    Type.Object({
                      type: Type.Optional(
                        Type.Union([
                          Type.Literal('host'),
                          Type.Literal('header'),
                          Type.Literal('cookie'),
                          Type.Literal('query'),
                        ]),
                      ),
                      key: Type.Optional(Type.String()),
                      value: Type.Optional(Type.String()),
                    }),
                  ),
                ),
                missing: Type.Optional(
                  Type.Array(
                    Type.Object({
                      type: Type.Optional(
                        Type.Union([
                          Type.Literal('host'),
                          Type.Literal('header'),
                          Type.Literal('cookie'),
                          Type.Literal('query'),
                        ]),
                      ),
                      key: Type.Optional(Type.String()),
                      value: Type.Optional(Type.String()),
                    }),
                  ),
                ),
                transforms: Type.Optional(
                  Type.Array(
                    Type.Object({
                      type: Type.Optional(
                        Type.Union([
                          Type.Literal('request.headers'),
                          Type.Literal('request.query'),
                          Type.Literal('response.headers'),
                        ]),
                      ),
                      op: Type.Optional(
                        Type.Union([
                          Type.Literal('append'),
                          Type.Literal('set'),
                          Type.Literal('delete'),
                        ]),
                      ),
                      target: Type.Optional(Type.Object({})),
                      args: Type.Optional(Type.Any()),
                      env: Type.Optional(Type.Array(Type.String())),
                    }),
                  ),
                ),
                respectOriginCacheControl: Type.Optional(Type.Boolean()),
              }),
            }),
            { default: [] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/routes',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        route: Type.Object({
          name: Type.String({ maxLength: 256 }),
          description: Type.Optional(Type.String({ maxLength: 1024 })),
          enabled: Type.Optional(Type.Boolean()),
          srcSyntax: Type.Optional(
            Type.Union(
              [Type.Literal('equals'), Type.Literal('path-to-regexp'), Type.Literal('regex')],
              { description: 'Pattern syntax type. If not provided, inferred from pattern.' },
            ),
          ),
          route: Type.Object({
            src: Type.String(),
            dest: Type.Optional(Type.String()),
            headers: Type.Optional(Type.Object({})),
            caseSensitive: Type.Optional(Type.Boolean()),
            status: Type.Optional(Type.Integer()),
            has: Type.Optional(
              Type.Array(
                Type.Object({
                  type: Type.Optional(
                    Type.Union([
                      Type.Literal('host'),
                      Type.Literal('header'),
                      Type.Literal('cookie'),
                      Type.Literal('query'),
                    ]),
                  ),
                  key: Type.Optional(Type.String()),
                  value: Type.Optional(Type.String()),
                }),
              ),
            ),
            missing: Type.Optional(
              Type.Array(
                Type.Object({
                  type: Type.Optional(
                    Type.Union([
                      Type.Literal('host'),
                      Type.Literal('header'),
                      Type.Literal('cookie'),
                      Type.Literal('query'),
                    ]),
                  ),
                  key: Type.Optional(Type.String()),
                  value: Type.Optional(Type.String()),
                }),
              ),
            ),
            transforms: Type.Optional(
              Type.Array(
                Type.Object({
                  type: Type.Optional(
                    Type.Union([
                      Type.Literal('request.headers'),
                      Type.Literal('request.query'),
                      Type.Literal('response.headers'),
                    ]),
                  ),
                  op: Type.Optional(
                    Type.Union([
                      Type.Literal('append'),
                      Type.Literal('set'),
                      Type.Literal('delete'),
                    ]),
                  ),
                  target: Type.Optional(Type.Object({})),
                  args: Type.Optional(Type.Any()),
                  env: Type.Optional(Type.Array(Type.String())),
                }),
              ),
            ),
            respectOriginCacheControl: Type.Optional(Type.Boolean()),
          }),
        }),
        position: Type.Optional(
          Type.Object(
            {
              placement: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('start'),
                    Type.Literal('end'),
                    Type.Literal('after'),
                    Type.Literal('before'),
                  ],
                  { description: '"after"/"before" require referenceId.' },
                ),
              ),
              referenceId: Type.Optional(
                Type.String({
                  description: 'Route ID to insert after/before. Required for "after"/"before".',
                }),
              ),
            },
            { description: 'Controls where the route is inserted. Defaults to "end" if omitted.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:projectId/routes',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        routeIds: Type.Array(Type.String(), {
          minItems: 1,
          description: 'The IDs of the routes to delete',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:projectId/routes/:routeId',
    tbValidator('param', Type.Object({ projectId: Type.String(), routeId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        route: Type.Optional(
          Type.Object(
            {
              name: Type.String({ maxLength: 256 }),
              description: Type.Optional(Type.String({ maxLength: 1024 })),
              enabled: Type.Optional(Type.Boolean()),
              srcSyntax: Type.Optional(
                Type.Union(
                  [Type.Literal('equals'), Type.Literal('path-to-regexp'), Type.Literal('regex')],
                  { description: 'Pattern syntax type. If not provided, inferred from pattern.' },
                ),
              ),
              route: Type.Object({
                src: Type.String(),
                dest: Type.Optional(Type.String()),
                headers: Type.Optional(Type.Object({})),
                caseSensitive: Type.Optional(Type.Boolean()),
                status: Type.Optional(Type.Integer()),
                has: Type.Optional(
                  Type.Array(
                    Type.Object({
                      type: Type.Optional(
                        Type.Union([
                          Type.Literal('host'),
                          Type.Literal('header'),
                          Type.Literal('cookie'),
                          Type.Literal('query'),
                        ]),
                      ),
                      key: Type.Optional(Type.String()),
                      value: Type.Optional(Type.String()),
                    }),
                  ),
                ),
                missing: Type.Optional(
                  Type.Array(
                    Type.Object({
                      type: Type.Optional(
                        Type.Union([
                          Type.Literal('host'),
                          Type.Literal('header'),
                          Type.Literal('cookie'),
                          Type.Literal('query'),
                        ]),
                      ),
                      key: Type.Optional(Type.String()),
                      value: Type.Optional(Type.String()),
                    }),
                  ),
                ),
                transforms: Type.Optional(
                  Type.Array(
                    Type.Object({
                      type: Type.Optional(
                        Type.Union([
                          Type.Literal('request.headers'),
                          Type.Literal('request.query'),
                          Type.Literal('response.headers'),
                        ]),
                      ),
                      op: Type.Optional(
                        Type.Union([
                          Type.Literal('append'),
                          Type.Literal('set'),
                          Type.Literal('delete'),
                        ]),
                      ),
                      target: Type.Optional(Type.Object({})),
                      args: Type.Optional(Type.Any()),
                      env: Type.Optional(Type.Array(Type.String())),
                    }),
                  ),
                ),
                respectOriginCacheControl: Type.Optional(Type.Boolean()),
              }),
            },
            { description: 'The full route object to replace the existing route with' },
          ),
        ),
        restore: Type.Optional(
          Type.Boolean({
            description:
              'If true, restores the staged route to the value in the production version.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/routes/generate',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        prompt: Type.String({ maxLength: 2000 }),
        currentRoute: Type.Optional(
          Type.Object({
            name: Type.Optional(Type.String()),
            description: Type.Optional(Type.String()),
            pathCondition: Type.Object({
              value: Type.Optional(Type.String()),
              syntax: Type.Optional(Type.String()),
            }),
            caseSensitive: Type.Optional(Type.Boolean()),
            conditions: Type.Optional(
              Type.Array(
                Type.Object({
                  field: Type.Optional(Type.String()),
                  operator: Type.Optional(Type.String()),
                  key: Type.Optional(Type.String()),
                  value: Type.Optional(Type.String()),
                  missing: Type.Optional(Type.Boolean()),
                }),
              ),
            ),
            actions: Type.Array(
              Type.Object({
                type: Type.Optional(Type.String()),
                subType: Type.Optional(Type.String()),
                dest: Type.Optional(Type.String()),
                status: Type.Optional(Type.Integer()),
                headers: Type.Optional(
                  Type.Array(
                    Type.Object({
                      key: Type.Optional(Type.String()),
                      value: Type.Optional(Type.String()),
                      op: Type.Optional(Type.String()),
                    }),
                  ),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:projectId/routes/versions',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/routes/versions',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        id: Type.String(),
        action: Type.Union([
          Type.Literal('promote'),
          Type.Literal('restore'),
          Type.Literal('discard'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/traces',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          maxLength: 150,
          description: 'The project ID',
          examples: ['prj_123'],
        }),
        requestId: Type.String({
          maxLength: 256,
          description: 'The Vercel CLI request ID associated with the trace',
          examples: ['cli-req-abc'],
        }),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:idOrName/token',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          maxLength: 150,
          description: 'The project ID or name',
          examples: ['my-project, <prj_id>'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        source: Type.Optional(
          Type.String({
            maxLength: 150,
            description: 'The source that is calling the endpoint.',
            examples: ['vercel-cli:pull'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/traces/session',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          projectId: Type.String({ description: 'The project ID the deployment belongs to.' }),
          hostname: Type.String({
            description: 'The deployment hostname to scope the trace session to.',
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:idOrName/avatar',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The unique project identifier or the project name.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:idOrName/avatar',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The unique project identifier or the project name.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:idOrName/shared-connect-links',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'The unique project identifier or the project name' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator('json', Type.Union([Type.Any(), Type.Any()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:idOrName/domains/:domain/move',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'The unique project identifier or the project name' }),
        domain: Type.String({
          description: 'The project domain name',
          examples: ['www.example.com'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        projectId: Type.Union([Type.String()], {
          description: 'The unique target project identifier',
          examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
        }),
        gitBranch: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 250,
              description: 'Git branch to link the project domain',
              examples: [null],
            }),
            Type.Null(),
          ]),
        ),
        redirect: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Target destination domain for redirect',
              examples: ['foobar.com'],
            }),
            Type.Null(),
          ]),
        ),
        redirectStatusCode: Type.Optional(
          Type.Union([
            Type.Union(
              [Type.Literal(301), Type.Literal(302), Type.Literal(307), Type.Literal(308)],
              { description: 'Status code for domain redirect', examples: [307] },
            ),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:idOrName/env/:id',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The unique project identifier or the project name',
          examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
        }),
        id: Type.String({
          description: 'The unique ID for the environment variable to get the decrypted value.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:idOrName/env',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The unique project identifier or the project name',
          examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          ids: Type.Array(Type.String(), {
            minItems: 1,
            maxItems: 1000,
            description: 'Array of environment variable IDs to delete',
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:idOrName/rolling-release/billing',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'Project ID or project name (URL-encoded)' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:idOrName/rolling-release/config',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'Project ID or project name (URL-encoded)' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:idOrName/rolling-release/config',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'Project ID or project name (URL-encoded)' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:idOrName/rolling-release/config',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'Project ID or project name (URL-encoded)' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:idOrName/rolling-release',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'Project ID or project name (URL-encoded)' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        state: Type.Optional(
          Type.Union([Type.Literal('ACTIVE'), Type.Literal('COMPLETE'), Type.Literal('ABORTED')], {
            description: 'Filter by rolling release state',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:idOrName/rolling-release/approve-stage',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'Project ID or project name (URL-encoded)' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        nextStageIndex: Type.Number({ description: 'The index of the stage to transition to' }),
        canaryDeploymentId: Type.String({
          description: 'The id of the canary deployment to approve for the next stage',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:idOrName/rolling-release/start',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'Project ID or project name (URL-encoded)' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        canaryDeploymentId: Type.String({
          description: 'The ID of the canary deployment to start the rolling release for',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:idOrName/rolling-release/complete',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'Project ID or project name (URL-encoded)' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        canaryDeploymentId: Type.String({
          description: 'The ID of the canary deployment to complete',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:idOrName/protection-bypass',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'The unique project identifier or the project name' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          revoke: Type.Optional(
            Type.Object(
              {
                secret: Type.String({ description: 'Automation bypass to revoked' }),
                regenerate: Type.Boolean({
                  description:
                    'Whether or not a new automation bypass should be created after the provided secret is revoked',
                }),
              },
              {
                description:
                  'Optional instructions for revoking and regenerating a automation bypass',
              },
            ),
          ),
          generate: Type.Optional(
            Type.Object(
              {
                secret: Type.Optional(
                  Type.String({
                    pattern: '^[a-zA-Z0-9]{32}$',
                    description:
                      "Optional value of the secret to generate, don't send it for oauth2 tokens",
                  }),
                ),
                note: Type.Optional(
                  Type.String({
                    maxLength: 100,
                    description: 'Note to be displayed in the UI for this bypass',
                  }),
                ),
              },
              {
                description:
                  'Generate a new secret. If neither generate or revoke are provided, a new random secret will be generated.',
              },
            ),
          ),
          update: Type.Optional(
            Type.Object(
              {
                secret: Type.String({ description: 'Automation bypass to updated' }),
                isEnvVar: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether or not this bypass is set as the VERCEL_AUTOMATION_BYPASS_SECRET environment variable on deployments',
                  }),
                ),
                note: Type.Optional(
                  Type.String({
                    maxLength: 100,
                    description: 'Note to be displayed in the UI for this bypass',
                  }),
                ),
              },
              { description: 'Update an existing bypass' },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/rollback/:deploymentId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        deploymentId: Type.String({ description: 'The ID of the deployment to rollback *to*' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        description: Type.Optional(Type.String({ description: 'The reason for the rollback' })),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:projectId/rollback/:deploymentId/update-description',
    tbValidator('param', Type.Object({ projectId: Type.String(), deploymentId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(Type.String({ description: 'The reason for the rollback' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:projectId/microfrontends',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String({
          description: 'The unique project identifier',
          examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        microfrontendsGroupId: Type.Optional(
          Type.String({
            description: 'The unique group identifier to add this microfrontend to',
            examples: ['mfe_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
        ),
        enabled: Type.Optional(
          Type.Boolean({
            description: 'Enable or disable microfrontends for the project',
            examples: [true],
          }),
        ),
        isDefaultApp: Type.Optional(
          Type.Boolean({
            description:
              'Whether the application is the default application for the microfrontends group',
            examples: [true],
          }),
        ),
        defaultRoute: Type.Optional(
          Type.String({
            description: 'The default route used for screenshots and preview links for the project',
            examples: ['/home'],
          }),
        ),
        routeObservabilityToThisProject: Type.Optional(
          Type.Boolean({
            description:
              'Whether observability data should be routed to this project or a root project. Can only be set for child applications.',
          }),
        ),
        doNotRouteWithMicrofrontendsRouting: Type.Optional(
          Type.Boolean({
            description:
              'Whether domains in this project should route as a microfrontend. Can only be set for child applications.',
          }),
        ),
        doNotInheritDefaultAppManagedRules: Type.Optional(
          Type.Boolean({
            description:
              "Whether requests routed to this project skip the default application's managed rulesets, so only this project's own managed rulesets apply. Can only be set for child applications.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:projectId/promote/aliases',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
        failedOnly: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/pause',
    tbValidator(
      'param',
      Type.Object({ projectId: Type.String({ description: 'The unique project identifier' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/unpause',
    tbValidator(
      'param',
      Type.Object({ projectId: Type.String({ description: 'The unique project identifier' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/security/attack-mode',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          projectId: Type.String(),
          attackModeEnabled: Type.Boolean(),
          attackModeActiveUntil: Type.Number(),
        }),
        Type.Object({ projectId: Type.String(), attackModeEnabled: Type.Boolean() }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/security/firewall/config', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/security/firewall/config',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String(),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          firewallEnabled: Type.Boolean(),
          managedRules: Type.Optional(Type.Object({})),
          crs: Type.Optional(
            Type.Object(
              {
                sd: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Boolean(),
                      action: Type.Union([Type.Literal('deny'), Type.Literal('log')]),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'Scanner Detection - Detect and prevent reconnaissance activities from network scanning tools.',
                    },
                  ),
                ),
                ma: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Boolean(),
                      action: Type.Union([Type.Literal('deny'), Type.Literal('log')]),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'Multipart Attack - Block attempts to bypass security controls using multipart/form-data encoding.',
                    },
                  ),
                ),
                lfi: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Boolean(),
                      action: Type.Union([Type.Literal('deny'), Type.Literal('log')]),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'Local File Inclusion Attack - Prevent unauthorized access to local files through web applications.',
                    },
                  ),
                ),
                rfi: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Boolean(),
                      action: Type.Union([Type.Literal('deny'), Type.Literal('log')]),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'Remote File Inclusion Attack - Prohibit unauthorized upload or execution of remote files.',
                    },
                  ),
                ),
                rce: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Boolean(),
                      action: Type.Union([Type.Literal('deny'), Type.Literal('log')]),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'Remote Execution Attack - Prevent unauthorized execution of remote scripts or commands.',
                    },
                  ),
                ),
                php: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Boolean(),
                      action: Type.Union([Type.Literal('deny'), Type.Literal('log')]),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'PHP Attack - Safeguard against vulnerability exploits in PHP-based applications.',
                    },
                  ),
                ),
                gen: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Boolean(),
                      action: Type.Union([Type.Literal('deny'), Type.Literal('log')]),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'Generic Attack - Provide broad protection from various undefined or novel attack vectors.',
                    },
                  ),
                ),
                xss: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Boolean(),
                      action: Type.Union([Type.Literal('deny'), Type.Literal('log')]),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'XSS Attack - Prevent injection of malicious scripts into trusted webpages.',
                    },
                  ),
                ),
                sqli: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Boolean(),
                      action: Type.Union([Type.Literal('deny'), Type.Literal('log')]),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'SQL Injection Attack - Prohibit unauthorized use of SQL commands to manipulate databases.',
                    },
                  ),
                ),
                sf: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Boolean(),
                      action: Type.Union([Type.Literal('deny'), Type.Literal('log')]),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'Session Fixation Attack - Prevent unauthorized takeover of user sessions by enforcing unique session IDs.',
                    },
                  ),
                ),
                java: Type.Optional(
                  Type.Object(
                    {
                      active: Type.Boolean(),
                      action: Type.Union([Type.Literal('deny'), Type.Literal('log')]),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'Java Attack - Mitigate risks of exploitation targeting Java-based applications or components.',
                    },
                  ),
                ),
              },
              { additionalProperties: false, description: 'Custom Ruleset' },
            ),
          ),
          rules: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  id: Type.Optional(Type.String()),
                  name: Type.String({ maxLength: 160 }),
                  description: Type.Optional(Type.String({ maxLength: 256 })),
                  active: Type.Boolean(),
                  conditionGroup: Type.Array(
                    Type.Object(
                      {
                        conditions: Type.Array(
                          Type.Object(
                            {
                              type: Type.Union(
                                [
                                  Type.Literal('host'),
                                  Type.Literal('path'),
                                  Type.Literal('method'),
                                  Type.Literal('header'),
                                  Type.Literal('query'),
                                  Type.Literal('cookie'),
                                  Type.Literal('target_path'),
                                  Type.Literal('route'),
                                  Type.Literal('raw_path'),
                                  Type.Literal('ip_address'),
                                  Type.Literal('region'),
                                  Type.Literal('protocol'),
                                  Type.Literal('scheme'),
                                  Type.Literal('environment'),
                                  Type.Literal('domain_environment'),
                                  Type.Literal('user_agent'),
                                  Type.Literal('geo_continent'),
                                  Type.Literal('geo_country'),
                                  Type.Literal('geo_country_region'),
                                  Type.Literal('geo_city'),
                                  Type.Literal('geo_as_number'),
                                  Type.Literal('ja4_digest'),
                                  Type.Literal('ja3_digest'),
                                  Type.Literal('rate_limit_api_id'),
                                  Type.Literal('server_action'),
                                  Type.Literal('bot_name'),
                                  Type.Literal('bot_category'),
                                  Type.Literal('bot_status'),
                                  Type.Literal('bot_protection'),
                                  Type.Literal('shared_condition'),
                                  Type.Literal('traffic_source'),
                                  Type.Literal('ruleset'),
                                  Type.Literal('response_code'),
                                  Type.Literal('response_header'),
                                ],
                                {
                                  description:
                                    '[Parameter](https://vercel.com/docs/security/vercel-waf/rule-configuration#parameters) from the incoming traffic.',
                                },
                              ),
                              op: Type.Union([
                                Type.Literal('re'),
                                Type.Literal('eq'),
                                Type.Literal('neq'),
                                Type.Literal('ex'),
                                Type.Literal('nex'),
                                Type.Literal('inc'),
                                Type.Literal('ninc'),
                                Type.Literal('pre'),
                                Type.Literal('suf'),
                                Type.Literal('sub'),
                                Type.Literal('gt'),
                                Type.Literal('gte'),
                                Type.Literal('lt'),
                                Type.Literal('lte'),
                                Type.Literal('list'),
                              ]),
                              neg: Type.Optional(Type.Boolean()),
                              key: Type.Optional(Type.String()),
                              value: Type.Optional(
                                Type.Union([
                                  Type.String(),
                                  Type.Array(Type.String(), { maxItems: 75 }),
                                  Type.Number(),
                                ]),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          { maxItems: 65 },
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    { maxItems: 25 },
                  ),
                  action: Type.Object(
                    {
                      mitigate: Type.Optional(
                        Type.Object(
                          {
                            action: Type.Union([
                              Type.Literal('log'),
                              Type.Literal('challenge'),
                              Type.Literal('deny'),
                              Type.Literal('bypass'),
                              Type.Literal('rate_limit'),
                              Type.Literal('redirect'),
                            ]),
                            rateLimit: Type.Optional(
                              Type.Union([
                                Type.Union([
                                  Type.Object(
                                    {
                                      algo: Type.Union([
                                        Type.Literal('fixed_window'),
                                        Type.Literal('token_bucket'),
                                      ]),
                                      window: Type.Number(),
                                      limit: Type.Number(),
                                      keys: Type.Array(Type.String()),
                                      action: Type.Optional(
                                        Type.Union([
                                          Type.Union([
                                            Type.Union([
                                              Type.Literal('log'),
                                              Type.Literal('challenge'),
                                              Type.Literal('deny'),
                                              Type.Literal('rate_limit'),
                                            ]),
                                            Type.Any(),
                                          ]),
                                          Type.Null(),
                                        ]),
                                      ),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.Any(),
                                ]),
                                Type.Null(),
                              ]),
                            ),
                            redirect: Type.Optional(
                              Type.Union([
                                Type.Union([
                                  Type.Object(
                                    { location: Type.String(), permanent: Type.Boolean() },
                                    { additionalProperties: false },
                                  ),
                                  Type.Any(),
                                ]),
                                Type.Null(),
                              ]),
                            ),
                            actionDuration: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            bypassSystem: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                            logHeaders: Type.Optional(
                              Type.Union([Type.String(), Type.Array(Type.String())]),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  valid: Type.Optional(Type.Boolean()),
                  validationErrors: Type.Optional(
                    Type.Union([Type.Array(Type.String()), Type.String()]),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
          ),
          rulesets: Type.Optional(
            Type.Union([
              Type.Array(
                Type.Object(
                  {
                    id: Type.Optional(Type.String()),
                    name: Type.String({ maxLength: 160 }),
                    description: Type.Optional(Type.String({ maxLength: 256 })),
                    active: Type.Boolean(),
                    conditionGroup: Type.Array(
                      Type.Object(
                        {
                          conditions: Type.Array(
                            Type.Object(
                              {
                                type: Type.Union([
                                  Type.Literal('host'),
                                  Type.Literal('path'),
                                  Type.Literal('method'),
                                  Type.Literal('header'),
                                  Type.Literal('query'),
                                  Type.Literal('cookie'),
                                  Type.Literal('target_path'),
                                  Type.Literal('route'),
                                  Type.Literal('raw_path'),
                                  Type.Literal('ip_address'),
                                  Type.Literal('region'),
                                  Type.Literal('protocol'),
                                  Type.Literal('scheme'),
                                  Type.Literal('environment'),
                                  Type.Literal('domain_environment'),
                                  Type.Literal('user_agent'),
                                  Type.Literal('geo_continent'),
                                  Type.Literal('geo_country'),
                                  Type.Literal('geo_country_region'),
                                  Type.Literal('geo_city'),
                                  Type.Literal('geo_as_number'),
                                  Type.Literal('ja4_digest'),
                                  Type.Literal('ja3_digest'),
                                  Type.Literal('rate_limit_api_id'),
                                  Type.Literal('server_action'),
                                  Type.Literal('bot_name'),
                                  Type.Literal('bot_category'),
                                  Type.Literal('bot_status'),
                                  Type.Literal('bot_protection'),
                                  Type.Literal('shared_condition'),
                                  Type.Literal('traffic_source'),
                                  Type.Literal('ruleset'),
                                  Type.Literal('response_code'),
                                  Type.Literal('response_header'),
                                ]),
                                op: Type.Union([
                                  Type.Literal('re'),
                                  Type.Literal('eq'),
                                  Type.Literal('neq'),
                                  Type.Literal('ex'),
                                  Type.Literal('nex'),
                                  Type.Literal('inc'),
                                  Type.Literal('ninc'),
                                  Type.Literal('pre'),
                                  Type.Literal('suf'),
                                  Type.Literal('sub'),
                                  Type.Literal('gt'),
                                  Type.Literal('gte'),
                                  Type.Literal('lt'),
                                  Type.Literal('lte'),
                                  Type.Literal('list'),
                                ]),
                                neg: Type.Optional(Type.Boolean()),
                                key: Type.Optional(Type.String()),
                                value: Type.Optional(
                                  Type.Union([
                                    Type.String(),
                                    Type.Array(Type.String(), { maxItems: 75 }),
                                    Type.Number(),
                                  ]),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                            { maxItems: 65 },
                          ),
                        },
                        { additionalProperties: false },
                      ),
                      { maxItems: 25 },
                    ),
                    action: Type.Optional(
                      Type.Object(
                        {
                          mitigate: Type.Optional(
                            Type.Object(
                              {
                                action: Type.Union([
                                  Type.Literal('deny'),
                                  Type.Literal('challenge'),
                                  Type.Literal('log'),
                                ]),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    valid: Type.Optional(Type.Boolean()),
                    validationErrors: Type.Optional(
                      Type.Union([Type.Array(Type.String()), Type.String()]),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ),
              Type.Record(
                Type.String(),
                Type.Object(
                  {
                    action: Type.Union([
                      Type.Literal('deny'),
                      Type.Literal('challenge'),
                      Type.Literal('log'),
                      Type.Literal('allow'),
                    ]),
                  },
                  { additionalProperties: false },
                ),
                { maxProperties: 25 },
              ),
            ]),
          ),
          ips: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  id: Type.Optional(Type.String()),
                  hostname: Type.String(),
                  ip: Type.String(),
                  notes: Type.Optional(Type.String()),
                  action: Type.Union([
                    Type.Literal('deny'),
                    Type.Literal('challenge'),
                    Type.Literal('log'),
                    Type.Literal('bypass'),
                  ]),
                },
                { additionalProperties: false },
              ),
            ),
          ),
          botIdEnabled: Type.Optional(Type.Boolean()),
          logHeaders: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/security/firewall/config',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String(),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object(
          {
            action: Type.Literal('firewallEnabled'),
            id: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
            value: Type.Object(
              {
                name: Type.String({ maxLength: 160 }),
                description: Type.Optional(Type.String({ maxLength: 256 })),
                active: Type.Boolean(),
                conditionGroup: Type.Array(
                  Type.Object(
                    {
                      conditions: Type.Array(
                        Type.Object(
                          {
                            type: Type.Union([
                              Type.Literal('host'),
                              Type.Literal('path'),
                              Type.Literal('method'),
                              Type.Literal('header'),
                              Type.Literal('query'),
                              Type.Literal('cookie'),
                              Type.Literal('target_path'),
                              Type.Literal('route'),
                              Type.Literal('raw_path'),
                              Type.Literal('ip_address'),
                              Type.Literal('region'),
                              Type.Literal('protocol'),
                              Type.Literal('scheme'),
                              Type.Literal('environment'),
                              Type.Literal('domain_environment'),
                              Type.Literal('user_agent'),
                              Type.Literal('geo_continent'),
                              Type.Literal('geo_country'),
                              Type.Literal('geo_country_region'),
                              Type.Literal('geo_city'),
                              Type.Literal('geo_as_number'),
                              Type.Literal('ja4_digest'),
                              Type.Literal('ja3_digest'),
                              Type.Literal('rate_limit_api_id'),
                              Type.Literal('server_action'),
                              Type.Literal('bot_name'),
                              Type.Literal('bot_category'),
                              Type.Literal('bot_status'),
                              Type.Literal('bot_protection'),
                              Type.Literal('shared_condition'),
                              Type.Literal('traffic_source'),
                              Type.Literal('ruleset'),
                              Type.Literal('response_code'),
                              Type.Literal('response_header'),
                            ]),
                            op: Type.Union([
                              Type.Literal('re'),
                              Type.Literal('eq'),
                              Type.Literal('neq'),
                              Type.Literal('ex'),
                              Type.Literal('nex'),
                              Type.Literal('inc'),
                              Type.Literal('ninc'),
                              Type.Literal('pre'),
                              Type.Literal('suf'),
                              Type.Literal('sub'),
                              Type.Literal('gt'),
                              Type.Literal('gte'),
                              Type.Literal('lt'),
                              Type.Literal('lte'),
                              Type.Literal('list'),
                            ]),
                            neg: Type.Optional(Type.Boolean()),
                            key: Type.Optional(Type.String()),
                            value: Type.Optional(
                              Type.Union([
                                Type.String(),
                                Type.Array(Type.String(), { maxItems: 75 }),
                                Type.Number(),
                              ]),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        { maxItems: 65 },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  { maxItems: 25 },
                ),
                action: Type.Optional(
                  Type.Object(
                    {
                      mitigate: Type.Optional(
                        Type.Object(
                          {
                            action: Type.Union([
                              Type.Literal('deny'),
                              Type.Literal('challenge'),
                              Type.Literal('log'),
                            ]),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
                valid: Type.Optional(Type.Boolean()),
                validationErrors: Type.Optional(
                  Type.Union([Type.Array(Type.String()), Type.String()]),
                ),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false, description: 'Add a ruleset' },
        ),
        Type.Object(
          {
            action: Type.Literal('rules.insert'),
            id: Type.Union([Type.Any(), Type.Null()]),
            value: Type.Object(
              {
                name: Type.String({ maxLength: 160 }),
                description: Type.Optional(Type.String({ maxLength: 256 })),
                active: Type.Boolean(),
                conditionGroup: Type.Array(
                  Type.Object(
                    {
                      conditions: Type.Array(
                        Type.Object(
                          {
                            type: Type.Union([
                              Type.Literal('host'),
                              Type.Literal('path'),
                              Type.Literal('method'),
                              Type.Literal('header'),
                              Type.Literal('query'),
                              Type.Literal('cookie'),
                              Type.Literal('target_path'),
                              Type.Literal('route'),
                              Type.Literal('raw_path'),
                              Type.Literal('ip_address'),
                              Type.Literal('region'),
                              Type.Literal('protocol'),
                              Type.Literal('scheme'),
                              Type.Literal('environment'),
                              Type.Literal('domain_environment'),
                              Type.Literal('user_agent'),
                              Type.Literal('geo_continent'),
                              Type.Literal('geo_country'),
                              Type.Literal('geo_country_region'),
                              Type.Literal('geo_city'),
                              Type.Literal('geo_as_number'),
                              Type.Literal('ja4_digest'),
                              Type.Literal('ja3_digest'),
                              Type.Literal('rate_limit_api_id'),
                              Type.Literal('server_action'),
                              Type.Literal('bot_name'),
                              Type.Literal('bot_category'),
                              Type.Literal('bot_status'),
                              Type.Literal('bot_protection'),
                              Type.Literal('shared_condition'),
                              Type.Literal('traffic_source'),
                              Type.Literal('ruleset'),
                              Type.Literal('response_code'),
                              Type.Literal('response_header'),
                            ]),
                            op: Type.Union([
                              Type.Literal('re'),
                              Type.Literal('eq'),
                              Type.Literal('neq'),
                              Type.Literal('ex'),
                              Type.Literal('nex'),
                              Type.Literal('inc'),
                              Type.Literal('ninc'),
                              Type.Literal('pre'),
                              Type.Literal('suf'),
                              Type.Literal('sub'),
                              Type.Literal('gt'),
                              Type.Literal('gte'),
                              Type.Literal('lt'),
                              Type.Literal('lte'),
                              Type.Literal('list'),
                            ]),
                            neg: Type.Optional(Type.Boolean()),
                            key: Type.Optional(Type.String()),
                            value: Type.Optional(
                              Type.Union([
                                Type.String(),
                                Type.Array(Type.String(), { maxItems: 75 }),
                                Type.Number(),
                              ]),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        { maxItems: 65 },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  { maxItems: 25 },
                ),
                action: Type.Optional(
                  Type.Object(
                    {
                      mitigate: Type.Optional(
                        Type.Object(
                          {
                            action: Type.Union([
                              Type.Literal('deny'),
                              Type.Literal('challenge'),
                              Type.Literal('log'),
                            ]),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
                valid: Type.Optional(Type.Boolean()),
                validationErrors: Type.Optional(
                  Type.Union([Type.Array(Type.String()), Type.String()]),
                ),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false, description: 'Update a ruleset' },
        ),
        Type.Object(
          {
            action: Type.Literal('rules.update'),
            id: Type.String(),
            value: Type.Optional(Type.String()),
          },
          { additionalProperties: false, description: 'Remove a ruleset' },
        ),
        Type.Object(
          {
            action: Type.Literal('rules.remove'),
            id: Type.String(),
            value: Type.Union([Type.Any(), Type.Null()]),
          },
          { additionalProperties: false, description: 'Reorder a ruleset' },
        ),
        Type.Object(
          {
            action: Type.Literal('rules.priority'),
            id: Type.Optional(Type.String()),
            value: Type.Object(
              {
                name: Type.String({ maxLength: 160 }),
                description: Type.Optional(Type.String({ maxLength: 256 })),
                active: Type.Boolean(),
                conditionGroup: Type.Array(
                  Type.Object(
                    {
                      conditions: Type.Array(
                        Type.Object(
                          {
                            type: Type.Union([
                              Type.Literal('host'),
                              Type.Literal('path'),
                              Type.Literal('method'),
                              Type.Literal('header'),
                              Type.Literal('query'),
                              Type.Literal('cookie'),
                              Type.Literal('target_path'),
                              Type.Literal('route'),
                              Type.Literal('raw_path'),
                              Type.Literal('ip_address'),
                              Type.Literal('region'),
                              Type.Literal('protocol'),
                              Type.Literal('scheme'),
                              Type.Literal('environment'),
                              Type.Literal('domain_environment'),
                              Type.Literal('user_agent'),
                              Type.Literal('geo_continent'),
                              Type.Literal('geo_country'),
                              Type.Literal('geo_country_region'),
                              Type.Literal('geo_city'),
                              Type.Literal('geo_as_number'),
                              Type.Literal('ja4_digest'),
                              Type.Literal('ja3_digest'),
                              Type.Literal('rate_limit_api_id'),
                              Type.Literal('server_action'),
                              Type.Literal('bot_name'),
                              Type.Literal('bot_category'),
                              Type.Literal('bot_status'),
                              Type.Literal('bot_protection'),
                              Type.Literal('shared_condition'),
                              Type.Literal('traffic_source'),
                              Type.Literal('ruleset'),
                              Type.Literal('response_code'),
                              Type.Literal('response_header'),
                            ]),
                            op: Type.Union([
                              Type.Literal('re'),
                              Type.Literal('eq'),
                              Type.Literal('neq'),
                              Type.Literal('ex'),
                              Type.Literal('nex'),
                              Type.Literal('inc'),
                              Type.Literal('ninc'),
                              Type.Literal('pre'),
                              Type.Literal('suf'),
                              Type.Literal('sub'),
                              Type.Literal('gt'),
                              Type.Literal('gte'),
                              Type.Literal('lt'),
                              Type.Literal('lte'),
                              Type.Literal('list'),
                            ]),
                            neg: Type.Optional(Type.Boolean()),
                            key: Type.Optional(Type.String()),
                            value: Type.Optional(
                              Type.Union([
                                Type.String(),
                                Type.Array(Type.String(), { maxItems: 75 }),
                                Type.Number(),
                              ]),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        { maxItems: 65 },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  { maxItems: 25 },
                ),
                valid: Type.Optional(Type.Boolean()),
                validationErrors: Type.Optional(
                  Type.Union([Type.Array(Type.String()), Type.String()]),
                ),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false, description: 'Add a named condition' },
        ),
        Type.Object(
          {
            action: Type.Literal('crs.update'),
            id: Type.String(),
            value: Type.Object(
              {
                name: Type.String({ maxLength: 160 }),
                description: Type.Optional(Type.String({ maxLength: 256 })),
                active: Type.Boolean(),
                conditionGroup: Type.Array(
                  Type.Object(
                    {
                      conditions: Type.Array(
                        Type.Object(
                          {
                            type: Type.Union([
                              Type.Literal('host'),
                              Type.Literal('path'),
                              Type.Literal('method'),
                              Type.Literal('header'),
                              Type.Literal('query'),
                              Type.Literal('cookie'),
                              Type.Literal('target_path'),
                              Type.Literal('route'),
                              Type.Literal('raw_path'),
                              Type.Literal('ip_address'),
                              Type.Literal('region'),
                              Type.Literal('protocol'),
                              Type.Literal('scheme'),
                              Type.Literal('environment'),
                              Type.Literal('domain_environment'),
                              Type.Literal('user_agent'),
                              Type.Literal('geo_continent'),
                              Type.Literal('geo_country'),
                              Type.Literal('geo_country_region'),
                              Type.Literal('geo_city'),
                              Type.Literal('geo_as_number'),
                              Type.Literal('ja4_digest'),
                              Type.Literal('ja3_digest'),
                              Type.Literal('rate_limit_api_id'),
                              Type.Literal('server_action'),
                              Type.Literal('bot_name'),
                              Type.Literal('bot_category'),
                              Type.Literal('bot_status'),
                              Type.Literal('bot_protection'),
                              Type.Literal('shared_condition'),
                              Type.Literal('traffic_source'),
                              Type.Literal('ruleset'),
                              Type.Literal('response_code'),
                              Type.Literal('response_header'),
                            ]),
                            op: Type.Union([
                              Type.Literal('re'),
                              Type.Literal('eq'),
                              Type.Literal('neq'),
                              Type.Literal('ex'),
                              Type.Literal('nex'),
                              Type.Literal('inc'),
                              Type.Literal('ninc'),
                              Type.Literal('pre'),
                              Type.Literal('suf'),
                              Type.Literal('sub'),
                              Type.Literal('gt'),
                              Type.Literal('gte'),
                              Type.Literal('lt'),
                              Type.Literal('lte'),
                              Type.Literal('list'),
                            ]),
                            neg: Type.Optional(Type.Boolean()),
                            key: Type.Optional(Type.String()),
                            value: Type.Optional(
                              Type.Union([
                                Type.String(),
                                Type.Array(Type.String(), { maxItems: 75 }),
                                Type.Number(),
                              ]),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        { maxItems: 65 },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  { maxItems: 25 },
                ),
                valid: Type.Optional(Type.Boolean()),
                validationErrors: Type.Optional(
                  Type.Union([Type.Array(Type.String()), Type.String()]),
                ),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false, description: 'Update a named condition' },
        ),
        Type.Object(
          {
            action: Type.Literal('crs.disable'),
            id: Type.Union([Type.Any(), Type.Null()]),
            value: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
          },
          { additionalProperties: false, description: 'Remove a named condition' },
        ),
        Type.Object(
          {
            action: Type.Literal('ip.insert'),
            id: Type.Union([Type.Any(), Type.Null()]),
            value: Type.Object(
              {
                action: Type.Union([
                  Type.Literal('deny'),
                  Type.Literal('challenge'),
                  Type.Literal('log'),
                  Type.Literal('allow'),
                ]),
              },
              { additionalProperties: false },
            ),
          },
          {
            additionalProperties: false,
            description: 'Set the action for a consumed ruleset (project scope)',
          },
        ),
        Type.Object(
          {
            action: Type.Literal('ip.update'),
            id: Type.String({ maxLength: 180 }),
            value: Type.Optional(Type.String()),
          },
          {
            additionalProperties: false,
            description: 'Remove the action for a consumed ruleset (project scope)',
          },
        ),
        Type.Object(
          {
            action: Type.Literal('ip.remove'),
            id: Type.Optional(Type.String()),
            value: Type.Union([Type.Any(), Type.Null()]),
          },
          { additionalProperties: false, description: 'Enable Firewall' },
        ),
        Type.Object(
          {
            action: Type.Literal('managedRules.update'),
            id: Type.Optional(Type.String()),
            value: Type.Object(
              {
                name: Type.String({ maxLength: 160 }),
                description: Type.Optional(Type.String({ maxLength: 256 })),
                active: Type.Boolean(),
                conditionGroup: Type.Array(
                  Type.Object(
                    {
                      conditions: Type.Array(
                        Type.Object(
                          {
                            type: Type.Union([
                              Type.Literal('host'),
                              Type.Literal('path'),
                              Type.Literal('method'),
                              Type.Literal('header'),
                              Type.Literal('query'),
                              Type.Literal('cookie'),
                              Type.Literal('target_path'),
                              Type.Literal('route'),
                              Type.Literal('raw_path'),
                              Type.Literal('ip_address'),
                              Type.Literal('region'),
                              Type.Literal('protocol'),
                              Type.Literal('scheme'),
                              Type.Literal('environment'),
                              Type.Literal('domain_environment'),
                              Type.Literal('user_agent'),
                              Type.Literal('geo_continent'),
                              Type.Literal('geo_country'),
                              Type.Literal('geo_country_region'),
                              Type.Literal('geo_city'),
                              Type.Literal('geo_as_number'),
                              Type.Literal('ja4_digest'),
                              Type.Literal('ja3_digest'),
                              Type.Literal('rate_limit_api_id'),
                              Type.Literal('server_action'),
                              Type.Literal('bot_name'),
                              Type.Literal('bot_category'),
                              Type.Literal('bot_status'),
                              Type.Literal('bot_protection'),
                              Type.Literal('shared_condition'),
                              Type.Literal('traffic_source'),
                              Type.Literal('ruleset'),
                              Type.Literal('response_code'),
                              Type.Literal('response_header'),
                            ]),
                            op: Type.Union([
                              Type.Literal('re'),
                              Type.Literal('eq'),
                              Type.Literal('neq'),
                              Type.Literal('ex'),
                              Type.Literal('nex'),
                              Type.Literal('inc'),
                              Type.Literal('ninc'),
                              Type.Literal('pre'),
                              Type.Literal('suf'),
                              Type.Literal('sub'),
                              Type.Literal('gt'),
                              Type.Literal('gte'),
                              Type.Literal('lt'),
                              Type.Literal('lte'),
                              Type.Literal('list'),
                            ]),
                            neg: Type.Optional(Type.Boolean()),
                            key: Type.Optional(Type.String()),
                            value: Type.Optional(
                              Type.Union([
                                Type.String(),
                                Type.Array(Type.String(), { maxItems: 75 }),
                                Type.Number(),
                              ]),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        { maxItems: 65 },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  { maxItems: 25 },
                ),
                action: Type.Object(
                  {
                    mitigate: Type.Optional(
                      Type.Object(
                        {
                          action: Type.Union([
                            Type.Literal('log'),
                            Type.Literal('challenge'),
                            Type.Literal('deny'),
                            Type.Literal('bypass'),
                            Type.Literal('rate_limit'),
                            Type.Literal('redirect'),
                          ]),
                          rateLimit: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  algo: Type.Union([
                                    Type.Literal('fixed_window'),
                                    Type.Literal('token_bucket'),
                                  ]),
                                  window: Type.Number(),
                                  limit: Type.Number(),
                                  keys: Type.Array(Type.String()),
                                  action: Type.Optional(
                                    Type.Union([
                                      Type.Union([
                                        Type.Literal('log'),
                                        Type.Literal('challenge'),
                                        Type.Literal('deny'),
                                        Type.Literal('rate_limit'),
                                      ]),
                                      Type.String(),
                                    ]),
                                  ),
                                },
                                { additionalProperties: false },
                              ),
                              Type.String(),
                            ]),
                          ),
                          redirect: Type.Optional(
                            Type.Union([
                              Type.Object(
                                { location: Type.String(), permanent: Type.Boolean() },
                                { additionalProperties: false },
                              ),
                              Type.String(),
                            ]),
                          ),
                          actionDuration: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          bypassSystem: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                          logHeaders: Type.Optional(
                            Type.Union([Type.String(), Type.Array(Type.String())]),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                  },
                  { additionalProperties: false },
                ),
                valid: Type.Optional(Type.Boolean()),
                validationErrors: Type.Optional(
                  Type.Union([Type.Array(Type.String()), Type.String()]),
                ),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false, description: 'Add a custom rule' },
        ),
        Type.Object(
          {
            action: Type.String(),
            id: Type.String(),
            value: Type.Object(
              {
                name: Type.String({ maxLength: 160 }),
                description: Type.Optional(Type.String({ maxLength: 256 })),
                active: Type.Boolean(),
                conditionGroup: Type.Array(
                  Type.Object(
                    {
                      conditions: Type.Array(
                        Type.Object(
                          {
                            type: Type.Union([
                              Type.Literal('host'),
                              Type.Literal('path'),
                              Type.Literal('method'),
                              Type.Literal('header'),
                              Type.Literal('query'),
                              Type.Literal('cookie'),
                              Type.Literal('target_path'),
                              Type.Literal('route'),
                              Type.Literal('raw_path'),
                              Type.Literal('ip_address'),
                              Type.Literal('region'),
                              Type.Literal('protocol'),
                              Type.Literal('scheme'),
                              Type.Literal('environment'),
                              Type.Literal('domain_environment'),
                              Type.Literal('user_agent'),
                              Type.Literal('geo_continent'),
                              Type.Literal('geo_country'),
                              Type.Literal('geo_country_region'),
                              Type.Literal('geo_city'),
                              Type.Literal('geo_as_number'),
                              Type.Literal('ja4_digest'),
                              Type.Literal('ja3_digest'),
                              Type.Literal('rate_limit_api_id'),
                              Type.Literal('server_action'),
                              Type.Literal('bot_name'),
                              Type.Literal('bot_category'),
                              Type.Literal('bot_status'),
                              Type.Literal('bot_protection'),
                              Type.Literal('shared_condition'),
                              Type.Literal('traffic_source'),
                              Type.Literal('ruleset'),
                              Type.Literal('response_code'),
                              Type.Literal('response_header'),
                            ]),
                            op: Type.Union([
                              Type.Literal('re'),
                              Type.Literal('eq'),
                              Type.Literal('neq'),
                              Type.Literal('ex'),
                              Type.Literal('nex'),
                              Type.Literal('inc'),
                              Type.Literal('ninc'),
                              Type.Literal('pre'),
                              Type.Literal('suf'),
                              Type.Literal('sub'),
                              Type.Literal('gt'),
                              Type.Literal('gte'),
                              Type.Literal('lt'),
                              Type.Literal('lte'),
                              Type.Literal('list'),
                            ]),
                            neg: Type.Optional(Type.Boolean()),
                            key: Type.Optional(Type.String()),
                            value: Type.Optional(
                              Type.Union([
                                Type.String(),
                                Type.Array(Type.String(), { maxItems: 75 }),
                                Type.Number(),
                              ]),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        { maxItems: 65 },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  { maxItems: 25 },
                ),
                action: Type.Object(
                  {
                    mitigate: Type.Optional(
                      Type.Object(
                        {
                          action: Type.Union([
                            Type.Literal('log'),
                            Type.Literal('challenge'),
                            Type.Literal('deny'),
                            Type.Literal('bypass'),
                            Type.Literal('rate_limit'),
                            Type.Literal('redirect'),
                          ]),
                          rateLimit: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  algo: Type.Union([
                                    Type.Literal('fixed_window'),
                                    Type.Literal('token_bucket'),
                                  ]),
                                  window: Type.Number(),
                                  limit: Type.Number(),
                                  keys: Type.Array(Type.String()),
                                  action: Type.Optional(
                                    Type.Union([
                                      Type.Union([
                                        Type.Literal('log'),
                                        Type.Literal('challenge'),
                                        Type.Literal('deny'),
                                        Type.Literal('rate_limit'),
                                      ]),
                                      Type.String(),
                                    ]),
                                  ),
                                },
                                { additionalProperties: false },
                              ),
                              Type.String(),
                            ]),
                          ),
                          redirect: Type.Optional(
                            Type.Union([
                              Type.Object(
                                { location: Type.String(), permanent: Type.Boolean() },
                                { additionalProperties: false },
                              ),
                              Type.String(),
                            ]),
                          ),
                          actionDuration: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          bypassSystem: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
                          logHeaders: Type.Optional(
                            Type.Union([Type.String(), Type.Array(Type.String())]),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                  },
                  { additionalProperties: false },
                ),
                valid: Type.Optional(Type.Boolean()),
                validationErrors: Type.Optional(
                  Type.Union([Type.Array(Type.String()), Type.String()]),
                ),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false, description: 'Update a custom rule' },
        ),
        Type.Object(
          { action: Type.String(), id: Type.String(), value: Type.Optional(Type.String()) },
          { additionalProperties: false, description: 'Remove a custom rule' },
        ),
        Type.Object(
          { action: Type.String(), id: Type.String(), value: Type.Number() },
          { additionalProperties: false, description: 'Reorder a custom rule' },
        ),
        Type.Object(
          {
            action: Type.String(),
            id: Type.Union([
              Type.Literal('sd'),
              Type.Literal('ma'),
              Type.Literal('lfi'),
              Type.Literal('rfi'),
              Type.Literal('rce'),
              Type.Literal('php'),
              Type.Literal('gen'),
              Type.Literal('xss'),
              Type.Literal('sqli'),
              Type.Literal('sf'),
              Type.Literal('java'),
            ]),
            value: Type.Object(
              {
                active: Type.Boolean(),
                action: Type.Union([Type.Literal('deny'), Type.Literal('log')]),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false, description: 'Enable a managed rule' },
        ),
        Type.Object(
          {
            action: Type.String(),
            id: Type.Optional(Type.String()),
            value: Type.Optional(Type.String()),
          },
          { additionalProperties: false, description: 'Disable a managed rule' },
        ),
        Type.Object(
          {
            action: Type.String(),
            id: Type.Optional(Type.String()),
            value: Type.Object(
              {
                hostname: Type.String(),
                ip: Type.String(),
                notes: Type.Optional(Type.String()),
                action: Type.Union([
                  Type.Literal('deny'),
                  Type.Literal('challenge'),
                  Type.Literal('log'),
                  Type.Literal('bypass'),
                ]),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false, description: 'Add an IP Blocking rule' },
        ),
        Type.Object(
          {
            action: Type.String(),
            id: Type.String(),
            value: Type.Object(
              {
                hostname: Type.String(),
                ip: Type.String(),
                notes: Type.Optional(Type.String()),
                action: Type.Union([
                  Type.Literal('deny'),
                  Type.Literal('challenge'),
                  Type.Literal('log'),
                  Type.Literal('bypass'),
                ]),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false, description: 'Update an IP Blocking rule' },
        ),
        Type.Object(
          { action: Type.String(), id: Type.String(), value: Type.Optional(Type.String()) },
          { additionalProperties: false, description: 'Remove an IP Blocking rule' },
        ),
        Type.Object(
          {
            action: Type.String(),
            id: Type.Union([
              Type.Literal('ai_bots'),
              Type.Literal('bot_filter'),
              Type.Literal('bot_protection'),
              Type.Literal('traffic_sources'),
              Type.Literal('vercel_ruleset'),
              Type.Literal('owasp'),
            ]),
            value: Type.Object(
              {
                action: Type.Optional(
                  Type.Union([
                    Type.Literal('log'),
                    Type.Literal('challenge'),
                    Type.Literal('deny'),
                  ]),
                ),
                active: Type.Boolean(),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false, description: 'Update a managed ruleset' },
        ),
        Type.Object(
          {
            action: Type.String(),
            id: Type.Union([
              Type.Literal('ai_bots'),
              Type.Literal('bot_filter'),
              Type.Literal('bot_protection'),
              Type.Literal('traffic_sources'),
              Type.Literal('vercel_ruleset'),
              Type.Literal('owasp'),
            ]),
            value: Type.Record(
              Type.String(),
              Type.Object(
                {
                  active: Type.Boolean(),
                  action: Type.Optional(
                    Type.Union([
                      Type.Literal('log'),
                      Type.Literal('challenge'),
                      Type.Literal('deny'),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
          },
          { additionalProperties: false, description: 'Update a managed rule group' },
        ),
        Type.Object(
          { action: Type.String(), id: Type.Optional(Type.String()), value: Type.Boolean() },
          { additionalProperties: false, description: 'Toggle bot ID' },
        ),
        Type.Object(
          {
            action: Type.String(),
            id: Type.Optional(Type.String()),
            value: Type.Union([Type.String(), Type.Array(Type.String()), Type.String()]),
          },
          { additionalProperties: false, description: 'Update log headers configuration' },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/security/firewall/config/:configVersion',
    tbValidator('param', Type.Object({ configVersion: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String(),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/security/firewall/config/:configVersion',
    tbValidator('param', Type.Object({ configVersion: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/security/firewall/config/:configVersion/activate',
    tbValidator('param', Type.Object({ configVersion: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/security/firewall/attack-status',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String(),
        since: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/security/firewall/bypass',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String(),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 256,
              () => 'must be <= 256',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sourceIp: Type.Optional(Type.String({ maxLength: 49, description: 'Filter by source IP' })),
        domain: Type.Optional(
          Type.String({
            pattern: '([a-z]+[a-z.]+)$',
            maxLength: 2544,
            description: 'Filter by domain',
          }),
        ),
        projectScope: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        offset: Type.Optional(
          Type.String({
            maxLength: 2560,
            description: 'Used for pagination. Retrieves results after the provided id',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/security/firewall/bypass',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String(),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator('json', Type.Union([Type.Any(), Type.Any()])),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/security/firewall/bypass',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String(),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator('json', Type.Union([Type.Any(), Type.Any()])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/security/firewall/events',
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(
          Type.Union([Type.Literal('startTime:desc'), Type.Literal('startTime:asc')]),
        ),
        limit: Type.Optional(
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
              (value) => Number(value) <= 5000,
              () => 'must be <= 5000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        projectId: Type.String(),
        startTimestamp: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        endTimestamp: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        hosts: Type.Optional(Type.String({ maxLength: 10000 })),
        ip: Type.Optional(Type.Array(Type.String({ maxLength: 45 }), { maxItems: 100 })),
        isActive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        action: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('deny'),
              Type.Literal('challenge'),
              Type.Literal('log'),
              Type.Literal('rate_limit'),
              Type.Literal('bypass'),
            ]),
            { maxItems: 5 },
          ),
        ),
        actionType: Type.Optional(
          Type.Array(Type.Union([Type.Literal('system-action'), Type.Literal('customer-action')]), {
            maxItems: 2,
          }),
        ),
        ruleKind: Type.Optional(Type.Union([Type.Literal('system'), Type.Literal('custom')])),
        ruleId: Type.Optional(Type.Array(Type.String({ maxLength: 128 }), { maxItems: 100 })),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/security/firewall/events/summary',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String(),
        startTimestamp: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        endTimestamp: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        hosts: Type.Optional(Type.String({ maxLength: 10000 })),
        ip: Type.Optional(Type.Array(Type.String({ maxLength: 45 }), { maxItems: 100 })),
        isActive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        action: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('deny'),
              Type.Literal('challenge'),
              Type.Literal('log'),
              Type.Literal('rate_limit'),
              Type.Literal('bypass'),
            ]),
            { maxItems: 5 },
          ),
        ),
        actionType: Type.Optional(
          Type.Array(Type.Union([Type.Literal('system-action'), Type.Literal('customer-action')]), {
            maxItems: 2,
          }),
        ),
        ruleKind: Type.Optional(Type.Union([Type.Literal('system'), Type.Literal('custom')])),
        ruleId: Type.Optional(Type.Array(Type.String({ maxLength: 128 }), { maxItems: 100 })),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/security/firewall/config/generate-rule',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(Type.String()),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/storage/stores/integration/direct',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          maxLength: 128,
          description: 'Human-readable name for the storage resource',
          examples: ['my-dev-database'],
        }),
        integrationConfigurationId: Type.String({
          pattern: '^icfg_[a-zA-Z0-9]+$',
          description:
            'ID of your integration configuration. Get this from GET /v1/integrations/configurations',
          examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'],
        }),
        integrationProductIdOrSlug: Type.Union(
          [
            Type.Any({ description: 'Product ID format' }),
            Type.Any({ description: 'Product slug format' }),
          ],
          {
            description:
              'ID or slug of the integration product. Get available products from GET /v1/integrations/configuration/{id}/products',
            examples: ['iap_postgres_db'],
          },
        ),
        metadata: Type.Optional(
          Type.Record(
            Type.String(),
            Type.Union([
              Type.String(),
              Type.Number(),
              Type.Boolean(),
              Type.Array(Type.String()),
              Type.Array(Type.Number()),
            ]),
            {
              description: 'Optional key-value pairs for resource metadata',
              examples: [
                { environment: 'development', project: 'my-app', tags: ['database', 'postgres'] },
              ],
            },
          ),
        ),
        externalId: Type.Optional(
          Type.String({
            description: 'Optional external identifier for tracking purposes',
            examples: ['dev-db-001'],
          }),
        ),
        protocolSettings: Type.Optional(
          Type.Any({
            description: 'Protocol-specific configuration settings',
            examples: [{ experimentation: { edgeConfigSyncingEnabled: true } }],
          }),
        ),
        source: Type.Optional(
          Type.Union(
            [
              Type.Literal('marketplace'),
              Type.Literal('deploy-button'),
              Type.Literal('external'),
              Type.Literal('v0'),
              Type.Literal('resource-claims'),
              Type.Literal('cli'),
              Type.Literal('oauth'),
              Type.Literal('backoffice'),
              Type.Literal('import-recommended-integrations'),
              Type.Literal('project-overview-recommended-integrations'),
              Type.Literal('organization'),
            ],
            {
              description: 'Source of the store creation request',
              examples: ['marketplace'],
              default: 'marketplace',
            },
          ),
        ),
        billingPlanId: Type.Optional(
          Type.String({
            description:
              'ID of the billing plan for paid resources. Get available plans from GET /integrations/integration/{id}/products/{productId}/plans. If not provided, automatically discovers free billing plans.',
            examples: ['bp_abc123def456'],
          }),
        ),
        paymentMethodId: Type.Optional(
          Type.String({
            description:
              'Payment method ID for paid resources. Optional - uses default payment method if not provided.',
            examples: ['pm_1AbcDefGhiJklMno'],
          }),
        ),
        prepaymentAmountCents: Type.Optional(
          Type.Number({
            minimum: 50,
            description:
              'Amount in cents for prepayment billing plans. Required only for prepayment plans with variable amounts.',
            examples: [5000],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:teamId/request',
    tbValidator(
      'param',
      Type.Object({
        teamId: Type.String({
          description: 'The unique team identifier',
          examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          joinedFrom: Type.Object(
            {
              origin: Type.Union(
                [
                  Type.Literal('import'),
                  Type.Literal('teams'),
                  Type.Literal('github'),
                  Type.Literal('gitlab'),
                  Type.Literal('bitbucket'),
                  Type.Literal('feedback'),
                  Type.Literal('organization-teams'),
                ],
                { description: 'The origin of the request.', examples: ['github'] },
              ),
              commitId: Type.Optional(
                Type.String({
                  description: 'The commit sha if the origin is a git provider.',
                  examples: ['f498d25d8bd654b578716203be73084b31130cd7'],
                }),
              ),
              repoId: Type.Optional(
                Type.String({
                  description: 'The ID of the repository for the given Git provider.',
                  examples: ['67753070'],
                }),
              ),
              repoPath: Type.Optional(
                Type.String({
                  description: 'The path to the repository for the given Git provider.',
                  examples: ['jane-doe/example'],
                }),
              ),
              gitUserId: Type.Optional(
                Type.Union([Type.String(), Type.Number()], {
                  description: 'The ID of the Git account of the user who requests access.',
                  examples: [103053343],
                }),
              ),
              gitUserLogin: Type.Optional(
                Type.String({
                  description:
                    'The login name for the Git account of the user who requests access.',
                  examples: ['jane-doe'],
                }),
              ),
            },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:teamId/request/:userId',
    tbValidator(
      'param',
      Type.Object({
        userId: Type.String({ description: 'The unique user identifier' }),
        teamId: Type.String({
          description: 'The unique team identifier',
          examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:teamId/members/teams/join',
    tbValidator(
      'param',
      Type.Object({
        teamId: Type.String({
          description: 'The unique team identifier',
          examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        inviteCode: Type.Optional(
          Type.String({
            description: 'The invite code to join the team.',
            examples: ['fisdh38aejkeivn34nslfore9vjtn4ls'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/teams/:teamId/members/:uid',
    tbValidator(
      'param',
      Type.Object({
        uid: Type.String({
          description: 'The user ID of the member.',
          examples: ['ndlgr43fadlPyCtREAqxxdyFK'],
        }),
        teamId: Type.String({
          description: 'The unique team identifier',
          examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        newDefaultTeamId: Type.Optional(
          Type.String({
            description:
              'The ID of the team to set as the new default team for the Northstar user.',
            examples: ['team_nllPyCtREAqxxdyFKbbMDlxd'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/teams/:teamId/members/:uid',
    tbValidator(
      'param',
      Type.Object({
        uid: Type.String({
          description: 'The ID of the member.',
          examples: ['ndfasllgPyCtREAqxxdyFKb'],
        }),
        teamId: Type.String({
          description: 'The unique team identifier',
          examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        confirmed: Type.Optional(
          Type.Literal(true, {
            description: 'Accept a user who requested access to the team.',
            examples: [true],
          }),
        ),
        role: Type.Optional(
          Type.String({
            description: 'The role in the team of the member.',
            examples: ['VIEWER'],
            default: 'MEMBER',
          }),
        ),
        teamPermissions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ConnectorManager'),
              Type.Literal('IntegrationManager'),
              Type.Literal('CreateProject'),
              Type.Literal('FullProductionDeployment'),
              Type.Literal('UsageViewer'),
              Type.Literal('EnvVariableManager'),
              Type.Literal('EnvironmentManager'),
              Type.Literal('WorkflowDecryptor'),
              Type.Literal('OrgAdmin'),
              Type.Literal('OrgViewer'),
              Type.Literal('AiGatewaySettings'),
              Type.Literal('AiGatewayCredits'),
              Type.Literal('AiGatewayUser'),
              Type.Literal('AiGatewayBudgetManager'),
              Type.Literal('AiGatewayTranscriptsManager'),
              Type.Literal('AiGatewayTranscriptsViewer'),
              Type.Literal('V0Builder'),
              Type.Literal('V0Chatter'),
              Type.Literal('V0Viewer'),
            ]),
            {
              description:
                'The team permissions to set for the member. Permissions must be available to the team and compatible with the team roles assigned to the member.',
              examples: [['CreateProject', 'FullProductionDeployment']],
            },
          ),
        ),
        projects: Type.Optional(
          Type.Array(
            Type.Object(
              {
                projectId: Type.String({
                  maxLength: 256,
                  description: 'The ID of the project.',
                  examples: ['prj_ndlgr43fadlPyCtREAqxxdyFK'],
                }),
                role: Type.Union([
                  Type.Union(
                    [
                      Type.Literal('ADMIN'),
                      Type.Literal('PROJECT_VIEWER'),
                      Type.Literal('PROJECT_DEVELOPER'),
                    ],
                    {
                      description:
                        'The project role of the member that will be added. \\"null\\" will remove this project level role.',
                      examples: ['ADMIN'],
                    },
                  ),
                  Type.Null(),
                ]),
              },
              { additionalProperties: false },
            ),
          ),
        ),
        joinedFrom: Type.Optional(
          Type.Object(
            { ssoUserId: Type.Optional(Type.Union([Type.Any(), Type.Null()])) },
            { additionalProperties: false },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams',
    tbValidator(
      'json',
      Type.Object(
        {
          slug: Type.String({
            maxLength: 48,
            description: 'The desired slug for the Team',
            examples: ['a-random-team'],
          }),
          name: Type.Optional(
            Type.String({
              maxLength: 256,
              description:
                'The desired name for the Team. It will be generated from the provided slug if nothing is provided',
              examples: ['A Random Team'],
            }),
          ),
          attribution: Type.Optional(
            Type.Object(
              {
                sessionReferrer: Type.Optional(Type.String({ description: 'Session referrer' })),
                landingPage: Type.Optional(Type.String({ description: 'Session landing page' })),
                pageBeforeConversionPage: Type.Optional(
                  Type.String({ description: 'Referrer to the signup page' }),
                ),
                utm: Type.Optional(
                  Type.Object({
                    utmSource: Type.Optional(Type.String({ description: 'UTM source' })),
                    utmMedium: Type.Optional(Type.String({ description: 'UTM medium' })),
                    utmCampaign: Type.Optional(Type.String({ description: 'UTM campaign' })),
                    utmTerm: Type.Optional(Type.String({ description: 'UTM term' })),
                  }),
                ),
              },
              { description: 'Attribution information for the session or current page' },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:teamId/dsync-roles',
    tbValidator(
      'param',
      Type.Object({ teamId: Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          roles: Type.Record(
            Type.String(),
            Type.Union([
              Type.Union([
                Type.Literal('OWNER'),
                Type.Literal('MEMBER'),
                Type.Literal('DEVELOPER'),
                Type.Literal('SECURITY'),
                Type.Literal('BILLING'),
                Type.Literal('VIEWER'),
                Type.Literal('VIEWER_FOR_PLUS'),
                Type.Literal('CONTRIBUTOR'),
              ]),
              Type.Object(
                { accessGroupId: Type.String({ pattern: '^ag_[A-z0-9_ -]+$' }) },
                { additionalProperties: false },
              ),
            ]),
            { description: 'Directory groups to role or access group mappings.' },
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/teams/:teamId',
    tbValidator(
      'param',
      Type.Object({ teamId: Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        newDefaultTeamId: Type.Optional(
          Type.String({
            description: 'Id of the team to be set as the new default team',
            examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
          }),
        ),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          reasons: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  slug: Type.String({
                    description: 'Idenitifier slug of the reason why the team is being deleted.',
                  }),
                  description: Type.String({
                    description: 'Description of the reason why the team is being deleted.',
                  }),
                },
                {
                  additionalProperties: false,
                  description: 'An object describing the reason why the team is being deleted.',
                },
              ),
              {
                description:
                  'Optional array of objects that describe the reason why the team is being deleted.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/teams/:teamId/invites/:inviteId',
    tbValidator(
      'param',
      Type.Object({
        inviteId: Type.String({
          description: 'The Team invite code ID.',
          examples: ['2wn2hudbr4chb1ecywo9dvzo7g9sscs6mzcz8htdde0txyom4l'],
        }),
        teamId: Type.String({
          description: 'The Team identifier to perform the request on behalf of.',
          examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/teams/:teamId/microfrontends/:groupId',
    tbValidator(
      'param',
      Type.Object({
        groupId: Type.String({
          description: 'The microfrontend group ID to delete.',
          examples: ['mfe_'],
        }),
        teamId: Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/teams/:teamId/microfrontends/:groupId',
    tbValidator(
      'param',
      Type.Object({
        groupId: Type.String(),
        teamId: Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            description: 'The new name for the existing microfrontends group.',
            examples: ['MFE Group 1'],
          }),
        ),
        fallbackEnvironment: Type.Optional(
          Type.String({
            description:
              'The new fallback environment for the microfrontends group. Must be "SAME_ENV", "PRODUCTION", or a valid custom environment slug from the default app.',
          }),
        ),
        enablePolyrepoBranchRouting: Type.Optional(
          Type.Boolean({
            description:
              'Whether Preview Deployments can link to branches with the same name in other Git repositories.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/user',
    tbValidator(
      'json',
      Type.Object(
        {
          reasons: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  slug: Type.String({
                    description:
                      'Idenitifier slug of the reason why the User account is being deleted.',
                  }),
                  description: Type.String({
                    description: 'Description of the reason why the User account is being deleted.',
                  }),
                },
                {
                  additionalProperties: false,
                  description:
                    'An object describing the reason why the User account is being deleted.',
                },
              ),
              {
                description:
                  'Optional array of objects that describe the reason why the User account is being deleted.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vcr/repository',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          description:
            'Project ID or name (slug) within the authenticated team. IDs take precedence over names. Missing or empty values return HTTP 400.',
        }),
        limit: Type.Optional(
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.String({
            maxLength: 1024,
            description: 'Opaque pagination cursor returned by a previous list response.',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/vcr/repository',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          projectId: Type.String({
            description:
              'Project ID or name (slug) within the authenticated team. IDs take precedence over names. Missing or empty values return HTTP 400.',
          }),
          name: Type.String({
            pattern: '^[a-z0-9]+(?:(?:\\\\.|_|__|-+)[a-z0-9]+)*$',
            maxLength: 255,
            description: 'Single Docker repository name component.',
            examples: ['nginx'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vcr/repository/:idOrName',
    tbValidator('param', Type.Object({ idOrName: Type.String({ maxLength: 255 }) })),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          description:
            'Project ID or name (slug) within the authenticated team. IDs take precedence over names. Missing or empty values return HTTP 400.',
        }),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/vcr/repository/:idOrName',
    tbValidator('param', Type.Object({ idOrName: Type.String({ maxLength: 255 }) })),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          description:
            'Project ID or name (slug) within the authenticated team. IDs take precedence over names. Missing or empty values return HTTP 400.',
        }),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vcr/repository/:idOrName/images',
    tbValidator('param', Type.Object({ idOrName: Type.String({ maxLength: 255 }) })),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          description:
            'Project ID or name (slug) within the authenticated team. IDs take precedence over names. Missing or empty values return HTTP 400.',
        }),
        limit: Type.Optional(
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
        cursor: Type.Optional(
          Type.String({
            maxLength: 1024,
            description: 'Opaque pagination cursor returned by a previous list response.',
          }),
        ),
        untagged: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vcr/repository/:idOrName/permissions',
    tbValidator('param', Type.Object({ idOrName: Type.String({ maxLength: 255 }) })),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          description:
            'Project ID or name (slug) within the authenticated team. IDs take precedence over names. Missing or empty values return HTTP 400.',
        }),
        limit: Type.Optional(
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
        cursor: Type.Optional(
          Type.String({
            maxLength: 1024,
            description: 'Opaque pagination cursor returned by a previous list response.',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/vcr/repository/:idOrName/permissions',
    tbValidator('param', Type.Object({ idOrName: Type.String({ maxLength: 255 }) })),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          description:
            'Project ID or name (slug) within the authenticated team. IDs take precedence over names. Missing or empty values return HTTP 400.',
        }),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          teamId: Type.Optional(
            Type.String({
              pattern: '^team_[a-zA-Z0-9]+$',
              maxLength: 64,
              description: 'ID of a team that is granted access to a repository.',
              examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
            }),
          ),
          teamSlug: Type.Optional(
            Type.String({
              pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
              maxLength: 64,
              description: 'Slug of a team that is granted access to a repository.',
              examples: ['my-team'],
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/vcr/repository/:idOrName/permissions',
    tbValidator('param', Type.Object({ idOrName: Type.String({ maxLength: 255 }) })),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          description:
            'Project ID or name (slug) within the authenticated team. IDs take precedence over names. Missing or empty values return HTTP 400.',
        }),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          teamId: Type.Optional(
            Type.String({
              pattern: '^team_[a-zA-Z0-9]+$',
              maxLength: 64,
              description: 'ID of a team that is granted access to a repository.',
              examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
            }),
          ),
          teamSlug: Type.Optional(
            Type.String({
              pattern: '^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$',
              maxLength: 64,
              description: 'Slug of a team that is granted access to a repository.',
              examples: ['my-team'],
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/vcr/repository/:idOrName/permissions/all',
    tbValidator('param', Type.Object({ idOrName: Type.String({ maxLength: 255 }) })),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          description:
            'Project ID or name (slug) within the authenticated team. IDs take precedence over names. Missing or empty values return HTTP 400.',
        }),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vcr/repository/:idOrName/tags',
    tbValidator('param', Type.Object({ idOrName: Type.String({ maxLength: 255 }) })),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          description:
            'Project ID or name (slug) within the authenticated team. IDs take precedence over names. Missing or empty values return HTTP 400.',
        }),
        limit: Type.Optional(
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
        cursor: Type.Optional(Type.String()),
        sortBy: Type.Optional(
          Type.Union([Type.Literal('updatedAt'), Type.Literal('tag')], {
            description: 'Field to sort the non-pinned tags by.',
            default: 'updatedAt',
          }),
        ),
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description: 'Sort direction. Defaults to desc.',
            default: 'desc',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vcr/repository/:idOrName/tags/:tag',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ maxLength: 255 }),
        tag: Type.String({ maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          description:
            'Project ID or name (slug) within the authenticated team. IDs take precedence over names. Missing or empty values return HTTP 400.',
        }),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vcr/repository/:idOrName/images/:imageIdOrDigest',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ maxLength: 255 }),
        imageIdOrDigest: Type.String({
          maxLength: 255,
          description:
            'The internal image id (`image_...`) or the image manifest digest (`sha256:...`).',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          description:
            'Project ID or name (slug) within the authenticated team. IDs take precedence over names. Missing or empty values return HTTP 400.',
        }),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/vcr/repository/:idOrName/images/:imageId',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ maxLength: 255 }),
        imageId: Type.String({ maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          description:
            'Project ID or name (slug) within the authenticated team. IDs take precedence over names. Missing or empty values return HTTP 400.',
        }),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vercel-ci/repository-settings',
    tbValidator(
      'query',
      Type.Object({
        provider: Type.Union([
          Type.Literal('bitbucket'),
          Type.Literal('cursor-origin'),
          Type.Literal('github'),
          Type.Literal('gitlab'),
          Type.Literal('vercel'),
        ]),
        organizationId: Type.String(),
        repository: Type.String(),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/vercel-ci/repository-settings',
    tbValidator(
      'query',
      Type.Object({
        provider: Type.Union([
          Type.Literal('bitbucket'),
          Type.Literal('cursor-origin'),
          Type.Literal('github'),
          Type.Literal('gitlab'),
          Type.Literal('vercel'),
        ]),
        organizationId: Type.String(),
        repository: Type.String(),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ ciEnabled: Type.Boolean() }, { additionalProperties: false }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/vercel-ci/task-analyses',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { owner: Type.String({ maxLength: 100 }), repo: Type.String({ maxLength: 100 }) },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vercel-ci/task-analyses/:analysisId',
    tbValidator('param', Type.Object({ analysisId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/vercel-ci/task-analyses/:analysisId/pull-request',
    tbValidator('param', Type.Object({ analysisId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          tasks: Type.Array(
            Type.Object(
              {
                name: Type.String({ maxLength: 500 }),
                configPath: Type.String({ maxLength: 2000 }),
              },
              { additionalProperties: false },
            ),
            { minItems: 1, maxItems: 100 },
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vercel-ci/task-analyses/:analysisId/tasks',
    tbValidator('param', Type.Object({ analysisId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts',
    tbValidator('param', Type.Object({ invocationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/tree',
    tbValidator('param', Type.Object({ invocationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        attempt: Type.Optional(
          Type.String({
            pattern: '^[1-9][0-9]*$',
            description: 'Invocation attempt to return. Defaults to the latest attempt.',
          }),
        ),
        follow: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1)], {
            description:
              'When 1, stream the tree as newline-delimited JSON until the attempt finishes.',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt',
    tbValidator('param', Type.Object({ invocationId: Type.String(), attempt: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/retry',
    tbValidator('param', Type.Object({ invocationId: Type.String(), attempt: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/job-definitions',
    tbValidator('param', Type.Object({ invocationId: Type.String(), attempt: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/job-definitions/:jobDefinitionId',
    tbValidator(
      'param',
      Type.Object({
        invocationId: Type.String(),
        attempt: Type.String(),
        jobDefinitionId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/job-definitions/:jobDefinitionId/runs',
    tbValidator(
      'param',
      Type.Object({
        invocationId: Type.String(),
        attempt: Type.String(),
        jobDefinitionId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/job-definitions/:jobDefinitionId/runs/:runAttempt',
    tbValidator(
      'param',
      Type.Object({
        invocationId: Type.String(),
        attempt: Type.String(),
        jobDefinitionId: Type.String(),
        runAttempt: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/job-definitions/:jobDefinitionId/runs/:runAttempt/task-definitions',
    tbValidator(
      'param',
      Type.Object({
        invocationId: Type.String(),
        attempt: Type.String(),
        jobDefinitionId: Type.String(),
        runAttempt: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/job-definitions/:jobDefinitionId/runs/:runAttempt/task-runs',
    tbValidator(
      'param',
      Type.Object({
        invocationId: Type.String(),
        attempt: Type.String(),
        jobDefinitionId: Type.String(),
        runAttempt: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        taskRunAttempt: Type.Optional(Type.String()),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/logs',
    tbValidator('param', Type.Object({ invocationId: Type.String(), attempt: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        level: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('trace'),
              Type.Literal('debug'),
              Type.Literal('command'),
              Type.Literal('info'),
              Type.Literal('warn'),
              Type.Literal('error'),
              Type.Literal('systemError'),
              Type.Literal('fatal'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'Only return log lines with one of these levels.',
            },
          ),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/task-logs',
    tbValidator('param', Type.Object({ invocationId: Type.String(), attempt: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        task: Type.Optional(
          Type.Array(Type.String(), {
            minItems: 1,
            uniqueItems: true,
            description: 'Only return tasks with one of these names (e.g., \\"web#test\\").',
          }),
        ),
        conclusion: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('succeeded'),
              Type.Literal('cached'),
              Type.Literal('failed'),
              Type.Literal('skipped'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'Only return completed tasks with one of these conclusions.',
            },
          ),
        ),
        level: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('trace'),
              Type.Literal('debug'),
              Type.Literal('command'),
              Type.Literal('info'),
              Type.Literal('warn'),
              Type.Literal('error'),
              Type.Literal('systemError'),
              Type.Literal('fatal'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'Only return log lines with one of these levels.',
            },
          ),
        ),
        search: Type.Optional(
          Type.String({
            maxLength: 256,
            description:
              'Only return log lines containing this text, ignoring case. Tasks without matching lines are left out, `limit` is ignored, and at most 1000 lines are returned.',
          }),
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
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vercel-ci/log-search',
    tbValidator(
      'query',
      Type.Object({
        invocation: Type.Array(Type.String({ pattern: '^invo1_[A-Za-z0-9_-]+:[1-9][0-9]*$' }), {
          minItems: 1,
          maxItems: 50,
          uniqueItems: true,
          description:
            'Invocation attempts to search, as \\"<invocationId>:<attempt>\\" (at most 50).',
        }),
        search: Type.String({
          maxLength: 256,
          description: 'Only return log lines containing this text, ignoring case.',
        }),
        level: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('trace'),
              Type.Literal('debug'),
              Type.Literal('command'),
              Type.Literal('info'),
              Type.Literal('warn'),
              Type.Literal('error'),
              Type.Literal('systemError'),
              Type.Literal('fatal'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'Only return log lines with one of these levels.',
            },
          ),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/job-definitions/:jobDefinitionId/runs/:runAttempt/logs',
    tbValidator(
      'param',
      Type.Object({
        invocationId: Type.String(),
        attempt: Type.String(),
        jobDefinitionId: Type.String(),
        runAttempt: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        follow: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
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
        level: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('trace'),
              Type.Literal('debug'),
              Type.Literal('command'),
              Type.Literal('info'),
              Type.Literal('warn'),
              Type.Literal('error'),
              Type.Literal('systemError'),
              Type.Literal('fatal'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'Only return log lines with one of these levels.',
            },
          ),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/job-definitions/:jobDefinitionId/runs/:runAttempt/task-definitions/:taskDefinitionId/runs/:taskRunAttempt/logs',
    tbValidator(
      'param',
      Type.Object({
        invocationId: Type.String(),
        attempt: Type.String(),
        jobDefinitionId: Type.String(),
        runAttempt: Type.String(),
        taskDefinitionId: Type.String(),
        taskRunAttempt: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        follow: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1)], {
            description:
              'When 1, stream log lines as newline-delimited JSON until the task run finishes.',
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
        level: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('trace'),
              Type.Literal('debug'),
              Type.Literal('command'),
              Type.Literal('info'),
              Type.Literal('warn'),
              Type.Literal('error'),
              Type.Literal('systemError'),
              Type.Literal('fatal'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'Only return log lines with one of these levels.',
            },
          ),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/query/web-analytics/visits/aggregate',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          description: 'The project identifier or the project name',
          examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
        }),
        by: Type.Array(
          Type.Union([
            Type.Union([
              Type.Literal('hour'),
              Type.Literal('day'),
              Type.Literal('week'),
              Type.Literal('month'),
              Type.Literal('year'),
              Type.Literal('country'),
              Type.Literal('deviceType'),
              Type.Literal('environment'),
              Type.Literal('requestPath'),
              Type.Literal('referrerHostname'),
              Type.Literal('osName'),
              Type.Literal('browserName'),
              Type.Literal('route'),
              Type.Literal('utmSource'),
              Type.Literal('utmMedium'),
              Type.Literal('utmCampaign'),
              Type.Literal('utmContent'),
              Type.Literal('utmTerm'),
              Type.Literal('flags'),
            ]),
            Type.Any(),
          ]),
          {
            minItems: 1,
            maxItems: 2,
            uniqueItems: true,
            description:
              "Up to two dimensions used to break down results.\n\nAt most one time granularity is allowed: hour, day, week, month, year.\n\nOther dimensions: country, deviceType, environment, requestPath, referrerHostname, osName, browserName, route, utmSource, utmMedium, utmCampaign, utmContent, utmTerm.\n\nJSON dimensions: flags. Used bare, it breaks down results by key, for example flags returns one group per flag name. With a key, it breaks down results by that key's value, for example flags/beta_banner. Wrap keys containing characters other than letters, digits, and underscores in single quotes, for example flags/'my-flag'.",
            examples: [['day', 'country']],
          },
        ),
        since: Type.Union(
          [
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.String(),
          ],
          {
            description:
              'Timestamp in milliseconds, or a valid Date string.\n\nSelects data from (including) this date and time.\nWill be adjusted according to the desired time granularity.',
            examples: ['2024-09-01T00:00:00.000Z'],
          },
        ),
        until: Type.Union(
          [
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.String(),
          ],
          {
            description:
              'Timestamp in milliseconds, or a valid Date string.\n\nSelects data until (including) this date.\nWill be adjusted according to the desired time granularity.',
            examples: ['2024-09-08T00:00:00.000Z'],
          },
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
        filter: Type.Optional(
          Type.String({
            maxLength: 2048,
            description:
              "OData-compliant filter. Encode the value when sending it in a URL.\n\nAllows filtering on one or multiple dimensions. By default, filters for production environment only.\n\nSupported dimensions: country, deviceType, environment, requestPath, referrerHostname, osName, browserName, route, utmSource, utmMedium, utmCampaign, utmContent, utmTerm.\n\nJSON dimensions filtered by key: flags/<name>, for example flags/beta_banner eq 'true'. Wrap keys containing characters other than letters, digits, and underscores in single quotes, for example flags/'my-flag' eq 'true'.\n\nSupported operations include eq, ne, in, and logical operators and, or, not with parentheses. Functions such as startswith are supported by the OData parser.",
            examples: ["requestPath eq '/docs'"],
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/query/web-analytics/events/aggregate',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          description: 'The project identifier or the project name',
          examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
        }),
        by: Type.Array(
          Type.Union([
            Type.Union([
              Type.Literal('hour'),
              Type.Literal('day'),
              Type.Literal('week'),
              Type.Literal('month'),
              Type.Literal('year'),
              Type.Literal('country'),
              Type.Literal('deviceType'),
              Type.Literal('environment'),
              Type.Literal('requestPath'),
              Type.Literal('referrerHostname'),
              Type.Literal('osName'),
              Type.Literal('browserName'),
              Type.Literal('route'),
              Type.Literal('utmSource'),
              Type.Literal('utmMedium'),
              Type.Literal('utmCampaign'),
              Type.Literal('utmContent'),
              Type.Literal('utmTerm'),
              Type.Literal('eventName'),
              Type.Literal('flags'),
              Type.Literal('eventData'),
            ]),
            Type.Any(),
          ]),
          {
            minItems: 1,
            maxItems: 2,
            uniqueItems: true,
            description:
              "Up to two dimensions used to break down results.\n\nAt most one time granularity is allowed: hour, day, week, month, year.\n\nOther dimensions: country, deviceType, environment, requestPath, referrerHostname, osName, browserName, route, utmSource, utmMedium, utmCampaign, utmContent, utmTerm, eventName.\n\nJSON dimensions: flags, eventData. Used bare, they break down results by key, for example flags returns one group per flag name. With a key, they break down results by that key's value, for example eventData/plan. Wrap keys containing characters other than letters, digits, and underscores in single quotes, for example flags/'my-flag'.",
            examples: [['day', 'eventName']],
          },
        ),
        since: Type.Union(
          [
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.String(),
          ],
          {
            description:
              'Timestamp in milliseconds, or a valid Date string.\n\nSelects data from (including) this date and time.\nWill be adjusted according to the desired time granularity.',
            examples: ['2024-09-01T00:00:00.000Z'],
          },
        ),
        until: Type.Union(
          [
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.String(),
          ],
          {
            description:
              'Timestamp in milliseconds, or a valid Date string.\n\nSelects data until (including) this date.\nWill be adjusted according to the desired time granularity.',
            examples: ['2024-09-08T00:00:00.000Z'],
          },
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
        filter: Type.Optional(
          Type.String({
            maxLength: 2048,
            description:
              "OData-compliant filter. Encode the value when sending it in a URL.\n\nAllows filtering on one or multiple dimensions. By default, filters for production environment only.\n\nSupported dimensions: country, deviceType, environment, requestPath, referrerHostname, osName, browserName, route, utmSource, utmMedium, utmCampaign, utmContent, utmTerm, eventName.\n\nJSON dimensions filtered by key: flags/<name>, eventData/<property>, for example eventData/plan eq 'pro'. Wrap keys containing characters other than letters, digits, and underscores in single quotes, for example flags/'my-flag' eq 'true'.\n\nSupported operations include eq, ne, in, and logical operators and, or, not with parentheses. Functions such as startswith are supported by the OData parser.",
            examples: ["eventData/plan eq 'pro'"],
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/query/web-analytics/visits/count',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          description: 'The project identifier or the project name',
          examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
        }),
        since: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ],
            {
              description:
                'Timestamp in milliseconds, or a valid Date string.\n\nSelects data from (including) this date and time.\nWill be adjusted according to the desired time granularity.',
              examples: ['2024-09-01T00:00:00.000Z'],
            },
          ),
        ),
        until: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ],
            {
              description:
                'Timestamp in milliseconds, or a valid Date string.\n\nSelects data until (including) this date.\nWill be adjusted according to the desired time granularity.',
              examples: ['2024-09-08T00:00:00.000Z'],
            },
          ),
        ),
        filter: Type.Optional(
          Type.String({
            maxLength: 2048,
            description:
              "OData-compliant filter. Encode the value when sending it in a URL.\n\nAllows filtering on one or multiple dimensions.\n\nSupported dimensions: country, deviceType, environment, requestPath, referrerHostname, osName, browserName, route, utmSource, utmMedium, utmCampaign, utmContent, utmTerm.\n\nJSON dimensions filtered by key: flags/<name>, for example flags/beta_banner eq 'true'. Wrap keys containing characters other than letters, digits, and underscores in single quotes, for example flags/'my-flag' eq 'true'.\n\nSupported operations include eq, ne, in, and logical operators and, or, not with parentheses. Functions such as startswith are supported by the OData parser.",
            examples: ["route eq '/home'"],
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/query/web-analytics/events/count',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.String({
          description: 'The project identifier or the project name',
          examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
        }),
        since: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ],
            {
              description:
                'Timestamp in milliseconds, or a valid Date string.\n\nSelects data from (including) this date and time.\nWill be adjusted according to the desired time granularity.',
              examples: ['2024-09-01T00:00:00.000Z'],
            },
          ),
        ),
        until: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.String(),
            ],
            {
              description:
                'Timestamp in milliseconds, or a valid Date string.\n\nSelects data until (including) this date.\nWill be adjusted according to the desired time granularity.',
              examples: ['2024-09-08T00:00:00.000Z'],
            },
          ),
        ),
        filter: Type.Optional(
          Type.String({
            maxLength: 2048,
            description:
              "OData-compliant filter. Encode the value when sending it in a URL.\n\nAllows filtering on one or multiple dimensions.\n\nSupported dimensions: country, deviceType, environment, requestPath, referrerHostname, osName, browserName, route, utmSource, utmMedium, utmCampaign, utmContent, utmTerm, eventName.\n\nJSON dimensions filtered by key: flags/<name>, eventData/<property>, for example eventData/plan eq 'pro'. Wrap keys containing characters other than letters, digits, and underscores in single quotes, for example flags/'my-flag' eq 'true'.\n\nSupported operations include eq, ne, in, and logical operators and, or, not with parentheses. Functions such as startswith are supported by the OData parser.",
            examples: ["eventName eq 'signup'"],
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(Type.String({ pattern: '^[a-zA-z0-9_]+$' })),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          url: Type.String({ format: 'uri', pattern: '^https?://' }),
          events: Type.Array(
            Type.Union([
              Type.Literal('budget.reached'),
              Type.Literal('domain.created'),
              Type.Literal('domain.dns.records.changed'),
              Type.Literal('domain.transfer-in.started'),
              Type.Literal('domain.transfer-in.completed'),
              Type.Literal('domain.transfer-in.failed'),
              Type.Literal('domain.certificate.add'),
              Type.Literal('domain.certificate.add.failed'),
              Type.Literal('domain.certificate.renew'),
              Type.Literal('domain.certificate.renew.failed'),
              Type.Literal('domain.certificate.deleted'),
              Type.Literal('domain.renewal'),
              Type.Literal('domain.renewal.failed'),
              Type.Literal('domain.auto-renew.changed'),
              Type.Literal('deployment.created'),
              Type.Literal('deployment.build-requested'),
              Type.Literal('deployment.cleanup'),
              Type.Literal('deployment.error'),
              Type.Literal('deployment.blocked'),
              Type.Literal('deployment.canceled'),
              Type.Literal('deployment.succeeded'),
              Type.Literal('deployment.ready'),
              Type.Literal('deployment.check-rerequested'),
              Type.Literal('deployment.promoted'),
              Type.Literal('deployment.rollback'),
              Type.Literal('deployment.integration.action.start'),
              Type.Literal('deployment.integration.action.cancel'),
              Type.Literal('deployment.integration.action.cleanup'),
              Type.Literal('deployment.checkrun.start'),
              Type.Literal('deployment.checkrun.cancel'),
              Type.Literal('edge-config.created'),
              Type.Literal('edge-config.deleted'),
              Type.Literal('edge-config.items.updated'),
              Type.Literal('firewall.attack'),
              Type.Literal('firewall.system-rule-anomaly'),
              Type.Literal('firewall.custom-rule-anomaly'),
              Type.Literal('function.archival-required'),
              Type.Literal('function.removal-required'),
              Type.Literal('alerts.triggered'),
              Type.Literal('integration-configuration.permission-upgraded'),
              Type.Literal('integration-configuration.removed'),
              Type.Literal('integration-configuration.scope-change-confirmed'),
              Type.Literal('integration-configuration.transferred'),
              Type.Literal('integration-resource.project-connected'),
              Type.Literal('integration-resource.project-disconnected'),
              Type.Literal('sandbox.session.expiring'),
              Type.Literal('sandbox.session.started'),
              Type.Literal('sandbox.session.stopped'),
              Type.Literal('project.created'),
              Type.Literal('project.removed'),
              Type.Literal('project.renamed'),
              Type.Literal('project.env-variable.created'),
              Type.Literal('project.env-variable.updated'),
              Type.Literal('project.env-variable.deleted'),
              Type.Literal('project.domain.created'),
              Type.Literal('project.domain.updated'),
              Type.Literal('project.domain.deleted'),
              Type.Literal('project.domain.verified'),
              Type.Literal('project.domain.unverified'),
              Type.Literal('project.domain.moved'),
              Type.Literal('project.rolling-release.started'),
              Type.Literal('project.rolling-release.aborted'),
              Type.Literal('project.rolling-release.completed'),
              Type.Literal('project.rolling-release.approved'),
              Type.Literal('deployment.checks.failed'),
              Type.Literal('deployment.checks.succeeded'),
              Type.Literal('deployment-checks-completed'),
              Type.Literal('deployment-ready'),
              Type.Literal('deployment-prepared'),
              Type.Literal('deployment-error'),
              Type.Literal('deployment-check-rerequested'),
              Type.Literal('deployment-canceled'),
              Type.Literal('project-created'),
              Type.Literal('project-removed'),
              Type.Literal('domain-created'),
              Type.Literal('deployment'),
              Type.Literal('integration-configuration-permission-updated'),
              Type.Literal('integration-configuration-removed'),
              Type.Literal('integration-configuration-scope-change-confirmed'),
              Type.Literal('marketplace.member.changed'),
              Type.Literal('marketplace.invoice.created'),
              Type.Literal('marketplace.invoice.paid'),
              Type.Literal('marketplace.invoice.notpaid'),
              Type.Literal('marketplace.invoice.overdue'),
              Type.Literal('marketplace.invoice.refunded'),
              Type.Literal('ai-gateway.balance-depleted'),
              Type.Literal('ai-gateway.auto-reload.limit-reached'),
              Type.Literal('ai-gateway.budget.updated'),
              Type.Literal('page-integrity.script.detected'),
              Type.Literal('page-integrity.script.changed'),
              Type.Literal('page-integrity.connect-src.detected'),
              Type.Literal('page-integrity.header.changed'),
              Type.Literal('page-integrity.runtime-warning.detected'),
              Type.Literal('observability.anomaly'),
              Type.Literal('observability.anomaly-error'),
              Type.Literal('observability.usage-anomaly'),
              Type.Literal('observability.error-anomaly'),
              Type.Literal('botid.anomaly'),
              Type.Literal('flag.created'),
              Type.Literal('flag.updated'),
              Type.Literal('flag.deleted'),
              Type.Literal('flag.segment.created'),
              Type.Literal('flag.segment.updated'),
              Type.Literal('flag.segment.deleted'),
              Type.Literal('test-webhook'),
              Type.Literal('message.created'),
              Type.Literal('message.updated'),
              Type.Literal('message.deleted'),
              Type.Literal('thread.resolved'),
              Type.Literal('thread.unresolved'),
              Type.Literal('message.reaction-added'),
              Type.Literal('message.reaction-removed'),
              Type.Literal('message.mentioned'),
              Type.Literal('comment.created'),
              Type.Literal('comment.updated'),
              Type.Literal('comment.deleted'),
              Type.Literal('comment.resolved'),
              Type.Literal('comment.unresolved'),
              Type.Literal('comment.reaction-added'),
              Type.Literal('comment.reaction-removed'),
              Type.Literal('comment.mentioned'),
            ]),
            { minItems: 1 },
          ),
          projectIds: Type.Optional(
            Type.Array(Type.String({ pattern: '^[a-zA-z0-9_]+$' }), { minItems: 1, maxItems: 50 }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/webhooks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
