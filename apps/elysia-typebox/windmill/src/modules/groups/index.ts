import { Elysia, t } from 'elysia'
import {
  ExportedInstanceGroupSchema,
  InstanceGroupSchema,
  InstanceGroupWithWorkspacesSchema,
  WorkspaceInfoSchema,
} from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({
    ExportedInstanceGroup: ExportedInstanceGroupSchema,
    InstanceGroup: InstanceGroupSchema,
    InstanceGroupWithWorkspaces: InstanceGroupWithWorkspacesSchema,
    WorkspaceInfo: WorkspaceInfoSchema,
  })
  .get('/groups/list', () => { throw new Error('Not implemented') }, {
    response: { 200: GroupsModel.listInstanceGroupsResponse200 },
    detail: { tags: ['group'], summary: 'list instance groups', operationId: 'listInstanceGroups' },
  })
  .get('/groups/list_with_workspaces', () => { throw new Error('Not implemented') }, {
    response: { 200: GroupsModel.listInstanceGroupsWithWorkspacesResponse200 },
    detail: {
      tags: ['group'],
      summary: 'list instance groups with workspace information',
      operationId: 'listInstanceGroupsWithWorkspaces',
    },
  })
  .get('/groups/get/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getInstanceGroupParams,
    response: { 200: 'InstanceGroupWithWorkspaces' },
    detail: { tags: ['group'], summary: 'get instance group', operationId: 'getInstanceGroup' },
  })
  .post('/groups/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupsModel.createInstanceGroupBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['group'],
      summary: 'create instance group',
      operationId: 'createInstanceGroup',
    },
  })
  .post('/groups/update/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.updateInstanceGroupParams,
    body: GroupsModel.updateInstanceGroupBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['group'],
      summary: 'update instance group',
      operationId: 'updateInstanceGroup',
    },
  })
  .delete('/groups/delete/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.deleteInstanceGroupParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['group'],
      summary: 'delete instance group',
      operationId: 'deleteInstanceGroup',
    },
  })
  .post('/groups/adduser/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.addUserToInstanceGroupParams,
    body: GroupsModel.addUserToInstanceGroupBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['group'],
      summary: 'add user to instance group',
      operationId: 'addUserToInstanceGroup',
    },
  })
  .post('/groups/removeuser/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.removeUserFromInstanceGroupParams,
    body: GroupsModel.removeUserFromInstanceGroupBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['group'],
      summary: 'remove user from instance group',
      operationId: 'removeUserFromInstanceGroup',
    },
  })
  .get('/groups/export', () => { throw new Error('Not implemented') }, {
    response: { 200: GroupsModel.exportInstanceGroupsResponse200 },
    detail: {
      tags: ['group'],
      summary: 'export instance groups',
      operationId: 'exportInstanceGroups',
    },
  })
  .post('/groups/overwrite', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupsModel.overwriteInstanceGroupsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['group'],
      summary: 'overwrite instance groups',
      operationId: 'overwriteInstanceGroups',
    },
  })
