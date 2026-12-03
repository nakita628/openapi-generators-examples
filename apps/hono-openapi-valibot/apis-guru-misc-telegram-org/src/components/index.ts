import * as v from 'valibot'

export const PhotoSizeSchema = v.pipe(
  v.pipe(
    v.object({
      file_id: v.pipe(
        v.string(),
        v.description('Identifier for this file, which can be used to download or reuse the file'),
      ),
      file_size: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. File size')),
      ),
      file_unique_id: v.pipe(
        v.string(),
        v.description(
          "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
        ),
      ),
      height: v.pipe(v.pipe(v.number(), v.integer()), v.description('Photo height')),
      width: v.pipe(v.pipe(v.number(), v.integer()), v.description('Photo width')),
    }),
    v.description(
      'This object represents one size of a photo or a [file](https://core.telegram.org/bots/api/#document) / [sticker](https://core.telegram.org/bots/api/#sticker) thumbnail.',
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#photosize' } }),
  ),
  v.metadata({ ref: 'PhotoSize' }),
)

export type PhotoSize = v.InferOutput<typeof PhotoSizeSchema>

export const AnimationSchema = v.pipe(
  v.pipe(
    v.object({
      duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Duration of the video in seconds as defined by sender'),
      ),
      file_id: v.pipe(
        v.string(),
        v.description('Identifier for this file, which can be used to download or reuse the file'),
      ),
      file_name: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. Original animation filename as defined by sender'),
        ),
      ),
      file_size: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. File size')),
      ),
      file_unique_id: v.pipe(
        v.string(),
        v.description(
          "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
        ),
      ),
      height: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Video height as defined by sender'),
      ),
      mime_type: v.optional(
        v.pipe(v.string(), v.description('*Optional*. MIME type of the file as defined by sender')),
      ),
      thumb: v.optional(PhotoSizeSchema),
      width: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Video width as defined by sender'),
      ),
    }),
    v.description(
      'This object represents an animation file (GIF or H.264/MPEG-4 AVC video without sound).',
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#animation' } }),
  ),
  v.metadata({ ref: 'Animation' }),
)

export type Animation = v.InferOutput<typeof AnimationSchema>

export const AudioSchema = v.pipe(
  v.pipe(
    v.object({
      duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Duration of the audio in seconds as defined by sender'),
      ),
      file_id: v.pipe(
        v.string(),
        v.description('Identifier for this file, which can be used to download or reuse the file'),
      ),
      file_name: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Original filename as defined by sender')),
      ),
      file_size: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. File size')),
      ),
      file_unique_id: v.pipe(
        v.string(),
        v.description(
          "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
        ),
      ),
      mime_type: v.optional(
        v.pipe(v.string(), v.description('*Optional*. MIME type of the file as defined by sender')),
      ),
      performer: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. Performer of the audio as defined by sender or by audio tags'),
        ),
      ),
      thumb: v.optional(PhotoSizeSchema),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. Title of the audio as defined by sender or by audio tags'),
        ),
      ),
    }),
    v.description(
      'This object represents an audio file to be treated as music by the Telegram clients.',
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#audio' } }),
  ),
  v.metadata({ ref: 'Audio' }),
)

export type Audio = v.InferOutput<typeof AudioSchema>

export const BotCommandSchema = v.pipe(
  v.pipe(
    v.object({
      command: v.pipe(
        v.string(),
        v.description(
          'Text of the command, 1-32 characters. Can contain only lowercase English letters, digits and underscores.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description of the command, 3-256 characters.'),
      ),
    }),
    v.description('This object represents a bot command.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#botcommand' } }),
  ),
  v.metadata({ ref: 'BotCommand' }),
)

export type BotCommand = v.InferOutput<typeof BotCommandSchema>

export const CallbackGameSchema = v.pipe(
  v.pipe(
    v.any(),
    v.description(
      'A placeholder, currently holds no information. Use [BotFather](https://t.me/botfather) to set up your game.',
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#callbackgame' } }),
  ),
  v.metadata({ ref: 'CallbackGame' }),
)

export type CallbackGame = v.InferOutput<typeof CallbackGameSchema>

export const UserSchema = v.pipe(
  v.pipe(
    v.object({
      can_join_groups: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. True, if the bot can be invited to groups. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
          ),
        ),
      ),
      can_read_all_group_messages: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
          ),
        ),
      ),
      first_name: v.pipe(v.string(), v.description("User's or bot's first name")),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier for this user or bot'),
      ),
      is_bot: v.pipe(v.boolean(), v.description('True, if this user is a bot')),
      language_code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
          ),
        ),
      ),
      last_name: v.optional(
        v.pipe(v.string(), v.description("*Optional*. User's or bot's last name")),
      ),
      supports_inline_queries: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
          ),
        ),
      ),
      username: v.optional(
        v.pipe(v.string(), v.description("*Optional*. User's or bot's username")),
      ),
    }),
    v.description('This object represents a Telegram user or bot.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#user' } }),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const MessageEntitySchema = v.pipe(
  v.pipe(
    v.object({
      language: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. For “pre” only, the programming language of the entity text'),
        ),
      ),
      length: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Length of the entity in UTF-16 code units'),
      ),
      offset: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Offset in UTF-16 code units to the start of the entity'),
      ),
      type: v.pipe(
        v.picklist([
          'mention',
          'hashtag',
          'cashtag',
          'bot_command',
          'url',
          'email',
          'phone_number',
          'bold',
          'italic',
          'underline',
          'strikethrough',
          'code',
          'pre',
          'text_link',
          'text_mention',
        ]),
        v.description(
          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
        ),
      ),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
          ),
        ),
      ),
      user: v.optional(UserSchema),
    }),
    v.description(
      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#messageentity' } }),
  ),
  v.metadata({ ref: 'MessageEntity' }),
)

export type MessageEntity = v.InferOutput<typeof MessageEntitySchema>

export const LocationSchema = v.pipe(
  v.pipe(
    v.object({
      heading: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. The direction in which user is moving, in degrees; 1-360. For active live locations only.',
          ),
        ),
      ),
      horizontal_accuracy: v.optional(
        v.pipe(
          v.number(),
          v.description(
            '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
          ),
        ),
      ),
      latitude: v.pipe(v.number(), v.description('Latitude as defined by sender')),
      live_period: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. Time relative to the message sending date, during which the location can be updated, in seconds. For active live locations only.',
          ),
        ),
      ),
      longitude: v.pipe(v.number(), v.description('Longitude as defined by sender')),
      proximity_alert_radius: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. Maximum distance for proximity alerts about approaching another chat member, in meters. For sent live locations only.',
          ),
        ),
      ),
    }),
    v.description('This object represents a point on the map.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#location' } }),
  ),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ChatLocationSchema = v.pipe(
  v.pipe(
    v.object({
      address: v.pipe(
        v.string(),
        v.description('Location address; 1-64 characters, as defined by the chat owner'),
      ),
      location: LocationSchema,
    }),
    v.description('Represents a location to which a chat is connected.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#chatlocation' } }),
  ),
  v.metadata({ ref: 'ChatLocation' }),
)

export type ChatLocation = v.InferOutput<typeof ChatLocationSchema>

export const ChatPermissionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        can_add_web_page_previews: v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. True, if the user is allowed to add web page previews to their messages, implies can\\_send\\_media\\_messages',
          ),
        ),
        can_change_info: v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. True, if the user is allowed to change the chat title, photo and other settings. Ignored in public supergroups',
          ),
        ),
        can_invite_users: v.pipe(
          v.boolean(),
          v.description('*Optional*. True, if the user is allowed to invite new users to the chat'),
        ),
        can_pin_messages: v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. True, if the user is allowed to pin messages. Ignored in public supergroups',
          ),
        ),
        can_send_media_messages: v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. True, if the user is allowed to send audios, documents, photos, videos, video notes and voice notes, implies can\\_send\\_messages',
          ),
        ),
        can_send_messages: v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. True, if the user is allowed to send text messages, contacts, locations and venues',
          ),
        ),
        can_send_other_messages: v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. True, if the user is allowed to send animations, games, stickers and use inline bots, implies can\\_send\\_media\\_messages',
          ),
        ),
        can_send_polls: v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. True, if the user is allowed to send polls, implies can\\_send\\_messages',
          ),
        ),
      }),
    ),
    v.description('Describes actions that a non-administrator user is allowed to take in a chat.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#chatpermissions' } }),
  ),
  v.metadata({ ref: 'ChatPermissions' }),
)

export type ChatPermissions = v.InferOutput<typeof ChatPermissionsSchema>

export const ChatPhotoSchema = v.pipe(
  v.pipe(
    v.object({
      big_file_id: v.pipe(
        v.string(),
        v.description(
          'File identifier of big (640x640) chat photo. This file\\_id can be used only for photo download and only for as long as the photo is not changed.',
        ),
      ),
      big_file_unique_id: v.pipe(
        v.string(),
        v.description(
          "Unique file identifier of big (640x640) chat photo, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
        ),
      ),
      small_file_id: v.pipe(
        v.string(),
        v.description(
          'File identifier of small (160x160) chat photo. This file\\_id can be used only for photo download and only for as long as the photo is not changed.',
        ),
      ),
      small_file_unique_id: v.pipe(
        v.string(),
        v.description(
          "Unique file identifier of small (160x160) chat photo, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
        ),
      ),
    }),
    v.description('This object represents a chat photo.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#chatphoto' } }),
  ),
  v.metadata({ ref: 'ChatPhoto' }),
)

export type ChatPhoto = v.InferOutput<typeof ChatPhotoSchema>

export const ContactSchema = v.pipe(
  v.pipe(
    v.object({
      first_name: v.pipe(v.string(), v.description("Contact's first name")),
      last_name: v.optional(v.pipe(v.string(), v.description("*Optional*. Contact's last name"))),
      phone_number: v.pipe(v.string(), v.description("Contact's phone number")),
      user_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("*Optional*. Contact's user identifier in Telegram"),
        ),
      ),
      vcard: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard)',
          ),
        ),
      ),
    }),
    v.description('This object represents a phone contact.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#contact' } }),
  ),
  v.metadata({ ref: 'Contact' }),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const DiceSchema = v.pipe(
  v.pipe(
    v.object({
      emoji: v.pipe(v.string(), v.description('Emoji on which the dice throw animation is based')),
      value: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Value of the dice, 1-6 for “<img alt="🎲" src="//telegram.org/img/emoji/40/F09F8EB2.png" height="20" width="20" />” and “<img alt="🎯" src="//telegram.org/img/emoji/40/F09F8EAF.png" height="20" width="20" />” base emoji, 1-5 for “<img alt="🏀" src="//telegram.org/img/emoji/40/F09F8F80.png" height="20" width="20" />” and “<img alt="⚽" src="//telegram.org/img/emoji/40/E29ABD.png" height="20" width="20" />” base emoji, 1-64 for “<img alt="🎰" src="//telegram.org/img/emoji/40/F09F8EB0.png" height="20" width="20" />” base emoji',
        ),
      ),
    }),
    v.description('This object represents an animated emoji that displays a random value.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#dice' } }),
  ),
  v.metadata({ ref: 'Dice' }),
)

export type Dice = v.InferOutput<typeof DiceSchema>

export const DocumentSchema = v.pipe(
  v.pipe(
    v.object({
      file_id: v.pipe(
        v.string(),
        v.description('Identifier for this file, which can be used to download or reuse the file'),
      ),
      file_name: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Original filename as defined by sender')),
      ),
      file_size: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. File size')),
      ),
      file_unique_id: v.pipe(
        v.string(),
        v.description(
          "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
        ),
      ),
      mime_type: v.optional(
        v.pipe(v.string(), v.description('*Optional*. MIME type of the file as defined by sender')),
      ),
      thumb: v.optional(PhotoSizeSchema),
    }),
    v.description(
      'This object represents a general file (as opposed to [photos](https://core.telegram.org/bots/api/#photosize), [voice messages](https://core.telegram.org/bots/api/#voice) and [audio files](https://core.telegram.org/bots/api/#audio)).',
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#document' } }),
  ),
  v.metadata({ ref: 'Document' }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const GameSchema = v.pipe(
  v.pipe(
    v.object({
      animation: v.optional(AnimationSchema),
      description: v.pipe(v.string(), v.description('Description of the game')),
      photo: v.pipe(
        v.array(PhotoSizeSchema),
        v.description('Photo that will be displayed in the game message in chats.'),
      ),
      text: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Brief description of the game or high scores included in the game message. Can be automatically edited to include current high scores for the game when the bot calls [setGameScore](https://core.telegram.org/bots/api/#setgamescore), or manually edited using [editMessageText](https://core.telegram.org/bots/api/#editmessagetext). 0-4096 characters.',
          ),
        ),
      ),
      text_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. Special entities that appear in *text*, such as usernames, URLs, bot commands, etc.',
          ),
        ),
      ),
      title: v.pipe(v.string(), v.description('Title of the game')),
    }),
    v.description(
      'This object represents a game. Use BotFather to create and edit games, their short names will act as unique identifiers.',
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#game' } }),
  ),
  v.metadata({ ref: 'Game' }),
)

