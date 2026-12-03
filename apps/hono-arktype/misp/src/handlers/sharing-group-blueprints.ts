import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  SharingGroupIdSchema,
  SharingGroupBlueprintAddSchema,
  SharingGroupBlueprintEditSchema,
  UUIDSchema,
} from '../components'

export const sharingGroupBlueprintsHandler = new Hono()
  .post(
    '/sharing_group_blueprints/add',
    sValidator('json', SharingGroupBlueprintAddSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sharing_group_blueprints/delete/:sharingGroupBlueprintId',
    sValidator(
      'param',
      type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_group_blueprints/detach/:sharingGroupBlueprintId',
    sValidator(
      'param',
      type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_group_blueprints/edit/:sharingGroupBlueprintId',
    sValidator(
      'param',
      type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }),
    ),
    sValidator('json', type({ 'SharingGroupBlueprint?': SharingGroupBlueprintEditSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_group_blueprints/execute/:sharingGroupBlueprintId',
    sValidator(
      'param',
      type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sharing_group_blueprints/index', (c) => { throw new Error('Not implemented') })
  .get(
    '/sharing_group_blueprints/view/:sharingGroupBlueprintId',
    sValidator(
      'param',
      type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sharing_group_blueprints/viewOrgs/:sharingGroupBlueprintId',
    sValidator(
      'param',
      type({ sharingGroupBlueprintId: type(SharingGroupIdSchema).or(UUIDSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
