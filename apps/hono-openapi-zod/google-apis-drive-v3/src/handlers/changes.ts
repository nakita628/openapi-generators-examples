import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ChangeListSchema, ChannelSchema, StartPageTokenSchema } from '../components'

export const changesHandler = new Hono()
  .get(
    '/changes',
    describeRoute({
      description: 'Lists the changes for a user or shared drive.',
      operationId: 'drive.changes.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChangeListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.photos.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.photos.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
      tags: ['changes'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageToken: z.string(),
        driveId: z.string().exactOptional(),
        includeCorpusRemovals: z.stringbool().exactOptional(),
        includeItemsFromAllDrives: z.stringbool().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        includeRemoved: z.stringbool().exactOptional(),
        includeTeamDriveItems: z.stringbool().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        restrictToMyDrive: z.stringbool().exactOptional(),
        spaces: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        teamDriveId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/changes/startPageToken',
    describeRoute({
      description: 'Gets the starting pageToken for listing future changes.',
      operationId: 'drive.changes.getStartPageToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StartPageTokenSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.photos.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.photos.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
      tags: ['changes'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        driveId: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        teamDriveId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/changes/watch',
    describeRoute({
      description: 'Subscribes to changes for a user.',
      operationId: 'drive.changes.watch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChannelSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.photos.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.photos.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
      tags: ['changes'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageToken: z.string(),
        driveId: z.string().exactOptional(),
        includeCorpusRemovals: z.stringbool().exactOptional(),
        includeItemsFromAllDrives: z.stringbool().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        includeRemoved: z.stringbool().exactOptional(),
        includeTeamDriveItems: z.stringbool().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        restrictToMyDrive: z.stringbool().exactOptional(),
        spaces: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        teamDriveId: z.string().exactOptional(),
      }),
    ),
    validator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