export type Game = v.InferOutput<typeof GameSchema>

export const InvoiceSchema = v.pipe(
  v.pipe(
    v.object({
      currency: v.pipe(
        v.string(),
        v.description('Three-letter ISO 4217 [currency](/bots/payments#supported-currencies) code'),
      ),
      description: v.pipe(v.string(), v.description('Product description')),
      start_parameter: v.pipe(
        v.string(),
        v.description(
          'Unique bot deep-linking parameter that can be used to generate this invoice',
        ),
      ),
      title: v.pipe(v.string(), v.description('Product name')),
      total_amount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total price in the *smallest units* of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
        ),
      ),
    }),
    v.description('This object contains basic information about an invoice.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#invoice' } }),
  ),
  v.metadata({ ref: 'Invoice' }),
)

export type Invoice = v.InferOutput<typeof InvoiceSchema>

export const EncryptedCredentialsSchema = v.pipe(
  v.pipe(
    v.object({
      data: v.pipe(
        v.string(),
        v.description(
          "Base64-encoded encrypted JSON-serialized data with unique user's payload, data hashes and secrets required for [EncryptedPassportElement](https://core.telegram.org/bots/api/#encryptedpassportelement) decryption and authentication",
        ),
      ),
      hash: v.pipe(v.string(), v.description('Base64-encoded data hash for data authentication')),
      secret: v.pipe(
        v.string(),
        v.description(
          "Base64-encoded secret, encrypted with the bot's public RSA key, required for data decryption",
        ),
      ),
    }),
    v.description(
      'Contains data required for decrypting and authenticating [EncryptedPassportElement](https://core.telegram.org/bots/api/#encryptedpassportelement). See the [Telegram Passport Documentation](https://core.telegram.org/passport#receiving-information) for a complete description of the data decryption and authentication processes.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#encryptedcredentials' },
    }),
  ),
  v.metadata({ ref: 'EncryptedCredentials' }),
)

export type EncryptedCredentials = v.InferOutput<typeof EncryptedCredentialsSchema>

export const PassportFileSchema = v.pipe(
  v.pipe(
    v.object({
      file_date: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix time when the file was uploaded'),
      ),
      file_id: v.pipe(
        v.string(),
        v.description('Identifier for this file, which can be used to download or reuse the file'),
      ),
      file_size: v.pipe(v.pipe(v.number(), v.integer()), v.description('File size')),
      file_unique_id: v.pipe(
        v.string(),
        v.description(
          "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
        ),
      ),
    }),
    v.description(
      "This object represents a file uploaded to Telegram Passport. Currently all Telegram Passport files are in JPEG format when decrypted and don't exceed 10MB.",
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#passportfile' } }),
  ),
  v.metadata({ ref: 'PassportFile' }),
)

export type PassportFile = v.InferOutput<typeof PassportFileSchema>

export const EncryptedPassportElementSchema = v.pipe(
  v.pipe(
    v.object({
      data: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Base64-encoded encrypted Telegram Passport element data provided by the user, available for “personal\\_details”, “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport” and “address” types. Can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api/#encryptedcredentials).',
          ),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "*Optional*. User's verified email address, available only for “email” type",
          ),
        ),
      ),
      files: v.optional(
        v.pipe(
          v.array(PassportFileSchema),
          v.description(
            '*Optional*. Array of encrypted files with documents provided by the user, available for “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration” and “temporary\\_registration” types. Files can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api/#encryptedcredentials).',
          ),
        ),
      ),
      front_side: v.optional(PassportFileSchema),
      hash: v.pipe(
        v.string(),
        v.description(
          'Base64-encoded element hash for using in [PassportElementErrorUnspecified](https://core.telegram.org/bots/api/#passportelementerrorunspecified)',
        ),
      ),
      phone_number: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "*Optional*. User's verified phone number, available only for “phone\\_number” type",
          ),
        ),
      ),
      reverse_side: v.optional(PassportFileSchema),
      selfie: v.optional(PassportFileSchema),
      translation: v.optional(
        v.pipe(
          v.array(PassportFileSchema),
          v.description(
            '*Optional*. Array of encrypted files with translated versions of documents provided by the user. Available if requested for “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration” and “temporary\\_registration” types. Files can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api/#encryptedcredentials).',
          ),
        ),
      ),
      type: v.pipe(
        v.picklist([
          'personal_details',
          'passport',
          'driver_license',
          'identity_card',
          'internal_passport',
          'address',
          'utility_bill',
          'bank_statement',
          'rental_agreement',
          'passport_registration',
          'temporary_registration',
          'phone_number',
          'email',
        ]),
        v.description(
          'Element type. One of “personal\\_details”, “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “address”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”, “phone\\_number”, “email”.',
        ),
      ),
    }),
    v.description(
      'Contains information about documents or other Telegram Passport elements shared with the bot by the user.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#encryptedpassportelement' },
    }),
  ),
  v.metadata({ ref: 'EncryptedPassportElement' }),
)

export type EncryptedPassportElement = v.InferOutput<typeof EncryptedPassportElementSchema>

export const PassportDataSchema = v.pipe(
  v.pipe(
    v.object({
      credentials: EncryptedCredentialsSchema,
      data: v.pipe(
        v.array(EncryptedPassportElementSchema),
        v.description(
          'Array with information about documents and other Telegram Passport elements that was shared with the bot',
        ),
      ),
    }),
    v.description(
      'Contains information about Telegram Passport data shared with the bot by the user.',
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#passportdata' } }),
  ),
  v.metadata({ ref: 'PassportData' }),
)

export type PassportData = v.InferOutput<typeof PassportDataSchema>

export const PollOptionSchema = v.pipe(
  v.pipe(
    v.object({
      text: v.pipe(v.string(), v.description('Option text, 1-100 characters')),
      voter_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of users that voted for this option'),
      ),
    }),
    v.description('This object contains information about one answer option in a poll.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#polloption' } }),
  ),
  v.metadata({ ref: 'PollOption' }),
)

export type PollOption = v.InferOutput<typeof PollOptionSchema>

export const PollSchema = v.pipe(
  v.pipe(
    v.object({
      allows_multiple_answers: v.pipe(
        v.boolean(),
        v.description('True, if the poll allows multiple answers'),
      ),
      close_date: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. Point in time (Unix timestamp) when the poll will be automatically closed',
          ),
        ),
      ),
      correct_option_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. 0-based identifier of the correct answer option. Available only for polls in the quiz mode, which are closed, or was sent (not forwarded) by the bot or to the private chat with the bot.',
          ),
        ),
      ),
      explanation: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters',
          ),
        ),
      ),
      explanation_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. Special entities like usernames, URLs, bot commands, etc. that appear in the *explanation*',
          ),
        ),
      ),
      id: v.pipe(v.string(), v.description('Unique poll identifier')),
      is_anonymous: v.pipe(v.boolean(), v.description('True, if the poll is anonymous')),
      is_closed: v.pipe(v.boolean(), v.description('True, if the poll is closed')),
      open_period: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. Amount of time in seconds the poll will be active after creation',
          ),
        ),
      ),
      options: v.pipe(v.array(PollOptionSchema), v.description('List of poll options')),
      question: v.pipe(v.string(), v.description('Poll question, 1-255 characters')),
      total_voter_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of users that voted in the poll'),
      ),
      type: v.pipe(v.string(), v.description('Poll type, currently can be “regular” or “quiz”')),
    }),
    v.description('This object contains information about a poll.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#poll' } }),
  ),
  v.metadata({ ref: 'Poll' }),
)

export type Poll = v.InferOutput<typeof PollSchema>

export const ProximityAlertTriggeredSchema = v.pipe(
  v.pipe(
    v.object({
      distance: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The distance between the users'),
      ),
      traveler: UserSchema,
      watcher: UserSchema,
    }),
    v.description(
      'This object represents the content of a service message, sent whenever a user in the chat triggers a proximity alert set by another user.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#proximityalerttriggered' },
    }),
  ),
  v.metadata({ ref: 'ProximityAlertTriggered' }),
)

export type ProximityAlertTriggered = v.InferOutput<typeof ProximityAlertTriggeredSchema>

export const LoginUrlSchema = v.pipe(
  v.pipe(
    v.object({
      bot_username: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
          ),
        ),
      ),
      forward_text: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. New text of the button in forwarded messages.'),
        ),
      ),
      request_write_access: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
          ),
        ),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
        ),
      ),
    }),
    v.description(
      'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#loginurl' } }),
  ),
  v.metadata({ ref: 'LoginUrl' }),
)

export type LoginUrl = v.InferOutput<typeof LoginUrlSchema>

export const InlineKeyboardButtonSchema = v.pipe(
  v.pipe(
    v.object({
      callback_data: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
          ),
        ),
      ),
      callback_game: v.optional(CallbackGameSchema),
      login_url: v.optional(LoginUrlSchema),
      pay: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
          ),
        ),
      ),
      switch_inline_query: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
          ),
        ),
      ),
      switch_inline_query_current_chat: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
          ),
        ),
      ),
      text: v.pipe(v.string(), v.description('Label text on the button')),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. HTTP or tg:// url to be opened when button is pressed'),
        ),
      ),
    }),
    v.description(
      'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton' },
    }),
  ),
  v.metadata({ ref: 'InlineKeyboardButton' }),
)

export type InlineKeyboardButton = v.InferOutput<typeof InlineKeyboardButtonSchema>

export const InlineKeyboardMarkupSchema = v.pipe(
  v.pipe(
    v.object({
      inline_keyboard: v.pipe(
        v.array(v.array(InlineKeyboardButtonSchema)),
        v.description(
          'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
        ),
      ),
    }),
    v.description(
      'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup' },
    }),
  ),
  v.metadata({ ref: 'InlineKeyboardMarkup' }),
)

export type InlineKeyboardMarkup = v.InferOutput<typeof InlineKeyboardMarkupSchema>

export const MaskPositionSchema = v.pipe(
  v.pipe(
    v.object({
      point: v.pipe(
        v.picklist(['forehead', 'eyes', 'mouth', 'chin']),
        v.description(
          'The part of the face relative to which the mask should be placed. One of “forehead”, “eyes”, “mouth”, or “chin”.',
        ),
      ),
      scale: v.pipe(
        v.number(),
        v.description('Mask scaling coefficient. For example, 2.0 means double size.'),
      ),
      x_shift: v.pipe(
        v.number(),
        v.description(
          'Shift by X-axis measured in widths of the mask scaled to the face size, from left to right. For example, choosing -1.0 will place mask just to the left of the default mask position.',
        ),
      ),
      y_shift: v.pipe(
        v.number(),
        v.description(
          'Shift by Y-axis measured in heights of the mask scaled to the face size, from top to bottom. For example, 1.0 will place the mask just below the default mask position.',
        ),
      ),
    }),
    v.description(
      'This object describes the position on faces where a mask should be placed by default.',
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#maskposition' } }),
  ),
  v.metadata({ ref: 'MaskPosition' }),
)

export type MaskPosition = v.InferOutput<typeof MaskPositionSchema>

export const StickerSchema = v.pipe(
  v.pipe(
    v.object({
      emoji: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Emoji associated with the sticker')),
      ),
      file_id: v.pipe(
        v.string(),
        v.description('Identifier for this file, which can be used to download or reuse the file'),
      ),
      file_size: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. File size')),
      ),
      file_unique_id: v.pipe(
        v.string(),
        v.description(
          "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
        ),
      ),
      height: v.pipe(v.pipe(v.number(), v.integer()), v.description('Sticker height')),
      is_animated: v.pipe(
        v.boolean(),
        v.description(
          '*True*, if the sticker is [animated](https://telegram.org/blog/animated-stickers)',
        ),
      ),
      mask_position: v.optional(MaskPositionSchema),
      set_name: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. Name of the sticker set to which the sticker belongs'),
        ),
      ),
      thumb: v.optional(PhotoSizeSchema),
      width: v.pipe(v.pipe(v.number(), v.integer()), v.description('Sticker width')),
    }),
    v.description('This object represents a sticker.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#sticker' } }),
  ),
  v.metadata({ ref: 'Sticker' }),
)

export type Sticker = v.InferOutput<typeof StickerSchema>

export const ShippingAddressSchema = v.pipe(
  v.pipe(
    v.object({
      city: v.pipe(v.string(), v.description('City')),
      country_code: v.pipe(v.string(), v.description('ISO 3166-1 alpha-2 country code')),
      post_code: v.pipe(v.string(), v.description('Address post code')),
      state: v.pipe(v.string(), v.description('State, if applicable')),
      street_line1: v.pipe(v.string(), v.description('First line for the address')),
      street_line2: v.pipe(v.string(), v.description('Second line for the address')),
    }),
    v.description('This object represents a shipping address.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#shippingaddress' } }),
  ),
  v.metadata({ ref: 'ShippingAddress' }),
)

