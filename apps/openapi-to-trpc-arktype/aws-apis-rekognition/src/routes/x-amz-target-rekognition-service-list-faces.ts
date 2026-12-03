import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollectionIdSchema,
  FaceIdListSchema,
  ListFacesResponseSchema,
  UserIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceListFacesRouter = t.router({
  postXAmzTargetRekognitionServiceListFaces: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        CollectionId: type(CollectionIdSchema).and(
          type('unknown').describe('ID of the collection from which to list the faces.'),
        ),
        'UserId?': type(UserIdSchema).and(
          type('unknown').describe(
            'An array of user IDs to filter results with when listing faces in a collection.',
          ),
        ),
        'FaceIds?': type(FaceIdListSchema).and(
          type('unknown').describe(
            'An array of face IDs to filter results with when listing faces in a collection.',
          ),
        ),
      }),
    )
    .output(ListFacesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
