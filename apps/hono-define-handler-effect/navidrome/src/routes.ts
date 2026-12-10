import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const PasswordLoginMethodSchema = Schema.Struct({}).annotate({
  description: 'Username and password login (`POST /auth/login`). No settings yet.',
})

export type PasswordLoginMethod = Schema.Schema.Type<typeof PasswordLoginMethodSchema>

export const LoginMethodsSchema = Schema.Struct({
  password: Schema.optionalKey(PasswordLoginMethodSchema),
}).annotate({
  description:
    'Login methods this server accepts, keyed by method. A missing key means the method is not offered.\nKeys are optional on purpose: discovery is read by clients of any version against servers of any\nversion, so new methods are added as new optional keys. Clients ignore keys they do not know.\n',
})

export type LoginMethods = Schema.Schema.Type<typeof LoginMethodsSchema>

export const ServerInfoSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Human-readable server product name.' }),
  serverVersion: Schema.String.annotate({ description: 'Version of the running server build.' }),
  specVersion: Schema.String.annotate({
    description: 'Version of the OpenAPI document this server implements.',
  }),
  setupRequired: Schema.Boolean.annotate({
    description: 'True until the first admin user has been created.',
  }),
  loginMethods: LoginMethodsSchema,
}).annotate({
  description: 'Public server description. Everything an add-server screen needs before login.',
})

export type ServerInfo = Schema.Schema.Type<typeof ServerInfoSchema>

export const ValidationErrorSchema = Schema.Struct({
  field: Schema.String.annotate({
    description:
      'Name of the offending query parameter, path parameter, or body field (dotted for nested).',
  }),
  message: Schema.String.annotate({ description: 'Why the value was rejected.' }),
}).annotate({ description: 'One field-level validation failure.' })

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const ProblemSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URI reference identifying the problem type. Omitted while the problem carries no semantics\nbeyond its HTTP status code, which RFC 9457 defines as `about:blank`. Problems with their\nown semantics get their own URI; switch on `code` instead.\n',
    }),
  ),
  title: Schema.String.annotate({
    description: 'Short human-readable summary, the same for all occurrences of this problem type.',
  }),
  status: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP status code of this response.',
  }),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human-readable explanation specific to this occurrence. Omitted unless the server marked the text as safe to show clients.',
    }),
  ),
  code: Schema.Literals([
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
  ]).annotate({
    description:
      'Machine-readable error code, and the value clients switch on. New codes may be added.',
  }),
  referenceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Present on internal errors. Quote it when reporting a problem; it tags the server's log lines for this request.",
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Per-field failures. Present only when `code` is `validation`.',
    }),
  ),
}).annotate({ description: 'RFC 9457 problem details, returned for every 4xx and 5xx response.' })

export type Problem = Schema.Schema.Type<typeof ProblemSchema>

export const CoreCapabilitySchema = Schema.Struct({
  version: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Module version. Bumped only on semantic change.',
  }),
}).annotate({ description: 'The mandatory core module.' })

export type CoreCapability = Schema.Schema.Type<typeof CoreCapabilitySchema>

export const PasswordCapabilitySchema = Schema.Struct({
  version: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Module version. Bumped only on semantic change.',
  }),
}).annotate({
  description: 'The password login module (login, first-admin setup, password change).',
})

export type PasswordCapability = Schema.Schema.Type<typeof PasswordCapabilitySchema>

export const GrantsCapabilitySchema = Schema.Struct({
  version: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Module version. Bumped only on semantic change.',
  }),
}).annotate({
  description:
    "The grants module (listing and revoking the user's own grants). Logout stays in core and needs no scope.",
})

export type GrantsCapability = Schema.Schema.Type<typeof GrantsCapabilitySchema>

export const CapabilitiesSchema = Schema.Struct({
  core: Schema.optionalKey(CoreCapabilitySchema),
  password: Schema.optionalKey(PasswordCapabilitySchema),
  grants: Schema.optionalKey(GrantsCapabilitySchema),
}).annotate({
  description:
    'Capability modules this server implements, keyed by module. Keys are optional; a missing key means the\nmodule is not implemented. New modules are added as new optional keys. These are server facts, not what\nthe calling grant may use.\n',
})