export type ShippingAddress = v.InferOutput<typeof ShippingAddressSchema>

export const OrderInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.description('*Optional*. User email')),
        name: v.pipe(v.string(), v.description('*Optional*. User name')),
        phone_number: v.pipe(v.string(), v.description("*Optional*. User's phone number")),
        shipping_address: ShippingAddressSchema,
      }),
    ),
    v.description('This object represents information about an order.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#orderinfo' } }),
  ),
  v.metadata({ ref: 'OrderInfo' }),
)

export type OrderInfo = v.InferOutput<typeof OrderInfoSchema>

export const SuccessfulPaymentSchema = v.pipe(
  v.pipe(
    v.object({
      currency: v.pipe(
        v.string(),
        v.description('Three-letter ISO 4217 [currency](/bots/payments#supported-currencies) code'),
      ),
      invoice_payload: v.pipe(v.string(), v.description('Bot specified invoice payload')),
      order_info: v.optional(OrderInfoSchema),
      provider_payment_charge_id: v.pipe(v.string(), v.description('Provider payment identifier')),
      shipping_option_id: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. Identifier of the shipping option chosen by the user'),
        ),
      ),
      telegram_payment_charge_id: v.pipe(v.string(), v.description('Telegram payment identifier')),
      total_amount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total price in the *smallest units* of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
        ),
      ),
    }),
    v.description('This object contains basic information about a successful payment.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#successfulpayment' } }),
  ),
  v.metadata({ ref: 'SuccessfulPayment' }),
)

export type SuccessfulPayment = v.InferOutput<typeof SuccessfulPaymentSchema>

export const VenueSchema = v.pipe(
  v.pipe(
    v.object({
      address: v.pipe(v.string(), v.description('Address of the venue')),
      foursquare_id: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Foursquare identifier of the venue')),
      ),
      foursquare_type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Foursquare type of the venue. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
          ),
        ),
      ),
      google_place_id: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Google Places identifier of the venue')),
      ),
      google_place_type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
          ),
        ),
      ),
      location: LocationSchema,
      title: v.pipe(v.string(), v.description('Name of the venue')),
    }),
    v.description('This object represents a venue.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#venue' } }),
  ),
  v.metadata({ ref: 'Venue' }),
)

export type Venue = v.InferOutput<typeof VenueSchema>

export const VideoSchema = v.pipe(
  v.pipe(
    v.object({
      duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Duration of the video in seconds as defined by sender'),
      ),
      file_id: v.pipe(
        v.string(),
        v.description('Identifier for this file, which can be used to download or reuse the file'),
      ),
      file_name: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Original filename as defined by sender')),
      ),
      file_size: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. File size')),
      ),
      file_unique_id: v.pipe(
        v.string(),
        v.description(
          "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
        ),
      ),
      height: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Video height as defined by sender'),
      ),
      mime_type: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Mime type of a file as defined by sender')),
      ),
      thumb: v.optional(PhotoSizeSchema),
      width: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Video width as defined by sender'),
      ),
    }),
    v.description('This object represents a video file.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#video' } }),
  ),
  v.metadata({ ref: 'Video' }),
)

export type Video = v.InferOutput<typeof VideoSchema>

export const VideoNoteSchema = v.pipe(
  v.pipe(
    v.object({
      duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Duration of the video in seconds as defined by sender'),
      ),
      file_id: v.pipe(
        v.string(),
        v.description('Identifier for this file, which can be used to download or reuse the file'),
      ),
      file_size: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. File size')),
      ),
      file_unique_id: v.pipe(
        v.string(),
        v.description(
          "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
        ),
      ),
      length: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Video width and height (diameter of the video message) as defined by sender',
        ),
      ),
      thumb: v.optional(PhotoSizeSchema),
    }),
    v.description(
      'This object represents a [video message](https://telegram.org/blog/video-messages-and-telescope) (available in Telegram apps as of [v.4.0](https://telegram.org/blog/video-messages-and-telescope)).',
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#videonote' } }),
  ),
  v.metadata({ ref: 'VideoNote' }),
)

export type VideoNote = v.InferOutput<typeof VideoNoteSchema>

export const VoiceSchema = v.pipe(
  v.pipe(
    v.object({
      duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Duration of the audio in seconds as defined by sender'),
      ),
      file_id: v.pipe(
        v.string(),
        v.description('Identifier for this file, which can be used to download or reuse the file'),
      ),
      file_size: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. File size')),
      ),
      file_unique_id: v.pipe(
        v.string(),
        v.description(
          "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
        ),
      ),
      mime_type: v.optional(
        v.pipe(v.string(), v.description('*Optional*. MIME type of the file as defined by sender')),
      ),
    }),
    v.description('This object represents a voice note.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#voice' } }),
  ),
  v.metadata({ ref: 'Voice' }),
)

export type Voice = v.InferOutput<typeof VoiceSchema>

type MessageType = {
  animation?: v.InferOutput<typeof AnimationSchema> | undefined
  audio?: v.InferOutput<typeof AudioSchema> | undefined
  author_signature?: string | undefined
  caption?: string | undefined
  caption_entities?: v.InferOutput<typeof MessageEntitySchema>[] | undefined
  channel_chat_created?: boolean | undefined
  chat: v.InferOutput<typeof ChatSchema>
  connected_website?: string | undefined
  contact?: v.InferOutput<typeof ContactSchema> | undefined
  date: number
  delete_chat_photo?: boolean | undefined
  dice?: v.InferOutput<typeof DiceSchema> | undefined
  document?: v.InferOutput<typeof DocumentSchema> | undefined
  edit_date?: number | undefined
  entities?: v.InferOutput<typeof MessageEntitySchema>[] | undefined
  forward_date?: number | undefined
  forward_from?: v.InferOutput<typeof UserSchema> | undefined
  forward_from_chat?: v.InferOutput<typeof ChatSchema> | undefined
  forward_from_message_id?: number | undefined
  forward_sender_name?: string | undefined
  forward_signature?: string | undefined
  from?: v.InferOutput<typeof UserSchema> | undefined
  game?: v.InferOutput<typeof GameSchema> | undefined
  group_chat_created?: boolean | undefined
  invoice?: v.InferOutput<typeof InvoiceSchema> | undefined
  left_chat_member?: v.InferOutput<typeof UserSchema> | undefined
  location?: v.InferOutput<typeof LocationSchema> | undefined
  media_group_id?: string | undefined
  message_id: number
  migrate_from_chat_id?: number | undefined
  migrate_to_chat_id?: number | undefined
  new_chat_members?: v.InferOutput<typeof UserSchema>[] | undefined
  new_chat_photo?: v.InferOutput<typeof PhotoSizeSchema>[] | undefined
  new_chat_title?: string | undefined
  passport_data?: v.InferOutput<typeof PassportDataSchema> | undefined
  photo?: v.InferOutput<typeof PhotoSizeSchema>[] | undefined
  pinned_message?: MessageType | undefined
  poll?: v.InferOutput<typeof PollSchema> | undefined
  proximity_alert_triggered?: v.InferOutput<typeof ProximityAlertTriggeredSchema> | undefined
  reply_markup?: v.InferOutput<typeof InlineKeyboardMarkupSchema> | undefined
  reply_to_message?: MessageType | undefined
  sender_chat?: v.InferOutput<typeof ChatSchema> | undefined
  sticker?: v.InferOutput<typeof StickerSchema> | undefined
  successful_payment?: v.InferOutput<typeof SuccessfulPaymentSchema> | undefined
  supergroup_chat_created?: boolean | undefined
  text?: string | undefined
  venue?: v.InferOutput<typeof VenueSchema> | undefined
  via_bot?: v.InferOutput<typeof UserSchema> | undefined
  video?: v.InferOutput<typeof VideoSchema> | undefined
  video_note?: v.InferOutput<typeof VideoNoteSchema> | undefined
  voice?: v.InferOutput<typeof VoiceSchema> | undefined
}

export const MessageSchema: v.GenericSchema<MessageType> = v.pipe(
  v.pipe(
    v.object({
      animation: v.optional(AnimationSchema),
      audio: v.optional(AudioSchema),
      author_signature: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Signature of the post author for messages in channels, or the custom title of an anonymous group administrator',
          ),
        ),
      ),
      caption: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Caption for the animation, audio, document, photo, video or voice, 0-1024 characters',
          ),
        ),
      ),
      caption_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. For messages with a caption, special entities like usernames, URLs, bot commands, etc. that appear in the caption',
          ),
        ),
      ),
      channel_chat_created: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "*Optional*. Service message: the channel has been created. This field can't be received in a message coming through updates, because bot can't be a member of a channel when it is created. It can only be found in reply\\_to\\_message if someone replies to a very first message in a channel.",
          ),
        ),
      ),
      chat: v.lazy(() => ChatSchema),
      connected_website: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. The domain name of the website on which the user has logged in. [More about Telegram Login »](/widgets/login)',
          ),
        ),
      ),
      contact: v.optional(ContactSchema),
      date: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Date the message was sent in Unix time'),
      ),
      delete_chat_photo: v.optional(
        v.pipe(
          v.boolean(),
          v.description('*Optional*. Service message: the chat photo was deleted'),
        ),
      ),
      dice: v.optional(DiceSchema),
      document: v.optional(DocumentSchema),
      edit_date: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('*Optional*. Date the message was last edited in Unix time'),
        ),
      ),
      entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. For text messages, special entities like usernames, URLs, bot commands, etc. that appear in the text',
          ),
        ),
      ),
      forward_date: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. For forwarded messages, date the original message was sent in Unix time',
          ),
        ),
      ),
      forward_from: v.optional(UserSchema),
      forward_from_chat: v.optional(v.lazy(() => ChatSchema)),
      forward_from_message_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. For messages forwarded from channels, identifier of the original message in the channel',
          ),
        ),
      ),
      forward_sender_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "*Optional*. Sender's name for messages forwarded from users who disallow adding a link to their account in forwarded messages",
          ),
        ),
      ),
      forward_signature: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. For messages forwarded from channels, signature of the post author if present',
          ),
        ),
      ),
      from: v.optional(UserSchema),
      game: v.optional(GameSchema),
      group_chat_created: v.optional(
        v.pipe(
          v.boolean(),
          v.description('*Optional*. Service message: the group has been created'),
        ),
      ),
      invoice: v.optional(InvoiceSchema),
      left_chat_member: v.optional(UserSchema),
      location: v.optional(LocationSchema),
      media_group_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. The unique identifier of a media message group this message belongs to',
          ),
        ),
      ),
      message_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique message identifier inside this chat'),
      ),
      migrate_from_chat_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. The supergroup has been migrated from a group with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
          ),
        ),
      ),
      migrate_to_chat_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. The group has been migrated to a supergroup with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
          ),
        ),
      ),
      new_chat_members: v.optional(
        v.pipe(
          v.array(UserSchema),
          v.description(
            '*Optional*. New members that were added to the group or supergroup and information about them (the bot itself may be one of these members)',
          ),
        ),
      ),
      new_chat_photo: v.optional(
        v.pipe(
          v.array(PhotoSizeSchema),
          v.description('*Optional*. A chat photo was change to this value'),
        ),
      ),
      new_chat_title: v.optional(
        v.pipe(v.string(), v.description('*Optional*. A chat title was changed to this value')),
      ),
      passport_data: v.optional(PassportDataSchema),
      photo: v.optional(
        v.pipe(
          v.array(PhotoSizeSchema),
          v.description('*Optional*. Message is a photo, available sizes of the photo'),
        ),
      ),
      pinned_message: v.optional(v.lazy(() => MessageSchema)),
      poll: v.optional(PollSchema),
      proximity_alert_triggered: v.optional(ProximityAlertTriggeredSchema),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      reply_to_message: v.optional(v.lazy(() => MessageSchema)),
      sender_chat: v.optional(v.lazy(() => ChatSchema)),
      sticker: v.optional(StickerSchema),
      successful_payment: v.optional(SuccessfulPaymentSchema),
      supergroup_chat_created: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "*Optional*. Service message: the supergroup has been created. This field can't be received in a message coming through updates, because bot can't be a member of a supergroup when it is created. It can only be found in reply\\_to\\_message if someone replies to a very first message in a directly created supergroup.",
          ),
        ),
      ),
      text: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. For text messages, the actual UTF-8 text of the message, 0-4096 characters',
          ),
        ),
      ),
      venue: v.optional(VenueSchema),
      via_bot: v.optional(UserSchema),
      video: v.optional(VideoSchema),
      video_note: v.optional(VideoNoteSchema),
      voice: v.optional(VoiceSchema),
    }),
    v.description('This object represents a message.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#message' } }),
  ),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

