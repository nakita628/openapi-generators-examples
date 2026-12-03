import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GroupSchema,
  GroupCategorySchema,
  GroupCategoryUpdateSchema,
  GroupNewSchema,
  GroupUpdateSchema,
} from '../components'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    describeRoute({
      description: 'List all groups',
      operationId: 'listGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'listGroups'").describe('The id of the action'),
                  data: type({ groups: type(GroupSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Groups information',
        },
      },
      summary: 'List all groups',
      tags: ['Groups'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups',
    describeRoute({
      description: 'Create a new group based in provided parameters',
      operationId: 'createGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'createGroup'").describe('The id of the action'),
                  data: type({ groups: type(GroupSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Group information',
        },
      },
      summary: 'Create a group',
      tags: ['Groups'],
    }),
    validator('json', GroupNewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/categories',
    describeRoute({
      description: 'Create a new group category',
      operationId: 'CreateGroupCategory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'CreateGroupCategory'").describe('The id of the action'),
                  data: type({ groupCategories: type(GroupCategorySchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Groups category information',
        },
      },
      summary: 'Create a group category',
      tags: ['Groups'],
    }),
    validator('json', GroupCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/categories/:groupCategoryId',
    describeRoute({
      description: 'Get detailed information about a group category',
      operationId: 'GetGroupCategoryDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'GetGroupCategoryDetails'").describe('The id of the action'),
                  data: type({ groupCategories: type(GroupCategorySchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Groups category information',
        },
      },
      summary: 'Get group category details',
      tags: ['Groups'],
    }),
    validator(
      'param',
      type({ groupCategoryId: type('string.uuid').describe('Group category id') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/categories/:groupCategoryId',
    describeRoute({
      description: 'Update detailed information about a group category',
      operationId: 'UpdateGroupCategory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'UpdateGroupCategory'").describe('The id of the action'),
                  data: type({ groupCategories: type(GroupCategorySchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Groups category information',
        },
      },
      summary: 'Update group category details',
      tags: ['Groups'],
    }),
    validator(
      'param',
      type({ groupCategoryId: type('string.uuid').describe('Group category id') }),
    ),
    validator('json', GroupCategoryUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/categories/:groupCategoryId',
    describeRoute({
      description:
        'Delete a group category. It must have no child groups and no children categories.',
      operationId: 'DeleteGroupCategory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'DeleteGroupCategory'").describe('The id of the action'),
                  data: type({ groupCategories: type(GroupCategorySchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Groups category information',
        },
      },
      summary: 'Delete group category',
      tags: ['Groups'],
    }),
    validator(
      'param',
      type({ groupCategoryId: type('string.uuid').describe('Group category id') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/tree',
    describeRoute({
      description: 'Get all available groups and their categories in a tree',
      operationId: 'GetGroupTree',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'GetGroupTree'").describe('The id of the action'),
                  data: type({ groupCategories: type({}).describe('Group tree') }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Groups information',
        },
      },
      summary: 'Get groups tree',
      tags: ['Groups'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:groupId',
    describeRoute({
      description: 'Get detailed information about a group',
      operationId: 'groupDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'groupDetails'").describe('The id of the action'),
                  data: type({ groups: type(GroupSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Groups information',
        },
      },
      summary: 'Get group details',
      tags: ['Groups'],
    }),
    validator('param', type({ groupId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:groupId',
    describeRoute({
      description: 'Update detailed information about a group',
      operationId: 'updateGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'updateGroup'").describe('The id of the action'),
                  data: type({ groups: type(GroupSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Groups information',
        },
      },
      summary: 'Update group details',
      tags: ['Groups'],
    }),
    validator('param', type({ groupId: 'string.uuid' })),
    validator('json', GroupUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:groupId',
    describeRoute({
      description: 'Update detailed information about a group',
      operationId: 'deleteGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'deleteGroup'").describe('The id of the action'),
                  data: type({ groups: type(GroupSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Groups information',
        },
      },
      summary: 'Delete a group',
      tags: ['Groups'],
    }),
    validator('param', type({ groupId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:groupId/reload',
    describeRoute({
      description: 'Recompute the content of a group',
      operationId: 'reloadGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'reloadGroup'").describe('The id of the action'),
                  data: type({ groups: type(GroupSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Groups information',
        },
      },
      summary: 'Reload a group',
      tags: ['Groups'],
    }),
    validator('param', type({ groupId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
