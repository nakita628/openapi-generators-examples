import { Elysia } from 'elysia'
import {
  GroupSchema,
  GroupCategorySchema,
  GroupCategoryUpdateSchema,
  GroupNewSchema,
  GroupUpdateSchema,
} from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({
    Group: GroupSchema,
    GroupCategory: GroupCategorySchema,
    GroupCategoryUpdate: GroupCategoryUpdateSchema,
    GroupNew: GroupNewSchema,
    GroupUpdate: GroupUpdateSchema,
  })
  .get('/groups', () => { throw new Error('Not implemented') }, {
    response: { 200: GroupsModel.listGroupsResponse200 },
    detail: {
      tags: ['Groups'],
      summary: 'List all groups',
      description: 'List all groups',
      operationId: 'listGroups',
    },
  })
  .put('/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupNew',
    response: { 200: GroupsModel.createGroupResponse200 },
    detail: {
      tags: ['Groups'],
      summary: 'Create a group',
      description: 'Create a new group based in provided parameters',
      operationId: 'createGroup',
    },
  })
  .put('/groups/categories', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupCategory',
    response: { 200: GroupsModel.CreateGroupCategoryResponse200 },
    detail: {
      tags: ['Groups'],
      summary: 'Create a group category',
      description: 'Create a new group category',
      operationId: 'CreateGroupCategory',
    },
  })
  .get('/groups/categories/:groupCategoryId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.GetGroupCategoryDetailsParams,
    response: { 200: GroupsModel.GetGroupCategoryDetailsResponse200 },
    detail: {
      tags: ['Groups'],
      summary: 'Get group category details',
      description: 'Get detailed information about a group category',
      operationId: 'GetGroupCategoryDetails',
    },
  })
  .post('/groups/categories/:groupCategoryId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.UpdateGroupCategoryParams,
    body: 'GroupCategoryUpdate',
    response: { 200: GroupsModel.UpdateGroupCategoryResponse200 },
    detail: {
      tags: ['Groups'],
      summary: 'Update group category details',
      description: 'Update detailed information about a group category',
      operationId: 'UpdateGroupCategory',
    },
  })
  .delete('/groups/categories/:groupCategoryId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.DeleteGroupCategoryParams,
    response: { 200: GroupsModel.DeleteGroupCategoryResponse200 },
    detail: {
      tags: ['Groups'],
      summary: 'Delete group category',
      description:
        'Delete a group category. It must have no child groups and no children categories.',
      operationId: 'DeleteGroupCategory',
    },
  })
  .get('/groups/tree', () => { throw new Error('Not implemented') }, {
    response: { 200: GroupsModel.GetGroupTreeResponse200 },
    detail: {
      tags: ['Groups'],
      summary: 'Get groups tree',
      description: 'Get all available groups and their categories in a tree',
      operationId: 'GetGroupTree',
    },
  })
  .get('/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.groupDetailsParams,
    response: { 200: GroupsModel.groupDetailsResponse200 },
    detail: {
      tags: ['Groups'],
      summary: 'Get group details',
      description: 'Get detailed information about a group',
      operationId: 'groupDetails',
    },
  })
  .post('/groups/:groupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.updateGroupParams,
    body: 'GroupUpdate',
    response: { 200: GroupsModel.updateGroupResponse200 },
    detail: {
      tags: ['Groups'],
      summary: 'Update group details',
      description: 'Update detailed information about a group',
      operationId: 'updateGroup',
    },
  })
  .delete('/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.deleteGroupParams,
    response: { 200: GroupsModel.deleteGroupResponse200 },
    detail: {
      tags: ['Groups'],
      summary: 'Delete a group',
      description: 'Update detailed information about a group',
      operationId: 'deleteGroup',
    },
  })
  .post('/groups/:groupId/reload', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.reloadGroupParams,
    response: { 200: GroupsModel.reloadGroupResponse200 },
    detail: {
      tags: ['Groups'],
      summary: 'Reload a group',
      description: 'Recompute the content of a group',
      operationId: 'reloadGroup',
    },
  })
