import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      eventId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
        v.description(
          "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
        ),
      ),
      incidentRecordArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
