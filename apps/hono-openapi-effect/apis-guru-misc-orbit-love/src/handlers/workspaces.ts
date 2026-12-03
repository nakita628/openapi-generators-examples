import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_orbit_level_counts: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
