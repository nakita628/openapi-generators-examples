import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ChannelSchema,
  CommentSchema,
  FileSchema,
  ModifyLabelsRequestSchema,
  PermissionSchema,
  ReplySchema,
  RevisionSchema,
} from '../components'

export const filesHandler = new Hono()
  .get(
    '/files',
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
        corpora: z.string().exactOptional(),
        corpus: z.enum(['domain', 'user']).exactOptional(),
        driveId: z.string().exactOptional(),
        includeItemsFromAllDrives: z.stringbool().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        includeTeamDriveItems: z.stringbool().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        q: z.string().exactOptional(),
        spaces: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        teamDriveId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files',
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
        enforceSingleParent: z.stringbool().exactOptional(),
        ignoreDefaultVisibility: z.stringbool().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        keepRevisionForever: z.stringbool().exactOptional(),
        ocrLanguage: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        useContentAsIndexableText: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/generateIds',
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
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        space: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/trash',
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
        driveId: z.string().exactOptional(),
        enforceSingleParent: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:fileId',
    sValidator('param', z.object({ fileId: z.string() })),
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
        acknowledgeAbuse: z.stringbool().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:fileId',
    sValidator('param', z.object({ fileId: z.string() })),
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
        enforceSingleParent: z.stringbool().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/files/:fileId',
    sValidator('param', z.object({ fileId: z.string() })),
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
        addParents: z.string().exactOptional(),
        enforceSingleParent: z.stringbool().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        keepRevisionForever: z.stringbool().exactOptional(),
        ocrLanguage: z.string().exactOptional(),
        removeParents: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        useContentAsIndexableText: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:fileId/comments',
    sValidator('param', z.object({ fileId: z.string() })),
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
        includeDeleted: z.stringbool().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        startModifiedTime: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:fileId/comments',
    sValidator('param', z.object({ fileId: z.string() })),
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
    sValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:fileId/comments/:commentId',
    sValidator('param', z.object({ fileId: z.string(), commentId: z.string() })),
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
        includeDeleted: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:fileId/comments/:commentId',
    sValidator('param', z.object({ fileId: z.string(), commentId: z.string() })),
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
    '/files/:fileId/comments/:commentId',
    sValidator('param', z.object({ fileId: z.string(), commentId: z.string() })),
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
    sValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:fileId/comments/:commentId/replies',
    sValidator('param', z.object({ fileId: z.string(), commentId: z.string() })),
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
        includeDeleted: z.stringbool().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:fileId/comments/:commentId/replies',
    sValidator('param', z.object({ fileId: z.string(), commentId: z.string() })),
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
    sValidator('json', ReplySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:fileId/comments/:commentId/replies/:replyId',
    sValidator(
      'param',
      z.object({ fileId: z.string(), commentId: z.string(), replyId: z.string() }),
    ),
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
        includeDeleted: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:fileId/comments/:commentId/replies/:replyId',
    sValidator(
      'param',
      z.object({ fileId: z.string(), commentId: z.string(), replyId: z.string() }),
    ),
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
    '/files/:fileId/comments/:commentId/replies/:replyId',
    sValidator(
      'param',
      z.object({ fileId: z.string(), commentId: z.string(), replyId: z.string() }),
    ),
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
    sValidator('json', ReplySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:fileId/copy',
    sValidator('param', z.object({ fileId: z.string() })),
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
        enforceSingleParent: z.stringbool().exactOptional(),
        ignoreDefaultVisibility: z.stringbool().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        keepRevisionForever: z.stringbool().exactOptional(),
        ocrLanguage: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', FileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:fileId/export',
    sValidator('param', z.object({ fileId: z.string() })),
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
        mimeType: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:fileId/listLabels',
    sValidator('param', z.object({ fileId: z.string() })),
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
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:fileId/modifyLabels',
    sValidator('param', z.object({ fileId: z.string() })),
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
    sValidator('json', ModifyLabelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:fileId/permissions',
    sValidator('param', z.object({ fileId: z.string() })),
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
        includePermissionsForView: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        useDomainAdminAccess: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:fileId/permissions',
    sValidator('param', z.object({ fileId: z.string() })),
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
        emailMessage: z.string().exactOptional(),
        enforceSingleParent: z.stringbool().exactOptional(),
        moveToNewOwnersRoot: z.stringbool().exactOptional(),
        sendNotificationEmail: z.stringbool().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        transferOwnership: z.stringbool().exactOptional(),
        useDomainAdminAccess: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', PermissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:fileId/permissions/:permissionId',
    sValidator('param', z.object({ fileId: z.string(), permissionId: z.string() })),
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
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        useDomainAdminAccess: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:fileId/permissions/:permissionId',
    sValidator('param', z.object({ fileId: z.string(), permissionId: z.string() })),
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
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        useDomainAdminAccess: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/files/:fileId/permissions/:permissionId',
    sValidator('param', z.object({ fileId: z.string(), permissionId: z.string() })),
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
        removeExpiration: z.stringbool().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
        transferOwnership: z.stringbool().exactOptional(),
        useDomainAdminAccess: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', PermissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:fileId/revisions',
    sValidator('param', z.object({ fileId: z.string() })),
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:fileId/revisions/:revisionId',
    sValidator('param', z.object({ fileId: z.string(), revisionId: z.string() })),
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
        acknowledgeAbuse: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:fileId/revisions/:revisionId',
    sValidator('param', z.object({ fileId: z.string(), revisionId: z.string() })),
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
    '/files/:fileId/revisions/:revisionId',
    sValidator('param', z.object({ fileId: z.string(), revisionId: z.string() })),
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
    sValidator('json', RevisionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:fileId/watch',
    sValidator('param', z.object({ fileId: z.string() })),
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
        acknowledgeAbuse: z.stringbool().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        supportsAllDrives: z.stringbool().exactOptional(),
        supportsTeamDrives: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
