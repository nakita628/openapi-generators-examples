import { Elysia, t } from 'elysia'
import { CreatorGoalSchema, GetCreatorGoalsResponseSchema } from '../../components/schemas'
import { GoalsModel } from './model'

export const goals = new Elysia()
  .model({ CreatorGoal: CreatorGoalSchema, GetCreatorGoalsResponse: GetCreatorGoalsResponseSchema })
  .get('/goals', ({ query }) => { throw new Error('Not implemented') }, {
    query: GoalsModel.getCreatorGoalsQuery,
    response: { 200: 'GetCreatorGoalsResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Goals'],
      summary: 'Gets the broadcaster’s list of active goals.',
      description:
        'Gets the broadcaster’s list of active goals. Use this endpoint to get the current progress of each goal.\n\nInstead of polling for the progress of a goal, consider [subscribing](https://dev.twitch.tv/docs/eventsub/manage-subscriptions) to receive notifications when a goal makes progress using the [channel.goal.progress](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelgoalprogress) subscription type. [Read More](https://dev.twitch.tv/docs/api/goals#requesting-event-notifications)\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:goals** scope.',
      operationId: 'get-creator-goals',
      security: [{ twitch_auth: ['channel:read:goals'] }],
    },
  })
