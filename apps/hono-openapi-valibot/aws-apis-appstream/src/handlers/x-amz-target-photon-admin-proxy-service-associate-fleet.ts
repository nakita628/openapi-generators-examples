import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConcurrentModificationExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  OperationNotPermittedExceptionSchema,
  AssociateFleetResultSchema,
  AssociateFleetRequestSchema,
  InvalidAccountStatusExceptionSchema,
  IncompatibleImageExceptionSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceAssociateFleetHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.AssociateFleet',
  describeRoute({
    operationId: 'AssociateFleet',
    description: 'Associates the specified fleet with the specified stack.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AssociateFleetResultSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'InvalidAccountStatusException',
        content: { 'application/json': { schema: resolver(InvalidAccountStatusExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '484': {
        description: 'IncompatibleImageException',
        content: { 'application/json': { schema: resolver(IncompatibleImageExceptionSchema) } },
      },
      '485': {
        description: 'OperationNotPermittedException',
        content: { 'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) } },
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
      'x-amz-target': v.literal('PhotonAdminProxyService.AssociateFleet'),
    }),
  ),
  validator('json', AssociateFleetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
