import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListResourceSharePermissionsResponseSchema } from '../components'

const t = initTRPC.create()

export const listresourcesharepermissionsRouter = t.router({
  postListresourcesharepermissions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        resourceShareArn: type('string').describe(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share for which you want to retrieve the associated permissions.',
        ),
      }),
    )
    .output(ListResourceSharePermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
