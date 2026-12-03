import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, FileNeedsVendorSchema, VendorInvitationListSchema } from '../components'

export const invitationHandler = new Hono().post(
  '/invitation/vendors',
  describeRoute({
    description: 'Get vendor list for compiled invitation needs',
    operationId: 'getInvitationVendors',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(VendorInvitationListSchema) } },
        description: 'Invitation need grouped by vendor',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'FileTooLarge FileTooSmall NoFileUploaded',
      },
      '405': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'UnsupportedGlossaryFormat',
      },
    },
    summary: 'Get vendor list for compiled invitation needs',
    tags: ['Invitation'],
  }),
  validator('json', type(FileNeedsVendorSchema).array()),
  (c) => { throw new Error('Not implemented') },
)
