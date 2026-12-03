import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const organizationHandler = new Hono()
  .post(
    '/organization',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the organization.' }),
          vcs_type: Schema.Literals(['github', 'bitbucket', 'circleci']).annotate({
            description: 'The version control system type for the organization.',
            jsonSchemaExamples: ['github'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:org-slug-or-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'org-slug-or-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:org-slug-or-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'org-slug-or-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:org-slug-or-id/project',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'org-slug-or-id': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the project',
            jsonSchemaExamples: ['api-preview-docs'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/:org-slug-or-id/url-orb-allow-list',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'org-slug-or-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/:org-slug-or-id/url-orb-allow-list',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'org-slug-or-id': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Name of the URL orb allow-list entry.',
            jsonSchemaExamples: ['Allow URL orbs from raw.githubusercontent.com/CircleCI-Public'],
          }),
          prefix: Schema.Unknown.annotate({
            description:
              'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
            jsonSchemaExamples: [
              'https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/',
            ],
          }),
          auth: Schema.Literals(['github-oauth', 'none', 'bitbucket-oauth', 'github-app']).annotate(
            {
              description:
                'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
              jsonSchemaExamples: ['github-app'],
            },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organization/:org-slug-or-id/url-orb-allow-list/:allow-list-entry-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'org-slug-or-id': Schema.String, 'allow-list-entry-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
