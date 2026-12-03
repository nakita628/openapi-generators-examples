import { Elysia, t } from 'elysia'
import {
  CharityCampaignSchema,
  CharityCampaignDonationSchema,
  GetCharityCampaignDonationsResponseSchema,
  GetCharityCampaignResponseSchema,
} from '../../components/schemas'
import { CharityModel } from './model'

export const charity = new Elysia()
  .model({
    CharityCampaign: CharityCampaignSchema,
    CharityCampaignDonation: CharityCampaignDonationSchema,
    GetCharityCampaignDonationsResponse: GetCharityCampaignDonationsResponseSchema,
    GetCharityCampaignResponse: GetCharityCampaignResponseSchema,
  })
  .get('/charity/campaigns', ({ query }) => { throw new Error('Not implemented') }, {
    query: CharityModel.getCharityCampaignQuery,
    response: { 200: 'GetCharityCampaignResponse', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Charity'],
      summary: 'Gets information about the broadcaster’s active charity campaign.',
      description:
        'Gets information about the charity campaign that a broadcaster is running. For example, the campaign’s fundraising goal and the current amount of donations.\n\nTo receive events when progress is made towards the campaign’s goal or the broadcaster changes the fundraising goal, subscribe to the [channel.charity\\_campaign.progress](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelcharity%5Fcampaignprogress) subscription type.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:charity** scope.',
      operationId: 'get-charity-campaign',
      security: [{ twitch_auth: ['channel:read:charity'] }],
    },
  })
  .get('/charity/donations', ({ query }) => { throw new Error('Not implemented') }, {
    query: CharityModel.getCharityCampaignDonationsQuery,
    response: {
      200: 'GetCharityCampaignDonationsResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Charity'],
      summary:
        'Gets the list of donations that users have made to the broadcaster’s active charity campaign.',
      description:
        'Gets the list of donations that users have made to the broadcaster’s active charity campaign.\n\nTo receive events as donations occur, subscribe to the [channel.charity\\_campaign.donate](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelcharity%5Fcampaigndonate) subscription type.\n\n__Authorization:__\n\nRequires a user access token that includes the **channel:read:charity** scope.',
      operationId: 'get-charity-campaign-donations',
      security: [{ twitch_auth: ['channel:read:charity'] }],
    },
  })
