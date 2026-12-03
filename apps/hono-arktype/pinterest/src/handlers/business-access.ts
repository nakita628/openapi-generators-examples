import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        business_hierarchy_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    sValidator('json', BrandAccountCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/business_access/business_hierarchy/:business_hierarchy_id/brand_accounts/:brand_account_id',
    sValidator(
      'param',
      type({
        brand_account_id: 'string',
        business_hierarchy_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    sValidator('json', BrandAccountUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_access/business_rmn_invites/:business_relationship_invite_id/auth_process_action',
    sValidator(
      'param',
      type({ business_relationship_invite_id: PinterestLibIntegerFormatTypeSchema }),
    ),
    sValidator('json', RmnBusinessRelationshipInviteActionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
