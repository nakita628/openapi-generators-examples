import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GroupSchema,
  GroupCategorySchema,
  GroupCategoryUpdateSchema,
  GroupNewSchema,
  GroupUpdateSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('listGroups', { description: 'The id of the action' }),
                    data: Type.Object({ groups: Type.Array(GroupSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('createGroup', { description: 'The id of the action' }),
                    data: Type.Object({ groups: Type.Array(GroupSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Group information',
        },
      },
      summary: 'Create a group',
      tags: ['Groups'],
    }),
    validator('json', toStandardSchemaV1(GroupNewSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('CreateGroupCategory', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ groupCategories: Type.Array(GroupCategorySchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Groups category information',
        },
      },
      summary: 'Create a group category',
      tags: ['Groups'],
    }),
    validator('json', toStandardSchemaV1(GroupCategorySchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('GetGroupCategoryDetails', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ groupCategories: Type.Array(GroupCategorySchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          groupCategoryId: Type.String({
            format: 'uuid',
            description: 'Group category id',
            examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('UpdateGroupCategory', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ groupCategories: Type.Array(GroupCategorySchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          groupCategoryId: Type.String({
            format: 'uuid',
            description: 'Group category id',
            examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GroupCategoryUpdateSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('DeleteGroupCategory', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ groupCategories: Type.Array(GroupCategorySchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          groupCategoryId: Type.String({
            format: 'uuid',
            description: 'Group category id',
            examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('GetGroupTree', { description: 'The id of the action' }),
                    data: Type.Object(
                      {
                        groupCategories: Type.Object(
                          {},
                          { description: 'Group tree', examples: [null] },
                        ),
                      },
                      {
                        examples: [
                          {
                            categories: [
                              {
                                categories: [],
                                description:
                                  'That category holds all the system and special target',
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
                      },
                    ),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('groupDetails', { description: 'The id of the action' }),
                    data: Type.Object({ groups: Type.Array(GroupSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          groupId: Type.String({
            format: 'uuid',
            examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('updateGroup', { description: 'The id of the action' }),
                    data: Type.Object({ groups: Type.Array(GroupSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          groupId: Type.String({
            format: 'uuid',
            examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GroupUpdateSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('deleteGroup', { description: 'The id of the action' }),
                    data: Type.Object({ groups: Type.Array(GroupSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          groupId: Type.String({
            format: 'uuid',
            examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('reloadGroup', { description: 'The id of the action' }),
                    data: Type.Object({ groups: Type.Array(GroupSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          groupId: Type.String({
            format: 'uuid',
            examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
