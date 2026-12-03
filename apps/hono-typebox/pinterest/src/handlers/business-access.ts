import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  BrandAccountCreateSchema,
  BrandAccountUpdateSchema,
  PinterestLibIntegerFormatTypeSchema,
  RmnBusinessRelationshipInviteActionCreateSchema,
} from '../components'

export const businessAccessHandler = new Hono()
  .post(
    '/business_access/business_hierarchy/:business_hierarchy_id/brand_accounts',
    tbValidator(
      'param',
      Type.Object({
        business_hierarchy_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
      }),
    ),
    tbValidator('json', BrandAccountCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/business_access/business_hierarchy/:business_hierarchy_id/brand_accounts/:brand_account_id',
    tbValidator(
      'param',
      Type.Object({
        brand_account_id: Type.String(),
        business_hierarchy_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
      }),
    ),
    tbValidator('json', BrandAccountUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_access/business_rmn_invites/:business_relationship_invite_id/auth_process_action',
    tbValidator(
      'param',
      Type.Object({ business_relationship_invite_id: PinterestLibIntegerFormatTypeSchema }),
    ),
    tbValidator('json', RmnBusinessRelationshipInviteActionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