export type Capabilities = Schema.Schema.Type<typeof CapabilitiesSchema>

export const ScopeSchema = Schema.Literals(['all', 'read', 'password', 'grants']).annotate({
  description:
    'A permission scope. Scopes mirror capability modules; `x:write` includes `x`. `all` appears only on\ngrants and means every scope the user is entitled to, now and in future releases. New scopes may be added.\n',
})

export type Scope = Schema.Schema.Type<typeof ScopeSchema>

export const GrantSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Grant id.' }),
  name: Schema.String.annotate({ description: 'Label shown to the user.' }),
  client: Schema.String.annotate({ description: 'Name of the client app that holds the grant.' }),
  clientVersion: Schema.NullOr(Schema.String).annotate({
    description: 'Version of the client app, when it sent one.',
  }),
  scopes: Schema.Array(ScopeSchema).annotate({ description: 'Scopes this grant carries.' }),
  provider: Schema.String.annotate({
    description:
      'How the grant was created, for example `password` or `setup`. Free-form; new values may appear.',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the grant was created.' }),
  lastUsedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'When the grant was last used, at a coarse granularity. Null until first use.',
  }),
  lastUsedIp: Schema.NullOr(Schema.String).annotate({
    description: 'Client IP of the last use. Null until first use.',
  }),
  current: Schema.Boolean.annotate({ description: 'True for the grant that made this request.' }),
}).annotate({ description: 'A long-lived grant held by one client of one user.' })

export type Grant = Schema.Schema.Type<typeof GrantSchema>

export const GrantListSchema = Schema.Struct({
  items: Schema.Array(GrantSchema).annotate({
    description: 'Grants on this page, by last use, most recent first; never-used grants last.',
  }),
  total: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total number of grants.' }),
  offset: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Zero-based index of the first returned item.',
  }),
  limit: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Maximum number of items in this page.',
  }),
}).annotate({ description: "A page of the caller's grants." })

export type GrantList = Schema.Schema.Type<typeof GrantListSchema>

export const LogoutResponseSchema = Schema.Struct({
  logoutUrl: Schema.NullOr(Schema.String).annotate({
    description:
      'Where to send the browser to finish logging out of an external provider. Null when there is nothing more to do.',
  }),
}).annotate({ description: 'Result of a logout.' })

export type LogoutResponse = Schema.Schema.Type<typeof LogoutResponseSchema>

export const ScopeRequestSchema = Schema.String.check(
  Schema.isPattern(/^[a-z][a-z-]*(:write)?$/),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
).annotate({
  description:
    'A requested scope. Scopes the server does not know are dropped, not rejected, so newer clients keep working.',
})

export type ScopeRequest = Schema.Schema.Type<typeof ScopeRequestSchema>

export const CredentialsRequestSchema = Schema.Struct({
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Login name.' }),
  password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({ description: 'Password.' }),
  client: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'Name of the client app.' }),
  clientVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({ description: 'Version of the client app.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Label for this grant. Defaults to `client`.' }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(ScopeRequestSchema)
      .check(Schema.isMaxLength(32))
      .annotate({ description: 'Scopes the grant may hold. Omit for `all`.' }),
  ),
}).annotate({
  description: 'Username, password and client description for a login or first-admin setup.',
})

export type CredentialsRequest = Schema.Schema.Type<typeof CredentialsRequestSchema>

export const AuthUserSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'User id.' }),
  userName: Schema.String.annotate({ description: 'Login name.' }),
  name: Schema.String.annotate({ description: 'Display name.' }),
  isAdmin: Schema.Boolean.annotate({ description: 'Whether the user is an administrator.' }),
  passwordChangeable: Schema.Boolean.annotate({
    description:
      'Whether `POST /auth/password` can change this user\'s password. Clients hide "change password" when false.',
  }),
}).annotate({ description: 'The user a grant belongs to.' })

