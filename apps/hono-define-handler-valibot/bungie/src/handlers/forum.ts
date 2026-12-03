import { Hono } from 'hono'
import {
  getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndexHandler,
  getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndexHandler,
  getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndexHandler,
  getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndexHandler,
  getForumGetPostAndParentChildPostIdIndexHandler,
  getForumGetPostAndParentAwaitingApprovalChildPostIdIndexHandler,
  getForumGetTopicForContentContentIdIndexHandler,
  getForumGetForumTagSuggestionsIndexHandler,
  getForumPollTopicIdIndexHandler,
  postForumRecruitSummariesIndexHandler,
} from '../routes'

export const forumHandler = new Hono()
  .get(
    '/Forum/GetTopicsPaged/:page/:pageSize/:group/:sort/:quickDate/:categoryFilter/',
    getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilterIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Forum/GetCoreTopicsPaged/:page/:sort/:quickDate/:categoryFilter/',
    getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilterIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Forum/GetPostsThreadedPaged/:parentPostId/:page/:pageSize/:replySize/:getParentPost/:rootThreadMode/:sortMode/',
    getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortModeIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Forum/GetPostsThreadedPagedFromChild/:childPostId/:page/:pageSize/:replySize/:rootThreadMode/:sortMode/',
    getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortModeIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Forum/GetPostAndParent/:childPostId/',
    getForumGetPostAndParentChildPostIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Forum/GetPostAndParentAwaitingApproval/:childPostId/',
    getForumGetPostAndParentAwaitingApprovalChildPostIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Forum/GetTopicForContent/:contentId/',
    getForumGetTopicForContentContentIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Forum/GetForumTagSuggestions/',
    getForumGetForumTagSuggestionsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Forum/Poll/:topicId/',
    getForumPollTopicIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Forum/Recruit/Summaries/',
    postForumRecruitSummariesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
