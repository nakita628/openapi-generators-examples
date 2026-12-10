import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PasswordLoginMethodSchema = v.pipe(
  v.object({}),
  v.description('Username and password login (`POST /auth/login`). No settings yet.'),
)

export type PasswordLoginMethod = v.InferOutput<typeof PasswordLoginMethodSchema>

export const LoginMethodsSchema = v.pipe(
  v.partial(v.object({ password: PasswordLoginMethodSchema })),
  v.description(
    'Login methods this server accepts, keyed by method. A missing key means the method is not offered.\nKeys are optional on purpose: discovery is read by clients of any version against servers of any\nversion, so new methods are added as new optional keys. Clients ignore keys they do not know.\n',
  ),
)

export type LoginMethods = v.InferOutput<typeof LoginMethodsSchema>

export const ServerInfoSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Human-readable server product name.')),
    serverVersion: v.pipe(v.string(), v.description('Version of the running server build.')),
    specVersion: v.pipe(
      v.string(),
      v.description('Version of the OpenAPI document this server implements.'),
    ),
    setupRequired: v.pipe(
      v.boolean(),
      v.description('True until the first admin user has been created.'),
    ),
    loginMethods: LoginMethodsSchema,
  }),
  v.description('Public server description. Everything an add-server screen needs before login.'),
)

export type ServerInfo = v.InferOutput<typeof ServerInfoSchema>

export const ValidationErrorSchema = v.pipe(
  v.object({
    field: v.pipe(
      v.string(),
      v.description(
        'Name of the offending query parameter, path parameter, or body field (dotted for nested).',
      ),
    ),
    message: v.pipe(v.string(), v.description('Why the value was rejected.')),
  }),
  v.description('One field-level validation failure.'),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const ProblemSchema = v.pipe(
  v.object({
    type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URI reference identifying the problem type. Omitted while the problem carries no semantics\nbeyond its HTTP status code, which RFC 9457 defines as `about:blank`. Problems with their\nown semantics get their own URI; switch on `code` instead.\n',
        ),
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description(
        'Short human-readable summary, the same for all occurrences of this problem type.',
      ),
    ),
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP status code of this response.'),
    ),
    detail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Human-readable explanation specific to this occurrence. Omitted unless the server marked the text as safe to show clients.',
        ),
      ),
    ),
    code: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'Machine-readable error code, and the value clients switch on. New codes may be added.',
      ),
    ),
    referenceId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Present on internal errors. Quote it when reporting a problem; it tags the server's log lines for this request.",
        ),
      ),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Per-field failures. Present only when `code` is `validation`.'),
      ),
    ),
  }),
  v.description('RFC 9457 problem details, returned for every 4xx and 5xx response.'),
)

export type Problem = v.InferOutput<typeof ProblemSchema>

export const CoreCapabilitySchema = v.pipe(
  v.object({
    version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Module version. Bumped only on semantic change.'),
    ),
  }),
  v.description('The mandatory core module.'),
)

export type CoreCapability = v.InferOutput<typeof CoreCapabilitySchema>

export const PasswordCapabilitySchema = v.pipe(
  v.object({
    version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Module version. Bumped only on semantic change.'),
    ),
  }),
  v.description('The password login module (login, first-admin setup, password change).'),
)

export type PasswordCapability = v.InferOutput<typeof PasswordCapabilitySchema>

export const GrantsCapabilitySchema = v.pipe(
  v.object({
    version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Module version. Bumped only on semantic change.'),
    ),
  }),
  v.description(
    "The grants module (listing and revoking the user's own grants). Logout stays in core and needs no scope.",
  ),
)

export type GrantsCapability = v.InferOutput<typeof GrantsCapabilitySchema>

export const CapabilitiesSchema = v.pipe(
  v.partial(
    v.object({
      core: CoreCapabilitySchema,
      password: PasswordCapabilitySchema,
      grants: GrantsCapabilitySchema,
    }),
  ),
  v.description(
    'Capability modules this server implements, keyed by module. Keys are optional; a missing key means the\nmodule is not implemented. New modules are added as new optional keys. These are server facts, not what\nthe calling grant may use.\n',
  ),
)

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const ScopeSchema = v.pipe(
  v.picklist(['all', 'read', 'password', 'grants']),
  v.description(
    'A permission scope. Scopes mirror capability modules; `x:write` includes `x`. `all` appears only on\ngrants and means every scope the user is entitled to, now and in future releases. New scopes may be added.\n',
  ),
)

