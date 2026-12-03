import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const metadataCascadePoliciesHandler = new Hono()
  .get(
    '/metadata_cascade_policies',
    sValidator(
      'query',
      type({
        folder_id: 'string',
        'owner_enterprise_id?': 'string',
        'marker?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_cascade_policies',
    sValidator(
      'json',
      type({
        folder_id: type('string').describe(
          'The ID of the folder to apply the policy to. This folder will\nneed to already have an instance of the targeted metadata\ntemplate applied to it.',
        ),
        scope: type("'global' | 'enterprise'").describe(
          'The scope of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.',
        ),
        templateKey: type('string').describe(
          "The key of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_cascade_policies/:metadata_cascade_policy_id',
    sValidator('param', type({ metadata_cascade_policy_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata_cascade_policies/:metadata_cascade_policy_id',
    sValidator('param', type({ metadata_cascade_policy_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_cascade_policies/:metadata_cascade_policy_id/apply',
    sValidator('param', type({ metadata_cascade_policy_id: 'string' })),
    sValidator(
      'json',
      type({
        conflict_resolution: type("'none' | 'overwrite'").describe(
          'Describes the desired behavior when dealing with the conflict\nwhere a metadata template already has an instance applied\nto a child.\n\n* `none` will preserve the existing value on the file\n* `overwrite` will force-apply the templates values over\n  any existing values.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
