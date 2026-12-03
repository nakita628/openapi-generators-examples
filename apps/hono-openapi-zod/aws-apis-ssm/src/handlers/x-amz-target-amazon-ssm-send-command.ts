import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  DuplicateInstanceIdSchema,
  InvalidParametersSchema,
  InvalidDocumentSchema,
  InvalidDocumentVersionSchema,
  UnsupportedPlatformTypeSchema,
  MaxDocumentSizeExceededSchema,
  SendCommandResultSchema,
  SendCommandRequestSchema,
  InvalidOutputFolderSchema,
  InvalidRoleSchema,
  InvalidNotificationConfigSchema,
} from '../components'

export const xAmzTargetAmazonSsmSendCommandHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.SendCommand',
  describeRoute({
    operationId: 'SendCommand',
    description: 'Runs commands on one or more managed nodes.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SendCommandResultSchema) } },
      },
      '480': {
        description: 'DuplicateInstanceId',
        content: { 'application/json': { schema: resolver(DuplicateInstanceIdSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '482': {
        description: 'InvalidInstanceId',
        content: { 'application/json': { schema: resolver(InvalidInstanceIdSchema) } },
      },
      '483': {
        description: 'InvalidDocument',
        content: { 'application/json': { schema: resolver(InvalidDocumentSchema) } },
      },
      '484': {
        description: 'InvalidDocumentVersion',
        content: { 'application/json': { schema: resolver(InvalidDocumentVersionSchema) } },
      },
      '485': {
        description: 'InvalidOutputFolder',
        content: { 'application/json': { schema: resolver(InvalidOutputFolderSchema) } },
      },
      '486': {
        description: 'InvalidParameters',
        content: { 'application/json': { schema: resolver(InvalidParametersSchema) } },
      },
      '487': {
        description: 'UnsupportedPlatformType',
        content: { 'application/json': { schema: resolver(UnsupportedPlatformTypeSchema) } },
      },
      '488': {
        description: 'MaxDocumentSizeExceeded',
        content: { 'application/json': { schema: resolver(MaxDocumentSizeExceededSchema) } },
      },
      '489': {
        description: 'InvalidRole',
        content: { 'application/json': { schema: resolver(InvalidRoleSchema) } },
      },
      '490': {
        description: 'InvalidNotificationConfig',
        content: { 'application/json': { schema: resolver(InvalidNotificationConfigSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.SendCommand'),
    }),
  ),
  validator('json', SendCommandRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
