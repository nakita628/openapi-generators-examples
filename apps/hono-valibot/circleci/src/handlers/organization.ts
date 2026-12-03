import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const organizationHandler = new Hono()
  .post(
    '/organization',
    sValidator(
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
    sValidator('param', v.object({ 'org-slug-or-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:org-slug-or-id',
    sValidator('param', v.object({ 'org-slug-or-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:org-slug-or-id/project',
    sValidator('param', v.object({ 'org-slug-or-id': v.string() })),
    sValidator(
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
    sValidator('param', v.object({ 'org-slug-or-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:org-slug-or-id/url-orb-allow-list',
    sValidator('param', v.object({ 'org-slug-or-id': v.string() })),
    sValidator(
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
    sValidator(
      'param',
      v.object({ 'org-slug-or-id': v.string(), 'allow-list-entry-id': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
