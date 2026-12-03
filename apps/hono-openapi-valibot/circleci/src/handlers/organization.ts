import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.object({
                  id: v.pipe(v.string(), v.description('The unique ID of the organization.')),
                  name: v.pipe(v.string(), v.description('The name of the organization.')),
                  slug: v.pipe(
                    v.string(),
                    v.description(
                      'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
                    ),
                  ),
                  vcs_type: v.pipe(
                    v.picklist(['github', 'bitbucket', 'circleci']),
                    v.description('The version control system type for the organization.'),
                    v.metadata({ examples: ['github'] }),
                  ),
                  avatar_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The URL for the avatar for the organization.'),
                    ),
                  ),
                }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('The name of the organization.')),
        vcs_type: v.pipe(
          v.picklist(['github', 'bitbucket', 'circleci']),
          v.description('The version control system type for the organization.'),
          v.metadata({ examples: ['github'] }),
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
                v.object({
                  id: v.pipe(v.string(), v.description('The unique ID of the organization.')),
                  name: v.pipe(v.string(), v.description('The name of the organization.')),
                  slug: v.pipe(
                    v.string(),
                    v.description(
                      'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
                    ),
                  ),
                  vcs_type: v.pipe(
                    v.picklist(['github', 'bitbucket', 'circleci']),
                    v.description('The version control system type for the organization.'),
                    v.metadata({ examples: ['github'] }),
                  ),
                  avatar_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The URL for the avatar for the organization.'),
                    ),
                  ),
                }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'org-slug-or-id': v.string() })),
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
                v.pipe(
                  v.object({
                    message: v.pipe(v.string(), v.description('A human-readable message')),
                  }),
                  v.description('message response'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'org-slug-or-id': v.string() })),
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
                v.pipe(
                  v.object({
                    slug: v.pipe(
                      v.string(),
                      v.description(
                        'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
                      ),
                      v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('The name of the project'),
                      v.metadata({ examples: ['api-preview-docs'] }),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    organization_name: v.pipe(
                      v.string(),
                      v.description('The name of the organization the project belongs to'),
                      v.metadata({ examples: ['CircleCI-Public'] }),
                    ),
                    organization_slug: v.pipe(
                      v.string(),
                      v.description('The slug of the organization the project belongs to'),
                      v.metadata({ examples: ['gh/CircleCI-Public'] }),
                    ),
                    organization_id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('The id of the organization the project belongs to'),
                      v.metadata({ examples: ['ec6887ec-7d44-4b31-b468-7e552408ee32'] }),
                    ),
                    vcs_info: v.pipe(
                      v.object({
                        vcs_url: v.pipe(
                          v.string(),
                          v.description("URL to the repository hosting the project's code"),
                          v.metadata({
                            examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                          }),
                        ),
                        provider: v.pipe(
                          v.picklist(['Bitbucket', 'CircleCI', 'GitHub']),
                          v.description('The VCS provider'),
                        ),
                        default_branch: v.pipe(v.string(), v.metadata({ examples: ['main'] })),
                      }),
                      v.description(
                        'Information about the VCS that hosts the project source code.',
                      ),
                    ),
                  }),
                  v.description('NOTE: The definition of Project is subject to change.'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'org-slug-or-id': v.string() })),
    validator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the project'),
          v.metadata({ examples: ['api-preview-docs'] }),
        ),
      }),
    ),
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
                v.object({
                  items: v.array(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description('URL orb allow-list entry UUID.'),
                        v.metadata({ examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'] }),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Name of the URL orb allow-list entry.'),
                        v.metadata({
                          examples: [
                            'Allow URL orbs from raw.githubusercontent.com/CircleCI-Public',
                          ],
                        }),
                      ),
                      prefix: v.pipe(
                        v.any(),
                        v.description(
                          'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
                        ),
                        v.metadata({
                          examples: [
                            'https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/',
                          ],
                        }),
                      ),
                      auth: v.pipe(
                        v.picklist(['github-oauth', 'none', 'bitbucket-oauth', 'github-app']),
                        v.description(
                          'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
                        ),
                        v.metadata({ examples: ['github-app'] }),
                      ),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'org-slug-or-id': v.string() })),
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
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('URL orb allow-list entry UUID.'),
                    v.metadata({ examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'] }),
                  ),
                  message: v.pipe(
                    v.string(),
                    v.description('Message describing the outcome of an operation'),
                    v.metadata({ examples: ['Created.'] }),
                  ),
                }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'org-slug-or-id': v.string() })),
    validator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Name of the URL orb allow-list entry.'),
          v.metadata({
            examples: ['Allow URL orbs from raw.githubusercontent.com/CircleCI-Public'],
          }),
        ),
        prefix: v.pipe(
          v.any(),
          v.description(
            'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
          ),
          v.metadata({
            examples: ['https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/'],
          }),
        ),
        auth: v.pipe(
          v.picklist(['github-oauth', 'none', 'bitbucket-oauth', 'github-app']),
          v.description(
            'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
          ),
          v.metadata({ examples: ['github-app'] }),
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
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('URL orb allow-list entry UUID.'),
                    v.metadata({ examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'] }),
                  ),
                  message: v.pipe(
                    v.string(),
                    v.description('Message describing the outcome of an operation'),
                    v.metadata({ examples: ['Created.'] }),
                  ),
                }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      v.object({ 'org-slug-or-id': v.string(), 'allow-list-entry-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
