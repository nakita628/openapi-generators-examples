import { Elysia } from 'elysia'
import {
  BaseAPIResponseSchema,
  FollowerSchema,
  FollowersSchema,
  PaginatedFollowersSchema,
} from '../../components/schemas'
import { FollowersModel } from './model'

export const followers = new Elysia()
  .model({
    BaseAPIResponse: BaseAPIResponseSchema,
    Follower: FollowerSchema,
    Followers: FollowersSchema,
    PaginatedFollowers: PaginatedFollowersSchema,
  })
  .get('/followers', ({ query }) => { throw new Error('Not implemented') }, {
    query: FollowersModel.GetFollowersQuery,
    response: { 200: 'PaginatedFollowers', 400: 'BaseAPIResponse' },
    detail: {
      tags: ['Internal', 'Social'],
      summary: 'Gets the list of followers',
      operationId: 'GetFollowers',
    },
  })
