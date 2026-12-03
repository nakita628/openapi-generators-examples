import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ListImagePipelinesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImagePipelinesRouter = t.router({
  postListImagePipelines: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filters?': type(type(FilterSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>distributionConfigurationArn</code> </p> </li> <li> <p> <code>imageRecipeArn</code> </p> </li> <li> <p> <code>infrastructureConfigurationArn</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>status</code> </p> </li> </ul>',
          ),
      }),
    )
    .output(ListImagePipelinesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