export type AuthUser = Schema.Schema.Type<typeof AuthUserSchema>

export const GrantCreatedSchema = Schema.Struct({
  secret: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 512, {
      expected: 'a string of at most 512 characters',
    }),
  ).annotate({ description: 'Opaque grant secret. Send it as `Authorization: Bearer <secret>`.' }),
  grant: GrantSchema.annotate({ description: 'The new grant.' }),
  user: AuthUserSchema.annotate({ description: 'The user the grant belongs to.' }),
}).annotate({
  description:
    'Returned by every login method. The secret is shown only here; store it and never parse it.',
})

export type GrantCreated = Schema.Schema.Type<typeof GrantCreatedSchema>

export const PasswordChangeRequestSchema = Schema.Struct({
  currentPassword: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({ description: 'The current password.' }),
  newPassword: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({ description: 'The new password.' }),
  revokeOtherGrants: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
    {
      description:
        'Revoke every other grant of the user. The calling grant always survives. Default true.',
    },
  ),
}).annotate({ description: "Change the caller's own password." })

export type PasswordChangeRequest = Schema.Schema.Type<typeof PasswordChangeRequestSchema>

export const EntityRefSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Id of the referenced resource.' }),
  name: Schema.String.annotate({ description: 'Display name of the referenced resource.' }),
}).annotate({ description: 'A reference to another resource by id, with its display name.' })

export type EntityRef = Schema.Schema.Type<typeof EntityRefSchema>

export const TrackParticipantSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Artist id.' }),
  name: Schema.String.annotate({ description: 'Artist name.' }),
  subRole: Schema.NullOr(Schema.String).annotate({
    description:
      'Refinement of the role, for example the instrument of a `performer`. Null when the credit has none.',
  }),
}).annotate({ description: 'An artist credited on a track in a given role.' })

export type TrackParticipant = Schema.Schema.Type<typeof TrackParticipantSchema>

export const TrackReplayGainSchema = Schema.Struct({
  trackGain: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Track gain in dB. Null when the file has none.',
    }),
  ),
  trackPeak: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Track peak, as a linear amplitude. Null when the file has none.',
    }),
  ),
  albumGain: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Album gain in dB. Null when the file has none.',
    }),
  ),
  albumPeak: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Album peak, as a linear amplitude. Null when the file has none.',
    }),
  ),
}).annotate({ description: "ReplayGain values read from the file's tags." })

export type TrackReplayGain = Schema.Schema.Type<typeof TrackReplayGainSchema>

export const TrackMusicBrainzSchema = Schema.Struct({
  recordingId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'MusicBrainz recording id.' }),
  ),
  releaseTrackId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'MusicBrainz release track id.' }),
  ),
  albumId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'MusicBrainz release id.' }),
  ),
  releaseGroupId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'MusicBrainz release group id.' }),
  ),
  artistIds: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "MusicBrainz artist id of each of the track's artists, release artists and other participants that has one, keyed by its `id` in `artists`, `releaseArtists` and `participants`.",
    }),
  ),
}).annotate({
  description:
    "MusicBrainz identifiers read from the file's tags. Each single id is null when the file has none.",
})

export type TrackMusicBrainz = Schema.Schema.Type<typeof TrackMusicBrainzSchema>

export const TrackAudioSchema = Schema.Struct({
  codec: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Codec name, for example `alac` or `aac`, both found in `m4a` files.',
    }),
  ),
  bitRate: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Bit rate in kbps.',
    }),
  ),
  sampleRate: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Sample rate in Hz.',
    }),
  ),
  bitDepth: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Bits per sample. Null for lossy formats.',
    }),
  ),
  channels: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of audio channels.',
    }),
  ),
}).annotate({
  description: 'Properties of the audio stream in the file. Each is null when unknown.',
})

export type TrackAudio = Schema.Schema.Type<typeof TrackAudioSchema>

