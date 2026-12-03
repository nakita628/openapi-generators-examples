import { Hono } from 'hono'
import {
  get2ComplianceJobsHandler,
  post2ComplianceJobsHandler,
  get2ComplianceJobsIdHandler,
  post2DmConversationsHandler,
  get2DmConversationsWithParticipantIdDmEventsHandler,
  post2DmConversationsWithParticipantIdMessagesHandler,
  post2DmConversationsDmConversationIdMessagesHandler,
  get2DmConversationsIdDmEventsHandler,
  get2DmEventsHandler,
  post2ListsHandler,
  get2ListsIdHandler,
  put2ListsIdHandler,
  delete2ListsIdHandler,
  get2ListsIdFollowersHandler,
  get2ListsIdMembersHandler,
  post2ListsIdMembersHandler,
  delete2ListsIdMembersUserIdHandler,
  get2ListsIdTweetsHandler,
  get2OpenapiJsonHandler,
  get2SpacesHandler,
  get2SpacesByCreatorIdsHandler,
  get2SpacesSearchHandler,
  get2SpacesIdHandler,
  get2SpacesIdBuyersHandler,
  get2SpacesIdTweetsHandler,
  get2TweetsHandler,
  post2TweetsHandler,
  get2TweetsComplianceStreamHandler,
  get2TweetsCountsAllHandler,
  get2TweetsCountsRecentHandler,
  get2TweetsFirehoseStreamHandler,
  get2TweetsLabelStreamHandler,
  get2TweetsSampleStreamHandler,
  get2TweetsSample10StreamHandler,
  get2TweetsSearchAllHandler,
  get2TweetsSearchRecentHandler,
  get2TweetsSearchStreamHandler,
  get2TweetsSearchStreamRulesHandler,
  post2TweetsSearchStreamRulesHandler,
  get2TweetsIdHandler,
  delete2TweetsIdHandler,
  get2TweetsIdLikingUsersHandler,
  get2TweetsIdQuoteTweetsHandler,
  get2TweetsIdRetweetedByHandler,
  put2TweetsTweetIdHiddenHandler,
  get2UsersHandler,
  get2UsersByHandler,
  get2UsersByUsernameUsernameHandler,
  get2UsersComplianceStreamHandler,
  get2UsersMeHandler,
  get2UsersIdHandler,
  get2UsersIdBlockingHandler,
  post2UsersIdBlockingHandler,
  get2UsersIdBookmarksHandler,
  post2UsersIdBookmarksHandler,
  delete2UsersIdBookmarksTweetIdHandler,
  get2UsersIdFollowedListsHandler,
  post2UsersIdFollowedListsHandler,
  delete2UsersIdFollowedListsListIdHandler,
  get2UsersIdFollowersHandler,
  get2UsersIdFollowingHandler,
  post2UsersIdFollowingHandler,
  get2UsersIdLikedTweetsHandler,
  post2UsersIdLikesHandler,
  delete2UsersIdLikesTweetIdHandler,
  get2UsersIdListMembershipsHandler,
  get2UsersIdMentionsHandler,
  get2UsersIdMutingHandler,
  post2UsersIdMutingHandler,
  get2UsersIdOwnedListsHandler,
  get2UsersIdPinnedListsHandler,
  post2UsersIdPinnedListsHandler,
  delete2UsersIdPinnedListsListIdHandler,
  post2UsersIdRetweetsHandler,
  delete2UsersIdRetweetsSourceTweetIdHandler,
  get2UsersIdTimelinesReverseChronologicalHandler,
  get2UsersIdTweetsHandler,
  delete2UsersSourceUserIdBlockingTargetUserIdHandler,
  delete2UsersSourceUserIdFollowingTargetUserIdHandler,
  delete2UsersSourceUserIdMutingTargetUserIdHandler,
} from '../routes'

