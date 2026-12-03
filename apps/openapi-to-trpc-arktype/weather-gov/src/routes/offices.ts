import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  NWSConnectDocumentMetadataSchema,
  NWSOfficeIdSchema,
  OfficeHeadlineCollectionSchema,
  OfficeHeadlineSchema,
  OfficeSchema,
  OfficeWeatherStoryCollectionSchema,
} from '../components'

const t = initTRPC.create()

export const officesRouter = t.router({
  getOfficesOfficeId: t.procedure
    .input(type({ officeId: NWSOfficeIdSchema }))
    .output(OfficeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdBriefing: t.procedure
    .input(type({ officeId: NWSOfficeIdSchema }))
    .output(NWSConnectDocumentMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdBriefingDownloadLatest: t.procedure
    .input(type({ officeId: NWSOfficeIdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdBriefingDownloadBriefingId: t.procedure
    .input(type({ officeId: NWSOfficeIdSchema, briefingId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdHeadlinesHeadlineId: t.procedure
    .input(type({ officeId: NWSOfficeIdSchema, headlineId: 'string' }))
    .output(OfficeHeadlineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdHeadlines: t.procedure
    .input(type({ officeId: NWSOfficeIdSchema }))
    .output(OfficeHeadlineCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdWeatherstories: t.procedure
    .input(type({ officeId: NWSOfficeIdSchema }))
    .output(OfficeWeatherStoryCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfficesOfficeIdWeatherstoriesDownloadImageId: t.procedure
    .input(type({ officeId: NWSOfficeIdSchema, imageId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
