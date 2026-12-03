import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AcceptLanguageSchema, IdSchema, ListLaunchPathsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListLaunchPathsRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListLaunchPaths: t.procedure
    .input(
      type({
        'PageSize?': 'string',
        'PageToken?': 'string',
        'AcceptLanguage?': type(AcceptLanguageSchema).and(
          type('unknown').describe(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
        ProductId: type(IdSchema).and(type('unknown').describe('The product identifier.')),
      }),
    )
    .output(ListLaunchPathsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
