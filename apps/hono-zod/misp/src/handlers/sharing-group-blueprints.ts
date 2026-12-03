import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  SharingGroupIntIdSchema,
  SharingGroupUuidIdSchema,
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
      z.object({
        sharingGroupBlueprintId: z.union([
          z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
          UUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_group_blueprints/detach/:sharingGroupBlueprintId',
    sValidator(
      'param',
      z.object({
        sharingGroupBlueprintId: z.union([
          z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
          UUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_group_blueprints/edit/:sharingGroupBlueprintId',
    sValidator(
      'param',
      z.object({
        sharingGroupBlueprintId: z.union([
          z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
          UUIDSchema,
        ]),
      }),
    ),
    sValidator(
      'json',
      z.object({ SharingGroupBlueprint: SharingGroupBlueprintEditSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_group_blueprints/execute/:sharingGroupBlueprintId',
    sValidator(
      'param',
      z.object({
        sharingGroupBlueprintId: z.union([
          z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
          UUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sharing_group_blueprints/index', (c) => { throw new Error('Not implemented') })
  .get(
    '/sharing_group_blueprints/view/:sharingGroupBlueprintId',
    sValidator(
      'param',
      z.object({
        sharingGroupBlueprintId: z.union([
          z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
          UUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sharing_group_blueprints/viewOrgs/:sharingGroupBlueprintId',
    sValidator(
      'param',
      z.object({
        sharingGroupBlueprintId: z.union([
          z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
          UUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
