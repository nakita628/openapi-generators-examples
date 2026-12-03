import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
    validator('json', Schema.toStandardSchemaV1(SharingGroupBlueprintAddSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SharingGroupBlueprint: Schema.optionalKey(SharingGroupBlueprintEditSchema),
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
