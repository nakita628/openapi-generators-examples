import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteImageResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteImageImageBuildVersionArnRouter = t.router({
  deleteDeleteImageImageBuildVersionArn: t.procedure
    .input(
      type({
        imageBuildVersionArn: type('string').and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        ),
      }),
    )
    .output(DeleteImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
