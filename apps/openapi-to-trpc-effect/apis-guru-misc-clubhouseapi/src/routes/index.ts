import { initTRPC } from '@trpc/server'
import { callPhoneNumberAuthRouter } from './call-phone-number-auth'
import { checkForUpdateRouter } from './check-for-update'
import { checkWaitlistStatusRouter } from './check-waitlist-status'
import { completePhoneNumberAuthRouter } from './complete-phone-number-auth'
import { createChannelRouter } from './create-channel'
import { followRouter } from './follow'
import { getActionableNotificationsRouter } from './get-actionable-notifications'
import { getAllTopicsRouter } from './get-all-topics'
import { getChannelsRouter } from './get-channels'
import { getClubRouter } from './get-club'
import { getClubsForTopicRouter } from './get-clubs-for-topic'
import { getCreateChannelTargetsRouter } from './get-create-channel-targets'
import { getEventsRouter } from './get-events'
import { getFollowingRouter } from './get-following'
import { getNotificationsRouter } from './get-notifications'
import { getOnlineFriendsRouter } from './get-online-friends'
import { getProfileRouter } from './get-profile'
import { getReleaseNotesRouter } from './get-release-notes'
import { getSettingsRouter } from './get-settings'
import { getSuggestedClubInvitesRouter } from './get-suggested-club-invites'
import { getSuggestedFollowsAllRouter } from './get-suggested-follows-all'
import { getSuggestedFollowsFriendsOnlyRouter } from './get-suggested-follows-friends-only'
import { getSuggestedFollowsSimilarRouter } from './get-suggested-follows-similar'
import { getSuggestedInvitesRouter } from './get-suggested-invites'
import { getSuggestedSpeakersRouter } from './get-suggested-speakers'
import { getTopicRouter } from './get-topic'
import { getUsersForTopicRouter } from './get-users-for-topic'
import { getWelcomeChannelRouter } from './get-welcome-channel'
import { inviteFromWaitlistRouter } from './invite-from-waitlist'
import { inviteToAppRouter } from './invite-to-app'
import { joinChannelRouter } from './join-channel'
import { leaveChannelRouter } from './leave-channel'
import { meRouter } from './me'
import { recordActionTrailsRouter } from './record-action-trails'
import { refreshTokenRouter } from './refresh-token'
import { resendPhoneNumberAuthRouter } from './resend-phone-number-auth'
import { searchClubsRouter } from './search-clubs'
import { searchUsersRouter } from './search-users'
import { startPhoneNumberAuthRouter } from './start-phone-number-auth'
import { updateNotificationsRouter } from './update-notifications'
import { updateUsernameRouter } from './update-username'

const t = initTRPC.create()

export const appRouter = t.router({
  callPhoneNumberAuth: callPhoneNumberAuthRouter,
  checkForUpdate: checkForUpdateRouter,
  checkWaitlistStatus: checkWaitlistStatusRouter,
  completePhoneNumberAuth: completePhoneNumberAuthRouter,
  createChannel: createChannelRouter,
  follow: followRouter,
  getActionableNotifications: getActionableNotificationsRouter,
  getAllTopics: getAllTopicsRouter,
  getChannels: getChannelsRouter,
  getClub: getClubRouter,
  getClubsForTopic: getClubsForTopicRouter,
  getCreateChannelTargets: getCreateChannelTargetsRouter,
  getEvents: getEventsRouter,
  getFollowing: getFollowingRouter,
  getNotifications: getNotificationsRouter,
  getOnlineFriends: getOnlineFriendsRouter,
  getProfile: getProfileRouter,
  getReleaseNotes: getReleaseNotesRouter,
  getSettings: getSettingsRouter,
  getSuggestedClubInvites: getSuggestedClubInvitesRouter,
  getSuggestedFollowsAll: getSuggestedFollowsAllRouter,
  getSuggestedFollowsFriendsOnly: getSuggestedFollowsFriendsOnlyRouter,
  getSuggestedFollowsSimilar: getSuggestedFollowsSimilarRouter,
  getSuggestedInvites: getSuggestedInvitesRouter,
  getSuggestedSpeakers: getSuggestedSpeakersRouter,
  getTopic: getTopicRouter,
  getUsersForTopic: getUsersForTopicRouter,
  getWelcomeChannel: getWelcomeChannelRouter,
  inviteFromWaitlist: inviteFromWaitlistRouter,
  inviteToApp: inviteToAppRouter,
  joinChannel: joinChannelRouter,
  leaveChannel: leaveChannelRouter,
  me: meRouter,
  recordActionTrails: recordActionTrailsRouter,
  refreshToken: refreshTokenRouter,
  resendPhoneNumberAuth: resendPhoneNumberAuthRouter,
  searchClubs: searchClubsRouter,
  searchUsers: searchUsersRouter,
  startPhoneNumberAuth: startPhoneNumberAuthRouter,
  updateNotifications: updateNotificationsRouter,
  updateUsername: updateUsernameRouter,
})
