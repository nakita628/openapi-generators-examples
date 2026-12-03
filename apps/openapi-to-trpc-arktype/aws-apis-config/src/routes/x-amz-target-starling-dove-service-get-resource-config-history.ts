import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChronologicalOrderSchema,
  EarlierTimeSchema,
  GetResourceConfigHistoryResponseSchema,
  LaterTimeSchema,
  ResourceIdSchema,
  ResourceTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetResourceConfigHistoryRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetResourceConfigHistory: t.procedure
    .input(
      type({
        'limit?': 'string',
        'nextToken?': 'string',
        resourceType: type(ResourceTypeSchema).and(type('unknown').describe('The resource type.')),
        resourceId: type(ResourceIdSchema).and(
          type('unknown').describe(
            'The ID of the resource (for example., <code>sg-xxxxxx</code>).',
          ),
        ),
        'laterTime?': type(LaterTimeSchema).and(
          type('unknown').describe(
            'The time stamp that indicates a later time. If not specified, current time is taken.',
          ),
        ),
        'earlierTime?': type(EarlierTimeSchema).and(
          type('unknown').describe(
            'The time stamp that indicates an earlier time. If not specified, the action returns paginated results that contain configuration items that start when the first configuration item was recorded.',
          ),
        ),
        'chronologicalOrder?': type(ChronologicalOrderSchema).and(
          type('unknown').describe(
            'The chronological order for configuration items listed. By default, the results are listed in reverse chronological order.',
          ),
        ),
      }),
    )
    .output(GetResourceConfigHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
