import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MetadataCascadePoliciesSchema, MetadataCascadePolicySchema } from '../components'

const t = initTRPC.create()

export const metadataCascadePoliciesRouter = t.router({
  getMetadataCascadePolicies: t.procedure
    .input(
      type({
        folder_id: 'string',
        'owner_enterprise_id?': 'string',
        'marker?': 'string',
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(MetadataCascadePoliciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataCascadePolicies: t.procedure
    .input(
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
    )
    .output(MetadataCascadePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataCascadePoliciesMetadataCascadePolicyId: t.procedure
    .input(type({ metadata_cascade_policy_id: 'string' }))
    .output(MetadataCascadePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataCascadePoliciesMetadataCascadePolicyId: t.procedure
    .input(type({ metadata_cascade_policy_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataCascadePoliciesMetadataCascadePolicyIdApply: t.procedure
    .input(
      type({
        metadata_cascade_policy_id: 'string',
        conflict_resolution: type("'none' | 'overwrite'").describe(
          'Describes the desired behavior when dealing with the conflict\nwhere a metadata template already has an instance applied\nto a child.\n\n* `none` will preserve the existing value on the file\n* `overwrite` will force-apply the templates values over\n  any existing values.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
