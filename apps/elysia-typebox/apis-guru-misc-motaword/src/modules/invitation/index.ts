import { Elysia } from 'elysia'
import {
  ErrorSchema,
  FileNeedsVendorSchema,
  VendorInvitationListSchema,
  VendorWithNeedsSchema,
} from '../../components/schemas'
import { InvitationModel } from './model'

export const invitation = new Elysia()
  .model({
    Error: ErrorSchema,
    FileNeedsVendor: FileNeedsVendorSchema,
    VendorInvitationList: VendorInvitationListSchema,
    VendorWithNeeds: VendorWithNeedsSchema,
  })
  .post('/invitation/vendors', ({ body }) => { throw new Error('Not implemented') }, {
    body: InvitationModel.getInvitationVendorsBody,
    response: { 200: 'VendorInvitationList', 400: 'Error', 405: 'Error' },
    detail: {
      tags: ['Invitation'],
      summary: 'Get vendor list for compiled invitation needs',
      description: 'Get vendor list for compiled invitation needs',
      operationId: 'getInvitationVendors',
    },
  })
