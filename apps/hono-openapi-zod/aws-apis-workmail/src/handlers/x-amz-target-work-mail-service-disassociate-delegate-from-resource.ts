import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  DisassociateDelegateFromResourceResponseSchema,
  DisassociateDelegateFromResourceRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceDisassociateDelegateFromResourceHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource',
  describeRoute({
    operationId: 'DisassociateDelegateFromResource',
    description: "Removes a member from the resource's set of delegates.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DisassociateDelegateFromResourceResponseSchema) },
        },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'EntityStateException',
        content: { 'application/json': { schema: resolver(EntityStateExceptionSchema) } },
      },
      '482': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '483': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'OrganizationStateException',
        content: { 'application/json': { schema: resolver(OrganizationStateExceptionSchema) } },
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
      'x-amz-target': z.literal('WorkMailService.DisassociateDelegateFromResource'),
    }),
  ),
  validator('json', DisassociateDelegateFromResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
