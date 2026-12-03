import { Elysia, t } from 'elysia'
import { CommentsModel } from './model'

export const comments = new Elysia()
  .post('/comments', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CommentsModel.PostACommentHeaders,
    body: CommentsModel.PostACommentBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['Comments'],
      summary: 'Post a comment',
      description:
        '#### &#128274; OAuth Required &#128513; Emojis\n\nAdd a new comment to a movie, show, season, episode, or list. Make sure to allow and encourage *spoilers* to be indicated in your app and follow the rules listed above.\n\n#### JSON POST Data\n\n| Key | Type | Default | Value |\n|---|---|---|---|\n| item <span style="color:red;">*</a> | object | | `movie`, `show`, `season`, `episode`, or `list` object. (see examples &#8594;) |\n| `comment` <span style="color:red;">*</a> | string |  | Text for the comment. |\n| `spoiler` | boolean | `false` | Is this a spoiler? |\n| `sharing`  | object | | Control sharing to any connected social networks. (see below &#8595;) |\n\n#### Sharing\n\nThe `sharing` object is optional and will apply the user\'s settings if not sent. If `sharing` is sent, each key will override the user\'s setting for that social network. Send `true` to post or `false` to not post on the indicated social network. You can see which social networks a user has connected with the [**/users/settings**](/reference/users/settings) method.\n\n| Key | Type |\n|---|---|\n| `twitter` | boolean |\n| `tumblr` | boolean |\n| `medium` | boolean |',
      operationId: 'Post a comment',
      security: [{ oauth2: [] }, { oauth2: [] }, { oauth2: [] }, { oauth2: [] }, { oauth2: [] }],
    },
  })
  .get('/comments/recent/:comment_type/:type', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.GetRecentlyCreatedCommentsParams,
    query: CommentsModel.GetRecentlyCreatedCommentsQuery,
    headers: CommentsModel.GetRecentlyCreatedCommentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Comments'],
      summary: 'Get recently created comments',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#128513; Emojis\n\nReturns the most recently written comments across all of Trakt. You can optionally filter by the `comment_type` and media `type` to limit what gets returned. If you want to `include_replies` that will return replies in place alongside top level comments.',
      operationId: 'Get recently created comments',
    },
  })
  .get('/comments/trending/:comment_type/:type', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.GetTrendingCommentsParams,
    query: CommentsModel.GetTrendingCommentsQuery,
    headers: CommentsModel.GetTrendingCommentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Comments'],
      summary: 'Get trending comments',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#128513; Emojis\n\nReturns all comments with the most likes and replies over the last 7 days. You can optionally filter by the `comment_type` and media `type` to limit what gets returned. If you want to `include_replies` that will return replies in place alongside top level comments.',
      operationId: 'Get trending comments',
    },
  })
  .get('/comments/updates/:comment_type/:type', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.GetRecentlyUpdatedCommentsParams,
    query: CommentsModel.GetRecentlyUpdatedCommentsQuery,
    headers: CommentsModel.GetRecentlyUpdatedCommentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Comments'],
      summary: 'Get recently updated comments',
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#128513; Emojis\n\nReturns the most recently updated comments across all of Trakt. You can optionally filter by the `comment_type` and media `type` to limit what gets returned. If you want to `include_replies` that will return replies in place alongside top level comments.',
      operationId: 'Get recently updated comments',
    },
  })
  .get('/comments/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.GetACommentOrReplyParams,
    headers: CommentsModel.GetACommentOrReplyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Comments'],
      summary: 'Get a comment or reply',
      description:
        '####  &#128513; Emojis\n\nReturns a single comment and indicates how many replies it has. Use [**/comments/:id/replies**](/reference/comments/replies/) to get the actual replies.',
      operationId: 'Get a comment or reply',
    },
  })
  .put('/comments/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.UpdateACommentOrReplyParams,
    headers: CommentsModel.UpdateACommentOrReplyHeaders,
    body: CommentsModel.UpdateACommentOrReplyBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Comments'],
      summary: 'Update a comment or reply',
      description:
        '#### &#128274; OAuth Required &#128513; Emojis\n\nUpdate a single comment. The OAuth user must match the author of the comment in order to update it. If not, a `401` HTTP status is returned.\n\n#### JSON POST Data\n\n| Key | Type | Default | Value |\n|---|---|---|---|\n| `comment` | string |  | Text for the comment. |\n| `spoiler` | boolean | `false` | Is this a spoiler? |',
      operationId: 'Update a comment or reply',
      security: [{ oauth2: [] }],
    },
  })
  .delete('/comments/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.DeleteACommentOrReplyParams,
    headers: CommentsModel.DeleteACommentOrReplyHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['Comments'],
      summary: 'Delete a comment or reply',
      description:
        '#### &#128274; OAuth Required\n\nDelete a single comment. The OAuth user must match the author of the comment in order to delete it. If not, a `401` HTTP status code is returned. The comment must also be less than 2 weeks old or have 0 replies. If not, a `409` HTTP status is returned.',
      operationId: 'Delete a comment or reply',
      security: [{ oauth2: [] }],
    },
  })
  .get('/comments/:id/item', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.GetTheAttachedMediaItemParams,
    headers: CommentsModel.GetTheAttachedMediaItemHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Comments'],
      summary: 'Get the attached media item',
      description:
        '#### &#10024; Extended Info\n\nReturns the media item this comment is attached to. The media type can be `movie`, `show`, `season`, `episode`, or `list` and it also returns the standard media object for that media type.',
      operationId: 'Get the attached media item',
    },
  })
  .post('/comments/:id/like', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.LikeACommentParams,
    headers: CommentsModel.LikeACommentHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['Comments'],
      summary: 'Like a comment',
      description:
        '#### &#128274; OAuth Required\n\nVotes help determine popular comments. Only one like is allowed per comment per user.',
      operationId: 'Like a comment',
      security: [{ oauth2: [] }],
    },
  })
  .delete('/comments/:id/like', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.RemoveLikeOnACommentParams,
    headers: CommentsModel.RemoveLikeOnACommentHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['Comments'],
      summary: 'Remove like on a comment',
      description: '#### &#128274; OAuth Required\n\nRemove a like on a comment.',
      operationId: 'Remove like on a comment',
      security: [{ oauth2: [] }],
    },
  })
  .get('/comments/:id/likes', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.GetAllUsersWhoLikedACommentParams,
    headers: CommentsModel.GetAllUsersWhoLikedACommentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Comments'],
      summary: 'Get all users who liked a comment',
      description:
        '#### &#128196; Pagination\n\nReturns all users who liked a comment. If you only need the `replies` count, the main `comment` object already has that, so no need to use this method.',
      operationId: 'Get all users who liked a comment',
    },
  })
  .get('/comments/:id/replies', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.GetRepliesForACommentParams,
    headers: CommentsModel.GetRepliesForACommentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Comments'],
      summary: 'Get replies for a comment',
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all replies for a comment. It is possible these replies could have replies themselves, so in that case you would just call [**/comments/:id/replies**](/reference/comments/replies/) again with the new comment `id`.',
      operationId: 'Get replies for a comment',
    },
  })
  .post('/comments/:id/replies', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.PostAReplyForACommentParams,
    headers: CommentsModel.PostAReplyForACommentHeaders,
    body: CommentsModel.PostAReplyForACommentBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['Comments'],
      summary: 'Post a reply for a comment',
      description:
        '#### &#128274; OAuth Required &#128513; Emojis\n\nAdd a new reply to an existing comment. Make sure to allow and encourage *spoilers* to be indicated in your app and follow the rules listed above.\n\n#### JSON POST Data\n\n| Key | Type | Default | Value |\n|---|---|---|---|\n| `comment` <span style="color:red;">*</a> | string |  | Text for the reply. |\n| `spoiler` | boolean | `false` | Is this a spoiler? |',
      operationId: 'Post a reply for a comment',
      security: [{ oauth2: [] }],
    },
  })