export type Scope = v.InferOutput<typeof ScopeSchema>

export const GrantSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Grant id.')),
    name: v.pipe(v.string(), v.description('Label shown to the user.')),
    client: v.pipe(v.string(), v.description('Name of the client app that holds the grant.')),
    clientVersion: v.pipe(
      v.nullable(v.string()),
      v.description('Version of the client app, when it sent one.'),
    ),
    scopes: v.pipe(v.array(ScopeSchema), v.description('Scopes this grant carries.')),
    provider: v.pipe(
      v.string(),
      v.description(
        'How the grant was created, for example `password` or `setup`. Free-form; new values may appear.',
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the grant was created.'),
    ),
    lastUsedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('When the grant was last used, at a coarse granularity. Null until first use.'),
    ),
    lastUsedIp: v.pipe(
      v.nullable(v.string()),
      v.description('Client IP of the last use. Null until first use.'),
    ),
    current: v.pipe(v.boolean(), v.description('True for the grant that made this request.')),
  }),
  v.description('A long-lived grant held by one client of one user.'),
)

export type Grant = v.InferOutput<typeof GrantSchema>

export const GrantListSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(GrantSchema),
      v.description('Grants on this page, by last use, most recent first; never-used grants last.'),
    ),
    total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of grants.')),
    offset: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Zero-based index of the first returned item.'),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of items in this page.'),
    ),
  }),
  v.description("A page of the caller's grants."),
)

export type GrantList = v.InferOutput<typeof GrantListSchema>

export const LogoutResponseSchema = v.pipe(
  v.object({
    logoutUrl: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Where to send the browser to finish logging out of an external provider. Null when there is nothing more to do.',
      ),
    ),
  }),
  v.description('Result of a logout.'),
)

export type LogoutResponse = v.InferOutput<typeof LogoutResponseSchema>

export const ScopeRequestSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-z][a-z-]*(:write)?$/), v.maxCodePoints(64)),
  v.description(
    'A requested scope. Scopes the server does not know are dropped, not rejected, so newer clients keep working.',
  ),
)

export type ScopeRequest = v.InferOutput<typeof ScopeRequestSchema>

export const CredentialsRequestSchema = v.pipe(
  v.object({
    username: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Login name.'),
    ),
    password: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description('Password.'),
    ),
    client: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('Name of the client app.'),
    ),
    clientVersion: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(32)), v.description('Version of the client app.')),
    ),
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Label for this grant. Defaults to `client`.'),
      ),
    ),
    scopes: v.optional(
      v.pipe(
        v.pipe(v.array(ScopeRequestSchema), v.maxLength(32)),
        v.description('Scopes the grant may hold. Omit for `all`.'),
      ),
    ),
  }),
  v.description('Username, password and client description for a login or first-admin setup.'),
)

export type CredentialsRequest = v.InferOutput<typeof CredentialsRequestSchema>

export const AuthUserSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('User id.')),
    userName: v.pipe(v.string(), v.description('Login name.')),
    name: v.pipe(v.string(), v.description('Display name.')),
    isAdmin: v.pipe(v.boolean(), v.description('Whether the user is an administrator.')),
    passwordChangeable: v.pipe(
      v.boolean(),
      v.description(
        'Whether `POST /auth/password` can change this user\'s password. Clients hide "change password" when false.',
      ),
    ),
  }),
  v.description('The user a grant belongs to.'),
)

export type AuthUser = v.InferOutput<typeof AuthUserSchema>

export const GrantCreatedSchema = v.pipe(
  v.object({
    secret: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(512)),
      v.description('Opaque grant secret. Send it as `Authorization: Bearer <secret>`.'),
    ),
    grant: v.pipe(GrantSchema, v.description('The new grant.')),
    user: v.pipe(AuthUserSchema, v.description('The user the grant belongs to.')),
  }),
  v.description(
    'Returned by every login method. The secret is shown only here; store it and never parse it.',
  ),
)

