import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  InvalidInputCombinationExceptionSchema,
  CreateReturnShippingLabelResultSchema,
  CreateReturnShippingLabelRequestSchema,
  ConflictExceptionSchema,
  ReturnShippingLabelAlreadyExistsExceptionSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceCreateReturnShippingLabelHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel',
    describeRoute({
      operationId: 'CreateReturnShippingLabel',
      description:
        'Creates a shipping label that will be used to return the Snow device to Amazon Web Services.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateReturnShippingLabelResultSchema) },
          },
        },
        '480': {
          description: 'InvalidResourceException',
          content: { 'application/json': { schema: resolver(InvalidResourceExceptionSchema) } },
        },
        '481': {
          description: 'InvalidJobStateException',
          content: { 'application/json': { schema: resolver(InvalidJobStateExceptionSchema) } },
        },
        '482': {
          description: 'InvalidInputCombinationException',
          content: {
            'application/json': { schema: resolver(InvalidInputCombinationExceptionSchema) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'ReturnShippingLabelAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(ReturnShippingLabelAlreadyExistsExceptionSchema),
            },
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
        'x-amz-target': v.literal('AWSIESnowballJobManagementService.CreateReturnShippingLabel'),
      }),
    ),
    validator('json', CreateReturnShippingLabelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
