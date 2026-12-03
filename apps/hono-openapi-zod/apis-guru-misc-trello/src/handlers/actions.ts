import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { ActionsSchema, ActionsTextSchema } from '../components'

export const actionsHandler = new Hono()
  .get(
    '/actions/:idAction',
    describeRoute({
      operationId: 'getActionsByIdAction',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getActionsByIdAction()',
      tags: ['action'],
    }),
    validator('param', z.object({ idAction: z.string() })),
    validator(
      'query',
      z.object({
        display: z.string().exactOptional(),
        entities: z.string().exactOptional(),
        fields: z.string().default('all').exactOptional(),
        member: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        memberCreator: z.string().exactOptional(),
        memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:idAction',
    describeRoute({
      operationId: 'updateActionsByIdAction',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateActionsByIdAction()',
      tags: ['action'],
    }),
    validator('param', z.object({ idAction: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    validator('json', ActionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actions/:idAction',
    describeRoute({
      operationId: 'deleteActionsByIdAction',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteActionsByIdAction()',
      tags: ['action'],
    }),
    validator('param', z.object({ idAction: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/board',
    describeRoute({
      operationId: 'getActionsBoardByIdAction',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getActionsBoardByIdAction()',
      tags: ['action'],
    }),
    validator('param', z.object({ idAction: z.string() })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/board/:field',
    describeRoute({
      operationId: 'getActionsBoardByIdActionByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getActionsBoardByIdActionByField()',
      tags: ['action'],
    }),
    validator('param', z.object({ idAction: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/card',
    describeRoute({
      operationId: 'getActionsCardByIdAction',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getActionsCardByIdAction()',
      tags: ['action'],
    }),
    validator('param', z.object({ idAction: z.string() })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/card/:field',
    describeRoute({
      operationId: 'getActionsCardByIdActionByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getActionsCardByIdActionByField()',
      tags: ['action'],
    }),
    validator('param', z.object({ idAction: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/display',
    describeRoute({
      operationId: 'getActionsDisplayByIdAction',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getActionsDisplayByIdAction()',
      tags: ['action'],
    }),
    validator('param', z.object({ idAction: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/entities',
    describeRoute({
      operationId: 'getActionsEntitiesByIdAction',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getActionsEntitiesByIdAction()',
      tags: ['action'],
    }),
    validator('param', z.object({ idAction: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/list',
    describeRoute({
      operationId: 'getActionsListByIdAction',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getActionsListByIdAction()',
      tags: ['action'],
    }),
    validator('param', z.object({ idAction: z.string() })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/list/:field',
    describeRoute({
      operationId: 'getActionsListByIdActionByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getActionsListByIdActionByField()',
      tags: ['action'],
    }),
    validator('param', z.object({ idAction: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/member',
    describeRoute({
      operationId: 'getActionsMemberByIdAction',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getActionsMemberByIdAction()',
      tags: ['action'],
    }),
    validator('param', z.object({ idAction: z.string() })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/member/:field',
    describeRoute({
      operationId: 'getActionsMemberByIdActionByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getActionsMemberByIdActionByField()',
      tags: ['action'],
    }),
    validator('param', z.object({ idAction: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/memberCreator',
    describeRoute({
      operationId: 'getActionsMemberCreatorByIdAction',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getActionsMemberCreatorByIdAction()',
      tags: ['action'],
    }),
    validator('param', z.object({ idAction: z.string() })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/memberCreator/:field',
    describeRoute({
      operationId: 'getActionsMemberCreatorByIdActionByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getActionsMemberCreatorByIdActionByField()',
      tags: ['action'],
    }),
    validator('param', z.object({ idAction: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/organization',
    describeRoute({
      operationId: 'getActionsOrganizationByIdAction',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getActionsOrganizationByIdAction()',
      tags: ['action'],
    }),
    validator('param', z.object({ idAction: z.string() })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/organization/:field',
    describeRoute({
      operationId: 'getActionsOrganizationByIdActionByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getActionsOrganizationByIdActionByField()',
      tags: ['action'],
    }),
    validator('param', z.object({ idAction: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:idAction/text',
    describeRoute({
      operationId: 'updateActionsTextByIdAction',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateActionsTextByIdAction()',
      tags: ['action'],
    }),
    validator('param', z.object({ idAction: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    validator('json', ActionsTextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/:field',
    describeRoute({
      operationId: 'getActionsByIdActionByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getActionsByIdActionByField()',
      tags: ['action'],
    }),
    validator('param', z.object({ idAction: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
