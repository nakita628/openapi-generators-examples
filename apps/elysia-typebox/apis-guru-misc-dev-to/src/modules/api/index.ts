import { Elysia, t } from 'elysia'
import {
  ArticleSchema,
  ArticleFlareTagSchema,
  ArticleIndexSchema,
  CommentSchema,
  FollowedTagSchema,
  OrganizationSchema,
  PageSchema,
  PodcastEpisodeIndexSchema,
  ProfileImageSchema,
  SharedOrganizationSchema,
  SharedPodcastSchema,
  SharedUserSchema,
  TagSchema,
  UserSchema,
  UserInviteParamSchema,
  VideoArticleSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    Article: ArticleSchema,
    ArticleFlareTag: ArticleFlareTagSchema,
    ArticleIndex: ArticleIndexSchema,
    Comment: CommentSchema,
    FollowedTag: FollowedTagSchema,
    Organization: OrganizationSchema,
    Page: PageSchema,
    PodcastEpisodeIndex: PodcastEpisodeIndexSchema,
    ProfileImage: ProfileImageSchema,
    SharedOrganization: SharedOrganizationSchema,
    SharedPodcast: SharedPodcastSchema,
    SharedUser: SharedUserSchema,
    Tag: TagSchema,
    User: UserSchema,
    UserInviteParam: UserInviteParamSchema,
    VideoArticle: VideoArticleSchema,
  })
  .post('/api/admin/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserInviteParam',
    response: { 200: t.Void(), 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Invite a User',
      description:
        'This endpoint allows the client to trigger an invitation to the provided email address.\n\n        It requires a token from a user with `super_admin` privileges.',
      operationId: 'postAdminUsersCreate',
    },
  })
  .get('/api/articles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getArticlesQuery,
    response: { 200: ApiModel.getArticlesResponse200 },
    detail: {
      tags: ['articles'],
      summary: 'Published articles',
      description:
        'This endpoint allows the client to retrieve a list of articles.\n\n"Articles" are all the posts that users create on DEV that typically\nshow up in the feed. They can be a blog post, a discussion question,\na help thread etc. but is referred to as article within the code.\n\nBy default it will return featured, published articles ordered\nby descending popularity.\n\nIt supports pagination, each page will contain `30` articles by default.',
      operationId: 'getArticles',
    },
  })
  .post('/api/articles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Article',
    response: { 201: t.Void(), 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Publish article',
      description:
        'This endpoint allows the client to create a new article.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.',
      operationId: 'createArticle',
    },
  })
  .get('/api/articles/latest', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getLatestArticlesQuery,
    response: { 200: ApiModel.getLatestArticlesResponse200 },
    detail: {
      tags: ['articles'],
      summary: 'Published articles sorted by published date',
      description:
        'This endpoint allows the client to retrieve a list of articles. ordered by descending publish date.\n\nIt supports pagination, each page will contain 30 articles by default.',
      operationId: 'getLatestArticles',
    },
  })
  .get('/api/articles/me', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getUserArticlesQuery,
    response: { 200: ApiModel.getUserArticlesResponse200, 401: t.Void() },
    detail: {
      tags: ['articles', 'users'],
      summary: "User's articles",
      description:
        'This endpoint allows the client to retrieve a list of published articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nPublished articles will be in reverse chronological publication order.\n\nIt will return published articles with pagination. By default a page will contain 30 articles.',
      operationId: 'getUserArticles',
    },
  })
  .get('/api/articles/me/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getUserAllArticlesQuery,
    response: { 200: ApiModel.getUserAllArticlesResponse200, 401: t.Void() },
    detail: {
      tags: ['articles', 'users'],
      summary: "User's all articles",
      description:
        'This endpoint allows the client to retrieve a list of all articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nIt will return both published and unpublished articles with pagination.\n\nUnpublished articles will be at the top of the list in reverse chronological creation order. Published articles will follow in reverse chronological publication order.\n\nBy default a page will contain 30 articles.',
      operationId: 'getUserAllArticles',
    },
  })
  .get('/api/articles/me/published', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getUserPublishedArticlesQuery,
    response: { 200: ApiModel.getUserPublishedArticlesResponse200, 401: t.Void() },
    detail: {
      tags: ['articles', 'users'],
      summary: "User's published articles",
      description:
        'This endpoint allows the client to retrieve a list of published articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nPublished articles will be in reverse chronological publication order.\n\nIt will return published articles with pagination. By default a page will contain 30 articles.',
      operationId: 'getUserPublishedArticles',
    },
  })
  .get('/api/articles/me/unpublished', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getUserUnpublishedArticlesQuery,
    response: { 200: ApiModel.getUserUnpublishedArticlesResponse200, 401: t.Void() },
    detail: {
      tags: ['articles', 'users'],
      summary: "User's unpublished articles",
      description:
        'This endpoint allows the client to retrieve a list of unpublished articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nUnpublished articles will be in reverse chronological creation order.\n\nIt will return unpublished articles with pagination. By default a page will contain 30 articles.',
      operationId: 'getUserUnpublishedArticles',
    },
  })
  .get('/api/articles/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getArticleByIdParams,
    response: { 200: ApiModel.getArticleByIdResponse200, 404: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Published article by id',
      description:
        'This endpoint allows the client to retrieve a single published article given its `id`.',
      operationId: 'getArticleById',
    },
  })
  .put('/api/articles/:username', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateArticleParams,
    body: 'Article',
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Update an article by id',
      description:
        'This endpoint allows the client to update an existing article.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.',
      operationId: 'updateArticle',
    },
  })
  .put('/api/articles/:username/unpublish', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unpublishArticleParams,
    query: ApiModel.unpublishArticleQuery,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Unpublish an article',
      description:
        "This endpoint allows the client to unpublish an article.\n\nThe user associated with the API key must have any 'admin' or 'moderator' role.\n\nThe article will be unpublished and will no longer be visible to the public. It will remain\nin the database and will set back to draft status on the author's posts dashboard. Any\nnotifications associated with the article will be deleted. Any comments on the article\nwill remain.",
      operationId: 'unpublishArticle',
    },
  })
  .get('/api/articles/:username/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getArticleByPathParams,
    response: { 200: ApiModel.getArticleByPathResponse200, 404: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Published article by path',
      description:
        'This endpoint allows the client to retrieve a single published article given its `path`.',
      operationId: 'getArticleByPath',
    },
  })
  .get('/api/comments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getCommentsByArticleIdQuery,
    response: { 200: ApiModel.getCommentsByArticleIdResponse200, 404: t.Void() },
    detail: {
      tags: ['comments'],
      summary: 'Comments',
      description:
        'This endpoint allows the client to retrieve all comments belonging to an article or podcast episode as threaded conversations.\n\nIt will return the all top level comments with their nested comments as threads. See the format specification for further details.',
      operationId: 'getCommentsByArticleId',
    },
  })
  .get('/api/comments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getCommentByIdParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['comments'],
      summary: 'Comment by id',
      description:
        'This endpoint allows the client to retrieve a comment as well as his descendants comments.\n\n  It will return the required comment (the root) with its nested descendants as a thread.\n\n  See the format specification for further details.',
      operationId: 'getCommentById',
    },
  })
  .get('/api/display_ads', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['display ads'],
      summary: 'display ads',
      description: 'This endpoint allows the client to retrieve a list of all display ads.',
      operationId: 'getApiDisplay_ads',
    },
  })
  .post('/api/display_ads', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiDisplay_adsBody,
    response: { 200: t.Void(), 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['display ads'],
      summary: 'display ads',
      description: 'This endpoint allows the client to create a new display ad.',
      operationId: 'postApiDisplay_ads',
    },
  })
  .get('/api/display_ads/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiDisplay_adsByIdParams,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['display ads'],
      summary: 'display ad',
      description: 'This endpoint allows the client to retrieve a single display ad, via its id.',
      operationId: 'getApiDisplay_adsById',
    },
  })
  .put('/api/display_ads/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiDisplay_adsByIdParams,
    body: ApiModel.putApiDisplay_adsByIdBody,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['display ads'],
      summary: 'display ads',
      description:
        'This endpoint allows the client to update the attributes of a single display ad, via its id.',
      operationId: 'putApiDisplay_adsById',
    },
  })
  .put('/api/display_ads/:id/unpublish', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiDisplay_adsByIdUnpublishParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['display ads'],
      summary: 'unpublish',
      description:
        'This endpoint allows the client to remove a display ad from rotation by un-publishing it.',
      operationId: 'putApiDisplay_adsByIdUnpublish',
    },
  })
  .get('/api/followers/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getFollowersQuery,
    response: { 200: ApiModel.getFollowersResponse200, 401: t.Void() },
    detail: {
      tags: ['followers'],
      summary: 'Followers',
      description:
        'This endpoint allows the client to retrieve a list of the followers they have.\n        "Followers" are users that are following other users on the website.\n        It supports pagination, each page will contain 80 followers by default.',
      operationId: 'getFollowers',
    },
  })
  .get('/api/follows/tags', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getFollowedTagsResponse200, 401: t.Void() },
    detail: {
      tags: ['followed_tags', 'tags'],
      summary: 'Followed Tags',
      description: 'This endpoint allows the client to retrieve a list of the tags they follow.',
      operationId: 'getFollowedTags',
    },
  })
  .get('/api/organizations/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrganizationParams,
    response: { 200: ApiModel.getOrganizationResponse200, 404: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'An organization',
      description:
        'This endpoint allows the client to retrieve a single organization by their username',
      operationId: 'getOrganization',
    },
  })
  .get('/api/organizations/:username/articles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgArticlesParams,
    query: ApiModel.getOrgArticlesQuery,
    response: { 200: ApiModel.getOrgArticlesResponse200, 404: t.Void() },
    detail: {
      tags: ['organizations', 'articles'],
      summary: "Organization's Articles",
      description:
        'This endpoint allows the client to retrieve a list of Articles belonging to the organization\n\nIt supports pagination, each page will contain `30` users by default.',
      operationId: 'getOrgArticles',
    },
  })
  .get('/api/organizations/:username/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgUsersParams,
    query: ApiModel.getOrgUsersQuery,
    response: { 200: ApiModel.getOrgUsersResponse200, 404: t.Void() },
    detail: {
      tags: ['organizations', 'users'],
      summary: "Organization's users",
      description:
        'This endpoint allows the client to retrieve a list of users belonging to the organization\n\nIt supports pagination, each page will contain `30` users by default.',
      operationId: 'getOrgUsers',
    },
  })
  .get('/api/pages', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiPagesResponse200 },
    detail: {
      tags: ['pages'],
      summary: 'show details for all pages',
      description: 'This endpoint allows the client to retrieve details for all Page objects.',
      operationId: 'getApiPages',
    },
  })
  .post('/api/pages', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiPagesBody,
    response: { 200: t.Void(), 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['pages'],
      summary: 'pages',
      description: 'This endpoint allows the client to create a new page.',
      operationId: 'postApiPages',
    },
  })
  .get('/api/pages/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiPagesByIdParams,
    response: { 200: 'Page' },
    detail: {
      tags: ['pages'],
      summary: 'show details for a page',
      description:
        'This endpoint allows the client to retrieve details for a single Page object, specified by ID.',
      operationId: 'getApiPagesById',
    },
  })
  .put('/api/pages/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiPagesByIdParams,
    body: 'Page',
    response: { 200: 'Page', 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['pages'],
      summary: 'update details for a page',
      description:
        'This endpoint allows the client to retrieve details for a single Page object, specified by ID.',
      operationId: 'putApiPagesById',
    },
  })
  .delete('/api/pages/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiPagesByIdParams,
    response: { 200: 'Page', 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['pages'],
      summary: 'remove a page',
      description:
        'This endpoint allows the client to delete a single Page object, specified by ID.',
      operationId: 'deleteApiPagesById',
    },
  })
  .get('/api/podcast_episodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getPodcastEpisodesQuery,
    response: { 200: ApiModel.getPodcastEpisodesResponse200, 404: t.Void() },
    detail: {
      tags: ['podcast_episodes'],
      summary: 'Podcast Episodes',
      description:
        'This endpoint allows the client to retrieve a list of podcast episodes.\n        "Podcast episodes" are episodes belonging to podcasts.\n        It will only return active (reachable) podcast episodes that belong to published podcasts available on the platform, ordered by descending publication date.\n        It supports pagination, each page will contain 30 articles by default.',
      operationId: 'getPodcastEpisodes',
    },
  })
  .get('/api/profile_images/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getProfileImageParams,
    response: { 200: ApiModel.getProfileImageResponse200, 404: t.Void() },
    detail: {
      tags: ['profile images'],
      summary: 'A Users or organizations profile image',
      description:
        'This endpoint allows the client to retrieve a user or organization profile image information by its\n        corresponding username.',
      operationId: 'getProfileImage',
    },
  })
  .post('/api/reactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiReactionsQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['reactions'],
      summary: 'create reaction',
      description:
        'This endpoint allows the client to create a reaction to a specified reactable (eg, Article, Comment, or User). For examples:\n        * "Like"ing an Article will create a new "like" Reaction from the user for that Articles\n        * "Like"ing that Article a second time will return the previous "like"',
      operationId: 'postApiReactions',
    },
  })
  .post('/api/reactions/toggle', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiReactionsToggleQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['reactions'],
      summary: 'toggle reaction',
      description:
        'This endpoint allows the client to toggle the user\'s reaction to a specified reactable (eg, Article, Comment, or User). For examples:\n        * "Like"ing an Article will create a new "like" Reaction from the user for that Articles\n        * "Like"ing that Article a second time will remove the "like" from the user',
      operationId: 'postApiReactionsToggle',
    },
  })
  .get('/api/readinglist', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getReadinglistQuery,
    response: { 200: ApiModel.getReadinglistResponse200, 401: t.Void() },
    detail: {
      tags: ['readinglist'],
      summary: 'Readinglist',
      description:
        'This endpoint allows the client to retrieve a list of articles that were saved to a Users readinglist.\n        It supports pagination, each page will contain `30` articles by default',
      operationId: 'getReadinglist',
    },
  })
  .get('/api/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getTagsQuery,
    response: { 200: ApiModel.getTagsResponse200 },
    detail: {
      tags: ['tags'],
      summary: 'Tags',
      description:
        'This endpoint allows the client to retrieve a list of tags that can be used to tag articles.\n\nIt will return tags ordered by popularity.\n\nIt supports pagination, each page will contain 10 tags by default.',
      operationId: 'getTags',
    },
  })
  .get('/api/users/me', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getUserMeResponse200, 401: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'The authenticated user',
      description:
        'This endpoint allows the client to retrieve information about the authenticated user',
      operationId: 'getUserMe',
    },
  })
  .get('/api/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getUserParams,
    response: { 200: ApiModel.getUserResponse200 },
    detail: {
      tags: ['users'],
      summary: 'A User',
      description:
        "This endpoint allows the client to retrieve a single user, either by id\nor by the user's username.\n\nFor complete documentation, see the v0 API docs: https://developers.forem.com/api/v0#tag/users/operation/getUser",
      operationId: 'getUser',
    },
  })
  .put('/api/users/:id/suspend', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.suspendUserParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Suspend a User',
      description:
        "This endpoint allows the client to suspend a user.\n\nThe user associated with the API key must have any 'admin' or 'moderator' role.\n\nThis specified user will be assigned the 'suspended' role. Suspending a user will stop the\nuser from posting new posts and comments. It doesn't delete any of the user's content, just\nprevents them from creating new content while suspended. Users are not notified of their suspension\nin the UI, so if you want them to know about this, you must notify them.",
      operationId: 'suspendUser',
    },
  })
  .put('/api/users/:id/unpublish', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unpublishUserParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['users'],
      summary: "Unpublish a User's Articles and Comments",
      description:
        "This endpoint allows the client to unpublish all of the articles and\ncomments created by a user.\n\nThe user associated with the API key must have any 'admin' or 'moderator' role.\n\nThis specified user's articles and comments will be unpublished and will no longer be\nvisible to the public. They will remain in the database and will set back to draft status\non the specified user's  dashboard. Any notifications associated with the specified user's\narticles and comments will be deleted.\n\nNote this endpoint unpublishes articles and comments asychronously: it will return a 204 NO CONTENT\nstatus code immediately, but the articles and comments will not be unpublished until the\nrequest is completed on the server.",
      operationId: 'unpublishUser',
    },
  })
  .get('/api/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.videosQuery,
    response: { 200: ApiModel.videosResponse200 },
    detail: {
      tags: ['videos', 'articles'],
      summary: 'Articles with a video',
      description:
        'This endpoint allows the client to retrieve a list of articles that are uploaded with a video.\n\nIt will only return published video articles ordered by descending popularity.\n\nIt supports pagination, each page will contain 24 articles by default.',
      operationId: 'videos',
    },
  })
