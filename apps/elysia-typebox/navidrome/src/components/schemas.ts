import { t } from 'elysia'

export const PasswordLoginMethodSchema = t.Object(
  {},
  { description: 'Username and password login (`POST /auth/login`). No settings yet.' },
)

export const LoginMethodsSchema = t.Object(
  { password: t.Optional(PasswordLoginMethodSchema) },
  {
    description:
      'Login methods this server accepts, keyed by method. A missing key means the method is not offered.\nKeys are optional on purpose: discovery is read by clients of any version against servers of any\nversion, so new methods are added as new optional keys. Clients ignore keys they do not know.\n',
  },
)

export const ServerInfoSchema = t.Object(
  {
    name: t.String({ description: 'Human-readable server product name.' }),
    serverVersion: t.String({ description: 'Version of the running server build.' }),
    specVersion: t.String({
      description: 'Version of the OpenAPI document this server implements.',
    }),
    setupRequired: t.Boolean({ description: 'True until the first admin user has been created.' }),
    loginMethods: LoginMethodsSchema,
  },
  { description: 'Public server description. Everything an add-server screen needs before login.' },
)

export const ValidationErrorSchema = t.Object(
  {
    field: t.String({
      description:
        'Name of the offending query parameter, path parameter, or body field (dotted for nested).',
    }),
    message: t.String({ description: 'Why the value was rejected.' }),
  },
  { description: 'One field-level validation failure.' },
)

export const ProblemSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        description:
          'URI reference identifying the problem type. Omitted while the problem carries no semantics\nbeyond its HTTP status code, which RFC 9457 defines as `about:blank`. Problems with their\nown semantics get their own URI; switch on `code` instead.\n',
      }),
    ),
    title: t.String({
      description:
        'Short human-readable summary, the same for all occurrences of this problem type.',
    }),
    status: t.Integer({
      maximum: 9007199254740991,
      description: 'HTTP status code of this response.',
    }),
    detail: t.Optional(
      t.String({
        description:
          'Human-readable explanation specific to this occurrence. Omitted unless the server marked the text as safe to show clients.',
      }),
    ),
    code: t.UnionEnum(
      [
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
      ],
      {
        description:
          'Machine-readable error code, and the value clients switch on. New codes may be added.',
        default: undefined,
      },
    ),
    referenceId: t.Optional(
      t.String({
        description:
          "Present on internal errors. Quote it when reporting a problem; it tags the server's log lines for this request.",
      }),
    ),
    errors: t.Optional(
      t.Array(ValidationErrorSchema, {
        description: 'Per-field failures. Present only when `code` is `validation`.',
      }),
    ),
  },
  { description: 'RFC 9457 problem details, returned for every 4xx and 5xx response.' },
)

export const CoreCapabilitySchema = t.Object(
  {
    version: t.Integer({
      maximum: 9007199254740991,
      description: 'Module version. Bumped only on semantic change.',
    }),
  },
  { description: 'The mandatory core module.' },
)

export const PasswordCapabilitySchema = t.Object(
  {
    version: t.Integer({
      maximum: 9007199254740991,
      description: 'Module version. Bumped only on semantic change.',
    }),
  },
  { description: 'The password login module (login, first-admin setup, password change).' },
)

export const GrantsCapabilitySchema = t.Object(
  {
    version: t.Integer({
      maximum: 9007199254740991,
      description: 'Module version. Bumped only on semantic change.',
    }),
  },
  {
    description:
      "The grants module (listing and revoking the user's own grants). Logout stays in core and needs no scope.",
  },
)

export const CapabilitiesSchema = t.Object(
  {
    core: t.Optional(CoreCapabilitySchema),
    password: t.Optional(PasswordCapabilitySchema),
    grants: t.Optional(GrantsCapabilitySchema),
  },
  {
    description:
      'Capability modules this server implements, keyed by module. Keys are optional; a missing key means the\nmodule is not implemented. New modules are added as new optional keys. These are server facts, not what\nthe calling grant may use.\n',
  },
)

export const ScopeSchema = t.UnionEnum(['all', 'read', 'password', 'grants'], {
  description:
    'A permission scope. Scopes mirror capability modules; `x:write` includes `x`. `all` appears only on\ngrants and means every scope the user is entitled to, now and in future releases. New scopes may be added.\n',
  default: undefined,
})

