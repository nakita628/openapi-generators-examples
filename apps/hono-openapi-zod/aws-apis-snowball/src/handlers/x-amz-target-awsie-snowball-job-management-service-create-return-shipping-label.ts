import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('AWSIESnowballJobManagementService.CreateReturnShippingLabel'),
      }),
    ),
    validator('json', CreateReturnShippingLabelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
