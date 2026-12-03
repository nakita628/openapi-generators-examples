import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  DeleteTimelineEventOutputSchema,
} from '../components'

export const deleteTimelineEventHandler = new Hono().post(
  '/deleteTimelineEvent',
  describeRoute({
    operationId: 'DeleteTimelineEvent',
    description: 'Deletes a timeline event from an incident.',
    responses: {
      '204': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteTimelineEventOutputSchema) } },
      },
      '480': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      eventId: z
        .string()
        .min(0)
        .max(50)
        .meta({
          description:
            "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
        }),
      incidentRecordArn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
