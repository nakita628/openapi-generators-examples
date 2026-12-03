import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CalendarListSchema,
  CalendarListEntrySchema,
  ChannelSchema,
  SettingSchema,
  SettingsSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/me/calendarList',
    describeRoute({
      description: "Returns the calendars on the user's calendar list.",
      operationId: 'calendar.calendarList.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CalendarListSchema) } },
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
      tags: ['calendarList'],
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
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        minAccessRole: z.enum(['freeBusyReader', 'owner', 'reader', 'writer']).exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
        showHidden: z.stringbool().exactOptional(),
        syncToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/calendarList',
    describeRoute({
      description: "Inserts an existing calendar into the user's calendar list.",
      operationId: 'calendar.calendarList.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CalendarListEntrySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
      tags: ['calendarList'],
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
        colorRgbFormat: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', CalendarListEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/calendarList/watch',
    describeRoute({
      description: 'Watch for changes to CalendarList resources.',
      operationId: 'calendar.calendarList.watch',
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
          Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
        },
      ],
      tags: ['calendarList'],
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
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        minAccessRole: z.enum(['freeBusyReader', 'owner', 'reader', 'writer']).exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
        showHidden: z.stringbool().exactOptional(),
        syncToken: z.string().exactOptional(),
      }),
    ),
    validator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/calendarList/:calendarId',
    describeRoute({
      description: "Returns a calendar from the user's calendar list.",
      operationId: 'calendar.calendarList.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CalendarListEntrySchema) } },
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
      tags: ['calendarList'],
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
    '/users/me/calendarList/:calendarId',
    describeRoute({
      description: "Updates an existing calendar on the user's calendar list.",
      operationId: 'calendar.calendarList.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CalendarListEntrySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
      tags: ['calendarList'],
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
        colorRgbFormat: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', CalendarListEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/me/calendarList/:calendarId',
    describeRoute({
      description: "Removes a calendar from the user's calendar list.",
      operationId: 'calendar.calendarList.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
      tags: ['calendarList'],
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
    '/users/me/calendarList/:calendarId',
    describeRoute({
      description:
        "Updates an existing calendar on the user's calendar list. This method supports patch semantics.",
      operationId: 'calendar.calendarList.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CalendarListEntrySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar'],
        },
      ],
      tags: ['calendarList'],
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
        colorRgbFormat: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', CalendarListEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/settings',
    describeRoute({
      description: 'Returns all user settings for the authenticated user.',
      operationId: 'calendar.settings.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SettingsSchema) } },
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
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.settings.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.settings.readonly'],
        },
      ],
      tags: ['settings'],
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
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        syncToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/settings/watch',
    describeRoute({
      description: 'Watch for changes to Settings resources.',
      operationId: 'calendar.settings.watch',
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
          Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.settings.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.settings.readonly'],
        },
      ],
      tags: ['settings'],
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
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        syncToken: z.string().exactOptional(),
      }),
    ),
    validator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/settings/:setting',
    describeRoute({
      description: 'Returns a single user setting.',
      operationId: 'calendar.settings.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SettingSchema) } },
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
        {
          Oauth2: ['https://www.googleapis.com/auth/calendar.settings.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/calendar.settings.readonly'],
        },
      ],
      tags: ['settings'],
    }),
    validator('param', z.object({ setting: z.string() })),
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
