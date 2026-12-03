import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BrandAccountCreateSchema,
  BrandAccountUpdateSchema,
  PinterestLibIntegerFormatTypeSchema,
  RmnBusinessRelationshipInviteActionCreateSchema,
} from '../components'

export const businessAccessHandler = new Hono()
  .post(
    '/business_access/business_hierarchy/:business_hierarchy_id/brand_accounts',
    sValidator(
      'param',
      z.object({ business_hierarchy_id: z.string().regex(/^\d+$/).min(1).max(20) }),
    ),
    sValidator('json', BrandAccountCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/business_access/business_hierarchy/:business_hierarchy_id/brand_accounts/:brand_account_id',
    sValidator(
      'param',
      z.object({
        brand_account_id: z.string(),
        business_hierarchy_id: z.string().regex(/^\d+$/).min(1).max(20),
      }),
    ),
    sValidator('json', BrandAccountUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_access/business_rmn_invites/:business_relationship_invite_id/auth_process_action',
    sValidator(
      'param',
      z.object({ business_relationship_invite_id: PinterestLibIntegerFormatTypeSchema }),
    ),
    sValidator('json', RmnBusinessRelationshipInviteActionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
