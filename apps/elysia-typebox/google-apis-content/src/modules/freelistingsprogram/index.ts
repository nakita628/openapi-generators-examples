import { Elysia, t } from 'elysia'
import {
  FreeListingsProgramStatusSchema,
  FreeListingsProgramStatusRegionStatusSchema,
  FreeListingsProgramStatusReviewIneligibilityReasonDetailsSchema,
  RequestReviewFreeListingsRequestSchema,
} from '../../components/schemas'
import { FreelistingsprogramModel } from './model'

export const freelistingsprogram = new Elysia()
  .model({
    FreeListingsProgramStatus: FreeListingsProgramStatusSchema,
    FreeListingsProgramStatusRegionStatus: FreeListingsProgramStatusRegionStatusSchema,
    FreeListingsProgramStatusReviewIneligibilityReasonDetails:
      FreeListingsProgramStatusReviewIneligibilityReasonDetailsSchema,
    RequestReviewFreeListingsRequest: RequestReviewFreeListingsRequestSchema,
  })
  .get('/:cssGroupId/freelistingsprogram', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FreelistingsprogramModel.contentFreelistingsprogramGetParams,
    query: FreelistingsprogramModel.contentFreelistingsprogramGetQuery,
    response: { 200: 'FreeListingsProgramStatus' },
    detail: {
      tags: ['freelistingsprogram'],
      description:
        'Retrieves the status and review eligibility for the free listing program. Returns errors and warnings if they require action to resolve, will become disapprovals, or impact impressions. Use `accountstatuses` to view all issues for an account.',
      operationId: 'content.freelistingsprogram.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/freelistingsprogram/requestreview', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FreelistingsprogramModel.contentFreelistingsprogramRequestreviewParams,
    query: FreelistingsprogramModel.contentFreelistingsprogramRequestreviewQuery,
    body: 'RequestReviewFreeListingsRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['freelistingsprogram'],
      description:
        'Requests a review of free listings in a specific region. This method is only available to selected merchants.',
      operationId: 'content.freelistingsprogram.requestreview',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
