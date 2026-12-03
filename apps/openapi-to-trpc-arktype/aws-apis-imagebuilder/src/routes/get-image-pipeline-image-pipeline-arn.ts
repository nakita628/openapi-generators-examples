import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetImagePipelineResponseSchema } from '../components'

const t = initTRPC.create()

export const GetImagePipelineImagePipelineArnRouter = t.router({
  getGetImagePipelineImagePipelineArn: t.procedure
    .input(
      type({
        imagePipelineArn: type('string').and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/,
        ),
      }),
    )
    .output(GetImagePipelineResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
