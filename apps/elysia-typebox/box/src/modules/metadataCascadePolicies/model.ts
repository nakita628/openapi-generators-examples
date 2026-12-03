import { t, type UnwrapSchema } from 'elysia'

export const MetadataCascadePoliciesModel = {
  get_metadata_cascade_policiesQuery: t.Object({
    folder_id: t.String(),
    owner_enterprise_id: t.Optional(t.String()),
    marker: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
  post_metadata_cascade_policiesBody: t.Object({
    folder_id: t.String({
      example: '1234567',
      description:
        'The ID of the folder to apply the policy to. This folder will\nneed to already have an instance of the targeted metadata\ntemplate applied to it.',
    }),
    scope: t.UnionEnum(['global', 'enterprise'], {
      example: 'enterprise',
      description:
        'The scope of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.',
      default: undefined,
    }),
    templateKey: t.String({
      example: 'productInfo',
      description:
        "The key of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
    }),
  }),
  get_metadata_cascade_policies_idParams: t.Object({ metadata_cascade_policy_id: t.String() }),
  delete_metadata_cascade_policies_idParams: t.Object({ metadata_cascade_policy_id: t.String() }),
  post_metadata_cascade_policies_id_applyParams: t.Object({
    metadata_cascade_policy_id: t.String(),
  }),
  post_metadata_cascade_policies_id_applyBody: t.Object({
    conflict_resolution: t.UnionEnum(['none', 'overwrite'], {
      example: 'none',
      description:
        'Describes the desired behavior when dealing with the conflict\nwhere a metadata template already has an instance applied\nto a child.\n\n* `none` will preserve the existing value on the file\n* `overwrite` will force-apply the templates values over\n  any existing values.',
      default: undefined,
    }),
  }),
} as const

export type MetadataCascadePoliciesModel = {
  [k in keyof typeof MetadataCascadePoliciesModel]: UnwrapSchema<
    (typeof MetadataCascadePoliciesModel)[k]
  >
}
