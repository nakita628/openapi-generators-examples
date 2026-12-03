import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        business_hierarchy_id: v.pipe(
          v.string(),
          v.regex(/^\d+$/),
          v.minCodePoints(1),
          v.maxCodePoints(20),
        ),
      }),
    ),
    sValidator('json', BrandAccountCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/business_access/business_hierarchy/:business_hierarchy_id/brand_accounts/:brand_account_id',
    sValidator(
      'param',
      v.object({
        brand_account_id: v.string(),
        business_hierarchy_id: v.pipe(
          v.string(),
          v.regex(/^\d+$/),
          v.minCodePoints(1),
          v.maxCodePoints(20),
        ),
      }),
    ),
    sValidator('json', BrandAccountUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_access/business_rmn_invites/:business_relationship_invite_id/auth_process_action',
    sValidator(
      'param',
      v.object({ business_relationship_invite_id: PinterestLibIntegerFormatTypeSchema }),
    ),
    sValidator('json', RmnBusinessRelationshipInviteActionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
