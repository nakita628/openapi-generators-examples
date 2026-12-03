import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  OptInRequiredExceptionSchema,
  InternalServerExceptionSchema,
  ServiceUnavailableExceptionSchema,
  AccessDeniedExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ResourceNotFoundExceptionSchema,
  MissingAuthenticationTokenSchema,
  ThrottlingExceptionSchema,
  GetEBSVolumeRecommendationsResponseSchema,
  GetEBSVolumeRecommendationsRequestSchema,
} from '../components'

export const xAmzTargetComputeOptimizerServiceGetEbsVolumeRecommendationsHandler = new Hono().post(
  '/#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations',
  describeRoute({
    operationId: 'GetEBSVolumeRecommendations',
    description:
      '<p>Returns Amazon Elastic Block Store (Amazon EBS) volume recommendations.</p> <p>Compute Optimizer generates recommendations for Amazon EBS volumes that meet a specific set of requirements. For more information, see the <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html">Supported resources and requirements</a> in the <i>Compute Optimizer User Guide</i>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetEBSVolumeRecommendationsResponseSchema) },
        },
      },
      '480': {
        description: 'OptInRequiredException',
        content: { 'application/json': { schema: resolver(OptInRequiredExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '482': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '484': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '485': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '486': {
        description: 'MissingAuthenticationToken',
        content: { 'application/json': { schema: resolver(MissingAuthenticationTokenSchema) } },
      },
      '487': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      'x-amz-target': z.literal('ComputeOptimizerService.GetEBSVolumeRecommendations'),
    }),
  ),
  validator('json', GetEBSVolumeRecommendationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
