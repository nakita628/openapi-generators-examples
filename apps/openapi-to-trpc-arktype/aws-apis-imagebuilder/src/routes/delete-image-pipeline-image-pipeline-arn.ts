import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteImagePipelineResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteImagePipelineImagePipelineArnRouter = t.router({
  deleteDeleteImagePipelineImagePipelineArn: t.procedure
    .input(
      type({
        imagePipelineArn: type('string').and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/,
        ),
      }),
    )
    .output(DeleteImagePipelineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
