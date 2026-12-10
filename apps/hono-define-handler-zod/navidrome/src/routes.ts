import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PasswordLoginMethodSchema = z
  .object({})
  .meta({ description: 'Username and password login (`POST /auth/login`). No settings yet.' })

export type PasswordLoginMethod = z.infer<typeof PasswordLoginMethodSchema>

export const LoginMethodsSchema = z
  .object({ password: PasswordLoginMethodSchema.exactOptional() })
  .meta({
    description:
      'Login methods this server accepts, keyed by method. A missing key means the method is not offered.\nKeys are optional on purpose: discovery is read by clients of any version against servers of any\nversion, so new methods are added as new optional keys. Clients ignore keys they do not know.\n',
  })

export type LoginMethods = z.infer<typeof LoginMethodsSchema>

export const ServerInfoSchema = z
  .object({
    name: z.string().meta({ description: 'Human-readable server product name.' }),
    serverVersion: z.string().meta({ description: 'Version of the running server build.' }),
    specVersion: z
      .string()
      .meta({ description: 'Version of the OpenAPI document this server implements.' }),
    setupRequired: z
      .boolean()
      .meta({ description: 'True until the first admin user has been created.' }),
    loginMethods: LoginMethodsSchema,
  })
  .meta({
    description: 'Public server description. Everything an add-server screen needs before login.',
  })

export type ServerInfo = z.infer<typeof ServerInfoSchema>

export const ValidationErrorSchema = z
  .object({
    field: z
      .string()
      .meta({
        description:
          'Name of the offending query parameter, path parameter, or body field (dotted for nested).',
      }),
    message: z.string().meta({ description: 'Why the value was rejected.' }),
  })
  .meta({ description: 'One field-level validation failure.' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const ProblemSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          'URI reference identifying the problem type. Omitted while the problem carries no semantics\nbeyond its HTTP status code, which RFC 9457 defines as `about:blank`. Problems with their\nown semantics get their own URI; switch on `code` instead.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Short human-readable summary, the same for all occurrences of this problem type.',
      }),
    status: z.int().meta({ description: 'HTTP status code of this response.' }),
    detail: z
      .string()
      .meta({
        description:
          'Human-readable explanation specific to this occurrence. Omitted unless the server marked the text as safe to show clients.',
      })
      .exactOptional(),
    code: z
      .enum([
        'validation',
        'unauthorized',
        'forbidden',
        'insufficient_scope',
        'not_found',
        'method_not_allowed',
        'setup_complete',
        'password_managed_externally',
        'payload_too_large',
        'rate_limited',
        'unavailable',
        'internal',
      ])
      .meta({
        description:
          'Machine-readable error code, and the value clients switch on. New codes may be added.',
      }),
    referenceId: z
      .string()
      .meta({
        description:
          "Present on internal errors. Quote it when reporting a problem; it tags the server's log lines for this request.",
      })
      .exactOptional(),
    errors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Per-field failures. Present only when `code` is `validation`.' })
      .exactOptional(),
  })
  .meta({ description: 'RFC 9457 problem details, returned for every 4xx and 5xx response.' })

export type Problem = z.infer<typeof ProblemSchema>

export const CoreCapabilitySchema = z
  .object({
    version: z.int().meta({ description: 'Module version. Bumped only on semantic change.' }),
  })
  .meta({ description: 'The mandatory core module.' })

export type CoreCapability = z.infer<typeof CoreCapabilitySchema>

export const PasswordCapabilitySchema = z
  .object({
    version: z.int().meta({ description: 'Module version. Bumped only on semantic change.' }),
  })
  .meta({ description: 'The password login module (login, first-admin setup, password change).' })

export type PasswordCapability = z.infer<typeof PasswordCapabilitySchema>

export const GrantsCapabilitySchema = z
  .object({
    version: z.int().meta({ description: 'Module version. Bumped only on semantic change.' }),
  })
  .meta({
    description:
      "The grants module (listing and revoking the user's own grants). Logout stays in core and needs no scope.",
  })

