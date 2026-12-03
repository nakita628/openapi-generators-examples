import { Elysia, t } from 'elysia'
import {
  BrandAcceptanceDetailsCreateSchema,
  BrandAccountSchema,
  BrandAccountCreateSchema,
  BrandAccountProfileImageSchema,
  BrandAccountProfileImageUpdateSchema,
  BrandAccountProfilePlaceSchema,
  BrandAccountUpdateSchema,
  BusinessInviteActionSchema,
  CountrySchema,
  PinterestLibErrorSchema,
  PinterestLibIntegerFormatTypeSchema,
  RmnAcceptanceDetailsCreateSchema,
  RmnAssetIdToPermissionsSchema,
  RmnBusinessRelationshipInviteActionSchema,
  RmnBusinessRelationshipInviteActionCreateSchema,
  RmnCatalogAssetIdToPermissionsSchema,
  RmnConversionSegmentAssetIdToPermissionsSchema,
  RmnConversionSegmentPermissionSchema,
  RmnPinnerListAssetIdToPermissionsSchema,
} from '../../components/schemas'
import { BusinessAccessModel } from './model'

export const businessAccess = new Elysia()
  .model({
    BrandAcceptanceDetailsCreate: BrandAcceptanceDetailsCreateSchema,
    BrandAccount: BrandAccountSchema,
    BrandAccountCreate: BrandAccountCreateSchema,
    BrandAccountProfileImage: BrandAccountProfileImageSchema,
    BrandAccountProfileImageUpdate: BrandAccountProfileImageUpdateSchema,
    BrandAccountProfilePlace: BrandAccountProfilePlaceSchema,
    BrandAccountUpdate: BrandAccountUpdateSchema,
    BusinessInviteAction: BusinessInviteActionSchema,
    Country: CountrySchema,
    PinterestLibError: PinterestLibErrorSchema,
    PinterestLibIntegerFormatType: PinterestLibIntegerFormatTypeSchema,
    RmnAcceptanceDetailsCreate: RmnAcceptanceDetailsCreateSchema,
    RmnAssetIdToPermissions: RmnAssetIdToPermissionsSchema,
    RmnBusinessRelationshipInviteAction: RmnBusinessRelationshipInviteActionSchema,
    RmnBusinessRelationshipInviteActionCreate: RmnBusinessRelationshipInviteActionCreateSchema,
    RmnCatalogAssetIdToPermissions: RmnCatalogAssetIdToPermissionsSchema,
    RmnConversionSegmentAssetIdToPermissions: RmnConversionSegmentAssetIdToPermissionsSchema,
    RmnConversionSegmentPermission: RmnConversionSegmentPermissionSchema,
    RmnPinnerListAssetIdToPermissions: RmnPinnerListAssetIdToPermissionsSchema,
  })
  .post(
    '/business_access/business_hierarchy/:business_hierarchy_id/brand_accounts',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: BusinessAccessModel.brandAccountsCreateParams,
      body: 'BrandAccountCreate',
      response: {
        200: 'BrandAccount',
        201: 'BrandAccount',
        400: 'PinterestLibError',
        401: 'PinterestLibError',
        403: 'PinterestLibError',
        404: 'PinterestLibError',
        429: 'PinterestLibError',
        default: 'PinterestLibError',
      },
      detail: {
        tags: ['business_access_relationships'],
        summary: 'Create a Brand Account',
        description:
          'Create a Brand Account that will be a child business of a business hierarchy. Request must contain name, username, and country.',
        operationId: 'brand_accounts/create',
        security: [{ pinterest_oauth2: ['biz_access:read', 'biz_access:write'] }],
      },
    },
  )
  .patch(
    '/business_access/business_hierarchy/:business_hierarchy_id/brand_accounts/:brand_account_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: BusinessAccessModel.brandAccountsUpdateParams,
      body: 'BrandAccountUpdate',
      response: {
        200: 'BrandAccount',
        400: 'PinterestLibError',
        401: 'PinterestLibError',
        403: 'PinterestLibError',
        404: 'PinterestLibError',
        409: 'PinterestLibError',
        429: 'PinterestLibError',
        default: 'PinterestLibError',
      },
      detail: {
        tags: ['business_access_relationships'],
        summary: 'Update a Brand Account',
        description: 'Update an existing Brand Account',
        operationId: 'brand_accounts/update',
        security: [{ pinterest_oauth2: ['biz_access:read', 'biz_access:write'] }],
      },
    },
  )
  .post(
    '/business_access/business_rmn_invites/:business_relationship_invite_id/auth_process_action',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: BusinessAccessModel.rmnBusinessRelationshipInvitesProcessActionParams,
      body: 'RmnBusinessRelationshipInviteActionCreate',
      response: {
        200: t.Void(),
        201: 'RmnBusinessRelationshipInviteAction',
        400: 'PinterestLibError',
        401: 'PinterestLibError',
        403: 'PinterestLibError',
        404: 'PinterestLibError',
        429: 'PinterestLibError',
        default: 'PinterestLibError',
      },
      detail: {
        tags: ['business_access_invite'],
        summary: 'Process RMN business relationship invite action',
        description:
          '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nProcess an RMN business relationship invite based on requested actions, such as accept, reject, resend, or cancel.',
        operationId: 'rmn_business_relationship_invites/process_action',
        security: [{ pinterest_oauth2: ['biz_access:write'] }],
      },
    },
  )
