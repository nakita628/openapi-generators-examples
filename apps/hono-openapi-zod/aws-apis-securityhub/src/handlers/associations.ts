import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  InvalidAccessExceptionSchema,
  BatchGetStandardsControlAssociationsResponseSchema,
  StandardsControlAssociationIdSchema,
  BatchUpdateStandardsControlAssociationsResponseSchema,
  StandardsControlAssociationUpdateSchema,
} from '../components'

export const associationsHandler = new Hono()
  .post(
    '/associations/batchGet',
    describeRoute({
      operationId: 'BatchGetStandardsControlAssociations',
      description:
        ' For a batch of security controls and standards, identifies whether each control is currently enabled or disabled in a standard. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(BatchGetStandardsControlAssociationsResponseSchema),
            },
          },
        },
        '480': {
          description: 'InternalException',
          content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
        },
        '481': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '482': {
          description: 'InvalidAccessException',
          content: { 'application/json': { schema: resolver(InvalidAccessExceptionSchema) } },
        },
        '483': {
          description: 'InvalidInputException',
          content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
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
      }),
    ),
    validator(
      'json',
      z.object({
        StandardsControlAssociationIds: z
          .array(StandardsControlAssociationIdSchema)
          .meta({
            description:
              ' An array with one or more objects that includes a security control (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters) and the Amazon Resource Name (ARN) of a standard. This field is used to query the enablement status of a control in a specified standard. The security control ID or ARN is the same across standards. ',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/associations',
    describeRoute({
      operationId: 'BatchUpdateStandardsControlAssociations',
      description:
        ' For a batch of security controls and standards, this operation updates the enablement status of a control in a standard. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(BatchUpdateStandardsControlAssociationsResponseSchema),
            },
          },
        },
        '480': {
          description: 'InternalException',
          content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
        },
        '481': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '482': {
          description: 'InvalidAccessException',
          content: { 'application/json': { schema: resolver(InvalidAccessExceptionSchema) } },
        },
        '483': {
          description: 'InvalidInputException',
          content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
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
      }),
    ),
    validator(
      'json',
      z.object({
        StandardsControlAssociationUpdates: z
          .array(StandardsControlAssociationUpdateSchema)
          .meta({
            description:
              ' Updates the enablement status of a security control in a specified standard. ',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
