import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const organizationHandler = new Hono()
  .post(
    '/organization',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:org-slug-or-id',
    tbValidator('param', Type.Object({ 'org-slug-or-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:org-slug-or-id',
    tbValidator('param', Type.Object({ 'org-slug-or-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:org-slug-or-id/project',
    tbValidator('param', Type.Object({ 'org-slug-or-id': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description: 'The name of the project',
          examples: ['api-preview-docs'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:org-slug-or-id/url-orb-allow-list',
    tbValidator('param', Type.Object({ 'org-slug-or-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:org-slug-or-id/url-orb-allow-list',
    tbValidator('param', Type.Object({ 'org-slug-or-id': Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:org-slug-or-id/url-orb-allow-list/:allow-list-entry-id',
    tbValidator(
      'param',
      Type.Object({ 'org-slug-or-id': Type.String(), 'allow-list-entry-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
