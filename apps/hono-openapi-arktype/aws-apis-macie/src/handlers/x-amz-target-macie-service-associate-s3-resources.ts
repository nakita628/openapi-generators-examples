import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  InternalExceptionSchema,
  AssociateS3ResourcesResultSchema,
  AssociateS3ResourcesRequestSchema,
  AccessDeniedExceptionSchema,
} from '../components'

export const xAmzTargetMacieServiceAssociateS3ResourcesHandler = new Hono().post(
  '/#X-Amz-Target=MacieService.AssociateS3Resources',
  describeRoute({
    operationId: 'AssociateS3Resources',
    description:
      "(Discontinued) Associates specified S3 resources with Amazon Macie Classic for monitoring and data classification. If <code>memberAccountId</code> isn't specified, the action associates specified S3 resources with Macie Classic for the current Macie Classic administrator account. If <code>memberAccountId</code> is specified, the action associates specified S3 resources with Macie Classic for the specified member account.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AssociateS3ResourcesResultSchema) } },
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
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '483': {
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
      'x-amz-target': "'MacieService.AssociateS3Resources'",
    }),
  ),
  validator('json', AssociateS3ResourcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
