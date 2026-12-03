import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  GetTimelineEventOutputSchema,
} from '../components'

export const getTimelineEventEventIdIncidentRecordArnHandler = new Hono().get(
  '/getTimelineEvent#eventId&incidentRecordArn',
  describeRoute({
    operationId: 'GetTimelineEvent',
    description: 'Retrieves a timeline event based on its ID and incident record.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetTimelineEventOutputSchema) } },
      },
      '480': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '484': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    v.object({
      eventId: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
      incidentRecordArn: v.pipe(
        v.string(),
        v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
        v.minCodePoints(0),
        v.maxCodePoints(1000),
      ),
    }),
  ),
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
  (c) => { throw new Error('Not implemented') },
)
