import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AbuseStateSetSchema,
  AddUserSchema,
  ImportVideosInChannelCreateSchema,
  LiveVideoUpdateSchema,
  NotificationSettingValueSchema,
  OAuthTokenPasswordSchema,
  OAuthTokenRefreshTokenSchema,
  PlaybackMetricCreateSchema,
  PredefinedAbuseReasonsSchema,
  RegisterUserSchema,
  SendClientLogSchema,
  UUIDv4Schema,
  UpdateMeSchema,
  UpdateUserSchema,
  UserRegistrationAcceptOrRejectSchema,
  UserRegistrationRequestSchema,
  UserViewingVideoSchema,
  VideoChannelCreateSchema,
  VideoChannelSyncCreateSchema,
  VideoChannelUpdateSchema,
  VideoLanguageSetSchema,
  VideoUploadRequestResumableSchema,
  IdSchema,
  ShortUUIDSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/abuses',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        predefinedReason: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'violentOrAbusive',
                  'hatefulOrAbusive',
                  'spamOrMisleading',
                  'privacy',
                  'rights',
                  'serverRules',
                  'thumbnails',
                  'captions',
                ]),
              )
              .max(8),
          )
          .meta({ description: 'Reason categories that help triage reports' })
          .exactOptional(),
        search: z.string().exactOptional(),
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({ description: 'The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)' })
          .exactOptional(),
        searchReporter: z.string().exactOptional(),
        searchReportee: z.string().exactOptional(),
        searchVideo: z.string().exactOptional(),
        searchVideoChannel: z.string().exactOptional(),
        videoIs: z.enum(['deleted', 'blacklisted']).exactOptional(),
        filter: z.enum(['video', 'comment', 'account']).exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z.enum(['-id', '-createdAt', '-state']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abuses',
    sValidator(
      'json',
      z.object({
        account: z
          .object({ id: z.int().meta({ description: 'Account id to report' }).exactOptional() })
          .exactOptional(),
        comment: z
          .object({ id: IdSchema.meta({ description: 'Comment id to report' }).exactOptional() })
          .exactOptional(),
        predefinedReasons: PredefinedAbuseReasonsSchema.exactOptional(),
        reason: z
          .string()
          .min(2)
          .max(3000)
          .meta({ description: 'Reason why the user reports this video' }),
        video: z
          .object({
            endAt: z
              .int()
              .min(0)
              .meta({ description: 'Timestamp in the video that marks the ending of the report' })
              .exactOptional(),
            id: z.unknown().meta({ description: 'Video id to report' }).exactOptional(),
            startAt: z
              .int()
              .min(0)
              .meta({
                description: 'Timestamp in the video that marks the beginning of the report',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/abuses/:abuseId',
    sValidator(
      'param',
      z.object({
        abuseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        moderationComment: z
          .string()
          .min(2)
          .max(3000)
          .meta({ description: 'Update the report comment visible only to the moderation team' })
          .exactOptional(),
        state: AbuseStateSetSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/abuses/:abuseId',
    sValidator(
      'param',
      z.object({
        abuseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abuses/:abuseId/messages',
    sValidator(
      'param',
      z.object({
        abuseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abuses/:abuseId/messages',
    sValidator(
      'param',
      z.object({
        abuseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    sValidator(
      'json',
      z.object({ message: z.string().min(2).max(3000).meta({ description: 'Message to send' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/abuses/:abuseId/messages/:abuseMessageId',
    sValidator(
      'param',
      z.object({
        abuseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
        abuseMessageId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name',
    sValidator(
      'param',
      z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/followers',
    sValidator(
      'param',
      z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z.literal('createdAt').exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/ratings',
    sValidator(
      'param',
      z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        rating: z.enum(['like', 'dislike']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/video-channel-syncs',
    sValidator(
      'param',
      z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/video-channels',
    sValidator(
      'param',
      z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        withStats: z.stringbool().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/video-playlists',
    sValidator(
      'param',
      z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        search: z.string().exactOptional(),
        playlistType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2)]),
          )
          .meta({ description: 'The video playlist type (Regular = `1`, Watch Later = `2`)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:name/videos',
    sValidator(
      'param',
      z.object({ name: z.string().meta({ examples: ['chocobozzz | chocobozzz@example.org'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        categoryOneOf: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'category id of the video (see [/videos/categories](#operation/getCategories))',
                examples: [15],
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'category id of the video (see [/videos/categories](#operation/getCategories))',
                    examples: [15],
                  }),
              ),
            ),
          ])
          .exactOptional(),
        isLive: z.stringbool().exactOptional(),
        tagsOneOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).max(5),
            ),
          ])
          .exactOptional(),
        tagsAllOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        licenceOneOf: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'licence id of the video (see [/videos/licences](#operation/getLicences))',
                examples: [2],
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'licence id of the video (see [/videos/licences](#operation/getLicences))',
                    examples: [2],
                  }),
              ),
            ),
          ])
          .exactOptional(),
        languageOneOf: z
          .union([
            VideoLanguageSetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoLanguageSetSchema),
            ),
          ])
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)]),
          )
          .exactOptional(),
        privacyOneOf: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          })
          .exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebtorrentFiles: z.stringbool().exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .enum([
            'name',
            '-duration',
            '-createdAt',
            '-publishedAt',
            '-views',
            '-likes',
            '-trending',
            '-hot',
            '-best',
          ])
          .meta({
            description:
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/blocklist/status',
    sValidator(
      'query',
      z.object({
        accounts: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        hosts: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/config', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/config/about', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/config/custom', (c) => { throw new Error('Not implemented') })
  .put('/api/v1/config/custom', (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/config/custom', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/custom-pages/homepage/instance', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/custom-pages/homepage/instance',
    sValidator(
      'json',
      z.object({
        content: z
          .string()
          .meta({ description: 'content of the homepage, that will be injected in the client' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/jobs/pause', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/jobs/resume', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/jobs/:state',
    sValidator(
      'param',
      z.object({ state: z.enum(['', 'active', 'completed', 'failed', 'waiting', 'delayed']) }),
    ),
    sValidator(
      'query',
      z.object({
        jobType: z
          .enum([
            'activitypub-follow',
            'activitypub-http-broadcast',
            'activitypub-http-fetcher',
            'activitypub-http-unicast',
            'email',
            'video-transcoding',
            'video-file-import',
            'video-import',
            'videos-views-stats',
            'activitypub-refresher',
            'video-redundancy',
            'video-live-ending',
            'video-channel-import',
          ])
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/metrics/playback', sValidator('json', PlaybackMetricCreateSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/oauth-clients/local', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/plugins',
    sValidator(
      'query',
      z.object({
        pluginType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        uninstalled: z.stringbool().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plugins/available',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        pluginType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        currentPeerTubeEngine: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plugins/install',
    sValidator(
      'json',
      z.xor([
        z.strictObject({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }),
        z.strictObject({ path: z.string() }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plugins/uninstall',
    sValidator(
      'json',
      z.object({
        npmName: z
          .string()
          .meta({
            description: 'name of the plugin/theme in its package.json',
            examples: ['peertube-plugin-auth-ldap'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plugins/update',
    sValidator(
      'json',
      z.xor([
        z.strictObject({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }),
        z.strictObject({ path: z.string() }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plugins/:npmName',
    sValidator(
      'param',
      z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plugins/:npmName/public-settings',
    sValidator(
      'param',
      z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plugins/:npmName/registered-settings',
    sValidator(
      'param',
      z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/plugins/:npmName/settings',
    sValidator(
      'param',
      z.object({ npmName: z.string().meta({ examples: ['peertube-plugin-auth-ldap'] }) }),
    ),
    sValidator('json', z.object({ settings: z.any().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/search/video-channels',
    sValidator(
      'query',
      z.object({
        search: z.string(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        searchTarget: z.enum(['local', 'search-index']).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/search/video-playlists',
    sValidator(
      'query',
      z.object({
        search: z.string(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        searchTarget: z.enum(['local', 'search-index']).exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/search/videos',
    sValidator(
      'query',
      z.object({
        search: z.string(),
        categoryOneOf: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'category id of the video (see [/videos/categories](#operation/getCategories))',
                examples: [15],
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'category id of the video (see [/videos/categories](#operation/getCategories))',
                    examples: [15],
                  }),
              ),
            ),
          ])
          .exactOptional(),
        isLive: z.stringbool().exactOptional(),
        tagsOneOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).max(5),
            ),
          ])
          .exactOptional(),
        tagsAllOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        licenceOneOf: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'licence id of the video (see [/videos/licences](#operation/getLicences))',
                examples: [2],
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'licence id of the video (see [/videos/licences](#operation/getLicences))',
                    examples: [2],
                  }),
              ),
            ),
          ])
          .exactOptional(),
        languageOneOf: z
          .union([
            VideoLanguageSetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoLanguageSetSchema),
            ),
          ])
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)]),
          )
          .exactOptional(),
        privacyOneOf: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          })
          .exactOptional(),
        uuids: z.any().exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebtorrentFiles: z.stringbool().exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        searchTarget: z.enum(['local', 'search-index']).exactOptional(),
        sort: z
          .enum(['name', '-duration', '-createdAt', '-publishedAt', '-views', '-likes', '-match'])
          .exactOptional(),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        originallyPublishedStartDate: z.iso.datetime({ offset: true }).exactOptional(),
        originallyPublishedEndDate: z.iso.datetime({ offset: true }).exactOptional(),
        durationMin: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        durationMax: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/server/audit-logs', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/server/blocklist/accounts',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/blocklist/accounts',
    sValidator(
      'json',
      z.object({
        accountName: z
          .string()
          .meta({
            description: 'account to block, in the form `username@domain`',
            examples: ['chocobozzz@example.org'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/server/blocklist/accounts/:accountName',
    sValidator('param', z.object({ accountName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/blocklist/servers',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/blocklist/servers',
    sValidator(
      'json',
      z.object({ host: z.hostname().meta({ description: 'server domain to block' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/server/blocklist/servers/:host',
    sValidator('param', z.object({ host: z.hostname() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/followers',
    sValidator(
      'query',
      z.object({
        state: z.enum(['pending', 'accepted']).exactOptional(),
        actorType: z
          .enum(['Person', 'Application', 'Group', 'Service', 'Organization'])
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/server/followers/:nameWithHost',
    sValidator('param', z.object({ nameWithHost: z.email() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/followers/:nameWithHost/accept',
    sValidator('param', z.object({ nameWithHost: z.email() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/followers/:nameWithHost/reject',
    sValidator('param', z.object({ nameWithHost: z.email() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/server/following',
    sValidator(
      'query',
      z.object({
        state: z.enum(['pending', 'accepted']).exactOptional(),
        actorType: z
          .enum(['Person', 'Application', 'Group', 'Service', 'Organization'])
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/following',
    sValidator(
      'json',
      z.object({
        handles: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        hosts: z
          .array(z.hostname())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/server/following/:hostOrHandle',
    sValidator('param', z.object({ hostOrHandle: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/server/logs', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/server/logs/client', sValidator('json', SendClientLogSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/server/redundancy/videos',
    sValidator(
      'query',
      z.object({
        target: z.enum(['my-videos', 'remote-videos']),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z.literal('name').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/server/redundancy/videos',
    sValidator('json', z.object({ videoId: z.unknown() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/server/redundancy/videos/:redundancyId',
    sValidator('param', z.object({ redundancyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/server/redundancy/:host',
    sValidator('param', z.object({ host: z.hostname() })),
    sValidator(
      'json',
      z.object({
        redundancyAllowed: z
          .boolean()
          .meta({ description: "allow mirroring of the host's local videos" }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/server/stats', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/users',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        blocked: z.stringbool().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z.enum(['-id', '-username', '-createdAt']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/users', sValidator('json', AddUserSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/users/ask-send-verify-email',
    sValidator('json', z.object({ email: z.string().meta({ description: 'User email' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/users/me', (c) => { throw new Error('Not implemented') })
  .put('/api/v1/users/me', sValidator('json', UpdateMeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/users/me/abuses',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({ description: 'The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)' })
          .exactOptional(),
        sort: z.enum(['-id', '-createdAt', '-state']).exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/users/me/avatar', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/users/me/avatar/pick',
    sValidator(
      'form',
      z.object({
        avatarfile: z.file().meta({ description: 'The file to upload' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/history/videos',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/me/history/videos/remove',
    sValidator(
      'form',
      z.object({
        beforeDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'history before this date will be deleted' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/me/history/videos/:videoId',
    sValidator(
      'param',
      z.object({
        videoId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/users/me/notification-settings',
    sValidator(
      'json',
      z.object({
        abuseAsModerator: NotificationSettingValueSchema.exactOptional(),
        autoInstanceFollowing: NotificationSettingValueSchema.exactOptional(),
        blacklistOnMyVideo: NotificationSettingValueSchema.exactOptional(),
        commentMention: NotificationSettingValueSchema.exactOptional(),
        myVideoImportFinished: NotificationSettingValueSchema.exactOptional(),
        myVideoPublished: NotificationSettingValueSchema.exactOptional(),
        newCommentOnMyVideo: NotificationSettingValueSchema.exactOptional(),
        newFollow: NotificationSettingValueSchema.exactOptional(),
        newInstanceFollower: NotificationSettingValueSchema.exactOptional(),
        newUserRegistration: NotificationSettingValueSchema.exactOptional(),
        newVideoFromSubscription: NotificationSettingValueSchema.exactOptional(),
        videoAutoBlacklistAsModerator: NotificationSettingValueSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/notifications',
    sValidator(
      'query',
      z.object({
        unread: z.stringbool().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/me/notifications/read',
    sValidator(
      'json',
      z.object({
        ids: z.array(z.int()).meta({ description: 'ids of the notifications to mark as read' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/users/me/notifications/read-all', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/users/me/subscriptions',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/me/subscriptions',
    sValidator(
      'json',
      z.object({ uri: z.url().meta({ description: 'uri of the video channels to subscribe to' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/subscriptions/exist',
    sValidator(
      'query',
      z.object({
        uris: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.url()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/subscriptions/videos',
    sValidator(
      'query',
      z.object({
        categoryOneOf: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'category id of the video (see [/videos/categories](#operation/getCategories))',
                examples: [15],
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'category id of the video (see [/videos/categories](#operation/getCategories))',
                    examples: [15],
                  }),
              ),
            ),
          ])
          .exactOptional(),
        isLive: z.stringbool().exactOptional(),
        tagsOneOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).max(5),
            ),
          ])
          .exactOptional(),
        tagsAllOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        licenceOneOf: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'licence id of the video (see [/videos/licences](#operation/getLicences))',
                examples: [2],
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'licence id of the video (see [/videos/licences](#operation/getLicences))',
                    examples: [2],
                  }),
              ),
            ),
          ])
          .exactOptional(),
        languageOneOf: z
          .union([
            VideoLanguageSetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoLanguageSetSchema),
            ),
          ])
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)]),
          )
          .exactOptional(),
        privacyOneOf: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          })
          .exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebtorrentFiles: z.stringbool().exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .enum([
            'name',
            '-duration',
            '-createdAt',
            '-publishedAt',
            '-views',
            '-likes',
            '-trending',
            '-hot',
            '-best',
          ])
          .meta({
            description:
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/subscriptions/:subscriptionHandle',
    sValidator(
      'param',
      z.object({
        subscriptionHandle: z
          .string()
          .meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/me/subscriptions/:subscriptionHandle',
    sValidator(
      'param',
      z.object({
        subscriptionHandle: z
          .string()
          .meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/video-playlists/videos-exist',
    sValidator(
      'query',
      z.object({
        videoIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .meta({ examples: [42] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/users/me/video-quota-used', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/users/me/videos',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/videos/imports',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        targetUrl: z.string().exactOptional(),
        videoChannelSyncId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/me/videos/:videoId/rating',
    sValidator(
      'param',
      z.object({
        videoId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/users/register', sValidator('json', RegisterUserSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/users/registrations',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.enum(['-createdAt', 'createdAt', 'state', '-state']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/registrations/ask-send-verify-email',
    sValidator('json', z.object({ email: z.string().meta({ description: 'Registration email' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/registrations/request',
    sValidator('json', UserRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/registrations/:registrationId',
    sValidator(
      'param',
      z.object({
        registrationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/registrations/:registrationId/accept',
    sValidator(
      'param',
      z.object({
        registrationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    sValidator('json', UserRegistrationAcceptOrRejectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/registrations/:registrationId/reject',
    sValidator(
      'param',
      z.object({
        registrationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    sValidator('json', UserRegistrationAcceptOrRejectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/registrations/:registrationId/verify-email',
    sValidator(
      'param',
      z.object({
        registrationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    sValidator('json', z.object({ verificationString: z.url() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/users/revoke-token', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/users/token',
    sValidator(
      'form',
      z.union([
        z.intersection(OAuthTokenPasswordSchema, z.object({ grant_type: z.literal('password') })),
        z.intersection(
          OAuthTokenRefreshTokenSchema,
          z.object({ grant_type: z.literal('refresh_token') }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    sValidator('query', z.object({ withStats: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/users/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    sValidator('json', UpdateUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:id/two-factor/confirm-request',
    sValidator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        otpToken: z.string().meta({ description: 'OTP token generated by the app' }),
        requestToken: z.string().meta({ description: 'Token to identify the two factor request' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:id/two-factor/disable',
    sValidator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        currentPassword: z
          .string()
          .meta({ description: 'Password of the currently authenticated user' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:id/two-factor/request',
    sValidator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        currentPassword: z
          .string()
          .meta({ description: 'Password of the currently authenticated user' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:id/verify-email',
    sValidator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    sValidator(
      'json',
      z.object({ isPendingEmail: z.boolean().exactOptional(), verificationString: z.url() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/video-channel-syncs', sValidator('json', VideoChannelSyncCreateSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v1/video-channel-syncs/:channelSyncId',
    sValidator(
      'param',
      z.object({
        channelSyncId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-channel-syncs/:channelSyncId/sync',
    sValidator(
      'param',
      z.object({
        channelSyncId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-channels',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/video-channels', sValidator('json', VideoChannelCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/video-channels/:channelHandle',
    sValidator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/video-channels/:channelHandle',
    sValidator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    sValidator('json', VideoChannelUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/video-channels/:channelHandle',
    sValidator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/video-channels/:channelHandle/avatar',
    sValidator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-channels/:channelHandle/avatar/pick',
    sValidator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        avatarfile: z.file().meta({ description: 'The file to upload.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/video-channels/:channelHandle/banner',
    sValidator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-channels/:channelHandle/banner/pick',
    sValidator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        bannerfile: z.file().meta({ description: 'The file to upload.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-channels/:channelHandle/followers',
    sValidator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z.literal('createdAt').exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-channels/:channelHandle/import-videos',
    sValidator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    sValidator('json', ImportVideosInChannelCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-channels/:channelHandle/video-playlists',
    sValidator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        playlistType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2)]),
          )
          .meta({ description: 'The video playlist type (Regular = `1`, Watch Later = `2`)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-channels/:channelHandle/videos',
    sValidator(
      'param',
      z.object({
        channelHandle: z.string().meta({ examples: ['my_username | my_username@example.com'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        categoryOneOf: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'category id of the video (see [/videos/categories](#operation/getCategories))',
                examples: [15],
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'category id of the video (see [/videos/categories](#operation/getCategories))',
                    examples: [15],
                  }),
              ),
            ),
          ])
          .exactOptional(),
        isLive: z.stringbool().exactOptional(),
        tagsOneOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).max(5),
            ),
          ])
          .exactOptional(),
        tagsAllOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        licenceOneOf: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'licence id of the video (see [/videos/licences](#operation/getLicences))',
                examples: [2],
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'licence id of the video (see [/videos/licences](#operation/getLicences))',
                    examples: [2],
                  }),
              ),
            ),
          ])
          .exactOptional(),
        languageOneOf: z
          .union([
            VideoLanguageSetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoLanguageSetSchema),
            ),
          ])
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)]),
          )
          .exactOptional(),
        privacyOneOf: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          })
          .exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebtorrentFiles: z.stringbool().exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .enum([
            'name',
            '-duration',
            '-createdAt',
            '-publishedAt',
            '-views',
            '-likes',
            '-trending',
            '-hot',
            '-best',
          ])
          .meta({
            description:
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-playlists',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        playlistType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2)]),
          )
          .meta({ description: 'The video playlist type (Regular = `1`, Watch Later = `2`)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-playlists',
    sValidator(
      'form',
      z.object({
        description: z
          .string()
          .min(3)
          .max(1000)
          .meta({ description: 'Video playlist description' })
          .exactOptional(),
        displayName: z
          .string()
          .min(1)
          .max(120)
          .meta({ description: 'Video playlist display name' }),
        privacy: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({ description: 'Video playlist privacy policy (see [/video-playlists/privacies])' })
          .exactOptional(),
        thumbnailfile: z
          .file()
          .meta({ description: 'Video playlist thumbnail file' })
          .exactOptional(),
        videoChannelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] })
          .meta({ description: 'Video channel in which the playlist will be published' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/video-playlists/privacies', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/video-playlists/:playlistId',
    sValidator(
      'param',
      z.object({
        playlistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/video-playlists/:playlistId',
    sValidator(
      'param',
      z.object({
        playlistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        description: z.string().meta({ description: 'Video playlist description' }).exactOptional(),
        displayName: z
          .string()
          .min(1)
          .max(120)
          .meta({ description: 'Video playlist display name' })
          .exactOptional(),
        privacy: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({ description: 'Video playlist privacy policy (see [/video-playlists/privacies])' })
          .exactOptional(),
        thumbnailfile: z
          .file()
          .meta({ description: 'Video playlist thumbnail file' })
          .exactOptional(),
        videoChannelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] })
          .meta({ description: 'Video channel in which the playlist will be published' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/video-playlists/:playlistId',
    sValidator(
      'param',
      z.object({
        playlistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/video-playlists/:playlistId/videos',
    sValidator(
      'param',
      z.object({
        playlistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-playlists/:playlistId/videos',
    sValidator(
      'param',
      z.object({
        playlistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        startTimestamp: z
          .int()
          .meta({ description: 'Start the video at this specific timestamp' })
          .exactOptional(),
        stopTimestamp: z
          .int()
          .meta({ description: 'Stop the video at this specific timestamp' })
          .exactOptional(),
        videoId: z
          .xor([z.unknown(), z.unknown()])
          .meta({ description: 'Video to add in the playlist' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-playlists/:playlistId/videos/reorder',
    sValidator(
      'param',
      z.object({
        playlistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        insertAfterPosition: z
          .int()
          .min(0)
          .meta({
            description:
              'New position for the block to reorder, to add the block before the first element',
          }),
        reorderLength: z
          .int()
          .min(1)
          .meta({ description: 'How many element from `startPosition` to reorder' })
          .exactOptional(),
        startPosition: z
          .int()
          .min(1)
          .meta({ description: 'Start position of the element to reorder' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/video-playlists/:playlistId/videos/:playlistElementId',
    sValidator(
      'param',
      z.object({
        playlistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
        playlistElementId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        startTimestamp: z
          .int()
          .meta({ description: 'Start the video at this specific timestamp' })
          .exactOptional(),
        stopTimestamp: z
          .int()
          .meta({ description: 'Stop the video at this specific timestamp' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/video-playlists/:playlistId/videos/:playlistElementId',
    sValidator(
      'param',
      z.object({
        playlistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
        playlistElementId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos',
    sValidator(
      'query',
      z.object({
        categoryOneOf: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'category id of the video (see [/videos/categories](#operation/getCategories))',
                examples: [15],
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'category id of the video (see [/videos/categories](#operation/getCategories))',
                    examples: [15],
                  }),
              ),
            ),
          ])
          .exactOptional(),
        isLive: z.stringbool().exactOptional(),
        tagsOneOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).max(5),
            ),
          ])
          .exactOptional(),
        tagsAllOf: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        licenceOneOf: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'licence id of the video (see [/videos/licences](#operation/getLicences))',
                examples: [2],
              }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'licence id of the video (see [/videos/licences](#operation/getLicences))',
                    examples: [2],
                  }),
              ),
            ),
          ])
          .exactOptional(),
        languageOneOf: z
          .union([
            VideoLanguageSetSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoLanguageSetSchema),
            ),
          ])
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)]),
          )
          .exactOptional(),
        privacyOneOf: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          })
          .exactOptional(),
        hasHLSFiles: z.stringbool().exactOptional(),
        hasWebtorrentFiles: z.stringbool().exactOptional(),
        skipCount: z.enum(['true', 'false']).default('false').exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .enum([
            'name',
            '-duration',
            '-createdAt',
            '-publishedAt',
            '-views',
            '-likes',
            '-trending',
            '-hot',
            '-best',
          ])
          .meta({
            description:
              'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/blacklist',
    sValidator(
      'query',
      z.object({
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2)]),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z
          .enum([
            '-id',
            'name',
            '-duration',
            '-views',
            '-likes',
            '-dislikes',
            '-uuid',
            '-createdAt',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/videos/categories', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/videos/imports',
    sValidator(
      'form',
      z.intersection(
        z.union([
          z.object({ targetUrl: z.unknown() }),
          z.object({ magnetUri: z.unknown() }),
          z.object({ torrentfile: z.unknown() }),
        ]),
        z.object({
          category: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'category id of the video (see [/videos/categories](#operation/getCategories))',
              examples: [15],
            })
            .exactOptional(),
          channelId: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ description: 'Channel id that will contain this video', examples: [3] }),
          commentsEnabled: z
            .stringbool()
            .meta({ description: 'Enable or disable comments for this video' })
            .exactOptional(),
          description: z
            .string()
            .meta({
              description: 'Video description',
              examples: [
                '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
              ],
            })
            .exactOptional(),
          downloadEnabled: z
            .stringbool()
            .meta({ description: 'Enable or disable downloading for this video' })
            .exactOptional(),
          language: VideoLanguageSetSchema.exactOptional(),
          licence: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'licence id of the video (see [/videos/licences](#operation/getLicences))',
              examples: [2],
            })
            .exactOptional(),
          name: z
            .string()
            .min(3)
            .max(120)
            .meta({ description: 'Video name', examples: ['What is PeerTube?'] }),
          nsfw: z
            .stringbool()
            .meta({ description: 'Whether or not this video contains sensitive content' })
            .exactOptional(),
          originallyPublishedAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Date when the content was originally published' })
            .exactOptional(),
          previewfile: z.file().meta({ description: 'Video preview file' }).exactOptional(),
          privacy: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
            )
            .meta({
              description:
                'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
            })
            .exactOptional(),
          scheduleUpdate: z
            .object({
              privacy: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
                )
                .meta({
                  description:
                    'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
                })
                .exactOptional(),
              updateAt: z.iso.date().meta({ description: 'When to update the video' }),
            })
            .exactOptional(),
          support: z
            .string()
            .meta({
              description: 'A text tell the audience how to support the video creator',
              examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
            })
            .exactOptional(),
          tags: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(z.string().min(2).max(30))
                .min(1)
                .max(5)
                .refine((val) => new Set(val).size === val.length),
            )
            .meta({
              description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
              examples: [['framasoft', 'peertube']],
            })
            .exactOptional(),
          thumbnailfile: z.file().meta({ description: 'Video thumbnail file' }).exactOptional(),
          waitTranscoding: z
            .stringbool()
            .meta({ description: 'Whether or not we wait transcoding before publish the video' })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/imports/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/imports/:id/cancel',
    sValidator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/videos/languages', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/videos/licences', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/videos/live',
    sValidator(
      'form',
      z.object({
        category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'category id of the video (see [/videos/categories](#operation/getCategories))',
            examples: [15],
          })
          .exactOptional(),
        channelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Channel id that will contain this live video' }),
        commentsEnabled: z
          .stringbool()
          .meta({ description: 'Enable or disable comments for this live video/replay' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Live video/replay description' })
          .exactOptional(),
        downloadEnabled: z
          .stringbool()
          .meta({ description: 'Enable or disable downloading for the replay of this live video' })
          .exactOptional(),
        language: VideoLanguageSetSchema.exactOptional(),
        latencyMode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({ description: 'User can select live latency mode if enabled by the instance' })
          .exactOptional(),
        licence: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'licence id of the video (see [/videos/licences](#operation/getLicences))',
            examples: [2],
          })
          .exactOptional(),
        name: z.string().min(3).max(120).meta({ description: 'Live video/replay name' }),
        nsfw: z
          .stringbool()
          .meta({ description: 'Whether or not this live video/replay contains sensitive content' })
          .exactOptional(),
        permanentLive: z
          .stringbool()
          .meta({ description: 'User can stream multiple times in a permanent live' })
          .exactOptional(),
        previewfile: z
          .file()
          .meta({ description: 'Live video/replay preview file' })
          .exactOptional(),
        privacy: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          })
          .exactOptional(),
        saveReplay: z.stringbool().exactOptional(),
        support: z
          .string()
          .meta({
            description: 'A text tell the audience how to support the creator',
            examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
          })
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().min(2).max(30)).min(1).max(5),
          )
          .meta({
            description: 'Live video/replay tags (maximum 5 tags each between 2 and 30 characters)',
          })
          .exactOptional(),
        thumbnailfile: z
          .file()
          .meta({ description: 'Live video/replay thumbnail file' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/live/:id',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/videos/live/:id',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    sValidator('json', LiveVideoUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/live/:id/sessions',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/videos/ownership', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/videos/ownership/:id/accept',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/ownership/:id/refuse',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/videos/privacies', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/videos/upload',
    sValidator(
      'form',
      z.intersection(
        z.object({
          category: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'category id of the video (see [/videos/categories](#operation/getCategories))',
              examples: [15],
            })
            .exactOptional(),
          channelId: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ description: 'Channel id that will contain this video', examples: [3] }),
          commentsEnabled: z
            .stringbool()
            .meta({ description: 'Enable or disable comments for this video' })
            .exactOptional(),
          description: z
            .string()
            .meta({
              description: 'Video description',
              examples: [
                '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
              ],
            })
            .exactOptional(),
          downloadEnabled: z
            .stringbool()
            .meta({ description: 'Enable or disable downloading for this video' })
            .exactOptional(),
          language: VideoLanguageSetSchema.exactOptional(),
          licence: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'licence id of the video (see [/videos/licences](#operation/getLicences))',
              examples: [2],
            })
            .exactOptional(),
          name: z
            .string()
            .min(3)
            .max(120)
            .meta({ description: 'Video name', examples: ['What is PeerTube?'] }),
          nsfw: z
            .stringbool()
            .meta({ description: 'Whether or not this video contains sensitive content' })
            .exactOptional(),
          originallyPublishedAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Date when the content was originally published' })
            .exactOptional(),
          previewfile: z.file().meta({ description: 'Video preview file' }).exactOptional(),
          privacy: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
            )
            .meta({
              description:
                'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
            })
            .exactOptional(),
          scheduleUpdate: z
            .object({
              privacy: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
                )
                .meta({
                  description:
                    'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
                })
                .exactOptional(),
              updateAt: z.iso.date().meta({ description: 'When to update the video' }),
            })
            .exactOptional(),
          support: z
            .string()
            .meta({
              description: 'A text tell the audience how to support the video creator',
              examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
            })
            .exactOptional(),
          tags: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(z.string().min(2).max(30))
                .min(1)
                .max(5)
                .refine((val) => new Set(val).size === val.length),
            )
            .meta({
              description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
              examples: [['framasoft', 'peertube']],
            })
            .exactOptional(),
          thumbnailfile: z.file().meta({ description: 'Video thumbnail file' }).exactOptional(),
          waitTranscoding: z
            .stringbool()
            .meta({ description: 'Whether or not we wait transcoding before publish the video' })
            .exactOptional(),
        }),
        z.object({ videofile: z.file().meta({ description: 'Video file' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/videos/upload-resumable',
    sValidator('query', z.object({ upload_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-range': z.string().meta({ examples: ['bytes 0-262143/2469036'] }),
        'content-length': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [262144] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/upload-resumable',
    sValidator(
      'header',
      z.object({
        'x-upload-content-length': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [2469036] }),
        'x-upload-content-type': z.string().meta({ examples: ['video/mp4'] }),
      }),
    ),
    sValidator('json', VideoUploadRequestResumableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/upload-resumable',
    sValidator('query', z.object({ upload_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-length': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [0] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/videos/:id',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    sValidator(
      'form',
      z.object({
        category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'category id of the video (see [/videos/categories](#operation/getCategories))',
            examples: [15],
          })
          .exactOptional(),
        commentsEnabled: z
          .stringbool()
          .meta({ description: 'Enable or disable comments for this video' })
          .exactOptional(),
        description: z.string().meta({ description: 'Video description' }).exactOptional(),
        downloadEnabled: z
          .stringbool()
          .meta({ description: 'Enable or disable downloading for this video' })
          .exactOptional(),
        language: VideoLanguageSetSchema.exactOptional(),
        licence: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'licence id of the video (see [/videos/licences](#operation/getLicences))',
            examples: [2],
          })
          .exactOptional(),
        name: z.string().min(3).max(120).meta({ description: 'Video name' }).exactOptional(),
        nsfw: z
          .stringbool()
          .meta({ description: 'Whether or not this video contains sensitive content' })
          .exactOptional(),
        originallyPublishedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Date when the content was originally published' })
          .exactOptional(),
        previewfile: z.file().meta({ description: 'Video preview file' }).exactOptional(),
        privacy: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
          )
          .meta({
            description:
              'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
          })
          .exactOptional(),
        scheduleUpdate: z
          .object({
            privacy: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              )
              .meta({
                description:
                  'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
              })
              .exactOptional(),
            updateAt: z.iso.date().meta({ description: 'When to update the video' }),
          })
          .exactOptional(),
        support: z
          .string()
          .meta({
            description: 'A text tell the audience how to support the video creator',
            examples: ['Please support our work on https://soutenir.framasoft.org/en/ <3'],
          })
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().min(2).max(30)).min(1).max(5),
          )
          .meta({ description: 'Video tags (maximum 5 tags each between 2 and 30 characters)' })
          .exactOptional(),
        thumbnailfile: z.file().meta({ description: 'Video thumbnail file' }).exactOptional(),
        waitTranscoding: z
          .string()
          .meta({ description: 'Whether or not we wait transcoding before publish the video' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/:id',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/blacklist',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/:id/blacklist',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/captions',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/videos/:id/captions/:captionLanguage',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
        captionLanguage: VideoLanguageSetSchema,
      }),
    ),
    sValidator(
      'form',
      z.object({
        captionfile: z.file().meta({ description: 'The file to upload.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/:id/captions/:captionLanguage',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
        captionLanguage: VideoLanguageSetSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/comment-threads',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(15)
          .exactOptional(),
        sort: z.enum(['-createdAt', '-totalReplies']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/comment-threads',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    sValidator('json', z.object({ text: z.unknown() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/comment-threads/:threadId',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
        threadId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/comments/:commentId',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
        commentId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    sValidator('json', z.object({ text: z.unknown() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/:id/comments/:commentId',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
        commentId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/description',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/give-ownership',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    sValidator('form', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/:id/hls',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/live-session',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/videos/:id/rate',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    sValidator('json', z.object({ rating: z.enum(['like', 'dislike']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/source',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/stats/overall',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/stats/retention',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/videos/:id/stats/timeseries/:metric',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
        metric: z.enum(['viewers', 'aggregateWatchTime']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/studio/edit',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    sValidator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.object({
              name: z.literal('cut').exactOptional(),
              options: z
                .object({
                  end: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .exactOptional(),
                  start: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .exactOptional(),
                })
                .exactOptional(),
            }),
            z.object({
              name: z.literal('add-intro').exactOptional(),
              options: z.object({ file: z.file().exactOptional() }).exactOptional(),
            }),
            z.object({
              name: z.literal('add-outro').exactOptional(),
              options: z.object({ file: z.file().exactOptional() }).exactOptional(),
            }),
            z.object({
              name: z.literal('add-watermark').exactOptional(),
              options: z.object({ file: z.file().exactOptional() }).exactOptional(),
            }),
          ]),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/token',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/transcoding',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    sValidator('json', z.object({ transcodingType: z.enum(['hls', 'webtorrent']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/videos/:id/views',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    sValidator('json', UserViewingVideoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/videos/:id/watching',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    sValidator('json', UserViewingVideoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/videos/:id/webtorrent',
    sValidator(
      'param',
      z.object({
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .meta({ examples: [42] }),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
