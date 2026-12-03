import { Elysia } from 'elysia'
import { callPhoneNumberAuth } from './modules/callPhoneNumberAuth'
import { checkForUpdate } from './modules/checkForUpdate'
import { checkWaitlistStatus } from './modules/checkWaitlistStatus'
import { completePhoneNumberAuth } from './modules/completePhoneNumberAuth'
import { createChannel } from './modules/createChannel'
import { follow } from './modules/follow'
import { getActionableNotifications } from './modules/getActionableNotifications'
import { getAllTopics } from './modules/getAllTopics'
import { getChannels } from './modules/getChannels'
import { getClub } from './modules/getClub'
import { getClubsForTopic } from './modules/getClubsForTopic'
import { getCreateChannelTargets } from './modules/getCreateChannelTargets'
import { getEvents } from './modules/getEvents'
import { getFollowing } from './modules/getFollowing'
import { getNotifications } from './modules/getNotifications'
import { getOnlineFriends } from './modules/getOnlineFriends'
import { getProfile } from './modules/getProfile'
import { getReleaseNotes } from './modules/getReleaseNotes'
import { getSettings } from './modules/getSettings'
import { getSuggestedClubInvites } from './modules/getSuggestedClubInvites'
import { getSuggestedFollowsAll } from './modules/getSuggestedFollowsAll'
import { getSuggestedFollowsFriendsOnly } from './modules/getSuggestedFollowsFriendsOnly'
import { getSuggestedFollowsSimilar } from './modules/getSuggestedFollowsSimilar'
import { getSuggestedInvites } from './modules/getSuggestedInvites'
import { getSuggestedSpeakers } from './modules/getSuggestedSpeakers'
import { getTopic } from './modules/getTopic'
import { getUsersForTopic } from './modules/getUsersForTopic'
import { getWelcomeChannel } from './modules/getWelcomeChannel'
import { inviteFromWaitlist } from './modules/inviteFromWaitlist'
import { inviteToApp } from './modules/inviteToApp'
import { joinChannel } from './modules/joinChannel'
import { leaveChannel } from './modules/leaveChannel'
import { me } from './modules/me'
import { recordActionTrails } from './modules/recordActionTrails'
import { refreshToken } from './modules/refreshToken'
import { resendPhoneNumberAuth } from './modules/resendPhoneNumberAuth'
import { searchClubs } from './modules/searchClubs'
import { searchUsers } from './modules/searchUsers'
import { startPhoneNumberAuth } from './modules/startPhoneNumberAuth'
import { updateNotifications } from './modules/updateNotifications'
import { updateUsername } from './modules/updateUsername'

export const app = new Elysia()
  .use(callPhoneNumberAuth)
  .use(checkForUpdate)
  .use(checkWaitlistStatus)
  .use(completePhoneNumberAuth)
  .use(createChannel)
  .use(follow)
  .use(getActionableNotifications)
  .use(getAllTopics)
  .use(getChannels)
  .use(getClub)
  .use(getClubsForTopic)
  .use(getCreateChannelTargets)
  .use(getEvents)
  .use(getFollowing)
  .use(getNotifications)
  .use(getOnlineFriends)
  .use(getProfile)
  .use(getReleaseNotes)
  .use(getSettings)
  .use(getSuggestedClubInvites)
  .use(getSuggestedFollowsAll)
  .use(getSuggestedFollowsFriendsOnly)
  .use(getSuggestedFollowsSimilar)
  .use(getSuggestedInvites)
  .use(getSuggestedSpeakers)
  .use(getTopic)
  .use(getUsersForTopic)
  .use(getWelcomeChannel)
  .use(inviteFromWaitlist)
  .use(inviteToApp)
  .use(joinChannel)
  .use(leaveChannel)
  .use(me)
  .use(recordActionTrails)
  .use(refreshToken)
  .use(resendPhoneNumberAuth)
  .use(searchClubs)
  .use(searchUsers)
  .use(startPhoneNumberAuth)
  .use(updateNotifications)
  .use(updateUsername)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
