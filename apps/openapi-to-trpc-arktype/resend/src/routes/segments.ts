import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateSegmentOptionsSchema,
  CreateSegmentResponseSuccessSchema,
  GetSegmentResponseSuccessSchema,
  ListContactsResponseSuccessSchema,
  ListSegmentsResponseSuccessSchema,
  RemoveSegmentResponseSuccessSchema,
  UpdateSegmentResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const segmentsRouter = t.router({
  getSegments: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ListSegmentsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSegments: t.procedure
    .input(CreateSegmentOptionsSchema)
    .output(CreateSegmentResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSegmentsId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetSegmentResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSegmentsId: t.procedure
    .input(type({ id: 'string' }))
    .output(RemoveSegmentResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSegmentsId: t.procedure
    .input(type({ id: 'string', name: type('string').describe('The name of the segment.') }))
    .output(UpdateSegmentResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSegmentsIdContacts: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ListContactsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
