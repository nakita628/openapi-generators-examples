import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const workspacesHandler = new Hono()
  .get(
    '/workspaces',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: [
                  {
                    attributes: {
                      created_at: '2023-02-28T19:21:15.556Z',
                      name: 'Fake Workspace',
                      slug: 'fake-workspace',
                      updated_at: '2023-02-28T19:21:15.565Z',
                    },
                    id: '15Vt67',
                    relationships: { repositories: { data: [] } },
                    type: 'workspace',
                  },
                ],
                included: [],
              },
            },
          },
          description: 'success',
        },
      },
      security: [{ bearer: [] }],
      summary: 'Get all workspaces for the current user',
      tags: ['Workspaces'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_slug',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    activities_count: 1,
                    created_at: '2023-02-28T19:21:15.825Z',
                    members_count: 1,
                    name: 'Fake Workspace',
                    orbit_level_counts: { '1': 0, '2': 0, '3': 1, '4': 2 },
                    slug: 'fake-workspace',
                    tags: {},
                    updated_at: '2023-02-28T19:21:15.916Z',
                  },
                  id: 'PvetbL',
                  relationships: {
                    last_activity: { data: { id: 'ZPosrL', type: 'pull_request_activity' } },
                    last_member: { data: { id: 'rmMS98', type: 'member' } },
                    repositories: { data: [] },
                  },
                  type: 'workspace',
                },
                included: [
                  {
                    attributes: {
                      activities_count: 0,
                      activities_score: 0,
                      avatar_url: 'http://github.com/avatar.png',
                      bio: null,
                      birthday: null,
                      company: null,
                      created: false,
                      created_at: '2023-02-28T19:21:15.894Z',
                      deleted_at: null,
                      devto: null,
                      discord: null,
                      discourse: null,
                      email: null,
                      first_activity_occurred_at: null,
                      github: null,
                      github_followers: null,
                      id: 'rmMS98',
                      languages: null,
                      last_activity_occurred_at: null,
                      linkedin: null,
                      location: null,
                      love: null,
                      merged_at: null,
                      name: 'RobertoRunolfsdottir',
                      orbit_level: null,
                      orbit_url:
                        'http://localhost:3000/fake-workspace/members/robertorunolfsdottir',
                      pronouns: null,
                      reach: 0,
                      shipping_address: null,
                      slug: 'robertorunolfsdottir',
                      source: 'installation',
                      tag_list: [],
                      tags: [],
                      teammate: false,
                      title: null,
                      topics: null,
                      tshirt: null,
                      twitter: null,
                      twitter_followers: null,
                      updated_at: '2023-02-28T19:21:15.894Z',
                      url: null,
                    },
                    id: 'rmMS98',
                    relationships: { identities: { data: [] }, organizations: { data: [] } },
                    type: 'member',
                  },
                  {
                    attributes: {
                      action: 'opened',
                      activity_link: 'https://github.com/',
                      created_at: '2023-02-28T19:21:15.896Z',
                      g_created_at: '2023-02-28T20:21:15.886+01:00',
                      g_html_url: 'https://github.com/',
                      g_merged: false,
                      g_merged_at: null,
                      g_merged_by: null,
                      g_number: 53,
                      g_title: 'Here is some new code',
                      is_pull_request: null,
                      key: 'carol/donnette#53',
                      occurred_at: '2023-02-28T19:21:15.886Z',
                      orbit_url: 'http://localhost:3000/fake-workspace/activities/ZPosrL',
                      properties: {
                        github_organization: 'carol',
                        github_pull_request: 'carol/donnette/#53',
                        github_repository: 'carol/donnette',
                      },
                      tags: [
                        'channel:github',
                        'github_organization:carol',
                        'github_repository:carol/donnette',
                        'github_pull_request:carol/donnette/#53',
                      ],
                      type: 'PullRequestActivity',
                      updated_at: '2023-02-28T19:21:15.896Z',
                      weight: '1.0',
                    },
                    id: 'ZPosrL',
                    relationships: {
                      activity_type: { data: { id: 'oWVsm9', type: 'activity_type' } },
                      member: { data: { id: 'rmMS98', type: 'member' } },
                      repository: { data: { id: '6eeTk6', type: 'repository' } },
                    },
                    type: 'pull_request_activity',
                  },
                ],
              },
            },
          },
          description: 'success',
        },
      },
      security: [{ bearer: [] }],
      summary: 'Get a workspace',
      tags: ['Workspaces'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace_slug: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_orbit_level_counts: Type.Optional(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
