import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  SharingGroupIdSchema,
  SharingGroupBlueprintAddSchema,
  SharingGroupBlueprintEditSchema,
  UUIDSchema,
} from '../components'

export const sharingGroupBlueprintsHandler = new Hono()
  .post(
    '/sharing_group_blueprints/add',
    sValidator('json', Schema.toStandardSchemaV1(SharingGroupBlueprintAddSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sharing_group_blueprints/delete/:sharingGroupBlueprintId',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sharing_group_blueprints/index', (c) => { throw new Error('Not implemented') })
  .get(
    '/sharing_group_blueprints/view/:sharingGroupBlueprintId',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupBlueprintId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
