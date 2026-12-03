import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListGrantsResponseSchema, PrincipalIdTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceListRetirableGrantsRouter = t.router({
  postXAmzTargetTrentServiceListRetirableGrants: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'Marker?': 'string',
        RetiringPrincipal: type(PrincipalIdTypeSchema).and(
          type('unknown').describe(
            '<p>The retiring principal for which to list grants. Enter a principal in your Amazon Web Services account.</p> <p>To specify the retiring principal, use the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an Amazon Web Services principal. Valid principals include Amazon Web Services accounts, IAM users, IAM roles, federated users, and assumed role users. For help with the ARN syntax for a principal, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-arns">IAM ARNs</a> in the <i> <i>Identity and Access Management User Guide</i> </i>.</p>',
          ),
        ),
      }),
    )
    .output(ListGrantsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
