import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SharingGroupIdSchema,
  SharingGroupBlueprintAddSchema,
  SharingGroupBlueprintEditSchema,
  UUIDSchema,
  SharingGroupBlueprintResponseResponse,
  SharingGroupBlueprintViewOrgsResponseResponse,
  SharingGroupBlueprintIndexResponseResponse,
  SharingGroupBlueprintNotFoundResponseResponse,
  SharingGroupBlueprintDeletedResponseResponse,
  SharingGroupBlueprintDetachedResponseResponse,
  SharingGroupBlueprintExecutedResponseResponse,
  ApiErrorResponseResponse,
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

export const sharingGroupBlueprintsHandler = new Hono()
  .post(
    '/sharing_group_blueprints/add',
    describeRoute({
      summary: 'Add a sharing group blueprint',
      operationId: 'addSharingGroupBlueprint',
      tags: ['Sharing Group Blueprints'],
      responses: {
        '200': SharingGroupBlueprintResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SharingGroupBlueprintAddSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sharing_group_blueprints/delete/:sharingGroupBlueprintId',
    describeRoute({
      summary: 'Delete a sharing group blueprint',
      operationId: 'deleteSharingGroupBlueprint',
      tags: ['Sharing Group Blueprints'],
      responses: {
        '200': SharingGroupBlueprintDeletedResponseResponse,
        '404': SharingGroupBlueprintNotFoundResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ sharingGroupBlueprintId: Type.Union([SharingGroupIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_group_blueprints/detach/:sharingGroupBlueprintId',
    describeRoute({
      summary: 'Detach the sharing group from a sharing group blueprint',
      operationId: 'detachSharingGroupBlueprint',
      tags: ['Sharing Group Blueprints'],
      responses: {
        '200': SharingGroupBlueprintDetachedResponseResponse,
        '404': SharingGroupBlueprintNotFoundResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ sharingGroupBlueprintId: Type.Union([SharingGroupIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_group_blueprints/edit/:sharingGroupBlueprintId',
    describeRoute({
      summary: 'Edit a sharing group blueprint',
      operationId: 'editSharingGroupBlueprint',
      tags: ['Sharing Group Blueprints'],
      responses: {
        '200': SharingGroupBlueprintResponseResponse,
        '404': SharingGroupBlueprintNotFoundResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ sharingGroupBlueprintId: Type.Union([SharingGroupIdSchema, UUIDSchema]) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ SharingGroupBlueprint: Type.Optional(SharingGroupBlueprintEditSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_group_blueprints/execute/:sharingGroupBlueprintId',
    describeRoute({
      summary: 'Execute a sharing group blueprint, regenerating the sharing group',
      operationId: 'executeSharingGroupBlueprint',
      tags: ['Sharing Group Blueprints'],
      responses: {
        '200': SharingGroupBlueprintExecutedResponseResponse,
        '404': SharingGroupBlueprintNotFoundResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ sharingGroupBlueprintId: Type.Union([SharingGroupIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sharing_group_blueprints/index',
    describeRoute({
      summary: 'View the list of sharing group blueprints',
      operationId: 'viewSharingGroupBlueprints',
      tags: ['Sharing Group Blueprints'],
      responses: {
        '200': SharingGroupBlueprintIndexResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sharing_group_blueprints/view/:sharingGroupBlueprintId',
    describeRoute({
      summary: 'View a sharing group blueprint',
      operationId: 'viewSharingGroupBlueprint',
      tags: ['Sharing Group Blueprints'],
      responses: {
        '200': SharingGroupBlueprintResponseResponse,
        '404': SharingGroupBlueprintNotFoundResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ sharingGroupBlueprintId: Type.Union([SharingGroupIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sharing_group_blueprints/viewOrgs/:sharingGroupBlueprintId',
    describeRoute({
      summary: "View a sharing group blueprint's organisation filter result",
      description:
        'View the list of organisations that would become part of the sharing group, on execution of the blueprint. This allows you to check the results of the currently set filters in a blueprint.',
      operationId: 'viewOrgsSharingGroupBlueprint',
      tags: ['Sharing Group Blueprints'],
      responses: {
        '200': SharingGroupBlueprintViewOrgsResponseResponse,
        '404': SharingGroupBlueprintNotFoundResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ sharingGroupBlueprintId: Type.Union([SharingGroupIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