export type GrantCreated = v.InferOutput<typeof GrantCreatedSchema>

export const PasswordChangeRequestSchema = v.pipe(
  v.object({
    currentPassword: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description('The current password.'),
    ),
    newPassword: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description('The new password.'),
    ),
    revokeOtherGrants: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Revoke every other grant of the user. The calling grant always survives. Default true.',
      ),
    ),
  }),
  v.description("Change the caller's own password."),
)

export type PasswordChangeRequest = v.InferOutput<typeof PasswordChangeRequestSchema>

export const EntityRefSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Id of the referenced resource.')),
    name: v.pipe(v.string(), v.description('Display name of the referenced resource.')),
  }),
  v.description('A reference to another resource by id, with its display name.'),
)

export type EntityRef = v.InferOutput<typeof EntityRefSchema>

export const TrackParticipantSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Artist id.')),
    name: v.pipe(v.string(), v.description('Artist name.')),
    subRole: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Refinement of the role, for example the instrument of a `performer`. Null when the credit has none.',
      ),
    ),
  }),
  v.description('An artist credited on a track in a given role.'),
)

export type TrackParticipant = v.InferOutput<typeof TrackParticipantSchema>

export const TrackReplayGainSchema = v.pipe(
  v.partial(
    v.object({
      trackGain: v.pipe(
        v.nullable(v.number()),
        v.description('Track gain in dB. Null when the file has none.'),
      ),
      trackPeak: v.pipe(
        v.nullable(v.number()),
        v.description('Track peak, as a linear amplitude. Null when the file has none.'),
      ),
      albumGain: v.pipe(
        v.nullable(v.number()),
        v.description('Album gain in dB. Null when the file has none.'),
      ),
      albumPeak: v.pipe(
        v.nullable(v.number()),
        v.description('Album peak, as a linear amplitude. Null when the file has none.'),
      ),
    }),
  ),
  v.description("ReplayGain values read from the file's tags."),
)

export type TrackReplayGain = v.InferOutput<typeof TrackReplayGainSchema>

export const TrackMusicBrainzSchema = v.pipe(
  v.partial(
    v.object({
      recordingId: v.pipe(v.nullable(v.string()), v.description('MusicBrainz recording id.')),
      releaseTrackId: v.pipe(
        v.nullable(v.string()),
        v.description('MusicBrainz release track id.'),
      ),
      albumId: v.pipe(v.nullable(v.string()), v.description('MusicBrainz release id.')),
      releaseGroupId: v.pipe(
        v.nullable(v.string()),
        v.description('MusicBrainz release group id.'),
      ),
      artistIds: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          "MusicBrainz artist id of each of the track's artists, release artists and other participants that has one, keyed by its `id` in `artists`, `releaseArtists` and `participants`.",
        ),
      ),
    }),
  ),
  v.description(
    "MusicBrainz identifiers read from the file's tags. Each single id is null when the file has none.",
  ),
)

export type TrackMusicBrainz = v.InferOutput<typeof TrackMusicBrainzSchema>

export const TrackAudioSchema = v.pipe(
  v.partial(
    v.object({
      codec: v.pipe(
        v.nullable(v.string()),
        v.description('Codec name, for example `alac` or `aac`, both found in `m4a` files.'),
      ),
      bitRate: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Bit rate in kbps.'),
      ),
      sampleRate: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Sample rate in Hz.'),
      ),
      bitDepth: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Bits per sample. Null for lossy formats.'),
      ),
      channels: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Number of audio channels.'),
      ),
    }),
  ),
  v.description('Properties of the audio stream in the file. Each is null when unknown.'),
)

export type TrackAudio = v.InferOutput<typeof TrackAudioSchema>

