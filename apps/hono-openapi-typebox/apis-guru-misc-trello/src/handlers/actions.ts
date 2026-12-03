import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ActionsSchema, ActionsTextSchema } from '../components'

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
    validator('param', toStandardSchemaV1(Type.Object({ idAction: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          display: Type.Optional(Type.String()),
          entities: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String({ default: 'all' })),
          member: Type.Optional(Type.String()),
          member_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          memberCreator: Type.Optional(Type.String()),
          memberCreator_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          key: Type.String(),
          token: Type.String(),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ idAction: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ActionsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idAction: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ idAction: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ idAction: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ idAction: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ idAction: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ idAction: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ idAction: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ idAction: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ idAction: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ idAction: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ idAction: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ idAction: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ idAction: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ idAction: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ idAction: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ idAction: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ActionsTextSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ idAction: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