export type GrantsCapability = z.infer<typeof GrantsCapabilitySchema>

export const CapabilitiesSchema = z
  .object({
    core: CoreCapabilitySchema.exactOptional(),
    password: PasswordCapabilitySchema.exactOptional(),
    grants: GrantsCapabilitySchema.exactOptional(),
  })
  .meta({
    description:
      'Capability modules this server implements, keyed by module. Keys are optional; a missing key means the\nmodule is not implemented. New modules are added as new optional keys. These are server facts, not what\nthe calling grant may use.\n',
  })

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const ScopeSchema = z
  .enum(['all', 'read', 'password', 'grants'])
  .meta({
    description:
      'A permission scope. Scopes mirror capability modules; `x:write` includes `x`. `all` appears only on\ngrants and means every scope the user is entitled to, now and in future releases. New scopes may be added.\n',
  })

export type Scope = z.infer<typeof ScopeSchema>

export const GrantSchema = z
  .object({
    id: z.string().meta({ description: 'Grant id.' }),
    name: z.string().meta({ description: 'Label shown to the user.' }),
    client: z.string().meta({ description: 'Name of the client app that holds the grant.' }),
    clientVersion: z
      .string()
      .nullable()
      .meta({ description: 'Version of the client app, when it sent one.' }),
    scopes: z.array(ScopeSchema).meta({ description: 'Scopes this grant carries.' }),
    provider: z
      .string()
      .meta({
        description:
          'How the grant was created, for example `password` or `setup`. Free-form; new values may appear.',
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the grant was created.' }),
    lastUsedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When the grant was last used, at a coarse granularity. Null until first use.',
      }),
    lastUsedIp: z
      .string()
      .nullable()
      .meta({ description: 'Client IP of the last use. Null until first use.' }),
    current: z.boolean().meta({ description: 'True for the grant that made this request.' }),
  })
  .meta({ description: 'A long-lived grant held by one client of one user.' })

export type Grant = z.infer<typeof GrantSchema>

export const GrantListSchema = z
  .object({
    items: z
      .array(GrantSchema)
      .meta({
        description: 'Grants on this page, by last use, most recent first; never-used grants last.',
      }),
    total: z.int().meta({ description: 'Total number of grants.' }),
    offset: z.int().meta({ description: 'Zero-based index of the first returned item.' }),
    limit: z.int().meta({ description: 'Maximum number of items in this page.' }),
  })
  .meta({ description: "A page of the caller's grants." })

export type GrantList = z.infer<typeof GrantListSchema>

export const LogoutResponseSchema = z
  .object({
    logoutUrl: z
      .string()
      .nullable()
      .meta({
        description:
          'Where to send the browser to finish logging out of an external provider. Null when there is nothing more to do.',
      }),
  })
  .meta({ description: 'Result of a logout.' })

export type LogoutResponse = z.infer<typeof LogoutResponseSchema>

export const ScopeRequestSchema = z
  .string()
  .regex(/^[a-z][a-z-]*(:write)?$/)
  .max(64)
  .meta({
    description:
      'A requested scope. Scopes the server does not know are dropped, not rejected, so newer clients keep working.',
  })

export type ScopeRequest = z.infer<typeof ScopeRequestSchema>

export const CredentialsRequestSchema = z
  .object({
    username: z.string().min(1).max(255).meta({ description: 'Login name.' }),
    password: z.string().min(1).max(1024).meta({ description: 'Password.' }),
    client: z.string().min(1).max(64).meta({ description: 'Name of the client app.' }),
    clientVersion: z
      .string()
      .max(32)
      .meta({ description: 'Version of the client app.' })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'Label for this grant. Defaults to `client`.' })
      .exactOptional(),
    scopes: z
      .array(ScopeRequestSchema)
      .max(32)
      .meta({ description: 'Scopes the grant may hold. Omit for `all`.' })
      .exactOptional(),
  })
  .meta({
    description: 'Username, password and client description for a login or first-admin setup.',
  })