type ChatType = {
  bio?: string | undefined
  can_set_sticker_set?: boolean | undefined
  description?: string | undefined
  first_name?: string | undefined
  id: number
  invite_link?: string | undefined
  last_name?: string | undefined
  linked_chat_id?: number | undefined
  location?: v.InferOutput<typeof ChatLocationSchema> | undefined
  permissions?: v.InferOutput<typeof ChatPermissionsSchema> | undefined
  photo?: v.InferOutput<typeof ChatPhotoSchema> | undefined
  pinned_message?: v.InferOutput<typeof MessageSchema> | undefined
  slow_mode_delay?: number | undefined
  sticker_set_name?: string | undefined
  title?: string | undefined
  type: 'private' | 'group' | 'supergroup' | 'channel'
  username?: string | undefined
}

export const ChatSchema: v.GenericSchema<ChatType> = v.pipe(
  v.pipe(
    v.object({
      bio: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Bio of the other party in a private chat. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          ),
        ),
      ),
      can_set_sticker_set: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. True, if the bot can change the group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Description, for groups, supergroups and channel chats. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          ),
        ),
      ),
      first_name: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. First name of the other party in a private chat'),
        ),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Unique identifier for this chat. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
        ),
      ),
      invite_link: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Chat invite link, for groups, supergroups and channel chats. Each administrator in a chat generates their own invite links, so the bot must first generate the link using [exportChatInviteLink](https://core.telegram.org/bots/api/#exportchatinvitelink). Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          ),
        ),
      ),
      last_name: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. Last name of the other party in a private chat'),
        ),
      ),
      linked_chat_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. Unique identifier for the linked chat, i.e. the discussion group identifier for a channel and vice versa; for supergroups and channel chats. This identifier may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          ),
        ),
      ),
      location: v.optional(ChatLocationSchema),
      permissions: v.optional(ChatPermissionsSchema),
      photo: v.optional(ChatPhotoSchema),
      pinned_message: v.optional(v.lazy(() => MessageSchema)),
      slow_mode_delay: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. For supergroups, the minimum allowed delay between consecutive messages sent by each unpriviledged user. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          ),
        ),
      ),
      sticker_set_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. For supergroups, name of group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          ),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. Title, for supergroups, channels and group chats'),
        ),
      ),
      type: v.pipe(
        v.picklist(['private', 'group', 'supergroup', 'channel']),
        v.description('Type of chat, can be either “private”, “group”, “supergroup” or “channel”'),
      ),
      username: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Username, for private chats, supergroups and channels if available',
          ),
        ),
      ),
    }),
    v.description('This object represents a chat.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#chat' } }),
  ),
  v.metadata({ ref: 'Chat' }),
)

export type Chat = v.InferOutput<typeof ChatSchema>

export const CallbackQuerySchema = v.pipe(
  v.pipe(
    v.object({
      chat_instance: v.pipe(
        v.string(),
        v.description(
          'Global identifier, uniquely corresponding to the chat to which the message with the callback button was sent. Useful for high scores in [games](https://core.telegram.org/bots/api/#games).',
        ),
      ),
      data: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Data associated with the callback button. Be aware that a bad client can send arbitrary data in this field.',
          ),
        ),
      ),
      from: UserSchema,
      game_short_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Short name of a [Game](https://core.telegram.org/bots/api/#games) to be returned, serves as the unique identifier for the game',
          ),
        ),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier for this query')),
      inline_message_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Identifier of the message sent via the bot in inline mode, that originated the query.',
          ),
        ),
      ),
      message: v.optional(MessageSchema),
    }),
    v.description(
      'This object represents an incoming callback query from a callback button in an [inline keyboard](/bots#inline-keyboards-and-on-the-fly-updating). If the button that originated the query was attached to a message sent by the bot, the field *message* will be present. If the button was attached to a message sent via the bot (in [inline mode](https://core.telegram.org/bots/api/#inline-mode)), the field *inline\\_message\\_id* will be present. Exactly one of the fields *data* or *game\\_short\\_name* will be present.',
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#callbackquery' } }),
  ),
  v.metadata({ ref: 'CallbackQuery' }),
)

export type CallbackQuery = v.InferOutput<typeof CallbackQuerySchema>

export const ChatMemberSchema = v.pipe(
  v.pipe(
    v.object({
      can_add_web_page_previews: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Restricted only. True, if the user is allowed to add web page previews to their messages',
          ),
        ),
      ),
      can_be_edited: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Administrators only. True, if the bot is allowed to edit administrator privileges of that user',
          ),
        ),
      ),
      can_change_info: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Administrators and restricted only. True, if the user is allowed to change the chat title, photo and other settings',
          ),
        ),
      ),
      can_delete_messages: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Administrators only. True, if the administrator can delete messages of other users',
          ),
        ),
      ),
      can_edit_messages: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Administrators only. True, if the administrator can edit messages of other users and can pin messages; channels only',
          ),
        ),
      ),
      can_invite_users: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Administrators and restricted only. True, if the user is allowed to invite new users to the chat',
          ),
        ),
      ),
      can_pin_messages: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Administrators and restricted only. True, if the user is allowed to pin messages; groups and supergroups only',
          ),
        ),
      ),
      can_post_messages: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Administrators only. True, if the administrator can post in the channel; channels only',
          ),
        ),
      ),
      can_promote_members: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Administrators only. True, if the administrator can add new administrators with a subset of their own privileges or demote administrators that he has promoted, directly or indirectly (promoted by administrators that were appointed by the user)',
          ),
        ),
      ),
      can_restrict_members: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Administrators only. True, if the administrator can restrict, ban or unban chat members',
          ),
        ),
      ),
      can_send_media_messages: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Restricted only. True, if the user is allowed to send audios, documents, photos, videos, video notes and voice notes',
          ),
        ),
      ),
      can_send_messages: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Restricted only. True, if the user is allowed to send text messages, contacts, locations and venues',
          ),
        ),
      ),
      can_send_other_messages: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Restricted only. True, if the user is allowed to send animations, games, stickers and use inline bots',
          ),
        ),
      ),
      can_send_polls: v.optional(
        v.pipe(
          v.boolean(),
          v.description('*Optional*. Restricted only. True, if the user is allowed to send polls'),
        ),
      ),
      custom_title: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. Owner and administrators only. Custom title for this user'),
        ),
      ),
      is_anonymous: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "*Optional*. Owner and administrators only. True, if the user's presence in the chat is hidden",
          ),
        ),
      ),
      is_member: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Restricted only. True, if the user is a member of the chat at the moment of the request',
          ),
        ),
      ),
      status: v.pipe(
        v.picklist(['creator', 'administrator', 'member', 'restricted', 'left', 'kicked']),
        v.description(
          "The member's status in the chat. Can be “creator”, “administrator”, “member”, “restricted”, “left” or “kicked”",
        ),
      ),
      until_date: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. Restricted and kicked only. Date when restrictions will be lifted for this user; unix time',
          ),
        ),
      ),
      user: UserSchema,
    }),
    v.description('This object contains information about one member of a chat.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#chatmember' } }),
  ),
  v.metadata({ ref: 'ChatMember' }),
)

export type ChatMember = v.InferOutput<typeof ChatMemberSchema>

export const ChosenInlineResultSchema = v.pipe(
  v.pipe(
    v.object({
      from: UserSchema,
      inline_message_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Identifier of the sent inline message. Available only if there is an [inline keyboard](https://core.telegram.org/bots/api/#inlinekeyboardmarkup) attached to the message. Will be also received in [callback queries](https://core.telegram.org/bots/api/#callbackquery) and can be used to [edit](https://core.telegram.org/bots/api/#updating-messages) the message.',
          ),
        ),
      ),
      location: v.optional(LocationSchema),
      query: v.pipe(v.string(), v.description('The query that was used to obtain the result')),
      result_id: v.pipe(
        v.string(),
        v.description('The unique identifier for the result that was chosen'),
      ),
    }),
    v.description(
      'Represents a [result](https://core.telegram.org/bots/api/#inlinequeryresult) of an inline query that was chosen by the user and sent to their chat partner.',
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#choseninlineresult' } }),
  ),
  v.metadata({ ref: 'ChosenInlineResult' }),
)

export type ChosenInlineResult = v.InferOutput<typeof ChosenInlineResultSchema>

export const ResponseParametersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        migrate_to_chat_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. The group has been migrated to a supergroup with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
          ),
        ),
        retry_after: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. In case of exceeding flood control, the number of seconds left to wait before the request can be repeated',
          ),
        ),
      }),
    ),
    v.description('Contains information about why a request was unsuccessful.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#responseparameters' } }),
  ),
  v.metadata({ ref: 'ResponseParameters' }),
)

export type ResponseParameters = v.InferOutput<typeof ResponseParametersSchema>

export const ErrorSchema = v.pipe(
  v.object({
    description: v.string(),
    error_code: v.pipe(v.number(), v.integer()),
    ok: v.optional(v.boolean(), false),
    parameters: v.optional(ResponseParametersSchema),
  }),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FileSchema = v.pipe(
  v.pipe(
    v.object({
      file_id: v.pipe(
        v.string(),
        v.description('Identifier for this file, which can be used to download or reuse the file'),
      ),
      file_path: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. File path. Use `https://api.telegram.org/file/bot<token>/<file_path>` to get the file.',
          ),
        ),
      ),
      file_size: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. File size, if known')),
      ),
      file_unique_id: v.pipe(
        v.string(),
        v.description(
          "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
        ),
      ),
    }),
    v.description(
      'This object represents a file ready to be downloaded. The file can be downloaded via the link `https://api.telegram.org/file/bot<token>/<file_path>`. It is guaranteed that the link will be valid for at least 1 hour. When the link expires, a new one can be requested by calling [getFile](https://core.telegram.org/bots/api/#getfile).\n\nMaximum file size to download is 20 MB',
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#file' } }),
  ),
  v.metadata({ ref: 'File' }),
)

export type File = v.InferOutput<typeof FileSchema>

export const ForceReplySchema = v.pipe(
  v.pipe(
    v.object({
      force_reply: v.pipe(
        v.boolean(),
        v.description(
          "Shows reply interface to the user, as if they manually selected the bot's message and tapped 'Reply'",
        ),
      ),
      selective: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "*Optional*. Use this parameter if you want to force reply from specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.",
          ),
        ),
      ),
    }),
    v.description(
      "Upon receiving a message with this object, Telegram clients will display a reply interface to the user (act as if the user has selected the bot's message and tapped 'Reply'). This can be extremely useful if you want to create user-friendly step-by-step interfaces without having to sacrifice [privacy mode](/bots#privacy-mode).",
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#forcereply' } }),
  ),
  v.metadata({ ref: 'ForceReply' }),
)

export type ForceReply = v.InferOutput<typeof ForceReplySchema>

export const GameHighScoreSchema = v.pipe(
  v.pipe(
    v.object({
      position: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Position in high score table for the game'),
      ),
      score: v.pipe(v.pipe(v.number(), v.integer()), v.description('Score')),
      user: UserSchema,
    }),
    v.description('This object represents one row of the high scores table for a game.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#gamehighscore' } }),
  ),
  v.metadata({ ref: 'GameHighScore' }),
)

export type GameHighScore = v.InferOutput<typeof GameHighScoreSchema>

export const InlineQuerySchema = v.pipe(
  v.pipe(
    v.object({
      from: UserSchema,
      id: v.pipe(v.string(), v.description('Unique identifier for this query')),
      location: v.optional(LocationSchema),
      offset: v.pipe(
        v.string(),
        v.description('Offset of the results to be returned, can be controlled by the bot'),
      ),
      query: v.pipe(v.string(), v.description('Text of the query (up to 256 characters)')),
    }),
    v.description(
      'This object represents an incoming inline query. When the user sends an empty query, your bot could return some default or trending results.',
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequery' } }),
  ),
  v.metadata({ ref: 'InlineQuery' }),
)

export type InlineQuery = v.InferOutput<typeof InlineQuerySchema>

export const InputTextMessageContentSchema = v.pipe(
  v.pipe(
    v.object({
      disable_web_page_preview: v.optional(
        v.pipe(
          v.boolean(),
          v.description('*Optional*. Disables link previews for links in the sent message'),
        ),
      ),
      entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      message_text: v.pipe(
        v.string(),
        v.description('Text of the message to be sent, 1-4096 characters'),
      ),
      parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
    }),
    v.description(
      'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent' },
    }),
  ),
  v.metadata({ ref: 'InputTextMessageContent' }),
)

export type InputTextMessageContent = v.InferOutput<typeof InputTextMessageContentSchema>

export const InputLocationMessageContentSchema = v.pipe(
  v.pipe(
    v.object({
      heading: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
          ),
        ),
      ),
      horizontal_accuracy: v.optional(
        v.pipe(
          v.number(),
          v.description(
            '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
          ),
        ),
      ),
      latitude: v.pipe(v.number(), v.description('Latitude of the location in degrees')),
      live_period: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
          ),
        ),
      ),
      longitude: v.pipe(v.number(), v.description('Longitude of the location in degrees')),
      proximity_alert_radius: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
          ),
        ),
      ),
    }),
    v.description(
      'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent' },
    }),
  ),
  v.metadata({ ref: 'InputLocationMessageContent' }),
)

