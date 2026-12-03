import { Hono } from 'hono'
import {
  getV3BlogsByurlHandler,
  getV3BlogsBlogIdHandler,
  getV3BlogsBlogIdCommentsHandler,
  getV3BlogsBlogIdPagesHandler,
  postV3BlogsBlogIdPagesHandler,
  getV3BlogsBlogIdPagesPageIdHandler,
  putV3BlogsBlogIdPagesPageIdHandler,
  deleteV3BlogsBlogIdPagesPageIdHandler,
  patchV3BlogsBlogIdPagesPageIdHandler,
  postV3BlogsBlogIdPagesPageIdPublishHandler,
  postV3BlogsBlogIdPagesPageIdRevertHandler,
  getV3BlogsBlogIdPageviewsHandler,
  getV3BlogsBlogIdPostsHandler,
  postV3BlogsBlogIdPostsHandler,
  getV3BlogsBlogIdPostsBypathHandler,
  getV3BlogsBlogIdPostsSearchHandler,
  getV3BlogsBlogIdPostsPostIdHandler,
  putV3BlogsBlogIdPostsPostIdHandler,
  deleteV3BlogsBlogIdPostsPostIdHandler,
  patchV3BlogsBlogIdPostsPostIdHandler,
  getV3BlogsBlogIdPostsPostIdCommentsHandler,
  getV3BlogsBlogIdPostsPostIdCommentsCommentIdHandler,
  deleteV3BlogsBlogIdPostsPostIdCommentsCommentIdHandler,
  postV3BlogsBlogIdPostsPostIdCommentsCommentIdApproveHandler,
  postV3BlogsBlogIdPostsPostIdCommentsCommentIdRemovecontentHandler,
  postV3BlogsBlogIdPostsPostIdCommentsCommentIdSpamHandler,
  postV3BlogsBlogIdPostsPostIdPublishHandler,
  postV3BlogsBlogIdPostsPostIdRevertHandler,
  getV3UsersUserIdHandler,
  getV3UsersUserIdBlogsHandler,
  getV3UsersUserIdBlogsBlogIdHandler,
  getV3UsersUserIdBlogsBlogIdPostsHandler,
  getV3UsersUserIdBlogsBlogIdPostsPostIdHandler,
} from '../routes'

export const v3Handler = new Hono()
  .get(
    '/v3/blogs/byurl',
    getV3BlogsByurlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/blogs/:blogId',
    getV3BlogsBlogIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/blogs/:blogId/comments',
    getV3BlogsBlogIdCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/blogs/:blogId/pages',
    getV3BlogsBlogIdPagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/blogs/:blogId/pages',
    postV3BlogsBlogIdPagesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/blogs/:blogId/pages/:pageId',
    getV3BlogsBlogIdPagesPageIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v3/blogs/:blogId/pages/:pageId',
    putV3BlogsBlogIdPagesPageIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/blogs/:blogId/pages/:pageId',
    deleteV3BlogsBlogIdPagesPageIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v3/blogs/:blogId/pages/:pageId',
    patchV3BlogsBlogIdPagesPageIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/blogs/:blogId/pages/:pageId/publish',
    postV3BlogsBlogIdPagesPageIdPublishHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/blogs/:blogId/pages/:pageId/revert',
    postV3BlogsBlogIdPagesPageIdRevertHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/blogs/:blogId/pageviews',
    getV3BlogsBlogIdPageviewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/blogs/:blogId/posts',
    getV3BlogsBlogIdPostsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/blogs/:blogId/posts',
    postV3BlogsBlogIdPostsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/blogs/:blogId/posts/bypath',
    getV3BlogsBlogIdPostsBypathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/blogs/:blogId/posts/search',
    getV3BlogsBlogIdPostsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/blogs/:blogId/posts/:postId',
    getV3BlogsBlogIdPostsPostIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v3/blogs/:blogId/posts/:postId',
    putV3BlogsBlogIdPostsPostIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/blogs/:blogId/posts/:postId',
    deleteV3BlogsBlogIdPostsPostIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v3/blogs/:blogId/posts/:postId',
    patchV3BlogsBlogIdPostsPostIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/blogs/:blogId/posts/:postId/comments',
    getV3BlogsBlogIdPostsPostIdCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/blogs/:blogId/posts/:postId/comments/:commentId',
    getV3BlogsBlogIdPostsPostIdCommentsCommentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/blogs/:blogId/posts/:postId/comments/:commentId',
    deleteV3BlogsBlogIdPostsPostIdCommentsCommentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/blogs/:blogId/posts/:postId/comments/:commentId/approve',
    postV3BlogsBlogIdPostsPostIdCommentsCommentIdApproveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/blogs/:blogId/posts/:postId/comments/:commentId/removecontent',
    postV3BlogsBlogIdPostsPostIdCommentsCommentIdRemovecontentHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v3/blogs/:blogId/posts/:postId/comments/:commentId/spam',
    postV3BlogsBlogIdPostsPostIdCommentsCommentIdSpamHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/blogs/:blogId/posts/:postId/publish',
    postV3BlogsBlogIdPostsPostIdPublishHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/blogs/:blogId/posts/:postId/revert',
    postV3BlogsBlogIdPostsPostIdRevertHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/users/:userId',
    getV3UsersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/users/:userId/blogs',
    getV3UsersUserIdBlogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/users/:userId/blogs/:blogId',
    getV3UsersUserIdBlogsBlogIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/users/:userId/blogs/:blogId/posts',
    getV3UsersUserIdBlogsBlogIdPostsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/users/:userId/blogs/:blogId/posts/:postId',
    getV3UsersUserIdBlogsBlogIdPostsPostIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