export type CredentialsRequest = z.infer<typeof CredentialsRequestSchema>

export const AuthUserSchema = z
  .object({
    id: z.string().meta({ description: 'User id.' }),
    userName: z.string().meta({ description: 'Login name.' }),
    name: z.string().meta({ description: 'Display name.' }),
    isAdmin: z.boolean().meta({ description: 'Whether the user is an administrator.' }),
    passwordChangeable: z
      .boolean()
      .meta({
        description:
          'Whether `POST /auth/password` can change this user\'s password. Clients hide "change password" when false.',
      }),
  })
  .meta({ description: 'The user a grant belongs to.' })

export type AuthUser = z.infer<typeof AuthUserSchema>

export const GrantCreatedSchema = z
  .object({
    secret: z
      .string()
      .max(512)
      .meta({ description: 'Opaque grant secret. Send it as `Authorization: Bearer <secret>`.' }),
    grant: GrantSchema.meta({ description: 'The new grant.' }),
    user: AuthUserSchema.meta({ description: 'The user the grant belongs to.' }),
  })
  .meta({
    description:
      'Returned by every login method. The secret is shown only here; store it and never parse it.',
  })

export type GrantCreated = z.infer<typeof GrantCreatedSchema>

export const PasswordChangeRequestSchema = z
  .object({
    currentPassword: z.string().min(1).max(1024).meta({ description: 'The current password.' }),
    newPassword: z.string().min(1).max(1024).meta({ description: 'The new password.' }),
    revokeOtherGrants: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Revoke every other grant of the user. The calling grant always survives. Default true.',
      })
      .exactOptional(),
  })
  .meta({ description: "Change the caller's own password." })

export type PasswordChangeRequest = z.infer<typeof PasswordChangeRequestSchema>

export const EntityRefSchema = z
  .object({
    id: z.string().meta({ description: 'Id of the referenced resource.' }),
    name: z.string().meta({ description: 'Display name of the referenced resource.' }),
  })
  .meta({ description: 'A reference to another resource by id, with its display name.' })

export type EntityRef = z.infer<typeof EntityRefSchema>

export const TrackParticipantSchema = z
  .object({
    id: z.string().meta({ description: 'Artist id.' }),
    name: z.string().meta({ description: 'Artist name.' }),
    subRole: z
      .string()
      .nullable()
      .meta({
        description:
          'Refinement of the role, for example the instrument of a `performer`. Null when the credit has none.',
      }),
  })
  .meta({ description: 'An artist credited on a track in a given role.' })

export type TrackParticipant = z.infer<typeof TrackParticipantSchema>

export const TrackReplayGainSchema = z
  .object({
    trackGain: z
      .number()
      .nullable()
      .meta({ description: 'Track gain in dB. Null when the file has none.' })
      .exactOptional(),
    trackPeak: z
      .number()
      .nullable()
      .meta({ description: 'Track peak, as a linear amplitude. Null when the file has none.' })
      .exactOptional(),
    albumGain: z
      .number()
      .nullable()
      .meta({ description: 'Album gain in dB. Null when the file has none.' })
      .exactOptional(),
    albumPeak: z
      .number()
      .nullable()
      .meta({ description: 'Album peak, as a linear amplitude. Null when the file has none.' })
      .exactOptional(),
  })
  .meta({ description: "ReplayGain values read from the file's tags." })

export type TrackReplayGain = z.infer<typeof TrackReplayGainSchema>

