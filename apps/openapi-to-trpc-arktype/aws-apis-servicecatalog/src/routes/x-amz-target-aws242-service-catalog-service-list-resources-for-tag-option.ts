import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListResourcesForTagOptionOutputSchema,
  ResourceTypeSchema,
  TagOptionIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOptionRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListResourcesForTagOption: t.procedure
    .input(
      type({
        'PageSize?': 'string',
        'PageToken?': 'string',
        TagOptionId: type(TagOptionIdSchema).and(
          type('unknown').describe('The TagOption identifier.'),
        ),
        'ResourceType?': type(ResourceTypeSchema).and(
          type('unknown').describe(
            '<p>The resource type.</p> <ul> <li> <p> <code>Portfolio</code> </p> </li> <li> <p> <code>Product</code> </p> </li> </ul>',
          ),
        ),
      }),
    )
    .output(ListResourcesForTagOptionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
