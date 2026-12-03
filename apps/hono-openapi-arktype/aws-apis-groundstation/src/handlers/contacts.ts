import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      endTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('End time of a contact in UTC.'),
      'groundStation?': type('string')
        .and(/^[ a-zA-Z0-9-._:=]{4,256}$/)
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('Name of a ground station.'),
      'maxResults?': type('number.integer >= 0 & number.integer <= 100').describe(
        'Maximum number of contacts returned.',
      ),
      'missionProfileArn?': type('string').describe('ARN of a mission profile.'),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9-\/+_.=]+$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'Next token returned in the request of a previous <code>ListContacts</code> call. Used to get the next page of results.',
        ),
      'satelliteArn?': type('string').describe('ARN of a satellite.'),
      startTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Start time of a contact in UTC.'),
      statusList: type(type(ContactStatusSchema).array())
        .and(type('0 <= unknown[] <= 500'))
        .describe('Status of a contact reservation.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
