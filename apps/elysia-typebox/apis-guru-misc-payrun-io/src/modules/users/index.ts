import { Elysia } from 'elysia'
import { ErrorModelSchema, LinkSchema, LinkCollectionSchema } from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({ ErrorModel: ErrorModelSchema, Link: LinkSchema, LinkCollection: LinkCollectionSchema })
  .get('/Users', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UsersModel.GetUsersHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['User'],
      summary: 'Gets all user objects',
      description: 'Gets all user objects for application',
      operationId: 'GetUsers',
    },
  })
  .post('/Users', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UsersModel.PostUserHeaders,
    response: {
      200: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['User'],
      summary: 'Post user object',
      description: 'Post the new user object into the application',
      operationId: 'PostUser',
    },
  })
  .get('/Users/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetAllUsersWithTagParams,
    headers: UsersModel.GetAllUsersWithTagHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'User'],
      summary: 'Get links to tagged users',
      description: 'Gets the users with the specified tag',
      operationId: 'GetAllUsersWithTag',
    },
  })
  .get('/Users/Tags', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UsersModel.GetAllUserTagsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'User'],
      summary: 'Get all user tags',
      description: 'Get all tags from all users',
      operationId: 'GetAllUserTags',
    },
  })
