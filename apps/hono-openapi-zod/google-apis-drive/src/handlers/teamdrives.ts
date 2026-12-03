import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { TeamDriveSchema, TeamDriveListSchema } from '../components'

export const teamdrivesHandler = new Hono()
  .get(
    '/teamdrives',
    describeRoute({
      description: 'Deprecated use drives.list instead.',
      operationId: 'drive.teamdrives.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TeamDriveListSchema) } },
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
      tags: ['teamdrives'],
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
    '/teamdrives',
    describeRoute({
      description: 'Deprecated use drives.create instead.',
      operationId: 'drive.teamdrives.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TeamDriveSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
      ],
      tags: ['teamdrives'],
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
    validator('json', TeamDriveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teamdrives/:teamDriveId',
    describeRoute({
      description: 'Deprecated use drives.get instead.',
      operationId: 'drive.teamdrives.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TeamDriveSchema) } },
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
      tags: ['teamdrives'],
    }),
    validator('param', z.object({ teamDriveId: z.string() })),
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
    '/teamdrives/:teamDriveId',
    describeRoute({
      description: 'Deprecated use drives.delete instead.',
      operationId: 'drive.teamdrives.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
      ],
      tags: ['teamdrives'],
    }),
    validator('param', z.object({ teamDriveId: z.string() })),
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
    '/teamdrives/:teamDriveId',
    describeRoute({
      description: 'Deprecated use drives.update instead',
      operationId: 'drive.teamdrives.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TeamDriveSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
      ],
      tags: ['teamdrives'],
    }),
    validator('param', z.object({ teamDriveId: z.string() })),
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
    validator('json', TeamDriveSchema),
    (c) => { throw new Error('Not implemented') },
  )
