import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const organizationHandler = new Hono()
  .post(
    '/organization',
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'The name of the organization.' }),
        vcs_type: z
          .enum(['github', 'bitbucket', 'circleci'])
          .meta({
            description: 'The version control system type for the organization.',
            examples: ['github'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:org-slug-or-id',
    sValidator('param', z.object({ 'org-slug-or-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:org-slug-or-id',
    sValidator('param', z.object({ 'org-slug-or-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:org-slug-or-id/project',
    sValidator('param', z.object({ 'org-slug-or-id': z.string() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'The name of the project', examples: ['api-preview-docs'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:org-slug-or-id/url-orb-allow-list',
    sValidator('param', z.object({ 'org-slug-or-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:org-slug-or-id/url-orb-allow-list',
    sValidator('param', z.object({ 'org-slug-or-id': z.string() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description: 'Name of the URL orb allow-list entry.',
            examples: ['Allow URL orbs from raw.githubusercontent.com/CircleCI-Public'],
          }),
        prefix: z
          .any()
          .meta({
            description:
              'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
            examples: ['https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/'],
          }),
        auth: z
          .enum(['github-oauth', 'none', 'bitbucket-oauth', 'github-app'])
          .meta({
            description:
              'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
            examples: ['github-app'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:org-slug-or-id/url-orb-allow-list/:allow-list-entry-id',
    sValidator(
      'param',
      z.object({ 'org-slug-or-id': z.string(), 'allow-list-entry-id': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
