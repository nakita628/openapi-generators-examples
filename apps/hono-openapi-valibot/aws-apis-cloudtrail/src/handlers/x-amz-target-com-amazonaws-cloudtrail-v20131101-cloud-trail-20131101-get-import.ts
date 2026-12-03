import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal(
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetImport',
        ),
      }),
    ),
    validator('json', GetImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
