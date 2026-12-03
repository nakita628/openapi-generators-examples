import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  InternalExceptionSchema,
  AccessDeniedExceptionSchema,
  DisassociateS3ResourcesResultSchema,
  DisassociateS3ResourcesRequestSchema,
} from '../components'

export const xAmzTargetMacieServiceDisassociateS3ResourcesHandler = new Hono().post(
  '/#X-Amz-Target=MacieService.DisassociateS3Resources',
  describeRoute({
    operationId: 'DisassociateS3Resources',
    description:
      "(Discontinued) Removes specified S3 resources from being monitored by Amazon Macie Classic. If <code>memberAccountId</code> isn't specified, the action removes specified S3 resources from Macie Classic for the current Macie Classic administrator account. If <code>memberAccountId</code> is specified, the action removes specified S3 resources from Macie Classic for the specified member account.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DisassociateS3ResourcesResultSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MacieService.DisassociateS3Resources'),
    }),
  ),
  validator('json', DisassociateS3ResourcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
