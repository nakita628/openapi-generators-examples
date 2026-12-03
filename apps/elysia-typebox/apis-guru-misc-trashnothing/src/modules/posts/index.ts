import { Elysia, t } from 'elysia'
import {
  FeedbackSchema,
  GroupSchema,
  PhotoSchema,
  PostSchema,
  PostSearchResultSchema,
  UserSchema,
} from '../../components/schemas'
import { PostsModel } from './model'

export const posts = new Elysia()
  .model({
    Feedback: FeedbackSchema,
    Group: GroupSchema,
    Photo: PhotoSchema,
    Post: PostSchema,
    PostSearchResult: PostSearchResultSchema,
    User: UserSchema,
  })
  .get('/posts', ({ query }) => { throw new Error('Not implemented') }, {
    query: PostsModel.get_postsQuery,
    response: { 200: PostsModel.get_postsResponse200, 400: t.Void() },
    detail: {
      tags: ['posts'],
      summary: 'List posts',
      description:
        "NOTE: When paging through the posts returned by this endpoint, there will be at most 1,000 posts that can be returned (eg. 50 pages worth of posts with the default per_page value of 20).  In areas where there are more than 1,000 posts, clients can use more specific query parameters to adjust which posts are returned.\nNOTE: Passing the latitude, longitude and radius parameters filters all posts by their location and so these parameters will temporarily override the current users' location preferences. When latitude, longitude and radius are not specified, public posts will be filtered by the current users' location preferences.\n",
      operationId: 'get_posts',
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
    },
  })
  .post('/posts', ({ body }) => { throw new Error('Not implemented') }, {
    body: PostsModel.submit_postBody,
    response: { 200: PostsModel.submit_postResponse200, 400: t.Void() },
    detail: {
      tags: ['posts'],
      summary: 'Submit a post',
      description: 'Submits a new post.\n',
      operationId: 'submit_post',
    },
  })
  .get('/posts/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: PostsModel.get_all_postsQuery,
    response: { 200: PostsModel.get_all_postsResponse200, 400: t.Void() },
    detail: {
      tags: ['posts'],
      summary: 'List all posts',
      description:
        'This endpoint provides an easy way to get a feed of all the publicly published posts on trash nothing. It provides access to all publicly published offer and wanted posts from the last 30 days. The posts are sorted by date (newest first). <br /><br /> There are fewer options for filtering, sorting and searching posts with this endpoint but there is no 1,000 post limit and posts that are crossposted to multiple groups are not merged together in the response.  In most cases, crossposted posts are easy to detect because they have the same user_id, title and content.\n',
      operationId: 'get_all_posts',
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
    },
  })
  .get('/posts/all/changes', ({ query }) => { throw new Error('Not implemented') }, {
    query: PostsModel.get_all_posts_changesQuery,
    response: { 200: PostsModel.get_all_posts_changesResponse200, 400: t.Void() },
    detail: {
      tags: ['posts'],
      summary: 'List all post changes',
      description:
        'This endpoint provides an easy way to get a feed of all the changes that have been made to publicly published posts on trash nothing.  Similar to the /posts/all endpoint, only data from the last 30 days is available and the changes are sorted by date (newest first).  Every change includes the date of the change, the post_id of the post that was changed and the type of change. <br /><br /> The different types of changes that are returned are listed below. <br /><br /> - deleted<br /> - undeleted<br /> - satisfied<br /> - promised<br /> - unpromised<br /> - withdrawn<br /> - edited<br /> <br /> For edited changes, clients can use the retrieve post API endpoint to get the edits that have been made to the post.\n',
      operationId: 'get_all_posts_changes',
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
    },
  })
  .get('/posts/multiple', ({ query }) => { throw new Error('Not implemented') }, {
    query: PostsModel.get_posts_by_idsQuery,
    response: { 200: PostsModel.get_posts_by_idsResponse200 },
    detail: {
      tags: ['posts'],
      summary: 'Retrieve multiple posts',
      operationId: 'get_posts_by_ids',
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
    },
  })
  .get('/posts/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: PostsModel.search_postsQuery,
    response: { 200: PostsModel.search_postsResponse200, 400: t.Void() },
    detail: {
      tags: ['posts'],
      summary: 'Search posts',
      description:
        'Searching posts takes the same arguments as listing posts except for the addition of the search and sort_by parameters.\nNOTE: When paging through the posts returned by this endpoint, there will be at most 1,000 posts that can be returned (eg. 50 pages worth of posts with the default per_page value of 20).  In areas where there are more than 1,000 posts, clients can use more specific query parameters to adjust which posts are returned.\n',
      operationId: 'search_posts',
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
    },
  })
  .get('/posts/:post_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostsModel.get_postParams,
    response: { 200: 'Post', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['posts'],
      summary: 'Retrieve a post',
      operationId: 'get_post',
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
    },
  })
  .put('/posts/:post_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PostsModel.update_postParams,
    body: PostsModel.update_postBody,
    response: {
      200: PostsModel.update_postResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['posts'],
      summary: 'Update a post',
      description:
        'Users can update posts to fix mistakes with their post, add photos, or add more details about the items. Updates should not be used to say that items in a post have been taken or received since the post satisfy endpoint is designed to do that.\n',
      operationId: 'update_post',
    },
  })
  .delete('/posts/:post_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostsModel.delete_postParams,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['posts'],
      summary: 'Delete a post',
      description:
        "Users can delete posts they have made that have been satisfied or withdrawn or that have expired. Deleting posts isn't intended to be a normal part of the posting process since it makes reposting and viewing old posts harder.\n",
      operationId: 'delete_post',
    },
  })
  .put('/posts/:post_id/bookmark', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostsModel.bookmark_postParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: { tags: ['posts'], summary: 'Bookmark a post', operationId: 'bookmark_post' },
  })
  .delete('/posts/:post_id/bookmark', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostsModel.delete_bookmarkParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: { tags: ['posts'], summary: 'Delete a post bookmark', operationId: 'delete_bookmark' },
  })
  .get('/posts/:post_id/display', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostsModel.get_post_and_related_dataParams,
    response: {
      200: PostsModel.get_post_and_related_dataResponse200,
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['posts'],
      summary: 'Retrieve post display data',
      description:
        'Retrieve a post and other data related to the post that is useful for displaying the post such as data about the user who posted the post and the groups the post was posted on.\n',
      operationId: 'get_post_and_related_data',
      security: [{ oauth2_implicit: ['basic'] }, { oauth2_code: ['basic'] }, { api_key: [] }],
    },
  })
  .put('/posts/:post_id/promise', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostsModel.promise_postParams,
    response: { 200: 'Post', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['posts'],
      summary: 'Promise an offer post',
      description:
        'Mark an offer by the current user as promised to someone. This helps people viewing the post know that the items being offered may soon be given away as long as the person who was promised the items picks them up.\n',
      operationId: 'promise_post',
    },
  })
  .post('/posts/:post_id/reply', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PostsModel.reply_to_postParams,
    body: PostsModel.reply_to_postBody,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['posts'],
      summary: 'Reply to a post',
      description: 'Send a reply to a post from the current user to the post author.',
      operationId: 'reply_to_post',
    },
  })
  .post('/posts/:post_id/report', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PostsModel.report_postParams,
    body: PostsModel.report_postBody,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['posts'],
      summary: 'Report a post',
      description: 'Reports a post to be reviewed by the moderators.',
      operationId: 'report_post',
    },
  })
  .put('/posts/:post_id/satisfy', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostsModel.satisfy_postParams,
    response: { 200: 'Post', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['posts'],
      summary: 'Satisfy a post',
      description:
        'Mark an offer or wanted post by the current user as satisfied (eg. an offer has been taken or a wanted has been received).',
      operationId: 'satisfy_post',
    },
  })
  .post('/posts/:post_id/share', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostsModel.share_postParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['posts'],
      summary: 'Share a post',
      description:
        'Forwards a copy of the post to the current user so that they can forward it to friends.',
      operationId: 'share_post',
    },
  })
  .put('/posts/:post_id/unpromise', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostsModel.unpromise_postParams,
    response: { 200: 'Post', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['posts'],
      summary: 'Unpromise an offer post',
      description: 'Mark an offer by the current user as unpromised.',
      operationId: 'unpromise_post',
    },
  })
  .put('/posts/:post_id/withdraw', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostsModel.withdraw_postParams,
    response: { 200: 'Post', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['posts'],
      summary: 'Withdraw a post',
      description: 'Mark an offer or wanted post by the current user as withdrawn.',
      operationId: 'withdraw_post',
    },
  })