export const GrantSchema = t.Object(
  {
    id: t.String({ description: 'Grant id.' }),
    name: t.String({ description: 'Label shown to the user.' }),
    client: t.String({ description: 'Name of the client app that holds the grant.' }),
    clientVersion: t.Union([
      t.String({ description: 'Version of the client app, when it sent one.' }),
      t.Null(),
    ]),
    scopes: t.Array(ScopeSchema, { description: 'Scopes this grant carries.' }),
    provider: t.String({
      description:
        'How the grant was created, for example `password` or `setup`. Free-form; new values may appear.',
    }),
    createdAt: t.Date({ description: 'When the grant was created.' }),
    lastUsedAt: t.Union([
      t.Date({
        description: 'When the grant was last used, at a coarse granularity. Null until first use.',
      }),
      t.Null(),
    ]),
    lastUsedIp: t.Union([
      t.String({ description: 'Client IP of the last use. Null until first use.' }),
      t.Null(),
    ]),
    current: t.Boolean({ description: 'True for the grant that made this request.' }),
  },
  { description: 'A long-lived grant held by one client of one user.' },
)

export const GrantListSchema = t.Object(
  {
    items: t.Array(GrantSchema, {
      description: 'Grants on this page, by last use, most recent first; never-used grants last.',
    }),
    total: t.Integer({ maximum: 9007199254740991, description: 'Total number of grants.' }),
    offset: t.Integer({
      maximum: 9007199254740991,
      description: 'Zero-based index of the first returned item.',
    }),
    limit: t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum number of items in this page.',
    }),
  },
  { description: "A page of the caller's grants." },
)

export const LogoutResponseSchema = t.Object(
  {
    logoutUrl: t.Union([
      t.String({
        description:
          'Where to send the browser to finish logging out of an external provider. Null when there is nothing more to do.',
      }),
      t.Null(),
    ]),
  },
  { description: 'Result of a logout.' },
)

export const ScopeRequestSchema = t.String({
  pattern: '^[a-z][a-z-]*(:write)?$',
  maxLength: 64,
  description:
    'A requested scope. Scopes the server does not know are dropped, not rejected, so newer clients keep working.',
})

export const CredentialsRequestSchema = t.Object(
  {
    username: t.String({ minLength: 1, maxLength: 255, description: 'Login name.' }),
    password: t.String({ minLength: 1, maxLength: 1024, description: 'Password.' }),
    client: t.String({ minLength: 1, maxLength: 64, description: 'Name of the client app.' }),
    clientVersion: t.Optional(
      t.String({ maxLength: 32, description: 'Version of the client app.' }),
    ),
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        description: 'Label for this grant. Defaults to `client`.',
      }),
    ),
    scopes: t.Optional(
      t.Array(ScopeRequestSchema, {
        maxItems: 32,
        description: 'Scopes the grant may hold. Omit for `all`.',
      }),
    ),
  },
  { description: 'Username, password and client description for a login or first-admin setup.' },
)

export const AuthUserSchema = t.Object(
  {
    id: t.String({ description: 'User id.' }),
    userName: t.String({ description: 'Login name.' }),
    name: t.String({ description: 'Display name.' }),
    isAdmin: t.Boolean({ description: 'Whether the user is an administrator.' }),
    passwordChangeable: t.Boolean({
      description:
        'Whether `POST /auth/password` can change this user\'s password. Clients hide "change password" when false.',
    }),
  },
  { description: 'The user a grant belongs to.' },
)

export const GrantCreatedSchema = t.Object(
  {
    secret: t.String({
      maxLength: 512,
      description: 'Opaque grant secret. Send it as `Authorization: Bearer <secret>`.',
    }),
    grant: GrantSchema,
    user: AuthUserSchema,
  },
  {
    description:
      'Returned by every login method. The secret is shown only here; store it and never parse it.',
  },
)

export const PasswordChangeRequestSchema = t.Object(
  {
    currentPassword: t.String({
      minLength: 1,
      maxLength: 1024,
      description: 'The current password.',
    }),
    newPassword: t.String({ minLength: 1, maxLength: 1024, description: 'The new password.' }),
    revokeOtherGrants: t.Optional(
      t.Boolean({
        description:
          'Revoke every other grant of the user. The calling grant always survives. Default true.',
        default: true,
      }),
    ),
  },
  { description: "Change the caller's own password." },
)

export const EntityRefSchema = t.Object(
  {
    id: t.String({ description: 'Id of the referenced resource.' }),
    name: t.String({ description: 'Display name of the referenced resource.' }),
  },
  { description: 'A reference to another resource by id, with its display name.' },
)

