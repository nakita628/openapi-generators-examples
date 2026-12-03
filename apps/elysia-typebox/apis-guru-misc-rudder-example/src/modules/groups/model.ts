import { t, type UnwrapSchema } from 'elysia'
import { GroupSchema, GroupCategorySchema } from '../../components/schemas'

export const GroupsModel = {
  listGroupsResponse200: t.Object({
    action: t.Literal('listGroups', { description: 'The id of the action' }),
    data: t.Object({ groups: t.Array(GroupSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  createGroupResponse200: t.Object({
    action: t.Literal('createGroup', { description: 'The id of the action' }),
    data: t.Object({ groups: t.Array(GroupSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  CreateGroupCategoryResponse200: t.Object({
    action: t.Literal('CreateGroupCategory', { description: 'The id of the action' }),
    data: t.Object({ groupCategories: t.Array(GroupCategorySchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  GetGroupCategoryDetailsParams: t.Object({
    groupCategoryId: t.String({
      format: 'uuid',
      example: 'e0a311fa-f7b2-4f9e-89a9-db517b9c6b90',
      description: 'Group category id',
    }),
  }),
  GetGroupCategoryDetailsResponse200: t.Object({
    action: t.Literal('GetGroupCategoryDetails', { description: 'The id of the action' }),
    data: t.Object({ groupCategories: t.Array(GroupCategorySchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  UpdateGroupCategoryParams: t.Object({
    groupCategoryId: t.String({
      format: 'uuid',
      example: 'e0a311fa-f7b2-4f9e-89a9-db517b9c6b90',
      description: 'Group category id',
    }),
  }),
  UpdateGroupCategoryResponse200: t.Object({
    action: t.Literal('UpdateGroupCategory', { description: 'The id of the action' }),
    data: t.Object({ groupCategories: t.Array(GroupCategorySchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  DeleteGroupCategoryParams: t.Object({
    groupCategoryId: t.String({
      format: 'uuid',
      example: 'e0a311fa-f7b2-4f9e-89a9-db517b9c6b90',
      description: 'Group category id',
    }),
  }),
  DeleteGroupCategoryResponse200: t.Object({
    action: t.Literal('DeleteGroupCategory', { description: 'The id of the action' }),
    data: t.Object({ groupCategories: t.Array(GroupCategorySchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  GetGroupTreeResponse200: t.Object({
    action: t.Literal('GetGroupTree', { description: 'The id of the action' }),
    data: t.Object(
      { groupCategories: t.Object({}, { example: null, description: 'Group tree' }) },
      {
        example: {
          categories: [
            {
              categories: [],
              description: 'That category holds all the system and special target',
              groups: [
                {
                  description: 'All nodes known by Rudder directly connected to the root server',
                  displayName: 'All nodes managed by root policy server',
                  dynamic: true,
                  enabled: true,
                  id: 'hasPolicyServer-root',
                  nodeIds: [
                    'dd404bda-2785-4959-abaa-8f37a0bbd85e',
                    'f6223b0e-e2aa-4d1f-b6d1-74de8ea8e513',
                    'root',
                  ],
                  query: {
                    composition: 'And',
                    select: 'nodeAndPolicyServer',
                    where: [
                      {
                        attribute: 'policyServerId',
                        comparator: 'eq',
                        objectType: 'node',
                        value: 'root',
                      },
                    ],
                  },
                },
              ],
              id: 'SystemGroups',
              name: 'System groups',
              parent: 'GroupRoot',
            },
            {
              categories: [],
              description: '',
              groups: [
                {
                  description: '',
                  displayName: 'Linux nodes',
                  dynamic: false,
                  enabled: true,
                  id: '79d83ff9-24d8-4be6-b1f7-cbb1c173f7a5',
                  nodeIds: [],
                  query: {
                    composition: 'And',
                    select: 'node',
                    where: [
                      { attribute: 'OS', comparator: 'eq', objectType: 'node', value: 'Linux' },
                    ],
                  },
                },
              ],
              id: '38dd2107-a73b-45fb-916d-e110312abb87',
              name: 'production groups',
              parent: 'GroupRoot',
            },
          ],
          description:
            'This is the root category for the groups (both dynamic and static) and group categories',
          groups: [
            {
              description: '',
              displayName: 'Test Clients',
              dynamic: true,
              enabled: true,
              id: 'af208515-c2f2-4577-bbf4-9fffebbe6629',
              nodeIds: [],
              query: {
                composition: 'Or',
                select: 'node',
                where: [
                  {
                    attribute: 'nodeHostname',
                    comparator: 'regex',
                    objectType: 'node',
                    value: 'servername.*company.net',
                  },
                  {
                    attribute: 'nodeHostname',
                    comparator: 'regex',
                    objectType: 'node',
                    value: 'lt serverbla.*company.net',
                  },
                ],
              },
            },
            {
              description: '',
              displayName: 'Test Clients',
              dynamic: true,
              enabled: true,
              id: 'd7634b2d-7189-422b-9971-24c29b75da46',
              nodeIds: [],
              query: {
                composition: 'Or',
                select: 'node',
                where: [
                  {
                    attribute: 'nodeHostname',
                    comparator: 'regex',
                    objectType: 'node',
                    value: 'servername.*company.net',
                  },
                  {
                    attribute: 'nodeHostname',
                    comparator: 'regex',
                    objectType: 'node',
                    value: 'lt serverbla.*company.net',
                  },
                ],
              },
            },
          ],
          id: 'GroupRoot',
          name: 'Root of the group and group categories',
          parent: 'GroupRoot',
        },
      },
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  groupDetailsParams: t.Object({
    groupId: t.String({ format: 'uuid', example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  groupDetailsResponse200: t.Object({
    action: t.Literal('groupDetails', { description: 'The id of the action' }),
    data: t.Object({ groups: t.Array(GroupSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  updateGroupParams: t.Object({
    groupId: t.String({ format: 'uuid', example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  updateGroupResponse200: t.Object({
    action: t.Literal('updateGroup', { description: 'The id of the action' }),
    data: t.Object({ groups: t.Array(GroupSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  deleteGroupParams: t.Object({
    groupId: t.String({ format: 'uuid', example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  deleteGroupResponse200: t.Object({
    action: t.Literal('deleteGroup', { description: 'The id of the action' }),
    data: t.Object({ groups: t.Array(GroupSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  reloadGroupParams: t.Object({
    groupId: t.String({ format: 'uuid', example: '9a1773c9-0889-40b6-be89-f6504443ac1b' }),
  }),
  reloadGroupResponse200: t.Object({
    action: t.Literal('reloadGroup', { description: 'The id of the action' }),
    data: t.Object({ groups: t.Array(GroupSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
