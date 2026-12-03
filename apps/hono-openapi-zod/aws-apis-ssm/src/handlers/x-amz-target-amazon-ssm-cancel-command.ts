import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  CancelCommandResultSchema,
  CancelCommandRequestSchema,
  InvalidCommandIdSchema,
  InvalidInstanceIdSchema,
  DuplicateInstanceIdSchema,
} from '../components'

export const xAmzTargetAmazonSsmCancelCommandHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CancelCommand',
  describeRoute({
    operationId: 'CancelCommand',
    description:
      'Attempts to cancel the command specified by the Command ID. There is no guarantee that the command will be terminated and the underlying process stopped.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CancelCommandResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidCommandId',
        content: { 'application/json': { schema: resolver(InvalidCommandIdSchema) } },
      },
      '482': {
        description: 'InvalidInstanceId',
        content: { 'application/json': { schema: resolver(InvalidInstanceIdSchema) } },
      },
      '483': {
        description: 'DuplicateInstanceId',
        content: { 'application/json': { schema: resolver(DuplicateInstanceIdSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.CancelCommand'),
    }),
  ),
  validator('json', CancelCommandRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
