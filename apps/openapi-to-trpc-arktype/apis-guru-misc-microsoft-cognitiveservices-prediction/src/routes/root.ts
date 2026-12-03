import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ImagePredictionSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postProjectIdClassifyIterationsPublishedNameImage: t.procedure
    .input(type({ projectId: 'string.uuid', publishedName: 'string', 'application?': 'string' }))
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdClassifyIterationsPublishedNameImageNostore: t.procedure
    .input(type({ projectId: 'string.uuid', publishedName: 'string', 'application?': 'string' }))
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdClassifyIterationsPublishedNameUrl: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        publishedName: 'string',
        'application?': 'string',
        url: type('string').describe('Url of the image.'),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdClassifyIterationsPublishedNameUrlNostore: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        publishedName: 'string',
        'application?': 'string',
        url: type('string').describe('Url of the image.'),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdDetectIterationsPublishedNameImage: t.procedure
    .input(type({ projectId: 'string.uuid', publishedName: 'string', 'application?': 'string' }))
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdDetectIterationsPublishedNameImageNostore: t.procedure
    .input(type({ projectId: 'string.uuid', publishedName: 'string', 'application?': 'string' }))
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdDetectIterationsPublishedNameUrl: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        publishedName: 'string',
        'application?': 'string',
        url: type('string').describe('Url of the image.'),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectIdDetectIterationsPublishedNameUrlNostore: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        publishedName: 'string',
        'application?': 'string',
        url: type('string').describe('Url of the image.'),
      }),
    )
    .output(ImagePredictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
