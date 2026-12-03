import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MacieService.DisassociateS3Resources'",
    }),
  ),
  validator('json', DisassociateS3ResourcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