export const TrackMusicBrainzSchema = z
  .object({
    recordingId: z
      .string()
      .nullable()
      .meta({ description: 'MusicBrainz recording id.' })
      .exactOptional(),
    releaseTrackId: z
      .string()
      .nullable()
      .meta({ description: 'MusicBrainz release track id.' })
      .exactOptional(),
    albumId: z.string().nullable().meta({ description: 'MusicBrainz release id.' }).exactOptional(),
    releaseGroupId: z
      .string()
      .nullable()
      .meta({ description: 'MusicBrainz release group id.' })
      .exactOptional(),
    artistIds: z
      .record(z.string(), z.string())
      .meta({
        description:
          "MusicBrainz artist id of each of the track's artists, release artists and other participants that has one, keyed by its `id` in `artists`, `releaseArtists` and `participants`.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "MusicBrainz identifiers read from the file's tags. Each single id is null when the file has none.",
  })

export type TrackMusicBrainz = z.infer<typeof TrackMusicBrainzSchema>

export const TrackAudioSchema = z
  .object({
    codec: z
      .string()
      .nullable()
      .meta({ description: 'Codec name, for example `alac` or `aac`, both found in `m4a` files.' })
      .exactOptional(),
    bitRate: z.int().nullable().meta({ description: 'Bit rate in kbps.' }).exactOptional(),
    sampleRate: z.int().nullable().meta({ description: 'Sample rate in Hz.' }).exactOptional(),
    bitDepth: z
      .int()
      .nullable()
      .meta({ description: 'Bits per sample. Null for lossy formats.' })
      .exactOptional(),
    channels: z.int().nullable().meta({ description: 'Number of audio channels.' }).exactOptional(),
  })
  .meta({ description: 'Properties of the audio stream in the file. Each is null when unknown.' })

export type TrackAudio = z.infer<typeof TrackAudioSchema>

export const TrackDatesSchema = z
  .object({
    recordingDate: z
      .string()
      .nullable()
      .meta({
        description:
          'Recording date. When the file has none, the original date, else the release date. When the file has an original date but no release date, and a recording date not before the original date, the server reads that recording date as the release date (a common tagging habit): it sends it as `releaseDate`, and the original date here.',
      })
      .exactOptional(),
    originalDate: z
      .string()
      .nullable()
      .meta({ description: 'Original release date.' })
      .exactOptional(),
    releaseDate: z
      .string()
      .nullable()
      .meta({ description: 'Release date of this edition.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Dates from the file's tags: `YYYY`, `YYYY-MM` or `YYYY-MM-DD`. Each is null when the file has none.",
  })

export type TrackDates = z.infer<typeof TrackDatesSchema>

export const TrackLibrarySchema = z
  .object({
    id: z.string().meta({ description: 'Library id.' }).exactOptional(),
    name: z.string().meta({ description: 'Library name.' }).exactOptional(),
    path: z
      .string()
      .meta({
        description:
          "Absolute path of the library's root on the server. Join it with `file.path` to get the file's location.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The library holding the track. Each member is sent only when asked.' })

export type TrackLibrary = z.infer<typeof TrackLibrarySchema>

export const TrackFileSchema = z
  .object({
    path: z
      .string()
      .meta({ description: "Path of the file, relative to its library's root." })
      .exactOptional(),
    suffix: z
      .string()
      .meta({
        description:
          'File name suffix, lowercase, for example `flac` or `m4a`. One container can have several suffixes.',
      })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'File size in bytes.' })
      .exactOptional(),
  })
  .meta({ description: 'The file holding the track. Each member is sent only when asked.' })

export type TrackFile = z.infer<typeof TrackFileSchema>

export const TrackSchema = z
  .object({
    id: z.string().meta({ description: 'Track id.' }),
    title: z
      .string()
      .meta({
        description: 'Track title. Falls back to the file name when the file has no title tag.',
      }),
    release: EntityRefSchema.nullable().meta({
      description: 'The release (album) the track belongs to. Null when the file has no album tag.',
    }),
    displayArtist: z
      .string()
      .nullable()
      .meta({
        description:
          'Track artists as one display string, for example `Artist A feat. Artist B`. Null when the file has no artist tag.',
      }),
    artists: z
      .array(EntityRefSchema)
      .meta({ description: 'Track artists, in tag order. Empty when the file has no artist tag.' }),
    displayReleaseArtist: z
      .string()
      .nullable()
      .meta({
        description:
          'Release artists as one display string. Null when the track has no release artist.',
      })
      .exactOptional(),
    releaseArtists: z
      .array(EntityRefSchema)
      .meta({
        description: 'Release artists, in tag order. Empty when the track has no release artist.',
      })
      .exactOptional(),
    trackNumber: z
      .int()
      .nullable()
      .meta({ description: 'Track number within its disc. Null when the file has none.' }),
    discNumber: z
      .int()
      .nullable()
      .meta({ description: 'Disc number within the release. Null when the file has none.' }),
    discSubtitle: z
      .string()
      .nullable()
      .meta({ description: "Subtitle of the track's disc. Null when the file has none." })
      .exactOptional(),
    year: z
      .int()
      .nullable()
      .meta({
        description:
          'Year of `dates.recordingDate`, so it follows the same rules. Null when the file has no date tags.',
      }),
    genres: z
      .array(EntityRefSchema)
      .meta({ description: "Genres from the file's tags. Empty when it has none." })
      .exactOptional(),
    duration: z.float32().meta({ description: 'Duration in seconds.' }),
    compilation: z
      .boolean()
      .meta({ description: 'Whether the track is part of a compilation.' })
      .exactOptional(),
    explicitStatus: z
      .enum(['explicit', 'clean'])
      .nullable()
      .meta({
        description:
          "Explicit-content advisory from the file's tags. Null when the file has none. Open enum.",
      })
      .exactOptional(),
    addedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "When the track was added: its first scan time by default; the server can use the file's modification or creation time instead.",
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the file was last modified.' }),
    tags: z
      .record(z.string(), z.array(z.string()))
      .meta({
        description:
          'Tags read from the file, by tag name. `include=tags` sends every stored tag; `include=tags.<name>` sends\nonly the named tags, with an empty array for a tag the track does not have, for example\n`include=tags.mood,tags.grouping`. Tags with their own track property, such as `title` or `artist`, are not\nrepeated here, but `genre` is: `genres` sends the same genres with their ids.\n',
      })
      .exactOptional(),
    participants: z
      .record(z.string(), z.array(TrackParticipantSchema))
      .meta({
        description:
          'Every artist credited on the track, by role (`artist`, `releaseartist`, `composer`, ...). New roles may appear.\n`include=participants.<role>` sends only the named roles, with an empty array for a role the track does not\nhave, for example `include=participants.composer`.\n',
      })
      .exactOptional(),
    replayGain: TrackReplayGainSchema.meta({ description: 'ReplayGain values.' }).exactOptional(),
    musicBrainz: TrackMusicBrainzSchema.meta({
      description: 'MusicBrainz identifiers.',
    }).exactOptional(),
    audio: TrackAudioSchema.meta({
      description: 'Properties of the audio stream.',
    }).exactOptional(),
    dates: TrackDatesSchema.meta({ description: "Dates from the file's tags." }).exactOptional(),
    library: TrackLibrarySchema.meta({
      description: 'The library holding the track.',
    }).exactOptional(),
    file: TrackFileSchema.meta({ description: 'The file holding the track.' }).exactOptional(),
  })
  .meta({
    description:
      'A track: one audio file in a library. The required properties are always sent. The optional ones are\nextras, sent only when named in `include`. An object extra sends only the members named, as in\n`include=audio.bitRate`, or all of them when named alone. `x-sortable` marks the properties a track list can\nsort by.\n',
  })

export type Track = z.infer<typeof TrackSchema>

export const TrackListSchema = z
  .object({
    items: z
      .array(TrackSchema)
      .meta({ description: 'Tracks on this page, in the requested order.' }),
    total: z
      .int()
      .meta({ description: 'Total number of tracks matching the request, ignoring pagination.' }),
    offset: z.int().meta({ description: 'Zero-based index of the first returned item.' }),
    limit: z.int().meta({ description: 'Maximum number of items in this page.' }),
    seed: z
      .string()
      .meta({
        description:
          'The seed of a random order, present only for `sort=random`. Send it back as `seed` to get the same order on later pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A page of tracks.' })

export type TrackList = z.infer<typeof TrackListSchema>

export const TrackResponseSchema = z
  .object({ item: TrackSchema })
  .meta({
    description:
      'One track, under `item`, so the response can gain top-level members later without breaking clients.',
  })

export type TrackResponse = z.infer<typeof TrackResponseSchema>

export const OffsetParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(0),
  )
  .default(0)
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(2000),
  )
  .default(100)
export const SortParamsSchema = z.string().max(512)
export const SeedParamsSchema = z.string().regex(/^[A-Za-z0-9_-]{1,64}$/)
export const IdsParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string().max(64)).max(200),
  ),
)
export const IncludeParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string().max(64)).max(32),
  ),
)

