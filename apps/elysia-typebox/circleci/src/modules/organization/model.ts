import { t, type UnwrapSchema } from 'elysia'

export const OrganizationModel = {
  createOrganizationBody: t.Object({
    name: t.String({ description: 'The name of the organization.' }),
    vcs_type: t.UnionEnum(['github', 'bitbucket', 'circleci'], {
      example: 'github',
      description: 'The version control system type for the organization.',
      default: undefined,
    }),
  }),
  createOrganizationResponse201: t.Object({
    id: t.String({ description: 'The unique ID of the organization.' }),
    name: t.String({ description: 'The name of the organization.' }),
    slug: t.String({
      description:
        'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
    }),
    vcs_type: t.UnionEnum(['github', 'bitbucket', 'circleci'], {
      example: 'github',
      description: 'The version control system type for the organization.',
      default: undefined,
    }),
    avatar_url: t.Optional(
      t.String({ description: 'The URL for the avatar for the organization.' }),
    ),
  }),
  createOrganizationResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  getOrganizationParams: t.Object({ 'org-slug-or-id': t.String() }),
  getOrganizationResponse200: t.Object({
    id: t.String({ description: 'The unique ID of the organization.' }),
    name: t.String({ description: 'The name of the organization.' }),
    slug: t.String({
      description:
        'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
    }),
    vcs_type: t.UnionEnum(['github', 'bitbucket', 'circleci'], {
      example: 'github',
      description: 'The version control system type for the organization.',
      default: undefined,
    }),
    avatar_url: t.Optional(
      t.String({ description: 'The URL for the avatar for the organization.' }),
    ),
  }),
  getOrganizationResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  deleteOrganizationParams: t.Object({ 'org-slug-or-id': t.String() }),
  deleteOrganizationResponse202: t.Object(
    { message: t.String({ description: 'A human-readable message' }) },
    { title: 'MessageResponse', description: 'message response' },
  ),
  deleteOrganizationResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  createProjectParams: t.Object({ 'org-slug-or-id': t.String() }),
  createProjectBody: t.Object({
    name: t.String({ example: 'api-preview-docs', description: 'The name of the project' }),
  }),
  createProjectResponse200: t.Object(
    {
      slug: t.String({
        example: 'gh/CircleCI-Public/api-preview-docs',
        description:
          'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
      }),
      name: t.String({ example: 'api-preview-docs', description: 'The name of the project' }),
      id: t.String({ format: 'uuid' }),
      organization_name: t.String({
        example: 'CircleCI-Public',
        description: 'The name of the organization the project belongs to',
      }),
      organization_slug: t.String({
        example: 'gh/CircleCI-Public',
        description: 'The slug of the organization the project belongs to',
      }),
      organization_id: t.String({
        format: 'uuid',
        example: 'ec6887ec-7d44-4b31-b468-7e552408ee32',
        description: 'The id of the organization the project belongs to',
      }),
      vcs_info: t.Object(
        {
          vcs_url: t.String({
            example: 'https://github.com/CircleCI-Public/api-preview-docs',
            description: "URL to the repository hosting the project's code",
          }),
          provider: t.UnionEnum(['Bitbucket', 'CircleCI', 'GitHub'], {
            description: 'The VCS provider',
            default: undefined,
          }),
          default_branch: t.String({ example: 'main' }),
        },
        { description: 'Information about the VCS that hosts the project source code.' },
      ),
    },
    { title: 'Project', description: 'NOTE: The definition of Project is subject to change.' },
  ),
  createProjectResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  listURLOrbAllowListEntriesParams: t.Object({ 'org-slug-or-id': t.String() }),
  listURLOrbAllowListEntriesResponse200: t.Object({
    items: t.Array(
      t.Object({
        id: t.String({
          example: 'ba98990a-5a00-4cad-b55e-b44117b92e0c',
          description: 'URL orb allow-list entry UUID.',
        }),
        name: t.String({
          example: 'Allow URL orbs from raw.githubusercontent.com/CircleCI-Public',
          description: 'Name of the URL orb allow-list entry.',
        }),
        prefix: t.Unknown(),
        auth: t.UnionEnum(['github-oauth', 'none', 'bitbucket-oauth', 'github-app'], {
          example: 'github-app',
          description:
            'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
          default: undefined,
        }),
      }),
    ),
  }),
  listURLOrbAllowListEntriesResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  createURLOrbAllowListEntryParams: t.Object({ 'org-slug-or-id': t.String() }),
  createURLOrbAllowListEntryBody: t.Object({
    name: t.String({
      example: 'Allow URL orbs from raw.githubusercontent.com/CircleCI-Public',
      description: 'Name of the URL orb allow-list entry.',
    }),
    prefix: t.Unknown(),
    auth: t.UnionEnum(['github-oauth', 'none', 'bitbucket-oauth', 'github-app'], {
      example: 'github-app',
      description:
        'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
      default: undefined,
    }),
  }),
  createURLOrbAllowListEntryResponse200: t.Object({
    id: t.String({
      example: 'ba98990a-5a00-4cad-b55e-b44117b92e0c',
      description: 'URL orb allow-list entry UUID.',
    }),
    message: t.String({
      example: 'Created.',
      description: 'Message describing the outcome of an operation',
    }),
  }),
  createURLOrbAllowListEntryResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  removeURLOrbAllowListEntryParams: t.Object({
    'org-slug-or-id': t.String(),
    'allow-list-entry-id': t.String(),
  }),
  removeURLOrbAllowListEntryResponse200: t.Object({
    id: t.String({
      example: 'ba98990a-5a00-4cad-b55e-b44117b92e0c',
      description: 'URL orb allow-list entry UUID.',
    }),
    message: t.String({
      example: 'Created.',
      description: 'Message describing the outcome of an operation',
    }),
  }),
  removeURLOrbAllowListEntryResponsedefault: t.Object({ message: t.Optional(t.String()) }),
} as const

export type OrganizationModel = {
  [k in keyof typeof OrganizationModel]: UnwrapSchema<(typeof OrganizationModel)[k]>
}
