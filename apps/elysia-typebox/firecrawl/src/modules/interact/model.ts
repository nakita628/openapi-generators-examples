import { t, type UnwrapSchema } from 'elysia'

export const InteractModel = {
  listBrowserSessionsQuery: t.Object({
    status: t.Optional(t.UnionEnum(['active', 'destroyed'], { default: undefined })),
  }),
  listBrowserSessionsResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    sessions: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String()),
          status: t.Optional(t.UnionEnum(['active', 'destroyed'], { default: undefined })),
          cdpUrl: t.Optional(t.String()),
          liveViewUrl: t.Optional(t.String()),
          interactiveLiveViewUrl: t.Optional(
            t.String({
              description:
                'URL to interact with the interact session in real time (click, type, scroll)',
            }),
          ),
          streamWebView: t.Optional(t.Boolean()),
          createdAt: t.Optional(t.Date()),
          lastActivity: t.Optional(t.Date()),
        }),
      ),
    ),
  }),
  listBrowserSessionsResponse402: t.Object({
    error: t.Optional(t.String({ example: 'Payment required to access this resource.' })),
  }),
  createBrowserSessionBody: t.Object({
    ttl: t.Optional(
      t.Integer({
        minimum: 30,
        maximum: 3600,
        description: 'Total time-to-live in seconds for the interact session',
        default: 300,
      }),
    ),
    activityTtl: t.Optional(
      t.Integer({
        minimum: 10,
        maximum: 3600,
        description: 'Time in seconds before the session is destroyed due to inactivity',
      }),
    ),
    streamWebView: t.Optional(
      t.Boolean({ description: 'Whether to stream a live view of the browser', default: true }),
    ),
    blockAds: t.Optional(
      t.Boolean({
        description:
          "Enable ad and cookie popup blocking, as in scrape. Sessions started from a scrape with interact use the scrape's blockAds.",
        default: true,
      }),
    ),
    profile: t.Optional(
      t.Object(
        {
          name: t.String({
            minLength: 1,
            maxLength: 128,
            description: 'A name for the profile. Sessions with the same name share storage.',
          }),
          saveChanges: t.Optional(
            t.Boolean({
              description:
                'When true, browser state is saved back to the profile on close. Set to false to load existing data without writing. Multiple non-saving sessions are allowed but only one saving session at a time.',
              default: true,
            }),
          ),
        },
        {
          description:
            'Enable persistent storage across interact sessions. Data saved in one session can be loaded in a later session using the same name.',
        },
      ),
    ),
    location: t.Optional(
      t.Object(
        {
          country: t.String({
            example: 'GB',
            description: 'ISO 3166-1 alpha-2 country code, such as `GB` or `DE`. Case-insensitive.',
          }),
        },
        {
          additionalProperties: false,
          description:
            "Country the session browses from. Defaults to the US. Sessions started from a scrape with interact use the scrape's location.",
        },
      ),
    ),
  }),
  createBrowserSessionResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ description: 'The unique session identifier' })),
    cdpUrl: t.Optional(
      t.String({ description: 'WebSocket URL for Chrome DevTools Protocol access' }),
    ),
    liveViewUrl: t.Optional(
      t.String({ description: 'URL to view the interact session in real time' }),
    ),
    interactiveLiveViewUrl: t.Optional(
      t.String({
        description: 'URL to interact with the interact session in real time (click, type, scroll)',
      }),
    ),
    expiresAt: t.Optional(t.Date({ description: 'When the session will expire based on TTL' })),
  }),
  createBrowserSessionResponse402: t.Object({
    error: t.Optional(t.String({ example: 'Payment required to access this resource.' })),
  }),
  executeBrowserCodeParams: t.Object({ sessionId: t.String() }),
  executeBrowserCodeBody: t.Object({
    code: t.String({
      minLength: 1,
      maxLength: 100000,
      description: 'Code to execute in the browser sandbox',
    }),
    language: t.Optional(
      t.UnionEnum(['python', 'node', 'bash'], {
        description:
          'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
        default: 'node',
      }),
    ),
    timeout: t.Optional(
      t.Integer({ minimum: 1, maximum: 300, description: 'Execution timeout in seconds' }),
    ),
  }),
  executeBrowserCodeResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    stdout: t.Optional(
      t.Union([t.String({ description: 'Standard output from the code execution' }), t.Null()]),
    ),
    result: t.Optional(
      t.Union([t.String({ description: 'Standard output (alias for stdout)' }), t.Null()]),
    ),
    stderr: t.Optional(
      t.Union([
        t.String({ description: 'Standard error output from the code execution' }),
        t.Null(),
      ]),
    ),
    exitCode: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Exit code of the executed process' }),
        t.Null(),
      ]),
    ),
    killed: t.Optional(t.Boolean({ description: 'Whether the process was killed due to timeout' })),
    error: t.Optional(
      t.Union([
        t.String({ description: 'Error message if the code raised an exception' }),
        t.Null(),
      ]),
    ),
  }),
  executeBrowserCodeResponse402: t.Object({
    error: t.Optional(t.String({ example: 'Payment required to access this resource.' })),
  }),
  deleteBrowserSessionParams: t.Object({ sessionId: t.String() }),
  deleteBrowserSessionResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    sessionDurationMs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total session duration in milliseconds',
      }),
    ),
    creditsBilled: t.Optional(
      t.Number({ description: 'Number of credits billed for the session' }),
    ),
  }),
  deleteBrowserSessionResponse402: t.Object({
    error: t.Optional(t.String({ example: 'Payment required to access this resource.' })),
  }),
} as const

export type InteractModel = {
  [k in keyof typeof InteractModel]: UnwrapSchema<(typeof InteractModel)[k]>
}
