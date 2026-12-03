import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PatchOperationSchema, StringSchema, VpcLinkSchema, VpcLinksSchema } from '../components'

const t = initTRPC.create()

export const vpclinksRouter = t.router({
  getVpclinks: t.procedure
    .input(type({ 'position?': 'string', 'limit?': 'number.integer' }))
    .output(VpcLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVpclinks: t.procedure
    .input(
      type({
        name: type('string').describe('The name used to label and identify the VPC link.'),
        'description?': type('string').describe('The description of the VPC link.'),
        targetArns: type(StringSchema)
          .array()
          .describe(
            'The ARN of the network load balancer of the VPC targeted by the VPC link. The network load balancer must be owned by the same AWS account of the API owner.',
          ),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      }),
    )
    .output(VpcLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpclinksVpclinkId: t.procedure
    .input(type({ vpclink_id: 'string' }))
    .output(VpcLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVpclinksVpclinkId: t.procedure.input(type({ vpclink_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchVpclinksVpclinkId: t.procedure
    .input(
      type({
        vpclink_id: 'string',
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(VpcLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