export type InputLocationMessageContent = v.InferOutput<typeof InputLocationMessageContentSchema>

export const InputVenueMessageContentSchema = v.pipe(
  v.pipe(
    v.object({
      address: v.pipe(v.string(), v.description('Address of the venue')),
      foursquare_id: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. Foursquare identifier of the venue, if known'),
        ),
      ),
      foursquare_type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
          ),
        ),
      ),
      google_place_id: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Google Places identifier of the venue')),
      ),
      google_place_type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
          ),
        ),
      ),
      latitude: v.pipe(v.number(), v.description('Latitude of the venue in degrees')),
      longitude: v.pipe(v.number(), v.description('Longitude of the venue in degrees')),
      title: v.pipe(v.string(), v.description('Name of the venue')),
    }),
    v.description(
      'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent' },
    }),
  ),
  v.metadata({ ref: 'InputVenueMessageContent' }),
)

export type InputVenueMessageContent = v.InferOutput<typeof InputVenueMessageContentSchema>

export const InputContactMessageContentSchema = v.pipe(
  v.pipe(
    v.object({
      first_name: v.pipe(v.string(), v.description("Contact's first name")),
      last_name: v.optional(v.pipe(v.string(), v.description("*Optional*. Contact's last name"))),
      phone_number: v.pipe(v.string(), v.description("Contact's phone number")),
      vcard: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
          ),
        ),
      ),
    }),
    v.description(
      'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a contact message to be sent as the result of an inline query.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inputcontactmessagecontent' },
    }),
  ),
  v.metadata({ ref: 'InputContactMessageContent' }),
)

export type InputContactMessageContent = v.InferOutput<typeof InputContactMessageContentSchema>

export const InputMessageContentSchema = v.pipe(
  v.pipe(
    v.union([
      InputTextMessageContentSchema,
      InputLocationMessageContentSchema,
      InputVenueMessageContentSchema,
      InputContactMessageContentSchema,
    ]),
    v.description(
      'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmessagecontent' },
    }),
  ),
  v.metadata({ ref: 'InputMessageContent' }),
)

export type InputMessageContent = v.InferOutput<typeof InputMessageContentSchema>

export const InlineQueryResultCachedAudioSchema = v.pipe(
  v.pipe(
    v.object({
      audio_file_id: v.pipe(
        v.string(),
        v.description('A valid file identifier for the audio file'),
      ),
      caption: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. Caption, 0-1024 characters after entities parsing'),
        ),
      ),
      caption_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier for this result, 1-64 bytes')),
      input_message_content: v.optional(InputMessageContentSchema),
      parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      type: v.pipe(v.string(), v.description('Type of the result, must be *audio*')),
    }),
    v.description(
      'Represents a link to an MP3 audio file stored on the Telegram servers. By default, this audio file will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the audio.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedaudio' },
    }),
  ),
  v.metadata({ ref: 'InlineQueryResultCachedAudio' }),
)

export type InlineQueryResultCachedAudio = v.InferOutput<typeof InlineQueryResultCachedAudioSchema>

export const InlineQueryResultCachedDocumentSchema = v.pipe(
  v.pipe(
    v.object({
      caption: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
          ),
        ),
      ),
      caption_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Short description of the result')),
      ),
      document_file_id: v.pipe(v.string(), v.description('A valid file identifier for the file')),
      id: v.pipe(v.string(), v.description('Unique identifier for this result, 1-64 bytes')),
      input_message_content: v.optional(InputMessageContentSchema),
      parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      title: v.pipe(v.string(), v.description('Title for the result')),
      type: v.pipe(v.string(), v.description('Type of the result, must be *document*')),
    }),
    v.description(
      'Represents a link to a file stored on the Telegram servers. By default, this file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the file.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcacheddocument' },
    }),
  ),
  v.metadata({ ref: 'InlineQueryResultCachedDocument' }),
)

export type InlineQueryResultCachedDocument = v.InferOutput<
  typeof InlineQueryResultCachedDocumentSchema
>

export const InlineQueryResultCachedGifSchema = v.pipe(
  v.pipe(
    v.object({
      caption: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Caption of the GIF file to be sent, 0-1024 characters after entities parsing',
          ),
        ),
      ),
      caption_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      gif_file_id: v.pipe(v.string(), v.description('A valid file identifier for the GIF file')),
      id: v.pipe(v.string(), v.description('Unique identifier for this result, 1-64 bytes')),
      input_message_content: v.optional(InputMessageContentSchema),
      parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      title: v.optional(v.pipe(v.string(), v.description('*Optional*. Title for the result'))),
      type: v.pipe(v.string(), v.description('Type of the result, must be *gif*')),
    }),
    v.description(
      'Represents a link to an animated GIF file stored on the Telegram servers. By default, this animated GIF file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with specified content instead of the animation.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedgif' },
    }),
  ),
  v.metadata({ ref: 'InlineQueryResultCachedGif' }),
)

export type InlineQueryResultCachedGif = v.InferOutput<typeof InlineQueryResultCachedGifSchema>

export const InlineQueryResultCachedMpeg4GifSchema = v.pipe(
  v.pipe(
    v.object({
      caption: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing',
          ),
        ),
      ),
      caption_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier for this result, 1-64 bytes')),
      input_message_content: v.optional(InputMessageContentSchema),
      mpeg4_file_id: v.pipe(v.string(), v.description('A valid file identifier for the MP4 file')),
      parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      title: v.optional(v.pipe(v.string(), v.description('*Optional*. Title for the result'))),
      type: v.pipe(v.string(), v.description('Type of the result, must be *mpeg4\\_gif*')),
    }),
    v.description(
      'Represents a link to a video animation (H.264/MPEG-4 AVC video without sound) stored on the Telegram servers. By default, this animated MPEG-4 file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedmpeg4gif' },
    }),
  ),
  v.metadata({ ref: 'InlineQueryResultCachedMpeg4Gif' }),
)

export type InlineQueryResultCachedMpeg4Gif = v.InferOutput<
  typeof InlineQueryResultCachedMpeg4GifSchema
>

export const InlineQueryResultCachedPhotoSchema = v.pipe(
  v.pipe(
    v.object({
      caption: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
          ),
        ),
      ),
      caption_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Short description of the result')),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier for this result, 1-64 bytes')),
      input_message_content: v.optional(InputMessageContentSchema),
      parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      photo_file_id: v.pipe(v.string(), v.description('A valid file identifier of the photo')),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      title: v.optional(v.pipe(v.string(), v.description('*Optional*. Title for the result'))),
      type: v.pipe(v.string(), v.description('Type of the result, must be *photo*')),
    }),
    v.description(
      'Represents a link to a photo stored on the Telegram servers. By default, this photo will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the photo.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedphoto' },
    }),
  ),
  v.metadata({ ref: 'InlineQueryResultCachedPhoto' }),
)

export type InlineQueryResultCachedPhoto = v.InferOutput<typeof InlineQueryResultCachedPhotoSchema>

export const InlineQueryResultCachedStickerSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.string(), v.description('Unique identifier for this result, 1-64 bytes')),
      input_message_content: v.optional(InputMessageContentSchema),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      sticker_file_id: v.pipe(v.string(), v.description('A valid file identifier of the sticker')),
      type: v.pipe(v.string(), v.description('Type of the result, must be *sticker*')),
    }),
    v.description(
      'Represents a link to a sticker stored on the Telegram servers. By default, this sticker will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the sticker.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedsticker' },
    }),
  ),
  v.metadata({ ref: 'InlineQueryResultCachedSticker' }),
)

export type InlineQueryResultCachedSticker = v.InferOutput<
  typeof InlineQueryResultCachedStickerSchema
>

export const InlineQueryResultCachedVideoSchema = v.pipe(
  v.pipe(
    v.object({
      caption: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
          ),
        ),
      ),
      caption_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Short description of the result')),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier for this result, 1-64 bytes')),
      input_message_content: v.optional(InputMessageContentSchema),
      parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      title: v.pipe(v.string(), v.description('Title for the result')),
      type: v.pipe(v.string(), v.description('Type of the result, must be *video*')),
      video_file_id: v.pipe(
        v.string(),
        v.description('A valid file identifier for the video file'),
      ),
    }),
    v.description(
      'Represents a link to a video file stored on the Telegram servers. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the video.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedvideo' },
    }),
  ),
  v.metadata({ ref: 'InlineQueryResultCachedVideo' }),
)

export type InlineQueryResultCachedVideo = v.InferOutput<typeof InlineQueryResultCachedVideoSchema>

export const InlineQueryResultCachedVoiceSchema = v.pipe(
  v.pipe(
    v.object({
      caption: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. Caption, 0-1024 characters after entities parsing'),
        ),
      ),
      caption_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier for this result, 1-64 bytes')),
      input_message_content: v.optional(InputMessageContentSchema),
      parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      title: v.pipe(v.string(), v.description('Voice message title')),
      type: v.pipe(v.string(), v.description('Type of the result, must be *voice*')),
      voice_file_id: v.pipe(
        v.string(),
        v.description('A valid file identifier for the voice message'),
      ),
    }),
    v.description(
      'Represents a link to a voice message stored on the Telegram servers. By default, this voice message will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the voice message.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedvoice' },
    }),
  ),
  v.metadata({ ref: 'InlineQueryResultCachedVoice' }),
)

export type InlineQueryResultCachedVoice = v.InferOutput<typeof InlineQueryResultCachedVoiceSchema>

export const InlineQueryResultArticleSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Short description of the result')),
      ),
      hide_url: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "*Optional*. Pass *True*, if you don't want the URL to be shown in the message",
          ),
        ),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier for this result, 1-64 Bytes')),
      input_message_content: InputMessageContentSchema,
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      thumb_height: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Thumbnail height')),
      ),
      thumb_url: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Url of the thumbnail for the result')),
      ),
      thumb_width: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Thumbnail width')),
      ),
      title: v.pipe(v.string(), v.description('Title of the result')),
      type: v.pipe(v.string(), v.description('Type of the result, must be *article*')),
      url: v.optional(v.pipe(v.string(), v.description('*Optional*. URL of the result'))),
    }),
    v.description('Represents a link to an article or web page.'),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultarticle' },
    }),
  ),
  v.metadata({ ref: 'InlineQueryResultArticle' }),
)

export type InlineQueryResultArticle = v.InferOutput<typeof InlineQueryResultArticleSchema>

export const InlineQueryResultAudioSchema = v.pipe(
  v.pipe(
    v.object({
      audio_duration: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('*Optional*. Audio duration in seconds'),
        ),
      ),
      audio_url: v.pipe(v.string(), v.description('A valid URL for the audio file')),
      caption: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. Caption, 0-1024 characters after entities parsing'),
        ),
      ),
      caption_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier for this result, 1-64 bytes')),
      input_message_content: v.optional(InputMessageContentSchema),
      parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      performer: v.optional(v.pipe(v.string(), v.description('*Optional*. Performer'))),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      title: v.pipe(v.string(), v.description('Title')),
      type: v.pipe(v.string(), v.description('Type of the result, must be *audio*')),
    }),
    v.description(
      'Represents a link to an MP3 audio file. By default, this audio file will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the audio.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultaudio' },
    }),
  ),
  v.metadata({ ref: 'InlineQueryResultAudio' }),
)

export type InlineQueryResultAudio = v.InferOutput<typeof InlineQueryResultAudioSchema>

export const InlineQueryResultContactSchema = v.pipe(
  v.pipe(
    v.object({
      first_name: v.pipe(v.string(), v.description("Contact's first name")),
      id: v.pipe(v.string(), v.description('Unique identifier for this result, 1-64 Bytes')),
      input_message_content: v.optional(InputMessageContentSchema),
      last_name: v.optional(v.pipe(v.string(), v.description("*Optional*. Contact's last name"))),
      phone_number: v.pipe(v.string(), v.description("Contact's phone number")),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      thumb_height: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Thumbnail height')),
      ),
      thumb_url: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Url of the thumbnail for the result')),
      ),
      thumb_width: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Thumbnail width')),
      ),
      type: v.pipe(v.string(), v.description('Type of the result, must be *contact*')),
      vcard: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
          ),
        ),
      ),
    }),
    v.description(
      'Represents a contact with a phone number. By default, this contact will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the contact.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcontact' },
    }),
  ),
  v.metadata({ ref: 'InlineQueryResultContact' }),
)

export type InlineQueryResultContact = v.InferOutput<typeof InlineQueryResultContactSchema>

export const InlineQueryResultGameSchema = v.pipe(
  v.pipe(
    v.object({
      game_short_name: v.pipe(v.string(), v.description('Short name of the game')),
      id: v.pipe(v.string(), v.description('Unique identifier for this result, 1-64 bytes')),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      type: v.pipe(v.string(), v.description('Type of the result, must be *game*')),
    }),
    v.description('Represents a [Game](https://core.telegram.org/bots/api/#games).'),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultgame' },
    }),
  ),
  v.metadata({ ref: 'InlineQueryResultGame' }),
)

