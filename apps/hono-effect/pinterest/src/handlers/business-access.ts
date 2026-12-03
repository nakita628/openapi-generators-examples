import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_hierarchy_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BrandAccountCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/business_access/business_hierarchy/:business_hierarchy_id/brand_accounts/:brand_account_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_account_id: Schema.String,
          business_hierarchy_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BrandAccountUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_access/business_rmn_invites/:business_relationship_invite_id/auth_process_action',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ business_relationship_invite_id: PinterestLibIntegerFormatTypeSchema }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RmnBusinessRelationshipInviteActionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
