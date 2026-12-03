import { Elysia } from 'elysia'
import {
  AmountsSchema,
  DonationSchema,
  DonationCampaignSchema,
  DonationCampaignsRequestSchema,
  DonationCampaignsResponseSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { DonationcampaignsModel } from './model'

export const donationcampaigns = new Elysia()
  .model({
    Amounts: AmountsSchema,
    Donation: DonationSchema,
    DonationCampaign: DonationCampaignSchema,
    DonationCampaignsRequest: DonationCampaignsRequestSchema,
    DonationCampaignsResponse: DonationCampaignsResponseSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/donationCampaigns', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DonationcampaignsModel.postDonationCampaignsHeaders,
    body: 'DonationCampaignsRequest',
    response: {
      200: 'DonationCampaignsResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Donations'],
      summary: 'Get a list of donation campaigns.',
      description:
        'Queries the available donation campaigns for a donation based on the donation context (like merchant account, currency, and locale). The response contains active donation campaigns.',
      operationId: 'post-donationCampaigns',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
