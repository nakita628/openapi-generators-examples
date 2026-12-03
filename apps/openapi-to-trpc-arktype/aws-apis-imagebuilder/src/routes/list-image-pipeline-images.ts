import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ListImagePipelineImagesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImagePipelineImagesRouter = t.router({
  postListImagePipelineImages: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        imagePipelineArn: type('string')
          .and(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/)
          .describe(
            'The Amazon Resource Name (ARN) of the image pipeline whose images you want to view.',
          ),
        'filters?': type(type(FilterSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
          ),
      }),
    )
    .output(ListImagePipelineImagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