export const TrackParticipantSchema = t.Object(
  {
    id: t.String({ description: 'Artist id.' }),
    name: t.String({ description: 'Artist name.' }),
    subRole: t.Union([
      t.String({
        description:
          'Refinement of the role, for example the instrument of a `performer`. Null when the credit has none.',
      }),
      t.Null(),
    ]),
  },
  { description: 'An artist credited on a track in a given role.' },
)

export const TrackReplayGainSchema = t.Object(
  {
    trackGain: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description: 'Track gain in dB. Null when the file has none.',
        }),
        t.Null(),
      ]),
    ),
    trackPeak: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description: 'Track peak, as a linear amplitude. Null when the file has none.',
        }),
        t.Null(),
      ]),
    ),
    albumGain: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description: 'Album gain in dB. Null when the file has none.',
        }),
        t.Null(),
      ]),
    ),
    albumPeak: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description: 'Album peak, as a linear amplitude. Null when the file has none.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: "ReplayGain values read from the file's tags." },
)

export const TrackMusicBrainzSchema = t.Object(
  {
    recordingId: t.Optional(
      t.Union([t.String({ description: 'MusicBrainz recording id.' }), t.Null()]),
    ),
    releaseTrackId: t.Optional(
      t.Union([t.String({ description: 'MusicBrainz release track id.' }), t.Null()]),
    ),
    albumId: t.Optional(t.Union([t.String({ description: 'MusicBrainz release id.' }), t.Null()])),
    releaseGroupId: t.Optional(
      t.Union([t.String({ description: 'MusicBrainz release group id.' }), t.Null()]),
    ),
    artistIds: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "MusicBrainz artist id of each of the track's artists, release artists and other participants that has one, keyed by its `id` in `artists`, `releaseArtists` and `participants`.",
      }),
    ),
  },
  {
    description:
      "MusicBrainz identifiers read from the file's tags. Each single id is null when the file has none.",
  },
)

export const TrackAudioSchema = t.Object(
  {
    codec: t.Optional(
      t.Union([
        t.String({
          description: 'Codec name, for example `alac` or `aac`, both found in `m4a` files.',
        }),
        t.Null(),
      ]),
    ),
    bitRate: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Bit rate in kbps.' }),
        t.Null(),
      ]),
    ),
    sampleRate: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Sample rate in Hz.' }),
        t.Null(),
      ]),
    ),
    bitDepth: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Bits per sample. Null for lossy formats.',
        }),
        t.Null(),
      ]),
    ),
    channels: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Number of audio channels.' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Properties of the audio stream in the file. Each is null when unknown.' },
)

export const TrackDatesSchema = t.Object(
  {
    recordingDate: t.Optional(
      t.Union([
        t.String({
          description:
            'Recording date. When the file has none, the original date, else the release date. When the file has an original date but no release date, and a recording date not before the original date, the server reads that recording date as the release date (a common tagging habit): it sends it as `releaseDate`, and the original date here.',
        }),
        t.Null(),
      ]),
    ),
    originalDate: t.Optional(
      t.Union([t.String({ description: 'Original release date.' }), t.Null()]),
    ),
    releaseDate: t.Optional(
      t.Union([t.String({ description: 'Release date of this edition.' }), t.Null()]),
    ),
  },
  {
    description:
      "Dates from the file's tags: `YYYY`, `YYYY-MM` or `YYYY-MM-DD`. Each is null when the file has none.",
  },
)

export const TrackLibrarySchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Library id.' })),
    name: t.Optional(t.String({ description: 'Library name.' })),
    path: t.Optional(
      t.String({
        description:
          "Absolute path of the library's root on the server. Join it with `file.path` to get the file's location.",
      }),
    ),
  },
  { description: 'The library holding the track. Each member is sent only when asked.' },
)

export const TrackFileSchema = t.Object(
  {
    path: t.Optional(
      t.String({ description: "Path of the file, relative to its library's root." }),
    ),
    suffix: t.Optional(
      t.String({
        description:
          'File name suffix, lowercase, for example `flac` or `m4a`. One container can have several suffixes.',
      }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'File size in bytes.' }),
    ),
  },
  { description: 'The file holding the track. Each member is sent only when asked.' },
)

