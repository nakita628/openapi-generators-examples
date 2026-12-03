import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ListImageBuildVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImageBuildVersionsRouter = t.router({
  postListImageBuildVersions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        imageVersionArn: type('string')
          .and(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          )
          .describe(
            'The Amazon Resource Name (ARN) of the image whose build versions you want to retrieve.',
          ),
        'filters?': type(type(FilterSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
          ),
      }),
    )
    .output(ListImageBuildVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
