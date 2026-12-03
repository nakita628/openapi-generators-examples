import { Elysia } from 'elysia'
import { UserModel } from './model'

export const user = new Elysia()
  .get('/user/id_for/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserId_forByUsernameParams,
    response: { 200: UserModel.getUserId_forByUsernameResponse200 },
    detail: {
      tags: ['User'],
      summary: 'Get User ID',
      description:
        "Returns the unique `user_id` for the given `username`.\n\n**Note:** You can find the `username` from the user's/author's profile page URL. \n- **username**.medium.com\n- medium.com/@**username**\n",
      operationId: 'getUserId_forByUsername',
    },
  })
  .get('/user/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUser_idParams,
    response: { 200: UserModel.getUserByUser_idResponse200 },
    detail: {
      tags: ['User'],
      summary: 'Get User Info',
      description:
        "Returns user related information like *Full name, Bio, Followers count, Following count, Twitter username, Profile-image URL, User ID, etc...* \n\nIt takes `user_id` as the path parameter.\n\n**Note:** If you don't know the `user_id`, then you can get it from the endpoint\\\n'/user/id_for/{`username`}'.\n",
      operationId: 'getUserByUser_id',
    },
  })
  .get('/user/:user_id/articles', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUser_idArticlesParams,
    response: { 200: UserModel.getUserByUser_idArticlesResponse200 },
    detail: {
      tags: ['User'],
      summary: "Get User's Articles",
      description: 'Returns the list of articles (`article_ids`) written by the user.\n',
      operationId: 'getUserByUser_idArticles',
    },
  })
  .get('/user/:user_id/followers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUser_idFollowersParams,
    query: UserModel.getUserByUser_idFollowersQuery,
    response: { 200: UserModel.getUserByUser_idFollowersResponse200 },
    detail: {
      tags: ['User'],
      summary: 'Get User Followers',
      description:
        "Returns the list of `user_ids` of the user's followers.\n\n**Note:** The length of this followers' list might be different from what you get in  the \"Get User Info\" Endpoint. It's because, this list doesn't include Medium Users who  left the platform.\nIf you really need the exact followers' count, use this endpoint to get the followers'  list and take its length as the exact followers' count\n",
      operationId: 'getUserByUser_idFollowers',
    },
  })
  .get('/user/:user_id/following', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUser_idFollowingParams,
    query: UserModel.getUserByUser_idFollowingQuery,
    response: { 200: UserModel.getUserByUser_idFollowingResponse200 },
    detail: {
      tags: ['User'],
      summary: 'Get User Following',
      description:
        "Returns the list of `user_ids` of the user's followings.\n\n**Note:** Currently, this list does not contain the `publication_ids` of the publications that the user is following.\n",
      operationId: 'getUserByUser_idFollowing',
    },
  })
  .get('/user/:user_id/interests', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUser_idInterestsParams,
    response: { 200: UserModel.getUserByUser_idInterestsResponse200 },
    detail: {
      tags: ['User'],
      summary: "Get User's Interests",
      description: 'Returns a list of tags that the given user follows.\n',
      operationId: 'getUserByUser_idInterests',
    },
  })
  .get('/user/:user_id/lists', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUser_idListsParams,
    response: { 200: UserModel.getUserByUser_idListsResponse200 },
    detail: {
      tags: ['User'],
      summary: "Get User's Lists",
      description:
        'Returns an array of `list_ids` created by the user.\n\n**Note:** You can check whether the use has created lists or not beforehand. Check the  `has_list` attribute in the "Article Info" endpoint.\n',
      operationId: 'getUserByUser_idLists',
    },
  })
  .get('/user/:user_id/publications', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUser_idPublicationsParams,
    response: { 200: UserModel.getUserByUser_idPublicationsResponse200 },
    detail: {
      tags: ['User'],
      summary: "Get User's Publications",
      description:
        'Returns a list of `publication_ids` where the user is the editor and/or creator.\n',
      operationId: 'getUserByUser_idPublications',
    },
  })
  .get('/user/:user_id/top_articles', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserByUser_idTop_articlesParams,
    response: { 200: UserModel.getUserByUser_idTop_articlesResponse200 },
    detail: {
      tags: ['User'],
      summary: "Get User's Top Articles",
      description:
        "Returns a list of `article_ids` of the top 10 articles on the user's profile, for a given `user_id`.\n",
      operationId: 'getUserByUser_idTop_articles',
    },
  })
