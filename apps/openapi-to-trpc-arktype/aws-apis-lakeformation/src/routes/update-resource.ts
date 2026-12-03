import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UpdateResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const UpdateResourceRouter = t.router({
  postUpdateResource: t.procedure
    .input(
      type({
        RoleArn: type('string')
          .and(/arn:aws:iam::[0-9]*:role\/.*/)
          .describe('The new role to use for the given resource registered in Lake Formation.'),
        ResourceArn: type('string').describe('The resource ARN.'),
        'WithFederation?': type('boolean').describe(
          'Whether or not the resource is a federated resource.',
        ),
      }),
    )
    .output(UpdateResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
