import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DriveSchema, DriveListSchema } from '../components'

export const drivesHandler = new Hono()
  .get(
    '/drives',
    describeRoute({
      description: "Lists the user's shared drives.",
      operationId: 'drive.drives.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DriveListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
      tags: ['drives'],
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        q: z.string().exactOptional(),
        useDomainAdminAccess: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/drives',
    describeRoute({
      description: 'Creates a shared drive.',
      operationId: 'drive.drives.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DriveSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
      ],
      tags: ['drives'],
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
        requestId: z.string(),
      }),
    ),
    validator('json', DriveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/drives/:driveId',
    describeRoute({
      description: "Gets a shared drive's metadata by ID.",
      operationId: 'drive.drives.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DriveSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
      tags: ['drives'],
    }),
    validator('param', z.object({ driveId: z.string() })),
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
        useDomainAdminAccess: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/drives/:driveId',
    describeRoute({
      description:
        'Permanently deletes a shared drive for which the user is an organizer. The shared drive cannot contain any untrashed items.',
      operationId: 'drive.drives.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
      ],
      tags: ['drives'],
    }),
    validator('param', z.object({ driveId: z.string() })),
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
        allowItemDeletion: z.stringbool().exactOptional(),
        useDomainAdminAccess: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/drives/:driveId',
    describeRoute({
      description: 'Updates the metadata for a shared drive.',
      operationId: 'drive.drives.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DriveSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
      ],
      tags: ['drives'],
    }),
    validator('param', z.object({ driveId: z.string() })),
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
        useDomainAdminAccess: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', DriveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/drives/:driveId/hide',
    describeRoute({
      description: 'Hides a shared drive from the default view.',
      operationId: 'drive.drives.hide',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DriveSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
      ],
      tags: ['drives'],
    }),
    validator('param', z.object({ driveId: z.string() })),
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
  .post(
    '/drives/:driveId/unhide',
    describeRoute({
      description: 'Restores a shared drive to the default view.',
      operationId: 'drive.drives.unhide',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DriveSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
      ],
      tags: ['drives'],
    }),
    validator('param', z.object({ driveId: z.string() })),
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
