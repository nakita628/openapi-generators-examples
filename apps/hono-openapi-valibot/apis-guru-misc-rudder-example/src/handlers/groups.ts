import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  action: v.pipe(v.literal('listGroups'), v.description('The id of the action')),
                  data: v.object({ groups: v.array(GroupSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(v.literal('createGroup'), v.description('The id of the action')),
                  data: v.object({ groups: v.array(GroupSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('CreateGroupCategory'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ groupCategories: v.array(GroupCategorySchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('GetGroupCategoryDetails'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ groupCategories: v.array(GroupCategorySchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        groupCategoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Group category id'),
          v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
        ),
      }),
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
                v.object({
                  action: v.pipe(
                    v.literal('UpdateGroupCategory'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ groupCategories: v.array(GroupCategorySchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        groupCategoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Group category id'),
          v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
        ),
      }),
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
                v.object({
                  action: v.pipe(
                    v.literal('DeleteGroupCategory'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ groupCategories: v.array(GroupCategorySchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        groupCategoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Group category id'),
          v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
        ),
      }),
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
                v.object({
                  action: v.pipe(v.literal('GetGroupTree'), v.description('The id of the action')),
                  data: v.pipe(
                    v.object({
                      groupCategories: v.pipe(
                        v.object({}),
                        v.description('Group tree'),
                        v.metadata({ examples: [null] }),
                      ),
                    }),
                    v.metadata({
                      examples: [
                        {
                          categories: [
                            {
                              categories: [],
                              description: 'That category holds all the system and special target',
                              groups: [
                                {
                                  description:
                                    'All nodes known by Rudder directly connected to the root server',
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
                                      {
                                        attribute: 'OS',
                                        comparator: 'eq',
                                        objectType: 'node',
                                        value: 'Linux',
                                      },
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
                      ],
                    }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(v.literal('groupDetails'), v.description('The id of the action')),
                  data: v.object({ groups: v.array(GroupSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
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
                v.object({
                  action: v.pipe(v.literal('updateGroup'), v.description('The id of the action')),
                  data: v.object({ groups: v.array(GroupSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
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
                v.object({
                  action: v.pipe(v.literal('deleteGroup'), v.description('The id of the action')),
                  data: v.object({ groups: v.array(GroupSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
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
                v.object({
                  action: v.pipe(v.literal('reloadGroup'), v.description('The id of the action')),
                  data: v.object({ groups: v.array(GroupSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
