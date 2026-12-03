import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValueExceptionSchema,
  ResourceInUseExceptionSchema,
  InsufficientPermissionsExceptionSchema,
  PutConformancePackResponseSchema,
  PutConformancePackRequestSchema,
  ConformancePackTemplateValidationExceptionSchema,
  MaxNumberOfConformancePacksExceededExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServicePutConformancePackHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutConformancePack',
  describeRoute({
    operationId: 'PutConformancePack',
    description:
      '<p>Creates or updates a conformance pack. A conformance pack is a collection of Config rules that can be easily deployed in an account and a region and across an organization. For information on how many conformance packs you can have per account, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/configlimits.html"> <b>Service Limits</b> </a> in the Config Developer Guide.</p> <p>This API creates a service-linked role <code>AWSServiceRoleForConfigConforms</code> in your account. The service-linked role is created only when the role does not exist in your account. </p> <note> <p>You must specify only one of the follow parameters: <code>TemplateS3Uri</code>, <code>TemplateBody</code> or <code>TemplateSSMDocumentDetails</code>.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutConformancePackResponseSchema) } },
      },
      '480': {
        description: 'InsufficientPermissionsException',
        content: {
          'application/json': { schema: resolver(InsufficientPermissionsExceptionSchema) },
        },
      },
      '481': {
        description: 'ConformancePackTemplateValidationException',
        content: {
          'application/json': {
            schema: resolver(ConformancePackTemplateValidationExceptionSchema),
          },
        },
      },
      '482': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '483': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '484': {
        description: 'MaxNumberOfConformancePacksExceededException',
        content: {
          'application/json': {
            schema: resolver(MaxNumberOfConformancePacksExceededExceptionSchema),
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
      'x-amz-target': z.literal('StarlingDoveService.PutConformancePack'),
    }),
  ),
  validator('json', PutConformancePackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
