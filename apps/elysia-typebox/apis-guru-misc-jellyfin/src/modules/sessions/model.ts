import { t, type UnwrapSchema } from 'elysia'
import { SessionInfoSchema } from '../../components/schemas'

export const SessionsModel = {
  GetSessionsQuery: t.Object({
    controllableByUserId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Filter by sessions that a given user is allowed to remote control.',
        }),
        t.Null(),
      ]),
    ),
    deviceId: t.Optional(t.Union([t.String({ description: 'Filter by device Id.' }), t.Null()])),
    activeWithinSeconds: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Filter by sessions that were active in the last n seconds.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  GetSessionsResponse200: t.Array(SessionInfoSchema),
  PostCapabilitiesQuery: t.Object({
    id: t.Optional(t.Union([t.String({ description: 'The session id.' }), t.Null()])),
    playableMediaTypes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'A list of playable media types, comma delimited. Audio, Video, Book, Photo.',
        }),
        t.Null(),
      ]),
    ),
    supportedCommands: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'MoveUp',
              'MoveDown',
              'MoveLeft',
              'MoveRight',
              'PageUp',
              'PageDown',
              'PreviousLetter',
              'NextLetter',
              'ToggleOsd',
              'ToggleContextMenu',
              'Select',
              'Back',
              'TakeScreenshot',
              'SendKey',
              'SendString',
              'GoHome',
              'GoToSettings',
              'VolumeUp',
              'VolumeDown',
              'Mute',
              'Unmute',
              'ToggleMute',
              'SetVolume',
              'SetAudioStreamIndex',
              'SetSubtitleStreamIndex',
              'ToggleFullscreen',
              'DisplayContent',
              'GoToSearch',
              'DisplayMessage',
              'SetRepeatMode',
              'ChannelUp',
              'ChannelDown',
              'Guide',
              'ToggleStats',
              'PlayMediaSource',
              'PlayTrailers',
              'SetShuffleQueue',
              'PlayState',
              'PlayNext',
              'ToggleOsdMenu',
              'Play',
            ],
            {
              description: 'This exists simply to identify a set of known commands.',
              default: undefined,
            },
          ),
          { description: 'A list of supported remote control commands, comma delimited.' },
        ),
        t.Null(),
      ]),
    ),
    supportsMediaControl: t.Optional(
      t.Boolean({
        description: 'Determines whether media can be played remotely..',
        default: false,
      }),
    ),
    supportsSync: t.Optional(
      t.Boolean({ description: 'Determines whether sync is supported.', default: false }),
    ),
    supportsPersistentIdentifier: t.Optional(
      t.Boolean({
        description: 'Determines whether the device supports a unique identifier.',
        default: true,
      }),
    ),
  }),
  PostFullCapabilitiesQuery: t.Object({
    id: t.Optional(t.Union([t.String({ description: 'The session id.' }), t.Null()])),
  }),
  PingPlaybackSessionQuery: t.Object({
    playSessionId: t.Optional(
      t.Union([t.String({ description: 'Playback session id.' }), t.Null()]),
    ),
  }),
  ReportViewingQuery: t.Object({
    sessionId: t.Optional(t.Union([t.String({ description: 'The session id.' }), t.Null()])),
    itemId: t.String({ description: 'The item id.' }),
  }),
  SendFullGeneralCommandParams: t.Object({
    sessionId: t.String({ description: 'The session id.' }),
  }),
  SendGeneralCommandParams: t.Object({
    sessionId: t.String({ description: 'The session id.' }),
    command: t.UnionEnum(
      [
        'MoveUp',
        'MoveDown',
        'MoveLeft',
        'MoveRight',
        'PageUp',
        'PageDown',
        'PreviousLetter',
        'NextLetter',
        'ToggleOsd',
        'ToggleContextMenu',
        'Select',
        'Back',
        'TakeScreenshot',
        'SendKey',
        'SendString',
        'GoHome',
        'GoToSettings',
        'VolumeUp',
        'VolumeDown',
        'Mute',
        'Unmute',
        'ToggleMute',
        'SetVolume',
        'SetAudioStreamIndex',
        'SetSubtitleStreamIndex',
        'ToggleFullscreen',
        'DisplayContent',
        'GoToSearch',
        'DisplayMessage',
        'SetRepeatMode',
        'ChannelUp',
        'ChannelDown',
        'Guide',
        'ToggleStats',
        'PlayMediaSource',
        'PlayTrailers',
        'SetShuffleQueue',
        'PlayState',
        'PlayNext',
        'ToggleOsdMenu',
        'Play',
      ],
      {
        description: 'This exists simply to identify a set of known commands.',
        default: undefined,
      },
    ),
  }),
  SendMessageCommandParams: t.Object({ sessionId: t.String({ description: 'The session id.' }) }),
  SendMessageCommandQuery: t.Object({
    text: t.String({ description: 'The message test.' }),
    header: t.Optional(t.Union([t.String({ description: 'The message header.' }), t.Null()])),
    timeoutMs: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description:
                  'The message timeout. If omitted the user will have to confirm viewing the message.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  PlayParams: t.Object({ sessionId: t.String({ description: 'The session id.' }) }),
  PlayQuery: t.Object({
    playCommand: t.UnionEnum(['PlayNow', 'PlayNext', 'PlayLast', 'PlayInstantMix', 'PlayShuffle'], {
      description: 'Enum PlayCommand.',
      default: undefined,
    }),
    itemIds: t.Array(t.String({ format: 'uuid' }), {
      description: 'The ids of the items to play, comma delimited.',
    }),
    startPositionTicks: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'The starting position of the first item.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  SendPlaystateCommandParams: t.Object({
    sessionId: t.String({ description: 'The session id.' }),
    command: t.UnionEnum(
      [
        'Stop',
        'Pause',
        'Unpause',
        'NextTrack',
        'PreviousTrack',
        'Seek',
        'Rewind',
        'FastForward',
        'PlayPause',
      ],
      { description: 'Enum PlaystateCommand.', default: undefined },
    ),
  }),
  SendPlaystateCommandQuery: t.Object({
    seekPositionTicks: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'The optional position ticks.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    controllingUserId: t.Optional(
      t.Union([t.String({ description: 'The optional controlling user id.' }), t.Null()]),
    ),
  }),
  SendSystemCommandParams: t.Object({
    sessionId: t.String({ description: 'The session id.' }),
    command: t.UnionEnum(
      [
        'MoveUp',
        'MoveDown',
        'MoveLeft',
        'MoveRight',
        'PageUp',
        'PageDown',
        'PreviousLetter',
        'NextLetter',
        'ToggleOsd',
        'ToggleContextMenu',
        'Select',
        'Back',
        'TakeScreenshot',
        'SendKey',
        'SendString',
        'GoHome',
        'GoToSettings',
        'VolumeUp',
        'VolumeDown',
        'Mute',
        'Unmute',
        'ToggleMute',
        'SetVolume',
        'SetAudioStreamIndex',
        'SetSubtitleStreamIndex',
        'ToggleFullscreen',
        'DisplayContent',
        'GoToSearch',
        'DisplayMessage',
        'SetRepeatMode',
        'ChannelUp',
        'ChannelDown',
        'Guide',
        'ToggleStats',
        'PlayMediaSource',
        'PlayTrailers',
        'SetShuffleQueue',
        'PlayState',
        'PlayNext',
        'ToggleOsdMenu',
        'Play',
      ],
      {
        description: 'This exists simply to identify a set of known commands.',
        default: undefined,
      },
    ),
  }),
  AddUserToSessionParams: t.Object({
    sessionId: t.String({ description: 'The session id.' }),
    userId: t.String({ format: 'uuid', description: 'The user id.' }),
  }),
  RemoveUserFromSessionParams: t.Object({
    sessionId: t.String({ description: 'The session id.' }),
    userId: t.String({ format: 'uuid', description: 'The user id.' }),
  }),
  DisplayContentParams: t.Object({ sessionId: t.String({ description: 'The session Id.' }) }),
  DisplayContentQuery: t.Object({
    itemType: t.String({ description: 'The type of item to browse to.' }),
    itemId: t.String({ description: 'The Id of the item.' }),
    itemName: t.String({ description: 'The name of the item.' }),
  }),
} as const

export type SessionsModel = {
  [k in keyof typeof SessionsModel]: UnwrapSchema<(typeof SessionsModel)[k]>
}
