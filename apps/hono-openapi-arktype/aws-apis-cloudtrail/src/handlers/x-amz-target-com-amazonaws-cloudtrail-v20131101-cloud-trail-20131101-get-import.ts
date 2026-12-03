import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  InvalidParameterExceptionSchema,
  GetImportResponseSchema,
  GetImportRequestSchema,
  ImportNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetImportHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetImport',
    describeRoute({
      operationId: 'GetImport',
      description: ' Returns information about a specific import. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetImportResponseSchema) } },
        },
        '480': {
          description: 'ImportNotFoundException',
          content: { 'application/json': { schema: resolver(ImportNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '483': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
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
        'x-amz-target': "'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetImport'",
      }),
    ),
    validator('json', GetImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
