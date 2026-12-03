import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListResourceProfileArtifactsResponseSchema,
  ListResourceProfileDetectionsResponseSchema,
  SuppressDataIdentifierSchema,
  UpdateResourceProfileDetectionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const resourceProfilesRouter = t.router({
  getResourceProfilesArtifactsResourceArn: t.procedure
    .input(type({ 'nextToken?': 'string', resourceArn: 'string' }))
    .output(ListResourceProfileArtifactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourceProfilesDetectionsResourceArn: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 25',
        'nextToken?': 'string',
        resourceArn: 'string',
      }),
    )
    .output(ListResourceProfileDetectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourceProfilesDetectionsResourceArn: t.procedure
    .input(
      type({
        resourceArn: 'string',
        'suppressDataIdentifiers?': type(SuppressDataIdentifierSchema)
          .array()
          .describe(
            "An array of objects, one for each custom data identifier or managed data identifier that detected the type of sensitive data to start excluding or including in the bucket's score. To start including all sensitive data types in the score, don't specify any values for this array.",
          ),
      }),
    )
    .output(UpdateResourceProfileDetectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