export const _2Handler = new Hono()
  .get(
    '/2/compliance/jobs',
    get2ComplianceJobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/compliance/jobs',
    post2ComplianceJobsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/compliance/jobs/:id',
    get2ComplianceJobsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/dm_conversations',
    post2DmConversationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/dm_conversations/with/:participant_id/dm_events',
    get2DmConversationsWithParticipantIdDmEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/dm_conversations/with/:participant_id/messages',
    post2DmConversationsWithParticipantIdMessagesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/dm_conversations/:dm_conversation_id/messages',
    post2DmConversationsDmConversationIdMessagesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/dm_conversations/:id/dm_events',
    get2DmConversationsIdDmEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/dm_events',
    get2DmEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/lists',
    post2ListsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/lists/:id',
    get2ListsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/lists/:id',
    put2ListsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/lists/:id',
    delete2ListsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/lists/:id/followers',
    get2ListsIdFollowersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/lists/:id/members',
    get2ListsIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/lists/:id/members',
    post2ListsIdMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/lists/:id/members/:user_id',
    delete2ListsIdMembersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/lists/:id/tweets',
    get2ListsIdTweetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/openapi.json',
    get2OpenapiJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/spaces',
    get2SpacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/spaces/by/creator_ids',
    get2SpacesByCreatorIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/spaces/search',
    get2SpacesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/spaces/:id',
    get2SpacesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/spaces/:id/buyers',
    get2SpacesIdBuyersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/spaces/:id/tweets',
    get2SpacesIdTweetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets',
    get2TweetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/tweets',
    post2TweetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/compliance/stream',
    get2TweetsComplianceStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/counts/all',
    get2TweetsCountsAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/counts/recent',
    get2TweetsCountsRecentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/firehose/stream',
    get2TweetsFirehoseStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/label/stream',
    get2TweetsLabelStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/sample/stream',
    get2TweetsSampleStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/sample10/stream',
    get2TweetsSample10StreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/search/all',
    get2TweetsSearchAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/search/recent',
    get2TweetsSearchRecentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/search/stream',
    get2TweetsSearchStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/search/stream/rules',
    get2TweetsSearchStreamRulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/tweets/search/stream/rules',
    post2TweetsSearchStreamRulesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/:id',
    get2TweetsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/tweets/:id',
    delete2TweetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/:id/liking_users',
    get2TweetsIdLikingUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/:id/quote_tweets',
    get2TweetsIdQuoteTweetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/:id/retweeted_by',
    get2TweetsIdRetweetedByHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/tweets/:tweet_id/hidden',
    put2TweetsTweetIdHiddenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users',
    get2UsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/by',
    get2UsersByHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/by/username/:username',
    get2UsersByUsernameUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/compliance/stream',
    get2UsersComplianceStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/me',
    get2UsersMeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id',
    get2UsersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/blocking',
    get2UsersIdBlockingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/blocking',
    post2UsersIdBlockingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/bookmarks',
    get2UsersIdBookmarksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/bookmarks',
    post2UsersIdBookmarksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/users/:id/bookmarks/:tweet_id',
    delete2UsersIdBookmarksTweetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/followed_lists',
    get2UsersIdFollowedListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/followed_lists',
    post2UsersIdFollowedListsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/users/:id/followed_lists/:list_id',
    delete2UsersIdFollowedListsListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/followers',
    get2UsersIdFollowersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/following',
    get2UsersIdFollowingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/following',
    post2UsersIdFollowingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/liked_tweets',
    get2UsersIdLikedTweetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/likes',
    post2UsersIdLikesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/users/:id/likes/:tweet_id',
    delete2UsersIdLikesTweetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/list_memberships',
    get2UsersIdListMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/mentions',
    get2UsersIdMentionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/muting',
    get2UsersIdMutingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/muting',
    post2UsersIdMutingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/owned_lists',
    get2UsersIdOwnedListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/pinned_lists',
    get2UsersIdPinnedListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/pinned_lists',
    post2UsersIdPinnedListsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/users/:id/pinned_lists/:list_id',
    delete2UsersIdPinnedListsListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/retweets',
    post2UsersIdRetweetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/users/:id/retweets/:source_tweet_id',
    delete2UsersIdRetweetsSourceTweetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/timelines/reverse_chronological',
    get2UsersIdTimelinesReverseChronologicalHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/tweets',
    get2UsersIdTweetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/users/:source_user_id/blocking/:target_user_id',
    delete2UsersSourceUserIdBlockingTargetUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/users/:source_user_id/following/:target_user_id',
    delete2UsersSourceUserIdFollowingTargetUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/users/:source_user_id/muting/:target_user_id',
    delete2UsersSourceUserIdMutingTargetUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
