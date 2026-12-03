import { Elysia, t } from 'elysia'
import {
  BlogSchema,
  BlogListSchema,
  BlogPerUserInfoSchema,
  BlogUserInfoSchema,
  CommentSchema,
  CommentListSchema,
  PageSchema,
  PageListSchema,
  PageviewsSchema,
  PostSchema,
  PostListSchema,
  PostPerUserInfoSchema,
  PostUserInfoSchema,
  PostUserInfosListSchema,
  UserSchema,
} from '../../components/schemas'
import { V3Model } from './model'

export const v3 = new Elysia()
  .model({
    Blog: BlogSchema,
    BlogList: BlogListSchema,
    BlogPerUserInfo: BlogPerUserInfoSchema,
    BlogUserInfo: BlogUserInfoSchema,
    Comment: CommentSchema,
    CommentList: CommentListSchema,
    Page: PageSchema,
    PageList: PageListSchema,
    Pageviews: PageviewsSchema,
    Post: PostSchema,
    PostList: PostListSchema,
    PostPerUserInfo: PostPerUserInfoSchema,
    PostUserInfo: PostUserInfoSchema,
    PostUserInfosList: PostUserInfosListSchema,
    User: UserSchema,
  })
  .get('/v3/blogs/byurl', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.bloggerBlogsGetByUrlQuery,
    response: { 200: 'Blog' },
    detail: {
      tags: ['blogs'],
      description: 'Gets a blog by url.',
      operationId: 'blogger.blogs.getByUrl',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
    },
  })
  .get('/v3/blogs/:blogId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerBlogsGetParams,
    query: V3Model.bloggerBlogsGetQuery,
    response: { 200: 'Blog' },
    detail: {
      tags: ['blogs'],
      description: 'Gets a blog by id.',
      operationId: 'blogger.blogs.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
    },
  })
  .get('/v3/blogs/:blogId/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerCommentsListByBlogParams,
    query: V3Model.bloggerCommentsListByBlogQuery,
    response: { 200: 'CommentList' },
    detail: {
      tags: ['comments'],
      description: 'Lists comments by blog.',
      operationId: 'blogger.comments.listByBlog',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
    },
  })
  .get('/v3/blogs/:blogId/pages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPagesListParams,
    query: V3Model.bloggerPagesListQuery,
    response: { 200: 'PageList' },
    detail: {
      tags: ['pages'],
      description: 'Lists pages.',
      operationId: 'blogger.pages.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
    },
  })
  .post('/v3/blogs/:blogId/pages', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPagesInsertParams,
    query: V3Model.bloggerPagesInsertQuery,
    body: 'Page',
    response: { 200: 'Page' },
    detail: {
      tags: ['pages'],
      description: 'Inserts a page.',
      operationId: 'blogger.pages.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
    },
  })
  .get('/v3/blogs/:blogId/pages/:pageId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPagesGetParams,
    query: V3Model.bloggerPagesGetQuery,
    response: { 200: 'Page' },
    detail: {
      tags: ['pages'],
      description: 'Gets a page by blog id and page id.',
      operationId: 'blogger.pages.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
    },
  })
  .put('/v3/blogs/:blogId/pages/:pageId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPagesUpdateParams,
    query: V3Model.bloggerPagesUpdateQuery,
    body: 'Page',
    response: { 200: 'Page' },
    detail: {
      tags: ['pages'],
      description: 'Updates a page by blog id and page id.',
      operationId: 'blogger.pages.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
    },
  })
  .delete('/v3/blogs/:blogId/pages/:pageId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPagesDeleteParams,
    query: V3Model.bloggerPagesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['pages'],
      description: 'Deletes a page by blog id and page id.',
      operationId: 'blogger.pages.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
    },
  })
  .patch('/v3/blogs/:blogId/pages/:pageId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPagesPatchParams,
    query: V3Model.bloggerPagesPatchQuery,
    body: 'Page',
    response: { 200: 'Page' },
    detail: {
      tags: ['pages'],
      description: 'Patches a page.',
      operationId: 'blogger.pages.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
    },
  })
  .post('/v3/blogs/:blogId/pages/:pageId/publish', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPagesPublishParams,
    query: V3Model.bloggerPagesPublishQuery,
    response: { 200: 'Page' },
    detail: {
      tags: ['pages'],
      description: 'Publishes a page.',
      operationId: 'blogger.pages.publish',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
    },
  })
  .post('/v3/blogs/:blogId/pages/:pageId/revert', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPagesRevertParams,
    query: V3Model.bloggerPagesRevertQuery,
    response: { 200: 'Page' },
    detail: {
      tags: ['pages'],
      description: 'Reverts a published or scheduled page to draft state.',
      operationId: 'blogger.pages.revert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
    },
  })
  .get('/v3/blogs/:blogId/pageviews', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPageViewsGetParams,
    query: V3Model.bloggerPageViewsGetQuery,
    response: { 200: 'Pageviews' },
    detail: {
      tags: ['pageViews'],
      description: 'Gets page views by blog id.',
      operationId: 'blogger.pageViews.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
    },
  })
  .get('/v3/blogs/:blogId/posts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPostsListParams,
    query: V3Model.bloggerPostsListQuery,
    response: { 200: 'PostList' },
    detail: {
      tags: ['posts'],
      description: 'Lists posts.',
      operationId: 'blogger.posts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
    },
  })
  .post('/v3/blogs/:blogId/posts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPostsInsertParams,
    query: V3Model.bloggerPostsInsertQuery,
    body: 'Post',
    response: { 200: 'Post' },
    detail: {
      tags: ['posts'],
      description: 'Inserts a post.',
      operationId: 'blogger.posts.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
    },
  })
  .get('/v3/blogs/:blogId/posts/bypath', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPostsGetByPathParams,
    query: V3Model.bloggerPostsGetByPathQuery,
    response: { 200: 'Post' },
    detail: {
      tags: ['posts'],
      description: 'Gets a post by path.',
      operationId: 'blogger.posts.getByPath',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
    },
  })
  .get('/v3/blogs/:blogId/posts/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPostsSearchParams,
    query: V3Model.bloggerPostsSearchQuery,
    response: { 200: 'PostList' },
    detail: {
      tags: ['posts'],
      description: 'Searches for posts matching given query terms in the specified blog.',
      operationId: 'blogger.posts.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
    },
  })
  .get('/v3/blogs/:blogId/posts/:postId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPostsGetParams,
    query: V3Model.bloggerPostsGetQuery,
    response: { 200: 'Post' },
    detail: {
      tags: ['posts'],
      description: 'Gets a post by blog id and post id',
      operationId: 'blogger.posts.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
    },
  })
  .put('/v3/blogs/:blogId/posts/:postId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPostsUpdateParams,
    query: V3Model.bloggerPostsUpdateQuery,
    body: 'Post',
    response: { 200: 'Post' },
    detail: {
      tags: ['posts'],
      description: 'Updates a post by blog id and post id.',
      operationId: 'blogger.posts.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
    },
  })
  .delete('/v3/blogs/:blogId/posts/:postId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPostsDeleteParams,
    query: V3Model.bloggerPostsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['posts'],
      description: 'Deletes a post by blog id and post id.',
      operationId: 'blogger.posts.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
    },
  })
  .patch('/v3/blogs/:blogId/posts/:postId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPostsPatchParams,
    query: V3Model.bloggerPostsPatchQuery,
    body: 'Post',
    response: { 200: 'Post' },
    detail: {
      tags: ['posts'],
      description: 'Patches a post.',
      operationId: 'blogger.posts.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
    },
  })
  .get('/v3/blogs/:blogId/posts/:postId/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerCommentsListParams,
    query: V3Model.bloggerCommentsListQuery,
    response: { 200: 'CommentList' },
    detail: {
      tags: ['comments'],
      description: 'Lists comments.',
      operationId: 'blogger.comments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
    },
  })
  .get('/v3/blogs/:blogId/posts/:postId/comments/:commentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerCommentsGetParams,
    query: V3Model.bloggerCommentsGetQuery,
    response: { 200: 'Comment' },
    detail: {
      tags: ['comments'],
      description: 'Gets a comment by id.',
      operationId: 'blogger.comments.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
    },
  })
  .delete('/v3/blogs/:blogId/posts/:postId/comments/:commentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerCommentsDeleteParams,
    query: V3Model.bloggerCommentsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['comments'],
      description: 'Deletes a comment by blog id, post id and comment id.',
      operationId: 'blogger.comments.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
    },
  })
  .post('/v3/blogs/:blogId/posts/:postId/comments/:commentId/approve', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerCommentsApproveParams,
    query: V3Model.bloggerCommentsApproveQuery,
    response: { 200: 'Comment' },
    detail: {
      tags: ['comments'],
      description: 'Marks a comment as not spam by blog id, post id and comment id.',
      operationId: 'blogger.comments.approve',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
    },
  })
  .post(
    '/v3/blogs/:blogId/posts/:postId/comments/:commentId/removecontent',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V3Model.bloggerCommentsRemoveContentParams,
      query: V3Model.bloggerCommentsRemoveContentQuery,
      response: { 200: 'Comment' },
      detail: {
        tags: ['comments'],
        description: 'Removes the content of a comment by blog id, post id and comment id.',
        operationId: 'blogger.comments.removeContent',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/blogger'],
            Oauth2c: ['https://www.googleapis.com/auth/blogger'],
          },
        ],
      },
    },
  )
  .post('/v3/blogs/:blogId/posts/:postId/comments/:commentId/spam', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerCommentsMarkAsSpamParams,
    query: V3Model.bloggerCommentsMarkAsSpamQuery,
    response: { 200: 'Comment' },
    detail: {
      tags: ['comments'],
      description: 'Marks a comment as spam by blog id, post id and comment id.',
      operationId: 'blogger.comments.markAsSpam',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
    },
  })
  .post('/v3/blogs/:blogId/posts/:postId/publish', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPostsPublishParams,
    query: V3Model.bloggerPostsPublishQuery,
    response: { 200: 'Post' },
    detail: {
      tags: ['posts'],
      description: 'Publishes a post.',
      operationId: 'blogger.posts.publish',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
    },
  })
  .post('/v3/blogs/:blogId/posts/:postId/revert', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPostsRevertParams,
    query: V3Model.bloggerPostsRevertQuery,
    response: { 200: 'Post' },
    detail: {
      tags: ['posts'],
      description: 'Reverts a published or scheduled post to draft state.',
      operationId: 'blogger.posts.revert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
      ],
    },
  })
  .get('/v3/users/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerUsersGetParams,
    query: V3Model.bloggerUsersGetQuery,
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      description: 'Gets one user by user_id.',
      operationId: 'blogger.users.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
    },
  })
  .get('/v3/users/:userId/blogs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerBlogsListByUserParams,
    query: V3Model.bloggerBlogsListByUserQuery,
    response: { 200: 'BlogList' },
    detail: {
      tags: ['blogs'],
      description: 'Lists blogs by user.',
      operationId: 'blogger.blogs.listByUser',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
    },
  })
  .get('/v3/users/:userId/blogs/:blogId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerBlogUserInfosGetParams,
    query: V3Model.bloggerBlogUserInfosGetQuery,
    response: { 200: 'BlogUserInfo' },
    detail: {
      tags: ['blogUserInfos'],
      description: 'Gets one blog and user info pair by blog id and user id.',
      operationId: 'blogger.blogUserInfos.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
    },
  })
  .get('/v3/users/:userId/blogs/:blogId/posts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPostUserInfosListParams,
    query: V3Model.bloggerPostUserInfosListQuery,
    response: { 200: 'PostUserInfosList' },
    detail: {
      tags: ['postUserInfos'],
      description: 'Lists post and user info pairs.',
      operationId: 'blogger.postUserInfos.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
    },
  })
  .get('/v3/users/:userId/blogs/:blogId/posts/:postId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.bloggerPostUserInfosGetParams,
    query: V3Model.bloggerPostUserInfosGetQuery,
    response: { 200: 'PostUserInfo' },
    detail: {
      tags: ['postUserInfos'],
      description: 'Gets one post and user info pair, by post_id and user_id.',
      operationId: 'blogger.postUserInfos.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/blogger.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/blogger.readonly'],
        },
      ],
    },
  })
