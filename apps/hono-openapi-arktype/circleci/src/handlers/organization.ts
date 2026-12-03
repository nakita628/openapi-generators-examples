import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const organizationHandler = new Hono()
  .post(
    '/organization',
    describeRoute({
      summary: 'Create a new organization',
      description:
        'Create a new organization. For VCS providers (GitHub/Bitbucket), this validates access and syncs org data. For standalone orgs, this creates a new CircleCI organization.',
      tags: ['Organization'],
      operationId: 'createOrganization',
      responses: {
        '201': {
          description: 'The newly created organization',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: type('string').describe('The unique ID of the organization.'),
                  name: type('string').describe('The name of the organization.'),
                  slug: type('string').describe(
                    'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
                  ),
                  vcs_type: type("'github' | 'bitbucket' | 'circleci'").describe(
                    'The version control system type for the organization.',
                  ),
                  'avatar_url?': type('string').describe(
                    'The URL for the avatar for the organization.',
                  ),
                }),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'json',
      type({
        name: type('string').describe('The name of the organization.'),
        vcs_type: type("'github' | 'bitbucket' | 'circleci'").describe(
          'The version control system type for the organization.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:org-slug-or-id',
    describeRoute({
      summary: 'Get an organization',
      description: 'Retrieve an organization by slug or ID',
      tags: ['Organization'],
      operationId: 'getOrganization',
      responses: {
        '200': {
          description: 'An organization object',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: type('string').describe('The unique ID of the organization.'),
                  name: type('string').describe('The name of the organization.'),
                  slug: type('string').describe(
                    'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
                  ),
                  vcs_type: type("'github' | 'bitbucket' | 'circleci'").describe(
                    'The version control system type for the organization.',
                  ),
                  'avatar_url?': type('string').describe(
                    'The URL for the avatar for the organization.',
                  ),
                }),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'org-slug-or-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:org-slug-or-id',
    describeRoute({
      summary: 'Delete an organization',
      description:
        'Delete an organization. This action will delete all projects including all build data for the organization.',
      tags: ['Organization'],
      operationId: 'deleteOrganization',
      responses: {
        '202': {
          description: 'A confirmation message.',
          content: {
            'application/json': {
              schema: resolver(
                type({ message: type('string').describe('A human-readable message') }).describe(
                  'message response',
                ),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'org-slug-or-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:org-slug-or-id/project',
    describeRoute({
      summary: 'Create a new project',
      description: 'Create a new project. Works for all organization types.',
      tags: ['Project'],
      operationId: 'createProject',
      responses: {
        '200': {
          description: 'The new project',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  slug: type('string').describe(
                    'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
                  ),
                  name: type('string').describe('The name of the project'),
                  id: 'string.uuid',
                  organization_name: type('string').describe(
                    'The name of the organization the project belongs to',
                  ),
                  organization_slug: type('string').describe(
                    'The slug of the organization the project belongs to',
                  ),
                  organization_id: type('string.uuid').describe(
                    'The id of the organization the project belongs to',
                  ),
                  vcs_info: type({
                    vcs_url: type('string').describe(
                      "URL to the repository hosting the project's code",
                    ),
                    provider: type("'Bitbucket' | 'CircleCI' | 'GitHub'").describe(
                      'The VCS provider',
                    ),
                    default_branch: 'string',
                  }).describe('Information about the VCS that hosts the project source code.'),
                }).describe('NOTE: The definition of Project is subject to change.'),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'org-slug-or-id': 'string' })),
    validator('json', type({ name: type('string').describe('The name of the project') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:org-slug-or-id/url-orb-allow-list',
    describeRoute({
      summary: "List the entries in the org's URL Orb allow-list",
      description: "List the entries in the org's URL Orb allow-list",
      tags: ['Organization'],
      operationId: 'listURLOrbAllowListEntries',
      responses: {
        '200': {
          description: 'URL Orb allow-list entries',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  items: type(
                    type({
                      id: type('string').describe('URL orb allow-list entry UUID.'),
                      name: type('string').describe('Name of the URL orb allow-list entry.'),
                      prefix: type('unknown').describe(
                        'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
                      ),
                      auth: type(
                        "'github-oauth' | 'none' | 'bitbucket-oauth' | 'github-app'",
                      ).describe(
                        'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
                      ),
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'org-slug-or-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:org-slug-or-id/url-orb-allow-list',
    describeRoute({
      summary: 'Create a new URL Orb allow-list entry',
      description: 'Create a new URL Orb allow-list entry',
      tags: ['Organization'],
      operationId: 'createURLOrbAllowListEntry',
      responses: {
        '200': {
          description: 'The ID of the new URL Orb allow-list entry',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: type('string').describe('URL orb allow-list entry UUID.'),
                  message: type('string').describe(
                    'Message describing the outcome of an operation',
                  ),
                }),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'org-slug-or-id': 'string' })),
    validator(
      'json',
      type({
        name: type('string').describe('Name of the URL orb allow-list entry.'),
        prefix: type('unknown').describe(
          'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
        ),
        auth: type("'github-oauth' | 'none' | 'bitbucket-oauth' | 'github-app'").describe(
          'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:org-slug-or-id/url-orb-allow-list/:allow-list-entry-id',
    describeRoute({
      summary: "Remove an entry from the org's URL orb allow-list",
      description: "Remove an entry from the org's URL orb allow-list",
      tags: ['Organization'],
      operationId: 'removeURLOrbAllowListEntry',
      responses: {
        '200': {
          description: 'The ID of the removed URL Orb allow-list entry',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: type('string').describe('URL orb allow-list entry UUID.'),
                  message: type('string').describe(
                    'Message describing the outcome of an operation',
                  ),
                }),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'org-slug-or-id': 'string', 'allow-list-entry-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