export const TrackDatesSchema = v.pipe(
  v.partial(
    v.object({
      recordingDate: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Recording date. When the file has none, the original date, else the release date. When the file has an original date but no release date, and a recording date not before the original date, the server reads that recording date as the release date (a common tagging habit): it sends it as `releaseDate`, and the original date here.',
        ),
      ),
      originalDate: v.pipe(v.nullable(v.string()), v.description('Original release date.')),
      releaseDate: v.pipe(v.nullable(v.string()), v.description('Release date of this edition.')),
    }),
  ),
  v.description(
    "Dates from the file's tags: `YYYY`, `YYYY-MM` or `YYYY-MM-DD`. Each is null when the file has none.",
  ),
)

export type TrackDates = v.InferOutput<typeof TrackDatesSchema>

export const TrackLibrarySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('Library id.')),
      name: v.pipe(v.string(), v.description('Library name.')),
      path: v.pipe(
        v.string(),
        v.description(
          "Absolute path of the library's root on the server. Join it with `file.path` to get the file's location.",
        ),
      ),
    }),
  ),
  v.description('The library holding the track. Each member is sent only when asked.'),
)

export type TrackLibrary = v.InferOutput<typeof TrackLibrarySchema>

export const TrackFileSchema = v.pipe(
  v.partial(
    v.object({
      path: v.pipe(v.string(), v.description("Path of the file, relative to its library's root.")),
      suffix: v.pipe(
        v.string(),
        v.description(
          'File name suffix, lowercase, for example `flac` or `m4a`. One container can have several suffixes.',
        ),
      ),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('File size in bytes.'),
      ),
    }),
  ),
  v.description('The file holding the track. Each member is sent only when asked.'),
)

export type TrackFile = v.InferOutput<typeof TrackFileSchema>

export const TrackSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Track id.')),
    title: v.pipe(
      v.string(),
      v.description('Track title. Falls back to the file name when the file has no title tag.'),
    ),
    release: v.pipe(
      v.nullable(EntityRefSchema),
      v.description(
        'The release (album) the track belongs to. Null when the file has no album tag.',
      ),
    ),
    displayArtist: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Track artists as one display string, for example `Artist A feat. Artist B`. Null when the file has no artist tag.',
      ),
    ),
    artists: v.pipe(
      v.array(EntityRefSchema),
      v.description('Track artists, in tag order. Empty when the file has no artist tag.'),
    ),
    displayReleaseArtist: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Release artists as one display string. Null when the track has no release artist.',
        ),
      ),
    ),
    releaseArtists: v.optional(
      v.pipe(
        v.array(EntityRefSchema),
        v.description('Release artists, in tag order. Empty when the track has no release artist.'),
      ),
    ),
    trackNumber: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Track number within its disc. Null when the file has none.'),
    ),
    discNumber: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Disc number within the release. Null when the file has none.'),
    ),
    discSubtitle: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description("Subtitle of the track's disc. Null when the file has none."),
      ),
    ),
    year: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Year of `dates.recordingDate`, so it follows the same rules. Null when the file has no date tags.',
      ),
    ),
    genres: v.optional(
      v.pipe(
        v.array(EntityRefSchema),
        v.description("Genres from the file's tags. Empty when it has none."),
      ),
    ),
    duration: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Duration in seconds.'),
    ),
    compilation: v.optional(
      v.pipe(v.boolean(), v.description('Whether the track is part of a compilation.')),
    ),
    explicitStatus: v.optional(
      v.pipe(
        v.nullable(v.picklist(['explicit', 'clean'])),
        v.description(
          "Explicit-content advisory from the file's tags. Null when the file has none. Open enum.",
        ),
      ),
    ),
    addedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "When the track was added: its first scan time by default; the server can use the file's modification or creation time instead.",
      ),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the file was last modified.'),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.description(
          'Tags read from the file, by tag name. `include=tags` sends every stored tag; `include=tags.<name>` sends\nonly the named tags, with an empty array for a tag the track does not have, for example\n`include=tags.mood,tags.grouping`. Tags with their own track property, such as `title` or `artist`, are not\nrepeated here, but `genre` is: `genres` sends the same genres with their ids.\n',
        ),
      ),
    ),
    participants: v.optional(
      v.pipe(
        v.record(v.string(), v.array(TrackParticipantSchema)),
        v.description(
          'Every artist credited on the track, by role (`artist`, `releaseartist`, `composer`, ...). New roles may appear.\n`include=participants.<role>` sends only the named roles, with an empty array for a role the track does not\nhave, for example `include=participants.composer`.\n',
        ),
      ),
    ),
    replayGain: v.optional(v.pipe(TrackReplayGainSchema, v.description('ReplayGain values.'))),
    musicBrainz: v.optional(
      v.pipe(TrackMusicBrainzSchema, v.description('MusicBrainz identifiers.')),
    ),
    audio: v.optional(v.pipe(TrackAudioSchema, v.description('Properties of the audio stream.'))),
    dates: v.optional(v.pipe(TrackDatesSchema, v.description("Dates from the file's tags."))),
    library: v.optional(
      v.pipe(TrackLibrarySchema, v.description('The library holding the track.')),
    ),
    file: v.optional(v.pipe(TrackFileSchema, v.description('The file holding the track.'))),
  }),
  v.description(
    'A track: one audio file in a library. The required properties are always sent. The optional ones are\nextras, sent only when named in `include`. An object extra sends only the members named, as in\n`include=audio.bitRate`, or all of them when named alone. `x-sortable` marks the properties a track list can\nsort by.\n',
  ),
)