export type InlineQueryResultGame = v.InferOutput<typeof InlineQueryResultGameSchema>

export const InlineQueryResultDocumentSchema = v.pipe(
  v.pipe(
    v.object({
      caption: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
          ),
        ),
      ),
      caption_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Short description of the result')),
      ),
      document_url: v.pipe(v.string(), v.description('A valid URL for the file')),
      id: v.pipe(v.string(), v.description('Unique identifier for this result, 1-64 bytes')),
      input_message_content: v.optional(InputMessageContentSchema),
      mime_type: v.pipe(
        v.picklist(['application/pdf', 'application/zip']),
        v.description(
          'Mime type of the content of the file, either “application/pdf” or “application/zip”',
        ),
      ),
      parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      thumb_height: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Thumbnail height')),
      ),
      thumb_url: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. URL of the thumbnail (jpeg only) for the file'),
        ),
      ),
      thumb_width: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Thumbnail width')),
      ),
      title: v.pipe(v.string(), v.description('Title for the result')),
      type: v.pipe(v.string(), v.description('Type of the result, must be *document*')),
    }),
    v.description(
      'Represents a link to a file. By default, this file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the file. Currently, only **.PDF** and **.ZIP** files can be sent using this method.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultdocument' },
    }),
  ),
  v.metadata({ ref: 'InlineQueryResultDocument' }),
)

export type InlineQueryResultDocument = v.InferOutput<typeof InlineQueryResultDocumentSchema>

export const InlineQueryResultGifSchema = v.pipe(
  v.pipe(
    v.object({
      caption: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Caption of the GIF file to be sent, 0-1024 characters after entities parsing',
          ),
        ),
      ),
      caption_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      gif_duration: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Duration of the GIF')),
      ),
      gif_height: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Height of the GIF')),
      ),
      gif_url: v.pipe(
        v.string(),
        v.description('A valid URL for the GIF file. File size must not exceed 1MB'),
      ),
      gif_width: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Width of the GIF')),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier for this result, 1-64 bytes')),
      input_message_content: v.optional(InputMessageContentSchema),
      parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      thumb_mime_type: v.pipe(
        v.optional(v.picklist(['image/jpeg', 'image/gif', 'video/mp4']), 'image/jpeg'),
        v.description(
          '*Optional*. MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”',
        ),
      ),
      thumb_url: v.pipe(
        v.string(),
        v.description(
          'URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result',
        ),
      ),
      title: v.optional(v.pipe(v.string(), v.description('*Optional*. Title for the result'))),
      type: v.pipe(v.string(), v.description('Type of the result, must be *gif*')),
    }),
    v.description(
      'Represents a link to an animated GIF file. By default, this animated GIF file will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultgif' },
    }),
  ),
  v.metadata({ ref: 'InlineQueryResultGif' }),
)

export type InlineQueryResultGif = v.InferOutput<typeof InlineQueryResultGifSchema>

export const InlineQueryResultLocationSchema = v.pipe(
  v.pipe(
    v.object({
      heading: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
          ),
        ),
      ),
      horizontal_accuracy: v.optional(
        v.pipe(
          v.number(),
          v.description(
            '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
          ),
        ),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier for this result, 1-64 Bytes')),
      input_message_content: v.optional(InputMessageContentSchema),
      latitude: v.pipe(v.number(), v.description('Location latitude in degrees')),
      live_period: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
          ),
        ),
      ),
      longitude: v.pipe(v.number(), v.description('Location longitude in degrees')),
      proximity_alert_radius: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
          ),
        ),
      ),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      thumb_height: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Thumbnail height')),
      ),
      thumb_url: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Url of the thumbnail for the result')),
      ),
      thumb_width: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Thumbnail width')),
      ),
      title: v.pipe(v.string(), v.description('Location title')),
      type: v.pipe(v.string(), v.description('Type of the result, must be *location*')),
    }),
    v.description(
      'Represents a location on a map. By default, the location will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the location.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultlocation' },
    }),
  ),
  v.metadata({ ref: 'InlineQueryResultLocation' }),
)

export type InlineQueryResultLocation = v.InferOutput<typeof InlineQueryResultLocationSchema>

export const InlineQueryResultMpeg4GifSchema = v.pipe(
  v.pipe(
    v.object({
      caption: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing',
          ),
        ),
      ),
      caption_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier for this result, 1-64 bytes')),
      input_message_content: v.optional(InputMessageContentSchema),
      mpeg4_duration: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Video duration')),
      ),
      mpeg4_height: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Video height')),
      ),
      mpeg4_url: v.pipe(
        v.string(),
        v.description('A valid URL for the MP4 file. File size must not exceed 1MB'),
      ),
      mpeg4_width: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Video width')),
      ),
      parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      thumb_mime_type: v.pipe(
        v.optional(v.picklist(['image/jpeg', 'image/gif', 'video/mp4']), 'image/jpeg'),
        v.description(
          '*Optional*. MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”',
        ),
      ),
      thumb_url: v.pipe(
        v.string(),
        v.description(
          'URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result',
        ),
      ),
      title: v.optional(v.pipe(v.string(), v.description('*Optional*. Title for the result'))),
      type: v.pipe(v.string(), v.description('Type of the result, must be *mpeg4\\_gif*')),
    }),
    v.description(
      'Represents a link to a video animation (H.264/MPEG-4 AVC video without sound). By default, this animated MPEG-4 file will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultmpeg4gif' },
    }),
  ),
  v.metadata({ ref: 'InlineQueryResultMpeg4Gif' }),
)

export type InlineQueryResultMpeg4Gif = v.InferOutput<typeof InlineQueryResultMpeg4GifSchema>

export const InlineQueryResultPhotoSchema = v.pipe(
  v.pipe(
    v.object({
      caption: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
          ),
        ),
      ),
      caption_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Short description of the result')),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier for this result, 1-64 bytes')),
      input_message_content: v.optional(InputMessageContentSchema),
      parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      photo_height: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Height of the photo')),
      ),
      photo_url: v.pipe(
        v.string(),
        v.description(
          'A valid URL of the photo. Photo must be in **jpeg** format. Photo size must not exceed 5MB',
        ),
      ),
      photo_width: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Width of the photo')),
      ),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      thumb_url: v.pipe(v.string(), v.description('URL of the thumbnail for the photo')),
      title: v.optional(v.pipe(v.string(), v.description('*Optional*. Title for the result'))),
      type: v.pipe(v.string(), v.description('Type of the result, must be *photo*')),
    }),
    v.description(
      'Represents a link to a photo. By default, this photo will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the photo.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultphoto' },
    }),
  ),
  v.metadata({ ref: 'InlineQueryResultPhoto' }),
)

export type InlineQueryResultPhoto = v.InferOutput<typeof InlineQueryResultPhotoSchema>

export const InlineQueryResultVenueSchema = v.pipe(
  v.pipe(
    v.object({
      address: v.pipe(v.string(), v.description('Address of the venue')),
      foursquare_id: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. Foursquare identifier of the venue if known'),
        ),
      ),
      foursquare_type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
          ),
        ),
      ),
      google_place_id: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Google Places identifier of the venue')),
      ),
      google_place_type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
          ),
        ),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier for this result, 1-64 Bytes')),
      input_message_content: v.optional(InputMessageContentSchema),
      latitude: v.pipe(v.number(), v.description('Latitude of the venue location in degrees')),
      longitude: v.pipe(v.number(), v.description('Longitude of the venue location in degrees')),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      thumb_height: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Thumbnail height')),
      ),
      thumb_url: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Url of the thumbnail for the result')),
      ),
      thumb_width: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Thumbnail width')),
      ),
      title: v.pipe(v.string(), v.description('Title of the venue')),
      type: v.pipe(v.string(), v.description('Type of the result, must be *venue*')),
    }),
    v.description(
      'Represents a venue. By default, the venue will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the venue.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultvenue' },
    }),
  ),
  v.metadata({ ref: 'InlineQueryResultVenue' }),
)

export type InlineQueryResultVenue = v.InferOutput<typeof InlineQueryResultVenueSchema>

export const InlineQueryResultVideoSchema = v.pipe(
  v.pipe(
    v.object({
      caption: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
          ),
        ),
      ),
      caption_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Short description of the result')),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier for this result, 1-64 bytes')),
      input_message_content: v.optional(InputMessageContentSchema),
      mime_type: v.pipe(
        v.string(),
        v.description('Mime type of the content of video url, “text/html” or “video/mp4”'),
      ),
      parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      thumb_url: v.pipe(
        v.string(),
        v.description('URL of the thumbnail (jpeg only) for the video'),
      ),
      title: v.pipe(v.string(), v.description('Title for the result')),
      type: v.pipe(v.string(), v.description('Type of the result, must be *video*')),
      video_duration: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('*Optional*. Video duration in seconds'),
        ),
      ),
      video_height: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Video height')),
      ),
      video_url: v.pipe(
        v.string(),
        v.description('A valid URL for the embedded video player or video file'),
      ),
      video_width: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Video width')),
      ),
    }),
    v.description(
      'Represents a link to a page containing an embedded video player or a video file. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the video.\n\nIf an InlineQueryResultVideo message contains an embedded video (e.g., YouTube), you **must** replace its content using *input\\_message\\_content*.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultvideo' },
    }),
  ),
  v.metadata({ ref: 'InlineQueryResultVideo' }),
)

export type InlineQueryResultVideo = v.InferOutput<typeof InlineQueryResultVideoSchema>

export const InlineQueryResultVoiceSchema = v.pipe(
  v.pipe(
    v.object({
      caption: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. Caption, 0-1024 characters after entities parsing'),
        ),
      ),
      caption_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier for this result, 1-64 bytes')),
      input_message_content: v.optional(InputMessageContentSchema),
      parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      title: v.pipe(v.string(), v.description('Recording title')),
      type: v.pipe(v.string(), v.description('Type of the result, must be *voice*')),
      voice_duration: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('*Optional*. Recording duration in seconds'),
        ),
      ),
      voice_url: v.pipe(v.string(), v.description('A valid URL for the voice recording')),
    }),
    v.description(
      'Represents a link to a voice recording in an .OGG container encoded with OPUS. By default, this voice recording will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the the voice message.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultvoice' },
    }),
  ),
  v.metadata({ ref: 'InlineQueryResultVoice' }),
)

export type InlineQueryResultVoice = v.InferOutput<typeof InlineQueryResultVoiceSchema>

export const InlineQueryResultSchema = v.pipe(
  v.pipe(
    v.union([
      InlineQueryResultCachedAudioSchema,
      InlineQueryResultCachedDocumentSchema,
      InlineQueryResultCachedGifSchema,
      InlineQueryResultCachedMpeg4GifSchema,
      InlineQueryResultCachedPhotoSchema,
      InlineQueryResultCachedStickerSchema,
      InlineQueryResultCachedVideoSchema,
      InlineQueryResultCachedVoiceSchema,
      InlineQueryResultArticleSchema,
      InlineQueryResultAudioSchema,
      InlineQueryResultContactSchema,
      InlineQueryResultGameSchema,
      InlineQueryResultDocumentSchema,
      InlineQueryResultGifSchema,
      InlineQueryResultLocationSchema,
      InlineQueryResultMpeg4GifSchema,
      InlineQueryResultPhotoSchema,
      InlineQueryResultVenueSchema,
      InlineQueryResultVideoSchema,
      InlineQueryResultVoiceSchema,
    ]),
    v.description(
      'This object represents one result of an inline query. Telegram clients currently support results of the following 20 types:',
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresult' } }),
  ),
  v.metadata({ ref: 'InlineQueryResult' }),
)

export type InlineQueryResult = v.InferOutput<typeof InlineQueryResultSchema>

export const InputFileSchema = v.pipe(
  v.pipe(
    v.any(),
    v.description(
      'This object represents the contents of a file to be uploaded. Must be posted using multipart/form-data in the usual way that files are uploaded via the browser.',
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#inputfile' } }),
  ),
  v.metadata({ ref: 'InputFile' }),
)

export type InputFile = v.InferOutput<typeof InputFileSchema>

export const InputMediaAnimationSchema = v.pipe(
  v.pipe(
    v.object({
      caption: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Caption of the animation to be sent, 0-1024 characters after entities parsing',
          ),
        ),
      ),
      caption_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      duration: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Animation duration')),
      ),
      height: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Animation height')),
      ),
      media: v.pipe(
        v.string(),
        v.description(
          'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
        ),
      ),
      parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Mode for parsing entities in the animation caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      thumb: v.optional(
        v.pipe(
          v.union([InputFileSchema, v.string()]),
          v.description(
            "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
          ),
        ),
      ),
      type: v.pipe(v.string(), v.description('Type of the result, must be *animation*')),
      width: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Animation width')),
      ),
    }),
    v.description(
      'Represents an animation file (GIF or H.264/MPEG-4 AVC video without sound) to be sent.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaanimation' },
    }),
  ),
  v.metadata({ ref: 'InputMediaAnimation' }),
)