export const TrackDatesSchema = Schema.Struct({
  recordingDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Recording date. When the file has none, the original date, else the release date. When the file has an original date but no release date, and a recording date not before the original date, the server reads that recording date as the release date (a common tagging habit): it sends it as `releaseDate`, and the original date here.',
    }),
  ),
  originalDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Original release date.' }),
  ),
  releaseDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Release date of this edition.' }),
  ),
}).annotate({
  description:
    "Dates from the file's tags: `YYYY`, `YYYY-MM` or `YYYY-MM-DD`. Each is null when the file has none.",
})

export type TrackDates = Schema.Schema.Type<typeof TrackDatesSchema>

export const TrackLibrarySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Library id.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Library name.' })),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Absolute path of the library's root on the server. Join it with `file.path` to get the file's location.",
    }),
  ),
}).annotate({ description: 'The library holding the track. Each member is sent only when asked.' })

export type TrackLibrary = Schema.Schema.Type<typeof TrackLibrarySchema>

export const TrackFileSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.String.annotate({ description: "Path of the file, relative to its library's root." }),
  ),
  suffix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'File name suffix, lowercase, for example `flac` or `m4a`. One container can have several suffixes.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'File size in bytes.' }),
  ),
}).annotate({ description: 'The file holding the track. Each member is sent only when asked.' })

export type TrackFile = Schema.Schema.Type<typeof TrackFileSchema>

export const TrackSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Track id.' }),
  title: Schema.String.annotate({
    description: 'Track title. Falls back to the file name when the file has no title tag.',
  }),
  release: Schema.NullOr(EntityRefSchema).annotate({
    description: 'The release (album) the track belongs to. Null when the file has no album tag.',
  }),
  displayArtist: Schema.NullOr(Schema.String).annotate({
    description:
      'Track artists as one display string, for example `Artist A feat. Artist B`. Null when the file has no artist tag.',
  }),
  artists: Schema.Array(EntityRefSchema).annotate({
    description: 'Track artists, in tag order. Empty when the file has no artist tag.',
  }),
  displayReleaseArtist: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Release artists as one display string. Null when the track has no release artist.',
    }),
  ),
  releaseArtists: Schema.optionalKey(
    Schema.Array(EntityRefSchema).annotate({
      description: 'Release artists, in tag order. Empty when the track has no release artist.',
    }),
  ),
  trackNumber: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Track number within its disc. Null when the file has none.',
  }),
  discNumber: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Disc number within the release. Null when the file has none.',
  }),
  discSubtitle: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "Subtitle of the track's disc. Null when the file has none.",
    }),
  ),
  year: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'Year of `dates.recordingDate`, so it follows the same rules. Null when the file has no date tags.',
  }),
  genres: Schema.optionalKey(
    Schema.Array(EntityRefSchema).annotate({
      description: "Genres from the file's tags. Empty when it has none.",
    }),
  ),
  duration: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Duration in seconds.' }),
  compilation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the track is part of a compilation.' }),
  ),
  explicitStatus: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['explicit', 'clean'])).annotate({
      description:
        "Explicit-content advisory from the file's tags. Null when the file has none. Open enum.",
    }),
  ),
  addedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      "When the track was added: its first scan time by default; the server can use the file's modification or creation time instead.",
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the file was last modified.' }),
  tags: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description:
        'Tags read from the file, by tag name. `include=tags` sends every stored tag; `include=tags.<name>` sends\nonly the named tags, with an empty array for a tag the track does not have, for example\n`include=tags.mood,tags.grouping`. Tags with their own track property, such as `title` or `artist`, are not\nrepeated here, but `genre` is: `genres` sends the same genres with their ids.\n',
    }),
  ),
  participants: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(TrackParticipantSchema)).annotate({
      description:
        'Every artist credited on the track, by role (`artist`, `releaseartist`, `composer`, ...). New roles may appear.\n`include=participants.<role>` sends only the named roles, with an empty array for a role the track does not\nhave, for example `include=participants.composer`.\n',
    }),
  ),
  replayGain: Schema.optionalKey(
    TrackReplayGainSchema.annotate({ description: 'ReplayGain values.' }),
  ),
  musicBrainz: Schema.optionalKey(
    TrackMusicBrainzSchema.annotate({ description: 'MusicBrainz identifiers.' }),
  ),
  audio: Schema.optionalKey(
    TrackAudioSchema.annotate({ description: 'Properties of the audio stream.' }),
  ),
  dates: Schema.optionalKey(
    TrackDatesSchema.annotate({ description: "Dates from the file's tags." }),
  ),
  library: Schema.optionalKey(
    TrackLibrarySchema.annotate({ description: 'The library holding the track.' }),
  ),
  file: Schema.optionalKey(
    TrackFileSchema.annotate({ description: 'The file holding the track.' }),
  ),
}).annotate({
  description:
    'A track: one audio file in a library. The required properties are always sent. The optional ones are\nextras, sent only when named in `include`. An object extra sends only the members named, as in\n`include=audio.bitRate`, or all of them when named alone. `x-sortable` marks the properties a track list can\nsort by.\n',
})

