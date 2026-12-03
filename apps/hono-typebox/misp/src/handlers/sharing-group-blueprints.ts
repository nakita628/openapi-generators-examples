import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  SharingGroupIdSchema,
  SharingGroupBlueprintAddSchema,
  SharingGroupBlueprintEditSchema,
  UUIDSchema,
} from '../components'

export const sharingGroupBlueprintsHandler = new Hono()
  .post(
    '/sharing_group_blueprints/add',
    tbValidator('json', SharingGroupBlueprintAddSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sharing_group_blueprints/delete/:sharingGroupBlueprintId',
    tbValidator(
      'param',
      Type.Object({ sharingGroupBlueprintId: Type.Union([SharingGroupIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_group_blueprints/detach/:sharingGroupBlueprintId',
    tbValidator(
      'param',
      Type.Object({ sharingGroupBlueprintId: Type.Union([SharingGroupIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_group_blueprints/edit/:sharingGroupBlueprintId',
    tbValidator(
      'param',
      Type.Object({ sharingGroupBlueprintId: Type.Union([SharingGroupIdSchema, UUIDSchema]) }),
    ),
    tbValidator(
      'json',
      Type.Object({ SharingGroupBlueprint: Type.Optional(SharingGroupBlueprintEditSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_group_blueprints/execute/:sharingGroupBlueprintId',
    tbValidator(
      'param',
      Type.Object({ sharingGroupBlueprintId: Type.Union([SharingGroupIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sharing_group_blueprints/index', (c) => { throw new Error('Not implemented') })
  .get(
    '/sharing_group_blueprints/view/:sharingGroupBlueprintId',
    tbValidator(
      'param',
      Type.Object({ sharingGroupBlueprintId: Type.Union([SharingGroupIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sharing_group_blueprints/viewOrgs/:sharingGroupBlueprintId',
    tbValidator(
      'param',
      Type.Object({ sharingGroupBlueprintId: Type.Union([SharingGroupIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
