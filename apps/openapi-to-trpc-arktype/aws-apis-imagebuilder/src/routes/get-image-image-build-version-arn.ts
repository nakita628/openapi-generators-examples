import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetImageResponseSchema } from '../components'

const t = initTRPC.create()

export const GetImageImageBuildVersionArnRouter = t.router({
  getGetImageImageBuildVersionArn: t.procedure
    .input(
      type({
        imageBuildVersionArn: type('string').and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/(?:(?:([0-9]+|x)\.([0-9]+|x)\.([0-9]+|x))|(?:[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+))$/,
        ),
      }),
    )
    .output(GetImageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