export const WWWAuthenticateHeaderSchema = z.string()
export const ETagHeaderSchema = z.string()
export const CacheControlNoStoreHeaderSchema = z.literal('no-store')

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    "Grant secret from a login method (`POST /auth/login`, `POST /auth/setup`). Opaque. The required scope is in each operation's `x-scope`.",
}

export const InternalErrorResponse = {
  description: 'Unexpected server failure. Details are in the server log.',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const UnauthorizedResponse = {
  description: 'Missing, invalid, or expired credentials.',
  headers: { 'WWW-Authenticate': { $ref: '#/components/headers/WWWAuthenticate' } },
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const NotModifiedResponse = {
  description: 'Not modified.',
  headers: { ETag: { $ref: '#/components/headers/ETag' } },
}
export const BadRequestResponse = {
  description: 'The request is malformed or fails validation.',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const ForbiddenResponse = {
  description: 'The caller is authenticated but not allowed to do this.',
  headers: { 'WWW-Authenticate': { $ref: '#/components/headers/WWWAuthenticate' } },
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const NotFoundResponse = {
  description: 'No such resource or endpoint.',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const PayloadTooLargeResponse = {
  description: 'The request body is too large (`payload_too_large`).',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const TooManyRequestsResponse = {
  description: 'Rate limited (`rate_limited`). Retry after the `Retry-After` seconds.',
  headers: { 'Retry-After': { description: 'Seconds to wait before retrying.', schema: z.int() } },
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const ConflictResponse = {
  description:
    "The request conflicts with the server's state, for example `setup_complete` or `password_managed_externally`.",
  content: { 'application/problem+json': { schema: ProblemSchema } },
}

export const getServerHandler = defineHandler({ response: ServerInfoSchema })

export const getCapabilitiesHandler = defineHandler({ response: CapabilitiesSchema })

export const getOpenapiJsonHandler = defineHandler({
  response: z.object({}).meta({ description: 'OpenAPI 3.0 document.' }),
})

export const getAuthGrantsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2000),
      )
      .default(100)
      .exactOptional(),
  }),
  response: GrantListSchema,
})

export const deleteAuthGrantsIdHandler = defineHandler({
  param: z.object({ id: z.string().max(64) }),
})

export const postAuthLogoutHandler = defineHandler({ response: LogoutResponseSchema })

export const postAuthLoginHandler = defineHandler({
  json: CredentialsRequestSchema,
  response: GrantCreatedSchema,
})

export const postAuthSetupHandler = defineHandler({
  json: CredentialsRequestSchema,
  response: GrantCreatedSchema,
})

export const postAuthPasswordHandler = defineHandler({ json: PasswordChangeRequestSchema })

export const getTracksHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2000),
      )
      .default(100)
      .exactOptional(),
    sort: z.string().max(512).exactOptional(),
    seed: z
      .string()
      .regex(/^[A-Za-z0-9_-]{1,64}$/)
      .exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(64)).max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(64)).max(32),
      )
      .exactOptional(),
  }),
  response: TrackListSchema,
})

export const getTracksIdHandler = defineHandler({
  param: z.object({ id: z.string().max(64) }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(64)).max(32),
      )
      .exactOptional(),
  }),
  response: TrackResponseSchema,
})

export const getOpenapiYamlHandler = defineHandler({})
