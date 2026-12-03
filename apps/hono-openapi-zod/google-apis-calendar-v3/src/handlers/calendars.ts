import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AclSchema,
  AclRuleSchema,
  CalendarSchema,
  ChannelSchema,
  EventSchema,
  EventsSchema,
} from '../components'

export const calendarsHandler = new Hono()
  .post(
    '/calendars',
    describeRoute({
      description: 'Creates a secondary calendar.',
      operationId: 'calendar.calendars.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CalendarSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
      tags: ['calendars'],
    }),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', CalendarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/:calendarId',
    describeRoute({
      description: 'Returns metadata for a calendar.',
      operationId: 'calendar.calendars.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CalendarSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
        },
      ],
      tags: ['calendars'],
    }),
    validator('param', z.object({ calendarId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/calendars/:calendarId',
    describeRoute({
      description: 'Updates metadata for a calendar.',
      operationId: 'calendar.calendars.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CalendarSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
      tags: ['calendars'],
    }),
    validator('param', z.object({ calendarId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', CalendarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/calendars/:calendarId',
    describeRoute({
      description:
        'Deletes a secondary calendar. Use calendars.clear for clearing all events on primary calendars.',
      operationId: 'calendar.calendars.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
      tags: ['calendars'],
    }),
    validator('param', z.object({ calendarId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/calendars/:calendarId',
    describeRoute({
      description: 'Updates metadata for a calendar. This method supports patch semantics.',
      operationId: 'calendar.calendars.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CalendarSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
      tags: ['calendars'],
    }),
    validator('param', z.object({ calendarId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', CalendarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/:calendarId/acl',
    describeRoute({
      description: 'Returns the rules in the access control list for the calendar.',
      operationId: 'calendar.acl.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
      tags: ['acl'],
    }),
    validator('param', z.object({ calendarId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
        syncToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calendars/:calendarId/acl',
    describeRoute({
      description: 'Creates an access control rule.',
      operationId: 'calendar.acl.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclRuleSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
      tags: ['acl'],
    }),
    validator('param', z.object({ calendarId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        sendNotifications: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', AclRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calendars/:calendarId/acl/watch',
    describeRoute({
      description: 'Watch for changes to ACL resources.',
      operationId: 'calendar.acl.watch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChannelSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
      tags: ['acl'],
    }),
    validator('param', z.object({ calendarId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
        syncToken: z.string().exactOptional(),
      }),
    ),
    validator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/:calendarId/acl/:ruleId',
    describeRoute({
      description: 'Returns an access control rule.',
      operationId: 'calendar.acl.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclRuleSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
        },
      ],
      tags: ['acl'],
    }),
    validator('param', z.object({ calendarId: z.string(), ruleId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/calendars/:calendarId/acl/:ruleId',
    describeRoute({
      description: 'Updates an access control rule.',
      operationId: 'calendar.acl.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclRuleSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
      tags: ['acl'],
    }),
    validator('param', z.object({ calendarId: z.string(), ruleId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        sendNotifications: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', AclRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/calendars/:calendarId/acl/:ruleId',
    describeRoute({
      description: 'Deletes an access control rule.',
      operationId: 'calendar.acl.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
      tags: ['acl'],
    }),
    validator('param', z.object({ calendarId: z.string(), ruleId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/calendars/:calendarId/acl/:ruleId',
    describeRoute({
      description: 'Updates an access control rule. This method supports patch semantics.',
      operationId: 'calendar.acl.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AclRuleSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
      tags: ['acl'],
    }),
    validator('param', z.object({ calendarId: z.string(), ruleId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        sendNotifications: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', AclRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calendars/:calendarId/clear',
    describeRoute({
      description:
        'Clears a primary calendar. This operation deletes all events associated with the primary calendar of an account.',
      operationId: 'calendar.calendars.clear',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
      tags: ['calendars'],
    }),
    validator('param', z.object({ calendarId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/:calendarId/events',
    describeRoute({
      description: 'Returns events on the specified calendar.',
      operationId: 'calendar.events.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
        },
      ],
      tags: ['events'],
    }),
    validator('param', z.object({ calendarId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        alwaysIncludeEmail: z.stringbool().exactOptional(),
        eventTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['default', 'focusTime', 'outOfOffice', 'workingLocation'])),
          )
          .exactOptional(),
        iCalUID: z.string().exactOptional(),
        maxAttendees: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        orderBy: z.enum(['startTime', 'updated']).exactOptional(),
        pageToken: z.string().exactOptional(),
        privateExtendedProperty: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        sharedExtendedProperty: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
        showHiddenInvitations: z.stringbool().exactOptional(),
        singleEvents: z.stringbool().exactOptional(),
        syncToken: z.string().exactOptional(),
        timeMax: z.string().exactOptional(),
        timeMin: z.string().exactOptional(),
        timeZone: z.string().exactOptional(),
        updatedMin: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calendars/:calendarId/events',
    describeRoute({
      description: 'Creates an event.',
      operationId: 'calendar.events.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
      ],
      tags: ['events'],
    }),
    validator('param', z.object({ calendarId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        conferenceDataVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1),
          )
          .exactOptional(),
        maxAttendees: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sendNotifications: z.stringbool().exactOptional(),
        sendUpdates: z.enum(['all', 'externalOnly', 'none']).exactOptional(),
        supportsAttachments: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', EventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calendars/:calendarId/events/import',
    describeRoute({
      description:
        'Imports an event. This operation is used to add a private copy of an existing event to a calendar.',
      operationId: 'calendar.events.import',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
      ],
      tags: ['events'],
    }),
    validator('param', z.object({ calendarId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        conferenceDataVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1),
          )
          .exactOptional(),
        supportsAttachments: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', EventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calendars/:calendarId/events/quickAdd',
    describeRoute({
      description: 'Creates an event based on a simple text string.',
      operationId: 'calendar.events.quickAdd',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
      ],
      tags: ['events'],
    }),
    validator('param', z.object({ calendarId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        text: z.string(),
        sendNotifications: z.stringbool().exactOptional(),
        sendUpdates: z.enum(['all', 'externalOnly', 'none']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calendars/:calendarId/events/watch',
    describeRoute({
      description: 'Watch for changes to Events resources.',
      operationId: 'calendar.events.watch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChannelSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
        },
      ],
      tags: ['events'],
    }),
    validator('param', z.object({ calendarId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        alwaysIncludeEmail: z.stringbool().exactOptional(),
        eventTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['default', 'focusTime', 'outOfOffice', 'workingLocation'])),
          )
          .exactOptional(),
        iCalUID: z.string().exactOptional(),
        maxAttendees: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        orderBy: z.enum(['startTime', 'updated']).exactOptional(),
        pageToken: z.string().exactOptional(),
        privateExtendedProperty: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        sharedExtendedProperty: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
        showHiddenInvitations: z.stringbool().exactOptional(),
        singleEvents: z.stringbool().exactOptional(),
        syncToken: z.string().exactOptional(),
        timeMax: z.string().exactOptional(),
        timeMin: z.string().exactOptional(),
        timeZone: z.string().exactOptional(),
        updatedMin: z.string().exactOptional(),
      }),
    ),
    validator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/:calendarId/events/:eventId',
    describeRoute({
      description:
        'Returns an event based on its Google Calendar ID. To retrieve an event using its iCalendar ID, call the events.list method using the iCalUID parameter.',
      operationId: 'calendar.events.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
        },
      ],
      tags: ['events'],
    }),
    validator('param', z.object({ calendarId: z.string(), eventId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        alwaysIncludeEmail: z.stringbool().exactOptional(),
        maxAttendees: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        timeZone: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/calendars/:calendarId/events/:eventId',
    describeRoute({
      description: 'Updates an event.',
      operationId: 'calendar.events.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
      ],
      tags: ['events'],
    }),
    validator('param', z.object({ calendarId: z.string(), eventId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        alwaysIncludeEmail: z.stringbool().exactOptional(),
        conferenceDataVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1),
          )
          .exactOptional(),
        maxAttendees: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sendNotifications: z.stringbool().exactOptional(),
        sendUpdates: z.enum(['all', 'externalOnly', 'none']).exactOptional(),
        supportsAttachments: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', EventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/calendars/:calendarId/events/:eventId',
    describeRoute({
      description: 'Deletes an event.',
      operationId: 'calendar.events.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
      ],
      tags: ['events'],
    }),
    validator('param', z.object({ calendarId: z.string(), eventId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        sendNotifications: z.stringbool().exactOptional(),
        sendUpdates: z.enum(['all', 'externalOnly', 'none']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/calendars/:calendarId/events/:eventId',
    describeRoute({
      description: 'Updates an event. This method supports patch semantics.',
      operationId: 'calendar.events.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
      ],
      tags: ['events'],
    }),
    validator('param', z.object({ calendarId: z.string(), eventId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        alwaysIncludeEmail: z.stringbool().exactOptional(),
        conferenceDataVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1),
          )
          .exactOptional(),
        maxAttendees: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        sendNotifications: z.stringbool().exactOptional(),
        sendUpdates: z.enum(['all', 'externalOnly', 'none']).exactOptional(),
        supportsAttachments: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', EventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/:calendarId/events/:eventId/instances',
    describeRoute({
      description: 'Returns instances of the specified recurring event.',
      operationId: 'calendar.events.instances',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
        },
      ],
      tags: ['events'],
    }),
    validator('param', z.object({ calendarId: z.string(), eventId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        alwaysIncludeEmail: z.stringbool().exactOptional(),
        maxAttendees: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        originalStart: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
        timeMax: z.string().exactOptional(),
        timeMin: z.string().exactOptional(),
        timeZone: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calendars/:calendarId/events/:eventId/move',
    describeRoute({
      description:
        "Moves an event to another calendar, i.e. changes an event's organizer. Note that only default events can be moved; outOfOffice, focusTime and workingLocation events cannot be moved.",
      operationId: 'calendar.events.move',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
        },
      ],
      tags: ['events'],
    }),
    validator('param', z.object({ calendarId: z.string(), eventId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        destination: z.string(),
        sendNotifications: z.stringbool().exactOptional(),
        sendUpdates: z.enum(['all', 'externalOnly', 'none']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
