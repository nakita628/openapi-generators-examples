import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AclRuleSchema, CalendarSchema, ChannelSchema, EventSchema } from '../components'

export const calendarsHandler = new Hono()
  .post(
    '/calendars',
    sValidator(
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
    sValidator('json', CalendarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/:calendarId',
    sValidator('param', z.object({ calendarId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ calendarId: z.string() })),
    sValidator(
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
    sValidator('json', CalendarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/calendars/:calendarId',
    sValidator('param', z.object({ calendarId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ calendarId: z.string() })),
    sValidator(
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
    sValidator('json', CalendarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/:calendarId/acl',
    sValidator('param', z.object({ calendarId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ calendarId: z.string() })),
    sValidator(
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
    sValidator('json', AclRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calendars/:calendarId/acl/watch',
    sValidator('param', z.object({ calendarId: z.string() })),
    sValidator(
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
    sValidator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/:calendarId/acl/:ruleId',
    sValidator('param', z.object({ calendarId: z.string(), ruleId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ calendarId: z.string(), ruleId: z.string() })),
    sValidator(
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
    sValidator('json', AclRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/calendars/:calendarId/acl/:ruleId',
    sValidator('param', z.object({ calendarId: z.string(), ruleId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ calendarId: z.string(), ruleId: z.string() })),
    sValidator(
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
    sValidator('json', AclRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calendars/:calendarId/clear',
    sValidator('param', z.object({ calendarId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ calendarId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ calendarId: z.string() })),
    sValidator(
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
    sValidator('json', EventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calendars/:calendarId/events/import',
    sValidator('param', z.object({ calendarId: z.string() })),
    sValidator(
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
    sValidator('json', EventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calendars/:calendarId/events/quickAdd',
    sValidator('param', z.object({ calendarId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ calendarId: z.string() })),
    sValidator(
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
    sValidator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/:calendarId/events/:eventId',
    sValidator('param', z.object({ calendarId: z.string(), eventId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ calendarId: z.string(), eventId: z.string() })),
    sValidator(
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
    sValidator('json', EventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/calendars/:calendarId/events/:eventId',
    sValidator('param', z.object({ calendarId: z.string(), eventId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ calendarId: z.string(), eventId: z.string() })),
    sValidator(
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
    sValidator('json', EventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/:calendarId/events/:eventId/instances',
    sValidator('param', z.object({ calendarId: z.string(), eventId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ calendarId: z.string(), eventId: z.string() })),
    sValidator(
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
