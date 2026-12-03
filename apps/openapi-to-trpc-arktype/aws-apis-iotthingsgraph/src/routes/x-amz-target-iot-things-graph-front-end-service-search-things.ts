import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SearchThingsResponseSchema, UrnSchema, VersionSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceSearchThingsRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceSearchThings: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        entityId: type(UrnSchema).and(
          type('unknown').describe(
            '<p>The ID of the entity to which the things are associated.</p> <p>The IDs should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:device:DEVICENAME</code> </p>',
          ),
        ),
        'namespaceVersion?': type(VersionSchema).and(
          type('unknown').describe(
            "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
          ),
        ),
      }),
    )
    .output(SearchThingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
