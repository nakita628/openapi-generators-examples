import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String({ description: 'The unique ID of the organization.' }),
                    name: Type.String({ description: 'The name of the organization.' }),
                    slug: Type.String({
                      description:
                        'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
                    }),
                    vcs_type: Type.Union(
                      [Type.Literal('github'), Type.Literal('bitbucket'), Type.Literal('circleci')],
                      {
                        description: 'The version control system type for the organization.',
                        examples: ['github'],
                      },
                    ),
                    avatar_url: Type.Optional(
                      Type.String({ description: 'The URL for the avatar for the organization.' }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'The name of the organization.' }),
          vcs_type: Type.Union(
            [Type.Literal('github'), Type.Literal('bitbucket'), Type.Literal('circleci')],
            {
              description: 'The version control system type for the organization.',
              examples: ['github'],
            },
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String({ description: 'The unique ID of the organization.' }),
                    name: Type.String({ description: 'The name of the organization.' }),
                    slug: Type.String({
                      description:
                        'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
                    }),
                    vcs_type: Type.Union(
                      [Type.Literal('github'), Type.Literal('bitbucket'), Type.Literal('circleci')],
                      {
                        description: 'The version control system type for the organization.',
                        examples: ['github'],
                      },
                    ),
                    avatar_url: Type.Optional(
                      Type.String({ description: 'The URL for the avatar for the organization.' }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'org-slug-or-id': Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    { message: Type.String({ description: 'A human-readable message' }) },
                    { description: 'message response' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'org-slug-or-id': Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      slug: Type.String({
                        description:
                          'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
                        examples: ['gh/CircleCI-Public/api-preview-docs'],
                      }),
                      name: Type.String({
                        description: 'The name of the project',
                        examples: ['api-preview-docs'],
                      }),
                      id: Type.String({ format: 'uuid' }),
                      organization_name: Type.String({
                        description: 'The name of the organization the project belongs to',
                        examples: ['CircleCI-Public'],
                      }),
                      organization_slug: Type.String({
                        description: 'The slug of the organization the project belongs to',
                        examples: ['gh/CircleCI-Public'],
                      }),
                      organization_id: Type.String({
                        format: 'uuid',
                        description: 'The id of the organization the project belongs to',
                        examples: ['ec6887ec-7d44-4b31-b468-7e552408ee32'],
                      }),
                      vcs_info: Type.Object(
                        {
                          vcs_url: Type.String({
                            description: "URL to the repository hosting the project's code",
                            examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                          }),
                          provider: Type.Union(
                            [
                              Type.Literal('Bitbucket'),
                              Type.Literal('CircleCI'),
                              Type.Literal('GitHub'),
                            ],
                            { description: 'The VCS provider' },
                          ),
                          default_branch: Type.String({ examples: ['main'] }),
                        },
                        {
                          description:
                            'Information about the VCS that hosts the project source code.',
                        },
                      ),
                    },
                    { description: 'NOTE: The definition of Project is subject to change.' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'org-slug-or-id': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description: 'The name of the project',
            examples: ['api-preview-docs'],
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    items: Type.Array(
                      Type.Object({
                        id: Type.String({
                          description: 'URL orb allow-list entry UUID.',
                          examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'],
                        }),
                        name: Type.String({
                          description: 'Name of the URL orb allow-list entry.',
                          examples: [
                            'Allow URL orbs from raw.githubusercontent.com/CircleCI-Public',
                          ],
                        }),
                        prefix: Type.Any({
                          description:
                            'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
                          examples: [
                            'https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/',
                          ],
                        }),
                        auth: Type.Union(
                          [
                            Type.Literal('github-oauth'),
                            Type.Literal('none'),
                            Type.Literal('bitbucket-oauth'),
                            Type.Literal('github-app'),
                          ],
                          {
                            description:
                              'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
                            examples: ['github-app'],
                          },
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'org-slug-or-id': Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String({
                      description: 'URL orb allow-list entry UUID.',
                      examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'],
                    }),
                    message: Type.String({
                      description: 'Message describing the outcome of an operation',
                      examples: ['Created.'],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'org-slug-or-id': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description: 'Name of the URL orb allow-list entry.',
            examples: ['Allow URL orbs from raw.githubusercontent.com/CircleCI-Public'],
          }),
          prefix: Type.Any({
            description:
              'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
            examples: ['https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/'],
          }),
          auth: Type.Union(
            [
              Type.Literal('github-oauth'),
              Type.Literal('none'),
              Type.Literal('bitbucket-oauth'),
              Type.Literal('github-app'),
            ],
            {
              description:
                'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
              examples: ['github-app'],
            },
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String({
                      description: 'URL orb allow-list entry UUID.',
                      examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'],
                    }),
                    message: Type.String({
                      description: 'Message describing the outcome of an operation',
                      examples: ['Created.'],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'org-slug-or-id': Type.String(), 'allow-list-entry-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
