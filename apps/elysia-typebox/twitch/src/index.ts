import { Elysia } from 'elysia'
import { channels } from './modules/channels'
import { analytics } from './modules/analytics'
import { bits } from './modules/bits'
import { extensions } from './modules/extensions'
import { channelPoints } from './modules/channelPoints'
import { charity } from './modules/charity'
import { chat } from './modules/chat'
import { sharedChat } from './modules/sharedChat'
import { clips } from './modules/clips'
import { videos } from './modules/videos'
import { eventsub } from './modules/eventsub'
import { contentClassificationLabels } from './modules/contentClassificationLabels'
import { entitlements } from './modules/entitlements'
import { games } from './modules/games'
import { goals } from './modules/goals'
import { guestStar } from './modules/guestStar'
import { hypetrain } from './modules/hypetrain'
import { moderation } from './modules/moderation'
import { polls } from './modules/polls'
import { predictions } from './modules/predictions'
import { raids } from './modules/raids'
import { schedule } from './modules/schedule'
import { search } from './modules/search'
import { streams } from './modules/streams'
import { subscriptions } from './modules/subscriptions'
import { tags } from './modules/tags'
import { teams } from './modules/teams'
import { users } from './modules/users'
import { authorization } from './modules/authorization'
import { whispers } from './modules/whispers'

export const app = new Elysia()
  .use(channels)
  .use(analytics)
  .use(bits)
  .use(extensions)
  .use(channelPoints)
  .use(charity)
  .use(chat)
  .use(sharedChat)
  .use(clips)
  .use(videos)
  .use(eventsub)
  .use(contentClassificationLabels)
  .use(entitlements)
  .use(games)
  .use(goals)
  .use(guestStar)
  .use(hypetrain)
  .use(moderation)
  .use(polls)
  .use(predictions)
  .use(raids)
  .use(schedule)
  .use(search)
  .use(streams)
  .use(subscriptions)
  .use(tags)
  .use(teams)
  .use(users)
  .use(authorization)
  .use(whispers)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
