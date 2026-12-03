import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const organizationHandler = new Hono()
  .post(
    '/organization',
    sValidator(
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
    sValidator('param', type({ 'org-slug-or-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:org-slug-or-id',
    sValidator('param', type({ 'org-slug-or-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:org-slug-or-id/project',
    sValidator('param', type({ 'org-slug-or-id': 'string' })),
    sValidator('json', type({ name: type('string').describe('The name of the project') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:org-slug-or-id/url-orb-allow-list',
    sValidator('param', type({ 'org-slug-or-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:org-slug-or-id/url-orb-allow-list',
    sValidator('param', type({ 'org-slug-or-id': 'string' })),
    sValidator(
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
    sValidator('param', type({ 'org-slug-or-id': 'string', 'allow-list-entry-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
