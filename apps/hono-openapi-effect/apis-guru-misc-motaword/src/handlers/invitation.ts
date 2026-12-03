import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, FileNeedsVendorSchema, VendorInvitationListSchema } from '../components'

export const invitationHandler = new Hono().post(
  '/invitation/vendors',
  describeRoute({
    description: 'Get vendor list for compiled invitation needs',
    operationId: 'getInvitationVendors',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(VendorInvitationListSchema)),
          },
        },
        description: 'Invitation need grouped by vendor',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'FileTooLarge FileTooSmall NoFileUploaded',
      },
      '405': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'UnsupportedGlossaryFormat',
      },
    },
    summary: 'Get vendor list for compiled invitation needs',
    tags: ['Invitation'],
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Array(FileNeedsVendorSchema))),
  (c) => { throw new Error('Not implemented') },
)
