import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const metadataCascadePoliciesHandler = new Hono()
  .get(
    '/metadata_cascade_policies',
    tbValidator(
      'query',
      Type.Object({
        folder_id: Type.String(),
        owner_enterprise_id: Type.Optional(Type.String()),
        marker: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_cascade_policies',
    tbValidator(
      'json',
      Type.Object({
        folder_id: Type.String({
          description:
            'The ID of the folder to apply the policy to. This folder will\nneed to already have an instance of the targeted metadata\ntemplate applied to it.',
          examples: ['1234567'],
        }),
        scope: Type.Union([Type.Literal('global'), Type.Literal('enterprise')], {
          description:
            'The scope of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.',
          examples: ['enterprise'],
        }),
        templateKey: Type.String({
          description:
            "The key of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
          examples: ['productInfo'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_cascade_policies/:metadata_cascade_policy_id',
    tbValidator('param', Type.Object({ metadata_cascade_policy_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata_cascade_policies/:metadata_cascade_policy_id',
    tbValidator('param', Type.Object({ metadata_cascade_policy_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_cascade_policies/:metadata_cascade_policy_id/apply',
    tbValidator('param', Type.Object({ metadata_cascade_policy_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        conflict_resolution: Type.Union([Type.Literal('none'), Type.Literal('overwrite')], {
          description:
            'Describes the desired behavior when dealing with the conflict\nwhere a metadata template already has an instance applied\nto a child.\n\n* `none` will preserve the existing value on the file\n* `overwrite` will force-apply the templates values over\n  any existing values.',
          examples: ['none'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
