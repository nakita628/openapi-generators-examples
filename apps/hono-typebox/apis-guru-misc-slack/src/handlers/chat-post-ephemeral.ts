import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const chatPostEphemeralHandler = new Hono().post(
  '/chat.postEphemeral',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      as_user: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      attachments: Type.Optional(
        Type.String({
          description:
            'A JSON-based array of structured attachments, presented as a URL-encoded string.',
        }),
      ),
      blocks: Type.Optional(
        Type.String({
          description:
            'A JSON-based array of structured blocks, presented as a URL-encoded string.',
        }),
      ),
      channel: Type.String({
        description:
          'Channel, private group, or IM channel to send message to. Can be an encoded ID, or a name.',
      }),
      icon_emoji: Type.Optional(
        Type.String({
          description:
            'Emoji to use as the icon for this message. Overrides `icon_url`. Must be used in conjunction with `as_user` set to `false`, otherwise ignored. See [authorship](#authorship) below.',
        }),
      ),
      icon_url: Type.Optional(
        Type.String({
          description:
            'URL to an image to use as the icon for this message. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.',
        }),
      ),
      link_names: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      parse: Type.Optional(
        Type.String({
          description:
            'Change how messages are treated. Defaults to `none`. See [below](#formatting).',
        }),
      ),
      text: Type.Optional(
        Type.String({
          description:
            'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
        }),
      ),
      thread_ts: Type.Optional(
        Type.String({
          description:
            "Provide another message's `ts` value to post this message in a thread. Avoid using a reply's `ts` value; use its parent's value instead. Ephemeral messages in threads are only shown if there is already an active thread.",
        }),
      ),
      user: Type.String({
        description:
          '`id` of the user who will receive the ephemeral message. The user should be in the channel specified by the `channel` argument.',
      }),
      username: Type.Optional(
        Type.String({
          description:
            "Set your bot's user name. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.",
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