export type Track = v.InferOutput<typeof TrackSchema>

export const TrackListSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(TrackSchema),
      v.description('Tracks on this page, in the requested order.'),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of tracks matching the request, ignoring pagination.'),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Zero-based index of the first returned item.'),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of items in this page.'),
    ),
    seed: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The seed of a random order, present only for `sort=random`. Send it back as `seed` to get the same order on later pages.',
        ),
      ),
    ),
  }),
  v.description('A page of tracks.'),
)

export type TrackList = v.InferOutput<typeof TrackListSchema>

export const TrackResponseSchema = v.pipe(
  v.object({ item: TrackSchema }),
  v.description(
    'One track, under `item`, so the response can gain top-level members later without breaking clients.',
  ),
)

export type TrackResponse = v.InferOutput<typeof TrackResponseSchema>

export const OffsetParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
    '0',
  ),
  v.metadata({ default: 0 }),
)
export const LimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2000),
    ),
    '100',
  ),
  v.metadata({ default: 100 }),
)
export const SortParamsSchema = v.pipe(v.string(), v.maxCodePoints(512))
export const SeedParamsSchema = v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{1,64}$/))
export const IdsParamsSchema = v.pipe(
  v.unknown(),
  v.metadata({ type: 'array', maxItems: 200, items: { type: 'string', maxLength: 64 } }),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.pipe(v.string(), v.maxCodePoints(64))),
  v.maxLength(200),
)
export const IncludeParamsSchema = v.pipe(
  v.unknown(),
  v.metadata({ type: 'array', maxItems: 32, items: { type: 'string', maxLength: 64 } }),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.pipe(v.string(), v.maxCodePoints(64))),
  v.maxLength(32),
)

export const WWWAuthenticateHeaderSchema = v.string()
export const ETagHeaderSchema = v.string()
export const CacheControlNoStoreHeaderSchema = v.literal('no-store')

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
      schema: v.pipe(v.number(), v.integer()),
    },
  },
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
  response: v.pipe(v.object({}), v.description('OpenAPI 3.0 document.')),
})

export const getAuthGrantsHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(2000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: GrantListSchema,
})

export const deleteAuthGrantsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.maxCodePoints(64)) }),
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
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(2000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.maxCodePoints(512))),
    seed: v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{1,64}$/))),
    ids: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', maxItems: 200, items: { type: 'string', maxLength: 64 } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.maxCodePoints(64))),
        v.maxLength(200),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', maxItems: 32, items: { type: 'string', maxLength: 64 } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.maxCodePoints(64))),
        v.maxLength(32),
      ),
    ),
  }),
  response: TrackListSchema,
})

export const getTracksIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.maxCodePoints(64)) }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', maxItems: 32, items: { type: 'string', maxLength: 64 } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.maxCodePoints(64))),
        v.maxLength(32),
      ),
    }),
  ),
  response: TrackResponseSchema,
})

export const getOpenapiYamlHandler = defineHandler({})
