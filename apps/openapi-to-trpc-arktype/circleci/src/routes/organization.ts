import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const organizationRouter = t.router({
  postOrganization: t.procedure
    .input(
      type({
        name: type('string').describe('The name of the organization.'),
        vcs_type: type("'github' | 'bitbucket' | 'circleci'").describe(
          'The version control system type for the organization.',
        ),
      }),
    )
    .output(
      type({
        id: type('string').describe('The unique ID of the organization.'),
        name: type('string').describe('The name of the organization.'),
        slug: type('string').describe(
          'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
        ),
        vcs_type: type("'github' | 'bitbucket' | 'circleci'").describe(
          'The version control system type for the organization.',
        ),
        'avatar_url?': type('string').describe('The URL for the avatar for the organization.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrgSlugOrId: t.procedure
    .input(type({ 'org-slug-or-id': 'string' }))
    .output(
      type({
        id: type('string').describe('The unique ID of the organization.'),
        name: type('string').describe('The name of the organization.'),
        slug: type('string').describe(
          'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
        ),
        vcs_type: type("'github' | 'bitbucket' | 'circleci'").describe(
          'The version control system type for the organization.',
        ),
        'avatar_url?': type('string').describe('The URL for the avatar for the organization.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrgSlugOrId: t.procedure
    .input(type({ 'org-slug-or-id': 'string' }))
    .output(
      type({ message: type('string').describe('A human-readable message') }).describe(
        'message response',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrgSlugOrIdProject: t.procedure
    .input(
      type({
        'org-slug-or-id': 'string',
        name: type('string').describe('The name of the project'),
      }),
    )
    .output(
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
          vcs_url: type('string').describe("URL to the repository hosting the project's code"),
          provider: type("'Bitbucket' | 'CircleCI' | 'GitHub'").describe('The VCS provider'),
          default_branch: 'string',
        }).describe('Information about the VCS that hosts the project source code.'),
      }).describe('NOTE: The definition of Project is subject to change.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrgSlugOrIdUrlOrbAllowList: t.procedure
    .input(type({ 'org-slug-or-id': 'string' }))
    .output(
      type({
        items: type(
          type({
            id: type('string').describe('URL orb allow-list entry UUID.'),
            name: type('string').describe('Name of the URL orb allow-list entry.'),
            prefix: type('unknown').describe(
              'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
            ),
            auth: type("'github-oauth' | 'none' | 'bitbucket-oauth' | 'github-app'").describe(
              'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
            ),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrgSlugOrIdUrlOrbAllowList: t.procedure
    .input(
      type({
        'org-slug-or-id': 'string',
        name: type('string').describe('Name of the URL orb allow-list entry.'),
        prefix: type('unknown').describe(
          'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
        ),
        auth: type("'github-oauth' | 'none' | 'bitbucket-oauth' | 'github-app'").describe(
          'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
        ),
      }),
    )
    .output(
      type({
        id: type('string').describe('URL orb allow-list entry UUID.'),
        message: type('string').describe('Message describing the outcome of an operation'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryId: t.procedure
    .input(type({ 'org-slug-or-id': 'string', 'allow-list-entry-id': 'string' }))
    .output(
      type({
        id: type('string').describe('URL orb allow-list entry UUID.'),
        message: type('string').describe('Message describing the outcome of an operation'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
