import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  ServiceLimitExceededSchema,
  IncompatibleParameterErrorSchema,
  DataRepositoryAssociationNotFoundSchema,
  UpdateDataRepositoryAssociationResponseSchema,
  UpdateDataRepositoryAssociationRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301UpdateDataRepositoryAssociationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UpdateDataRepositoryAssociation',
    describeRoute({
      operationId: 'UpdateDataRepositoryAssociation',
      description:
        'Updates the configuration of an existing data repository association on an Amazon FSx for Lustre file system. Data repository associations are supported for all file systems except for <code>Scratch_1</code> deployment type.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateDataRepositoryAssociationResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequest',
          content: { 'application/json': { schema: resolver(BadRequestSchema) } },
        },
        '481': {
          description: 'IncompatibleParameterError',
          content: { 'application/json': { schema: resolver(IncompatibleParameterErrorSchema) } },
        },
        '482': {
          description: 'DataRepositoryAssociationNotFound',
          content: {
            'application/json': { schema: resolver(DataRepositoryAssociationNotFoundSchema) },
          },
        },
        '483': {
          description: 'ServiceLimitExceeded',
          content: { 'application/json': { schema: resolver(ServiceLimitExceededSchema) } },
        },
        '484': {
          description: 'InternalServerError',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
        'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.UpdateDataRepositoryAssociation'),
      }),
    ),
    validator('json', UpdateDataRepositoryAssociationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
