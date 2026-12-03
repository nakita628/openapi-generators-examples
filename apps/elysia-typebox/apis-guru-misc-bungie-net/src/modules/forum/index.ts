import { Elysia, t } from 'elysia'
import { ForumModel } from './model'

export const forum = new Elysia()
  .get(
    '/Forum/GetCoreTopicsPaged/:page/:sort/:quickDate/:categoryFilter',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ForumModel.ForumGetCoreTopicsPagedParams,
      query: ForumModel.ForumGetCoreTopicsPagedQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Forum'],
        description: 'Gets a listing of all topics marked as part of the core group.',
        operationId: 'Forum.GetCoreTopicsPaged',
      },
    },
  )
  .get('/Forum/GetForumTagSuggestions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ForumModel.ForumGetForumTagSuggestionsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Forum'],
      description:
        'Gets tag suggestions based on partial text entry, matching them with other tags previously used in the forums.',
      operationId: 'Forum.GetForumTagSuggestions',
    },
  })
  .get('/Forum/GetPostAndParent/:childPostId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ForumModel.ForumGetPostAndParentParams,
    query: ForumModel.ForumGetPostAndParentQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Forum'],
      description: 'Returns the post specified and its immediate parent.',
      operationId: 'Forum.GetPostAndParent',
    },
  })
  .get('/Forum/GetPostAndParentAwaitingApproval/:childPostId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ForumModel.ForumGetPostAndParentAwaitingApprovalParams,
    query: ForumModel.ForumGetPostAndParentAwaitingApprovalQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Forum'],
      description:
        'Returns the post specified and its immediate parent of posts that are awaiting approval.',
      operationId: 'Forum.GetPostAndParentAwaitingApproval',
    },
  })
  .get(
    '/Forum/GetPostsThreadedPaged/:parentPostId/:page/:pageSize/:replySize/:getParentPost/:rootThreadMode/:sortMode',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ForumModel.ForumGetPostsThreadedPagedParams,
      query: ForumModel.ForumGetPostsThreadedPagedQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Forum'],
        description:
          'Returns a thread of posts at the given parent, optionally returning replies to those posts as well as the original parent.',
        operationId: 'Forum.GetPostsThreadedPaged',
      },
    },
  )
  .get(
    '/Forum/GetPostsThreadedPagedFromChild/:childPostId/:page/:pageSize/:replySize/:rootThreadMode/:sortMode',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ForumModel.ForumGetPostsThreadedPagedFromChildParams,
      query: ForumModel.ForumGetPostsThreadedPagedFromChildQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Forum'],
        description:
          'Returns a thread of posts starting at the topicId of the input childPostId, optionally returning replies to those posts as well as the original parent.',
        operationId: 'Forum.GetPostsThreadedPagedFromChild',
      },
    },
  )
  .get('/Forum/GetTopicForContent/:contentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ForumModel.ForumGetTopicForContentParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Forum'],
      description: "Gets the post Id for the given content item's comments, if it exists.",
      operationId: 'Forum.GetTopicForContent',
    },
  })
  .get(
    '/Forum/GetTopicsPaged/:page/:pageSize/:group/:sort/:quickDate/:categoryFilter',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ForumModel.ForumGetTopicsPagedParams,
      query: ForumModel.ForumGetTopicsPagedQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Forum'],
        description: 'Get topics from any forum.',
        operationId: 'Forum.GetTopicsPaged',
      },
    },
  )
  .get('/Forum/Poll/:topicId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ForumModel.ForumGetPollParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Forum'],
      description: 'Gets the specified forum poll.',
      operationId: 'Forum.GetPoll',
    },
  })
  .post('/Forum/Recruit/Summaries', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Forum'],
      description:
        'Allows the caller to get a list of to 25 recruitment thread summary information objects.',
      operationId: 'Forum.GetRecruitmentThreadSummaries',
    },
  })