export const TrackSchema = t.Object(
  {
    id: t.String({ description: 'Track id.' }),
    title: t.String({
      description: 'Track title. Falls back to the file name when the file has no title tag.',
    }),
    release: t.Union([EntityRefSchema, t.Null()]),
    displayArtist: t.Union([
      t.String({
        description:
          'Track artists as one display string, for example `Artist A feat. Artist B`. Null when the file has no artist tag.',
      }),
      t.Null(),
    ]),
    artists: t.Array(EntityRefSchema, {
      description: 'Track artists, in tag order. Empty when the file has no artist tag.',
    }),
    displayReleaseArtist: t.Optional(
      t.Union([
        t.String({
          description:
            'Release artists as one display string. Null when the track has no release artist.',
        }),
        t.Null(),
      ]),
    ),
    releaseArtists: t.Optional(
      t.Array(EntityRefSchema, {
        description: 'Release artists, in tag order. Empty when the track has no release artist.',
      }),
    ),
    trackNumber: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Track number within its disc. Null when the file has none.',
      }),
      t.Null(),
    ]),
    discNumber: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Disc number within the release. Null when the file has none.',
      }),
      t.Null(),
    ]),
    discSubtitle: t.Optional(
      t.Union([
        t.String({ description: "Subtitle of the track's disc. Null when the file has none." }),
        t.Null(),
      ]),
    ),
    year: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Year of `dates.recordingDate`, so it follows the same rules. Null when the file has no date tags.',
      }),
      t.Null(),
    ]),
    genres: t.Optional(
      t.Array(EntityRefSchema, {
        description: "Genres from the file's tags. Empty when it has none.",
      }),
    ),
    duration: t.Number({ format: 'float', description: 'Duration in seconds.' }),
    compilation: t.Optional(
      t.Boolean({ description: 'Whether the track is part of a compilation.' }),
    ),
    explicitStatus: t.Optional(
      t.Union([
        t.UnionEnum(['explicit', 'clean'], {
          description:
            "Explicit-content advisory from the file's tags. Null when the file has none. Open enum.",
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    addedAt: t.Date({
      description:
        "When the track was added: its first scan time by default; the server can use the file's modification or creation time instead.",
    }),
    updatedAt: t.Date({ description: 'When the file was last modified.' }),
    tags: t.Optional(
      t.Record(t.String(), t.Array(t.String()), {
        description:
          'Tags read from the file, by tag name. `include=tags` sends every stored tag; `include=tags.<name>` sends\nonly the named tags, with an empty array for a tag the track does not have, for example\n`include=tags.mood,tags.grouping`. Tags with their own track property, such as `title` or `artist`, are not\nrepeated here, but `genre` is: `genres` sends the same genres with their ids.\n',
      }),
    ),
    participants: t.Optional(
      t.Record(t.String(), t.Array(TrackParticipantSchema), {
        description:
          'Every artist credited on the track, by role (`artist`, `releaseartist`, `composer`, ...). New roles may appear.\n`include=participants.<role>` sends only the named roles, with an empty array for a role the track does not\nhave, for example `include=participants.composer`.\n',
      }),
    ),
    replayGain: t.Optional(TrackReplayGainSchema),
    musicBrainz: t.Optional(TrackMusicBrainzSchema),
    audio: t.Optional(TrackAudioSchema),
    dates: t.Optional(TrackDatesSchema),
    library: t.Optional(TrackLibrarySchema),
    file: t.Optional(TrackFileSchema),
  },
  {
    description:
      'A track: one audio file in a library. The required properties are always sent. The optional ones are\nextras, sent only when named in `include`. An object extra sends only the members named, as in\n`include=audio.bitRate`, or all of them when named alone. `x-sortable` marks the properties a track list can\nsort by.\n',
  },
)

export const TrackListSchema = t.Object(
  {
    items: t.Array(TrackSchema, { description: 'Tracks on this page, in the requested order.' }),
    total: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of tracks matching the request, ignoring pagination.',
    }),
    offset: t.Integer({
      maximum: 9007199254740991,
      description: 'Zero-based index of the first returned item.',
    }),
    limit: t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum number of items in this page.',
    }),
    seed: t.Optional(
      t.String({
        description:
          'The seed of a random order, present only for `sort=random`. Send it back as `seed` to get the same order on later pages.',
      }),
    ),
  },
  { description: 'A page of tracks.' },
)

export const TrackResponseSchema = t.Object(
  { item: TrackSchema },
  {
    description:
      'One track, under `item`, so the response can gain top-level members later without breaking clients.',
  },
)
