import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListPermissionVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const listpermissionversionsRouter = t.router({
  postListpermissionversions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        permissionArn: type('string').describe(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the RAM permission whose versions you want to list. You can use the <code>permissionVersion</code> parameter on the <a>AssociateResourceSharePermission</a> operation to specify a non-default version to attach.',
        ),
      }),
    )
    .output(ListPermissionVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