export type InputMediaAnimation = v.InferOutput<typeof InputMediaAnimationSchema>

export const InputMediaDocumentSchema = v.pipe(
  v.pipe(
    v.object({
      caption: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
          ),
        ),
      ),
      caption_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      disable_content_type_detection: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '*Optional*. Disables automatic server-side content type detection for files uploaded using multipart/form-data. Always true, if the document is sent as part of an album.',
          ),
        ),
      ),
      media: v.pipe(
        v.string(),
        v.description(
          'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
        ),
      ),
      parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      thumb: v.optional(
        v.pipe(
          v.union([InputFileSchema, v.string()]),
          v.description(
            "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
          ),
        ),
      ),
      type: v.pipe(v.string(), v.description('Type of the result, must be *document*')),
    }),
    v.description('Represents a general file to be sent.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediadocument' } }),
  ),
  v.metadata({ ref: 'InputMediaDocument' }),
)

export type InputMediaDocument = v.InferOutput<typeof InputMediaDocumentSchema>

export const InputMediaAudioSchema = v.pipe(
  v.pipe(
    v.object({
      caption: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Caption of the audio to be sent, 0-1024 characters after entities parsing',
          ),
        ),
      ),
      caption_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      duration: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('*Optional*. Duration of the audio in seconds'),
        ),
      ),
      media: v.pipe(
        v.string(),
        v.description(
          'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
        ),
      ),
      parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      performer: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Performer of the audio')),
      ),
      thumb: v.optional(
        v.pipe(
          v.union([InputFileSchema, v.string()]),
          v.description(
            "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
          ),
        ),
      ),
      title: v.optional(v.pipe(v.string(), v.description('*Optional*. Title of the audio'))),
      type: v.pipe(v.string(), v.description('Type of the result, must be *audio*')),
    }),
    v.description('Represents an audio file to be treated as music to be sent.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaaudio' } }),
  ),
  v.metadata({ ref: 'InputMediaAudio' }),
)

export type InputMediaAudio = v.InferOutput<typeof InputMediaAudioSchema>

export const InputMediaPhotoSchema = v.pipe(
  v.pipe(
    v.object({
      caption: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
          ),
        ),
      ),
      caption_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      media: v.pipe(
        v.string(),
        v.description(
          'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
        ),
      ),
      parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      type: v.pipe(v.string(), v.description('Type of the result, must be *photo*')),
    }),
    v.description('Represents a photo to be sent.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaphoto' } }),
  ),
  v.metadata({ ref: 'InputMediaPhoto' }),
)

export type InputMediaPhoto = v.InferOutput<typeof InputMediaPhotoSchema>

export const InputMediaVideoSchema = v.pipe(
  v.pipe(
    v.object({
      caption: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
          ),
        ),
      ),
      caption_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      duration: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Video duration')),
      ),
      height: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Video height')),
      ),
      media: v.pipe(
        v.string(),
        v.description(
          'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
        ),
      ),
      parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      supports_streaming: v.optional(
        v.pipe(
          v.boolean(),
          v.description('*Optional*. Pass *True*, if the uploaded video is suitable for streaming'),
        ),
      ),
      thumb: v.optional(
        v.pipe(
          v.union([InputFileSchema, v.string()]),
          v.description(
            "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
          ),
        ),
      ),
      type: v.pipe(v.string(), v.description('Type of the result, must be *video*')),
      width: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('*Optional*. Video width')),
      ),
    }),
    v.description('Represents a video to be sent.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediavideo' } }),
  ),
  v.metadata({ ref: 'InputMediaVideo' }),
)

export type InputMediaVideo = v.InferOutput<typeof InputMediaVideoSchema>

export const InputMediaSchema = v.pipe(
  v.pipe(
    v.union([
      InputMediaAnimationSchema,
      InputMediaDocumentSchema,
      InputMediaAudioSchema,
      InputMediaPhotoSchema,
      InputMediaVideoSchema,
    ]),
    v.description(
      'This object represents the content of a media message to be sent. It should be one of',
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmedia' } }),
  ),
  v.metadata({ ref: 'InputMedia' }),
)

export type InputMedia = v.InferOutput<typeof InputMediaSchema>

export const KeyboardButtonPollTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description(
            '*Optional*. If *quiz* is passed, the user will be allowed to create only polls in the quiz mode. If *regular* is passed, only regular polls will be allowed. Otherwise, the user will be allowed to create a poll of any type.',
          ),
        ),
      }),
    ),
    v.description(
      'This object represents type of a poll, which is allowed to be created and sent when the corresponding button is pressed.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#keyboardbuttonpolltype' },
    }),
  ),
  v.metadata({ ref: 'KeyboardButtonPollType' }),
)

export type KeyboardButtonPollType = v.InferOutput<typeof KeyboardButtonPollTypeSchema>

export const KeyboardButtonSchema = v.pipe(
  v.pipe(
    v.object({
      request_contact: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "*Optional*. If *True*, the user's phone number will be sent as a contact when the button is pressed. Available in private chats only",
          ),
        ),
      ),
      request_location: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "*Optional*. If *True*, the user's current location will be sent when the button is pressed. Available in private chats only",
          ),
        ),
      ),
      request_poll: v.optional(KeyboardButtonPollTypeSchema),
      text: v.pipe(
        v.string(),
        v.description(
          'Text of the button. If none of the optional fields are used, it will be sent as a message when the button is pressed',
        ),
      ),
    }),
    v.description(
      'This object represents one button of the reply keyboard. For simple text buttons *String* can be used instead of this object to specify text of the button. Optional fields *request\\_contact*, *request\\_location*, and *request\\_poll* are mutually exclusive.',
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#keyboardbutton' } }),
  ),
  v.metadata({ ref: 'KeyboardButton' }),
)

export type KeyboardButton = v.InferOutput<typeof KeyboardButtonSchema>

export const LabeledPriceSchema = v.pipe(
  v.pipe(
    v.object({
      amount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Price of the product in the *smallest units* of the [currency](/bots/payments#supported-currencies) (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
        ),
      ),
      label: v.pipe(v.string(), v.description('Portion label')),
    }),
    v.description('This object represents a portion of the price for goods or services.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#labeledprice' } }),
  ),
  v.metadata({ ref: 'LabeledPrice' }),
)

export type LabeledPrice = v.InferOutput<typeof LabeledPriceSchema>

export const MessageIdSchema = v.pipe(
  v.pipe(
    v.object({
      message_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique message identifier'),
      ),
    }),
    v.description('This object represents a unique message identifier.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#messageid' } }),
  ),
  v.metadata({ ref: 'MessageId' }),
)

export type MessageId = v.InferOutput<typeof MessageIdSchema>

export const PassportElementErrorDataFieldSchema = v.pipe(
  v.pipe(
    v.object({
      data_hash: v.pipe(v.string(), v.description('Base64-encoded data hash')),
      field_name: v.pipe(v.string(), v.description('Name of the data field which has the error')),
      message: v.pipe(v.string(), v.description('Error message')),
      source: v.pipe(v.string(), v.description('Error source, must be *data*')),
      type: v.pipe(
        v.picklist([
          'personal_details',
          'passport',
          'driver_license',
          'identity_card',
          'internal_passport',
          'address',
        ]),
        v.description(
          "The section of the user's Telegram Passport which has the error, one of “personal\\_details”, “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “address”",
        ),
      ),
    }),
    v.description(
      "Represents an issue in one of the data fields that was provided by the user. The error is considered resolved when the field's value changes.",
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrordatafield' },
    }),
  ),
  v.metadata({ ref: 'PassportElementErrorDataField' }),
)

export type PassportElementErrorDataField = v.InferOutput<
  typeof PassportElementErrorDataFieldSchema
>

export const PassportElementErrorFrontSideSchema = v.pipe(
  v.pipe(
    v.object({
      file_hash: v.pipe(
        v.string(),
        v.description('Base64-encoded hash of the file with the front side of the document'),
      ),
      message: v.pipe(v.string(), v.description('Error message')),
      source: v.pipe(v.string(), v.description('Error source, must be *front\\_side*')),
      type: v.pipe(
        v.picklist(['passport', 'driver_license', 'identity_card', 'internal_passport']),
        v.description(
          "The section of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”",
        ),
      ),
    }),
    v.description(
      'Represents an issue with the front side of a document. The error is considered resolved when the file with the front side of the document changes.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorfrontside' },
    }),
  ),
  v.metadata({ ref: 'PassportElementErrorFrontSide' }),
)

export type PassportElementErrorFrontSide = v.InferOutput<
  typeof PassportElementErrorFrontSideSchema
>

export const PassportElementErrorReverseSideSchema = v.pipe(
  v.pipe(
    v.object({
      file_hash: v.pipe(
        v.string(),
        v.description('Base64-encoded hash of the file with the reverse side of the document'),
      ),
      message: v.pipe(v.string(), v.description('Error message')),
      source: v.pipe(v.string(), v.description('Error source, must be *reverse\\_side*')),
      type: v.pipe(
        v.picklist(['driver_license', 'identity_card']),
        v.description(
          "The section of the user's Telegram Passport which has the issue, one of “driver\\_license”, “identity\\_card”",
        ),
      ),
    }),
    v.description(
      'Represents an issue with the reverse side of a document. The error is considered resolved when the file with reverse side of the document changes.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorreverseside' },
    }),
  ),
  v.metadata({ ref: 'PassportElementErrorReverseSide' }),
)

export type PassportElementErrorReverseSide = v.InferOutput<
  typeof PassportElementErrorReverseSideSchema
>

export const PassportElementErrorSelfieSchema = v.pipe(
  v.pipe(
    v.object({
      file_hash: v.pipe(
        v.string(),
        v.description('Base64-encoded hash of the file with the selfie'),
      ),
      message: v.pipe(v.string(), v.description('Error message')),
      source: v.pipe(v.string(), v.description('Error source, must be *selfie*')),
      type: v.pipe(
        v.picklist(['passport', 'driver_license', 'identity_card', 'internal_passport']),
        v.description(
          "The section of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”",
        ),
      ),
    }),
    v.description(
      'Represents an issue with the selfie with a document. The error is considered resolved when the file with the selfie changes.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorselfie' },
    }),
  ),
  v.metadata({ ref: 'PassportElementErrorSelfie' }),
)

export type PassportElementErrorSelfie = v.InferOutput<typeof PassportElementErrorSelfieSchema>

export const PassportElementErrorFileSchema = v.pipe(
  v.pipe(
    v.object({
      file_hash: v.pipe(v.string(), v.description('Base64-encoded file hash')),
      message: v.pipe(v.string(), v.description('Error message')),
      source: v.pipe(v.string(), v.description('Error source, must be *file*')),
      type: v.pipe(
        v.picklist([
          'utility_bill',
          'bank_statement',
          'rental_agreement',
          'passport_registration',
          'temporary_registration',
        ]),
        v.description(
          "The section of the user's Telegram Passport which has the issue, one of “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
        ),
      ),
    }),
    v.description(
      'Represents an issue with a document scan. The error is considered resolved when the file with the document scan changes.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorfile' },
    }),
  ),
  v.metadata({ ref: 'PassportElementErrorFile' }),
)

export type PassportElementErrorFile = v.InferOutput<typeof PassportElementErrorFileSchema>

export const PassportElementErrorFilesSchema = v.pipe(
  v.pipe(
    v.object({
      file_hashes: v.pipe(v.array(v.string()), v.description('List of base64-encoded file hashes')),
      message: v.pipe(v.string(), v.description('Error message')),
      source: v.pipe(v.string(), v.description('Error source, must be *files*')),
      type: v.pipe(
        v.picklist([
          'utility_bill',
          'bank_statement',
          'rental_agreement',
          'passport_registration',
          'temporary_registration',
        ]),
        v.description(
          "The section of the user's Telegram Passport which has the issue, one of “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
        ),
      ),
    }),
    v.description(
      'Represents an issue with a list of scans. The error is considered resolved when the list of files containing the scans changes.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorfiles' },
    }),
  ),
  v.metadata({ ref: 'PassportElementErrorFiles' }),
)

export type PassportElementErrorFiles = v.InferOutput<typeof PassportElementErrorFilesSchema>

export const PassportElementErrorTranslationFileSchema = v.pipe(
  v.pipe(
    v.object({
      file_hash: v.pipe(v.string(), v.description('Base64-encoded file hash')),
      message: v.pipe(v.string(), v.description('Error message')),
      source: v.pipe(v.string(), v.description('Error source, must be *translation\\_file*')),
      type: v.pipe(
        v.picklist([
          'passport',
          'driver_license',
          'identity_card',
          'internal_passport',
          'utility_bill',
          'bank_statement',
          'rental_agreement',
          'passport_registration',
          'temporary_registration',
        ]),
        v.description(
          "Type of element of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
        ),
      ),
    }),
    v.description(
      'Represents an issue with one of the files that constitute the translation of a document. The error is considered resolved when the file changes.',
    ),
    v.metadata({
      externalDocs: {
        url: 'https://core.telegram.org/bots/api/#passportelementerrortranslationfile',
      },
    }),
  ),
  v.metadata({ ref: 'PassportElementErrorTranslationFile' }),
)