export type Track = Schema.Schema.Type<typeof TrackSchema>

export const TrackListSchema = Schema.Struct({
  items: Schema.Array(TrackSchema).annotate({
    description: 'Tracks on this page, in the requested order.',
  }),
  total: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of tracks matching the request, ignoring pagination.',
  }),
  offset: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Zero-based index of the first returned item.',
  }),
  limit: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Maximum number of items in this page.',
  }),
  seed: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The seed of a random order, present only for `sort=random`. Send it back as `seed` to get the same order on later pages.',
    }),
  ),
}).annotate({ description: 'A page of tracks.' })

export type TrackList = Schema.Schema.Type<typeof TrackListSchema>

export const TrackResponseSchema = Schema.Struct({ item: TrackSchema }).annotate({
  description:
    'One track, under `item`, so the response can gain top-level members later without breaking clients.',
})

export type TrackResponse = Schema.Schema.Type<typeof TrackResponseSchema>

export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(2000))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
export const SortParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 512, {
    expected: 'a string of at most 512 characters',
  }),
)
export const SeedParamsSchema = Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{1,64}$/))
export const IdsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        ).check(Schema.isMaxLength(200)),
      ),
    ),
  ),
)
export const IncludeParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        ).check(Schema.isMaxLength(32)),
      ),
    ),
  ),
)

export const WWWAuthenticateHeaderSchema = Schema.String
export const ETagHeaderSchema = Schema.String
export const CacheControlNoStoreHeaderSchema = Schema.Literal('no-store')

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
  headers: {
    'Retry-After': {
      description: 'Seconds to wait before retrying.',
      schema: Schema.Number.check(Schema.isInt()),
    },
  },
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const ConflictResponse = {
  description:
    "The request conflicts with the server's state, for example `setup_complete` or `password_managed_externally`.",
  content: { 'application/problem+json': { schema: ProblemSchema } },
}

export const getServerHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ServerInfoSchema),
})

export const getCapabilitiesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CapabilitiesSchema),
})

export const getOpenapiJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'OpenAPI 3.0 document.' }),
  ),
})

export const getAuthGrantsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(2000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GrantListSchema),
})

export const deleteAuthGrantsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    }),
  ),
})

export const postAuthLogoutHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LogoutResponseSchema),
})

export const postAuthLoginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CredentialsRequestSchema),
  response: Schema.toStandardSchemaV1(GrantCreatedSchema),
})

export const postAuthSetupHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CredentialsRequestSchema),
  response: Schema.toStandardSchemaV1(GrantCreatedSchema),
})

export const postAuthPasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PasswordChangeRequestSchema),
})

export const getTracksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(2000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      sort: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 512, {
            expected: 'a string of at most 512 characters',
          }),
        ),
      ),
      seed: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{1,64}$/))),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ),
            ).check(Schema.isMaxLength(200)),
          ),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ),
            ).check(Schema.isMaxLength(32)),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TrackListSchema),
})

export const getTracksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ),
            ).check(Schema.isMaxLength(32)),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TrackResponseSchema),
})

export const getOpenapiYamlHandler = defineHandler({})
