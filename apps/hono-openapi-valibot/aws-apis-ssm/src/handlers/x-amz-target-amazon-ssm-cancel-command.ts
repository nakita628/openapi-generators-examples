import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.CancelCommand'),
    }),
  ),
  validator('json', CancelCommandRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