export type PassportElementErrorTranslationFile = v.InferOutput<
  typeof PassportElementErrorTranslationFileSchema
>

export const PassportElementErrorTranslationFilesSchema = v.pipe(
  v.pipe(
    v.object({
      file_hashes: v.pipe(v.array(v.string()), v.description('List of base64-encoded file hashes')),
      message: v.pipe(v.string(), v.description('Error message')),
      source: v.pipe(v.string(), v.description('Error source, must be *translation\\_files*')),
      type: v.pipe(
        v.picklist([
          'passport',
          'driver_license',
          'identity_card',
          'internal_passport',
          'utility_bill',
          'bank_statement',
          'rental_agreement',
          'passport_registration',
          'temporary_registration',
        ]),
        v.description(
          "Type of element of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
        ),
      ),
    }),
    v.description(
      'Represents an issue with the translated version of a document. The error is considered resolved when a file with the document translation change.',
    ),
    v.metadata({
      externalDocs: {
        url: 'https://core.telegram.org/bots/api/#passportelementerrortranslationfiles',
      },
    }),
  ),
  v.metadata({ ref: 'PassportElementErrorTranslationFiles' }),
)

export type PassportElementErrorTranslationFiles = v.InferOutput<
  typeof PassportElementErrorTranslationFilesSchema
>

export const PassportElementErrorUnspecifiedSchema = v.pipe(
  v.pipe(
    v.object({
      element_hash: v.pipe(v.string(), v.description('Base64-encoded element hash')),
      message: v.pipe(v.string(), v.description('Error message')),
      source: v.pipe(v.string(), v.description('Error source, must be *unspecified*')),
      type: v.pipe(
        v.string(),
        v.description("Type of element of the user's Telegram Passport which has the issue"),
      ),
    }),
    v.description(
      'Represents an issue in an unspecified place. The error is considered resolved when new data is added.',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorunspecified' },
    }),
  ),
  v.metadata({ ref: 'PassportElementErrorUnspecified' }),
)

export type PassportElementErrorUnspecified = v.InferOutput<
  typeof PassportElementErrorUnspecifiedSchema
>

export const PassportElementErrorSchema = v.pipe(
  v.pipe(
    v.union([
      PassportElementErrorDataFieldSchema,
      PassportElementErrorFrontSideSchema,
      PassportElementErrorReverseSideSchema,
      PassportElementErrorSelfieSchema,
      PassportElementErrorFileSchema,
      PassportElementErrorFilesSchema,
      PassportElementErrorTranslationFileSchema,
      PassportElementErrorTranslationFilesSchema,
      PassportElementErrorUnspecifiedSchema,
    ]),
    v.description(
      'This object represents an error in the Telegram Passport element which was submitted that should be resolved by the user. It should be one of:',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerror' },
    }),
  ),
  v.metadata({ ref: 'PassportElementError' }),
)

export type PassportElementError = v.InferOutput<typeof PassportElementErrorSchema>

export const PollAnswerSchema = v.pipe(
  v.pipe(
    v.object({
      option_ids: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description(
          '0-based identifiers of answer options, chosen by the user. May be empty if the user retracted their vote.',
        ),
      ),
      poll_id: v.pipe(v.string(), v.description('Unique poll identifier')),
      user: UserSchema,
    }),
    v.description('This object represents an answer of a user in a non-anonymous poll.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#pollanswer' } }),
  ),
  v.metadata({ ref: 'PollAnswer' }),
)

export type PollAnswer = v.InferOutput<typeof PollAnswerSchema>

export const PreCheckoutQuerySchema = v.pipe(
  v.pipe(
    v.object({
      currency: v.pipe(
        v.string(),
        v.description('Three-letter ISO 4217 [currency](/bots/payments#supported-currencies) code'),
      ),
      from: UserSchema,
      id: v.pipe(v.string(), v.description('Unique query identifier')),
      invoice_payload: v.pipe(v.string(), v.description('Bot specified invoice payload')),
      order_info: v.optional(OrderInfoSchema),
      shipping_option_id: v.optional(
        v.pipe(
          v.string(),
          v.description('*Optional*. Identifier of the shipping option chosen by the user'),
        ),
      ),
      total_amount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total price in the *smallest units* of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
        ),
      ),
    }),
    v.description('This object contains information about an incoming pre-checkout query.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#precheckoutquery' } }),
  ),
  v.metadata({ ref: 'PreCheckoutQuery' }),
)

export type PreCheckoutQuery = v.InferOutput<typeof PreCheckoutQuerySchema>

export const ReplyKeyboardMarkupSchema = v.pipe(
  v.pipe(
    v.object({
      keyboard: v.pipe(
        v.array(v.array(KeyboardButtonSchema)),
        v.description(
          'Array of button rows, each represented by an Array of [KeyboardButton](https://core.telegram.org/bots/api/#keyboardbutton) objects',
        ),
      ),
      one_time_keyboard: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          "*Optional*. Requests clients to hide the keyboard as soon as it's been used. The keyboard will still be available, but clients will automatically display the usual letter-keyboard in the chat – the user can press a special button in the input field to see the custom keyboard again. Defaults to *false*.",
        ),
      ),
      resize_keyboard: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          "*Optional*. Requests clients to resize the keyboard vertically for optimal fit (e.g., make the keyboard smaller if there are just two rows of buttons). Defaults to *false*, in which case the custom keyboard is always of the same height as the app's standard keyboard.",
        ),
      ),
      selective: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "*Optional*. Use this parameter if you want to show the keyboard to specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.  \n\n*Example:* A user requests to change the bot's language, bot replies to the request with a keyboard to select the new language. Other users in the group don't see the keyboard.",
          ),
        ),
      ),
    }),
    v.description(
      'This object represents a [custom keyboard](https://core.telegram.org/bots#keyboards) with reply options (see [Introduction to bots](https://core.telegram.org/bots#keyboards) for details and examples).',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#replykeyboardmarkup' },
    }),
  ),
  v.metadata({ ref: 'ReplyKeyboardMarkup' }),
)

export type ReplyKeyboardMarkup = v.InferOutput<typeof ReplyKeyboardMarkupSchema>

export const ReplyKeyboardRemoveSchema = v.pipe(
  v.pipe(
    v.object({
      remove_keyboard: v.pipe(
        v.boolean(),
        v.description(
          'Requests clients to remove the custom keyboard (user will not be able to summon this keyboard; if you want to hide the keyboard from sight but keep it accessible, use *one\\_time\\_keyboard* in [ReplyKeyboardMarkup](https://core.telegram.org/bots/api/#replykeyboardmarkup))',
        ),
      ),
      selective: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "*Optional*. Use this parameter if you want to remove the keyboard for specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.  \n\n*Example:* A user votes in a poll, bot returns confirmation message in reply to the vote and removes the keyboard for that user, while still showing the keyboard with poll options to users who haven't voted yet.",
          ),
        ),
      ),
    }),
    v.description(
      'Upon receiving a message with this object, Telegram clients will remove the current custom keyboard and display the default letter-keyboard. By default, custom keyboards are displayed until a new keyboard is sent by a bot. An exception is made for one-time keyboards that are hidden immediately after the user presses a button (see [ReplyKeyboardMarkup](https://core.telegram.org/bots/api/#replykeyboardmarkup)).',
    ),
    v.metadata({
      externalDocs: { url: 'https://core.telegram.org/bots/api/#replykeyboardremove' },
    }),
  ),
  v.metadata({ ref: 'ReplyKeyboardRemove' }),
)

export type ReplyKeyboardRemove = v.InferOutput<typeof ReplyKeyboardRemoveSchema>

export const ShippingOptionSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.string(), v.description('Shipping option identifier')),
      prices: v.pipe(v.array(LabeledPriceSchema), v.description('List of price portions')),
      title: v.pipe(v.string(), v.description('Option title')),
    }),
    v.description('This object represents one shipping option.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#shippingoption' } }),
  ),
  v.metadata({ ref: 'ShippingOption' }),
)

export type ShippingOption = v.InferOutput<typeof ShippingOptionSchema>

export const ShippingQuerySchema = v.pipe(
  v.pipe(
    v.object({
      from: UserSchema,
      id: v.pipe(v.string(), v.description('Unique query identifier')),
      invoice_payload: v.pipe(v.string(), v.description('Bot specified invoice payload')),
      shipping_address: ShippingAddressSchema,
    }),
    v.description('This object contains information about an incoming shipping query.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#shippingquery' } }),
  ),
  v.metadata({ ref: 'ShippingQuery' }),
)

export type ShippingQuery = v.InferOutput<typeof ShippingQuerySchema>

export const StickerSetSchema = v.pipe(
  v.pipe(
    v.object({
      contains_masks: v.pipe(
        v.boolean(),
        v.description('*True*, if the sticker set contains masks'),
      ),
      is_animated: v.pipe(
        v.boolean(),
        v.description(
          '*True*, if the sticker set contains [animated stickers](https://telegram.org/blog/animated-stickers)',
        ),
      ),
      name: v.pipe(v.string(), v.description('Sticker set name')),
      stickers: v.pipe(v.array(StickerSchema), v.description('List of all set stickers')),
      thumb: v.optional(PhotoSizeSchema),
      title: v.pipe(v.string(), v.description('Sticker set title')),
    }),
    v.description('This object represents a sticker set.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#stickerset' } }),
  ),
  v.metadata({ ref: 'StickerSet' }),
)

export type StickerSet = v.InferOutput<typeof StickerSetSchema>

export const UpdateSchema = v.pipe(
  v.pipe(
    v.object({
      callback_query: v.optional(CallbackQuerySchema),
      channel_post: v.optional(MessageSchema),
      chosen_inline_result: v.optional(ChosenInlineResultSchema),
      edited_channel_post: v.optional(MessageSchema),
      edited_message: v.optional(MessageSchema),
      inline_query: v.optional(InlineQuerySchema),
      message: v.optional(MessageSchema),
      poll: v.optional(PollSchema),
      poll_answer: v.optional(PollAnswerSchema),
      pre_checkout_query: v.optional(PreCheckoutQuerySchema),
      shipping_query: v.optional(ShippingQuerySchema),
      update_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The update's unique identifier. Update identifiers start from a certain positive number and increase sequentially. This ID becomes especially handy if you're using [Webhooks](https://core.telegram.org/bots/api/#setwebhook), since it allows you to ignore repeated updates or to restore the correct update sequence, should they get out of order. If there are no new updates for at least a week, then identifier of the next update will be chosen randomly instead of sequentially.",
        ),
      ),
    }),
    v.description(
      'This [object](https://core.telegram.org/bots/api/#available-types) represents an incoming update.  \nAt most **one** of the optional parameters can be present in any given update.',
    ),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#update' } }),
  ),
  v.metadata({ ref: 'Update' }),
)

export type Update = v.InferOutput<typeof UpdateSchema>

export const UserProfilePhotosSchema = v.pipe(
  v.pipe(
    v.object({
      photos: v.pipe(
        v.array(v.array(PhotoSizeSchema)),
        v.description('Requested profile pictures (in up to 4 sizes each)'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of profile pictures the target user has'),
      ),
    }),
    v.description("This object represent a user's profile pictures."),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#userprofilephotos' } }),
  ),
  v.metadata({ ref: 'UserProfilePhotos' }),
)

export type UserProfilePhotos = v.InferOutput<typeof UserProfilePhotosSchema>

export const WebhookInfoSchema = v.pipe(
  v.pipe(
    v.object({
      allowed_updates: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            '*Optional*. A list of update types the bot is subscribed to. Defaults to all update types',
          ),
        ),
      ),
      has_custom_certificate: v.pipe(
        v.boolean(),
        v.description('True, if a custom certificate was provided for webhook certificate checks'),
      ),
      ip_address: v.optional(
        v.pipe(v.string(), v.description('*Optional*. Currently used webhook IP address')),
      ),
      last_error_date: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. Unix time for the most recent error that happened when trying to deliver an update via webhook',
          ),
        ),
      ),
      last_error_message: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '*Optional*. Error message in human-readable format for the most recent error that happened when trying to deliver an update via webhook',
          ),
        ),
      ),
      max_connections: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '*Optional*. Maximum allowed number of simultaneous HTTPS connections to the webhook for update delivery',
          ),
        ),
      ),
      pending_update_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of updates awaiting delivery'),
      ),
      url: v.pipe(v.string(), v.description('Webhook URL, may be empty if webhook is not set up')),
    }),
    v.description('Contains information about the current status of a webhook.'),
    v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#webhookinfo' } }),
  ),
  v.metadata({ ref: 'WebhookInfo' }),
)

export type WebhookInfo = v.InferOutput<typeof WebhookInfoSchema>
