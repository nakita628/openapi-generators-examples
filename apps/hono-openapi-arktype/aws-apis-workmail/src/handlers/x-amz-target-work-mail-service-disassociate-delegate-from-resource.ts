import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DisassociateDelegateFromResource'",
    }),
  ),
  validator('json', DisassociateDelegateFromResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
