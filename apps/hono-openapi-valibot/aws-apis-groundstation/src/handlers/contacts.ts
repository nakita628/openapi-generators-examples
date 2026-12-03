import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  DependencyExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListContactsResponseSchema,
  ContactStatusSchema,
} from '../components'

export const contactsHandler = new Hono().post(
  '/contacts',
  describeRoute({
    operationId: 'ListContacts',
    description:
      '<p>Returns a list of contacts.</p> <p>If <code>statusList</code> contains AVAILABLE, the request must include <code>groundStation</code>, <code>missionprofileArn</code>, and <code>satelliteArn</code>. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListContactsResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'DependencyException',
        content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('End time of a contact in UTC.'),
      ),
      groundStation: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[ a-zA-Z0-9-._:=]{4,256}$/),
            v.minCodePoints(4),
            v.maxCodePoints(500),
          ),
          v.description('Name of a ground station.'),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          v.description('Maximum number of contacts returned.'),
        ),
      ),
      missionProfileArn: v.optional(v.pipe(v.string(), v.description('ARN of a mission profile.'))),
      nextToken: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9-\/+_.=]+$/),
            v.minCodePoints(3),
            v.maxCodePoints(1000),
          ),
          v.description(
            'Next token returned in the request of a previous <code>ListContacts</code> call. Used to get the next page of results.',
          ),
        ),
      ),
      satelliteArn: v.optional(v.pipe(v.string(), v.description('ARN of a satellite.'))),
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Start time of a contact in UTC.'),
      ),
      statusList: v.pipe(
        v.pipe(v.array(ContactStatusSchema), v.minLength(0), v.maxLength(500)),
        v.description('Status of a contact reservation.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
