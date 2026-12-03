import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ListImagesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImagesRouter = t.router({
  postListImages: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'owner?': type("'Self' | 'Shared' | 'Amazon' | 'ThirdParty'").describe(
          'The owner defines which images you want to list. By default, this request will only show images owned by your account. You can use this field to specify if you want to view images owned by yourself, by Amazon, or those images that have been shared with you by other customers.',
        ),
        'filters?': type(type(FilterSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
          ),
        'byName?': type('boolean').describe(
          'Requests a list of images with a specific recipe name.',
        ),
        'includeDeprecated?': type('boolean').describe(
          'Includes deprecated images in the response list.',
        ),
      }),
    )
    .output(ListImagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
