import { Type, type Static } from 'typebox'

export const PhotoSizeSchema = Type.Object(
  {
    file_id: Type.String({
      description: 'Identifier for this file, which can be used to download or reuse the file',
    }),
    file_size: Type.Optional(Type.Integer({ description: '*Optional*. File size' })),
    file_unique_id: Type.String({
      description:
        "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
    height: Type.Integer({ description: 'Photo height' }),
    width: Type.Integer({ description: 'Photo width' }),
  },
  {
    ref: 'PhotoSize',
    description:
      'This object represents one size of a photo or a [file](https://core.telegram.org/bots/api/#document) / [sticker](https://core.telegram.org/bots/api/#sticker) thumbnail.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#photosize' },
  },
)

export type PhotoSize = Static<typeof PhotoSizeSchema>

export const AnimationSchema = Type.Object(
  {
    duration: Type.Integer({
      description: 'Duration of the video in seconds as defined by sender',
    }),
    file_id: Type.String({
      description: 'Identifier for this file, which can be used to download or reuse the file',
    }),
    file_name: Type.Optional(
      Type.String({ description: '*Optional*. Original animation filename as defined by sender' }),
    ),
    file_size: Type.Optional(Type.Integer({ description: '*Optional*. File size' })),
    file_unique_id: Type.String({
      description:
        "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
    height: Type.Integer({ description: 'Video height as defined by sender' }),
    mime_type: Type.Optional(
      Type.String({ description: '*Optional*. MIME type of the file as defined by sender' }),
    ),
    thumb: Type.Optional(PhotoSizeSchema),
    width: Type.Integer({ description: 'Video width as defined by sender' }),
  },
  {
    ref: 'Animation',
    description:
      'This object represents an animation file (GIF or H.264/MPEG-4 AVC video without sound).',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#animation' },
  },
)

export type Animation = Static<typeof AnimationSchema>

export const AudioSchema = Type.Object(
  {
    duration: Type.Integer({
      description: 'Duration of the audio in seconds as defined by sender',
    }),
    file_id: Type.String({
      description: 'Identifier for this file, which can be used to download or reuse the file',
    }),
    file_name: Type.Optional(
      Type.String({ description: '*Optional*. Original filename as defined by sender' }),
    ),
    file_size: Type.Optional(Type.Integer({ description: '*Optional*. File size' })),
    file_unique_id: Type.String({
      description:
        "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
    mime_type: Type.Optional(
      Type.String({ description: '*Optional*. MIME type of the file as defined by sender' }),
    ),
    performer: Type.Optional(
      Type.String({
        description: '*Optional*. Performer of the audio as defined by sender or by audio tags',
      }),
    ),
    thumb: Type.Optional(PhotoSizeSchema),
    title: Type.Optional(
      Type.String({
        description: '*Optional*. Title of the audio as defined by sender or by audio tags',
      }),
    ),
  },
  {
    ref: 'Audio',
    description:
      'This object represents an audio file to be treated as music by the Telegram clients.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#audio' },
  },
)

export type Audio = Static<typeof AudioSchema>

export const BotCommandSchema = Type.Object(
  {
    command: Type.String({
      description:
        'Text of the command, 1-32 characters. Can contain only lowercase English letters, digits and underscores.',
    }),
    description: Type.String({ description: 'Description of the command, 3-256 characters.' }),
  },
  {
    ref: 'BotCommand',
    description: 'This object represents a bot command.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#botcommand' },
  },
)

export type BotCommand = Static<typeof BotCommandSchema>

export const CallbackGameSchema = Type.Any({
  ref: 'CallbackGame',
  description:
    'A placeholder, currently holds no information. Use [BotFather](https://t.me/botfather) to set up your game.',
  externalDocs: { url: 'https://core.telegram.org/bots/api/#callbackgame' },
})

export type CallbackGame = Static<typeof CallbackGameSchema>

export const UserSchema = Type.Object(
  {
    can_join_groups: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. True, if the bot can be invited to groups. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
      }),
    ),
    can_read_all_group_messages: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
      }),
    ),
    first_name: Type.String({ description: "User's or bot's first name" }),
    id: Type.Integer({ description: 'Unique identifier for this user or bot' }),
    is_bot: Type.Boolean({ description: 'True, if this user is a bot' }),
    language_code: Type.Optional(
      Type.String({
        description:
          "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
      }),
    ),
    last_name: Type.Optional(Type.String({ description: "*Optional*. User's or bot's last name" })),
    supports_inline_queries: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
      }),
    ),
    username: Type.Optional(Type.String({ description: "*Optional*. User's or bot's username" })),
  },
  {
    ref: 'User',
    description: 'This object represents a Telegram user or bot.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
  },
)

export type User = Static<typeof UserSchema>

export const MessageEntitySchema = Type.Object(
  {
    language: Type.Optional(
      Type.String({
        description: '*Optional*. For “pre” only, the programming language of the entity text',
      }),
    ),
    length: Type.Integer({ description: 'Length of the entity in UTF-16 code units' }),
    offset: Type.Integer({ description: 'Offset in UTF-16 code units to the start of the entity' }),
    type: Type.Union(
      [
        Type.Literal('mention'),
        Type.Literal('hashtag'),
        Type.Literal('cashtag'),
        Type.Literal('bot_command'),
        Type.Literal('url'),
        Type.Literal('email'),
        Type.Literal('phone_number'),
        Type.Literal('bold'),
        Type.Literal('italic'),
        Type.Literal('underline'),
        Type.Literal('strikethrough'),
        Type.Literal('code'),
        Type.Literal('pre'),
        Type.Literal('text_link'),
        Type.Literal('text_mention'),
      ],
      {
        description:
          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
      },
    ),
    url: Type.Optional(
      Type.String({
        description:
          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
      }),
    ),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'MessageEntity',
    description:
      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#messageentity' },
  },
)

export type MessageEntity = Static<typeof MessageEntitySchema>

export const LocationSchema = Type.Object(
  {
    heading: Type.Optional(
      Type.Integer({
        description:
          '*Optional*. The direction in which user is moving, in degrees; 1-360. For active live locations only.',
      }),
    ),
    horizontal_accuracy: Type.Optional(
      Type.Number({
        description:
          '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
      }),
    ),
    latitude: Type.Number({ description: 'Latitude as defined by sender' }),
    live_period: Type.Optional(
      Type.Integer({
        description:
          '*Optional*. Time relative to the message sending date, during which the location can be updated, in seconds. For active live locations only.',
      }),
    ),
    longitude: Type.Number({ description: 'Longitude as defined by sender' }),
    proximity_alert_radius: Type.Optional(
      Type.Integer({
        description:
          '*Optional*. Maximum distance for proximity alerts about approaching another chat member, in meters. For sent live locations only.',
      }),
    ),
  },
  {
    ref: 'Location',
    description: 'This object represents a point on the map.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#location' },
  },
)

export type Location = Static<typeof LocationSchema>

export const ChatLocationSchema = Type.Object(
  {
    address: Type.String({
      description: 'Location address; 1-64 characters, as defined by the chat owner',
    }),
    location: LocationSchema,
  },
  {
    ref: 'ChatLocation',
    description: 'Represents a location to which a chat is connected.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#chatlocation' },
  },
)

export type ChatLocation = Static<typeof ChatLocationSchema>

export const ChatPermissionsSchema = Type.Object(
  {
    can_add_web_page_previews: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. True, if the user is allowed to add web page previews to their messages, implies can\\_send\\_media\\_messages',
      }),
    ),
    can_change_info: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. True, if the user is allowed to change the chat title, photo and other settings. Ignored in public supergroups',
      }),
    ),
    can_invite_users: Type.Optional(
      Type.Boolean({
        description: '*Optional*. True, if the user is allowed to invite new users to the chat',
      }),
    ),
    can_pin_messages: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. True, if the user is allowed to pin messages. Ignored in public supergroups',
      }),
    ),
    can_send_media_messages: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. True, if the user is allowed to send audios, documents, photos, videos, video notes and voice notes, implies can\\_send\\_messages',
      }),
    ),
    can_send_messages: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. True, if the user is allowed to send text messages, contacts, locations and venues',
      }),
    ),
    can_send_other_messages: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. True, if the user is allowed to send animations, games, stickers and use inline bots, implies can\\_send\\_media\\_messages',
      }),
    ),
    can_send_polls: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. True, if the user is allowed to send polls, implies can\\_send\\_messages',
      }),
    ),
  },
  {
    ref: 'ChatPermissions',
    description: 'Describes actions that a non-administrator user is allowed to take in a chat.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#chatpermissions' },
  },
)

export type ChatPermissions = Static<typeof ChatPermissionsSchema>

export const ChatPhotoSchema = Type.Object(
  {
    big_file_id: Type.String({
      description:
        'File identifier of big (640x640) chat photo. This file\\_id can be used only for photo download and only for as long as the photo is not changed.',
    }),
    big_file_unique_id: Type.String({
      description:
        "Unique file identifier of big (640x640) chat photo, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
    small_file_id: Type.String({
      description:
        'File identifier of small (160x160) chat photo. This file\\_id can be used only for photo download and only for as long as the photo is not changed.',
    }),
    small_file_unique_id: Type.String({
      description:
        "Unique file identifier of small (160x160) chat photo, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
  },
  {
    ref: 'ChatPhoto',
    description: 'This object represents a chat photo.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#chatphoto' },
  },
)

export type ChatPhoto = Static<typeof ChatPhotoSchema>

export const ContactSchema = Type.Object(
  {
    first_name: Type.String({ description: "Contact's first name" }),
    last_name: Type.Optional(Type.String({ description: "*Optional*. Contact's last name" })),
    phone_number: Type.String({ description: "Contact's phone number" }),
    user_id: Type.Optional(
      Type.Integer({ description: "*Optional*. Contact's user identifier in Telegram" }),
    ),
    vcard: Type.Optional(
      Type.String({
        description:
          '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard)',
      }),
    ),
  },
  {
    ref: 'Contact',
    description: 'This object represents a phone contact.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#contact' },
  },
)

export type Contact = Static<typeof ContactSchema>

export const DiceSchema = Type.Object(
  {
    emoji: Type.String({ description: 'Emoji on which the dice throw animation is based' }),
    value: Type.Integer({
      description:
        'Value of the dice, 1-6 for “<img alt="🎲" src="//telegram.org/img/emoji/40/F09F8EB2.png" height="20" width="20" />” and “<img alt="🎯" src="//telegram.org/img/emoji/40/F09F8EAF.png" height="20" width="20" />” base emoji, 1-5 for “<img alt="🏀" src="//telegram.org/img/emoji/40/F09F8F80.png" height="20" width="20" />” and “<img alt="⚽" src="//telegram.org/img/emoji/40/E29ABD.png" height="20" width="20" />” base emoji, 1-64 for “<img alt="🎰" src="//telegram.org/img/emoji/40/F09F8EB0.png" height="20" width="20" />” base emoji',
    }),
  },
  {
    ref: 'Dice',
    description: 'This object represents an animated emoji that displays a random value.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#dice' },
  },
)

export type Dice = Static<typeof DiceSchema>

export const DocumentSchema = Type.Object(
  {
    file_id: Type.String({
      description: 'Identifier for this file, which can be used to download or reuse the file',
    }),
    file_name: Type.Optional(
      Type.String({ description: '*Optional*. Original filename as defined by sender' }),
    ),
    file_size: Type.Optional(Type.Integer({ description: '*Optional*. File size' })),
    file_unique_id: Type.String({
      description:
        "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
    mime_type: Type.Optional(
      Type.String({ description: '*Optional*. MIME type of the file as defined by sender' }),
    ),
    thumb: Type.Optional(PhotoSizeSchema),
  },
  {
    ref: 'Document',
    description:
      'This object represents a general file (as opposed to [photos](https://core.telegram.org/bots/api/#photosize), [voice messages](https://core.telegram.org/bots/api/#voice) and [audio files](https://core.telegram.org/bots/api/#audio)).',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#document' },
  },
)

export type Document = Static<typeof DocumentSchema>

export const GameSchema = Type.Object(
  {
    animation: Type.Optional(AnimationSchema),
    description: Type.String({ description: 'Description of the game' }),
    photo: Type.Array(PhotoSizeSchema, {
      description: 'Photo that will be displayed in the game message in chats.',
    }),
    text: Type.Optional(
      Type.String({
        description:
          '*Optional*. Brief description of the game or high scores included in the game message. Can be automatically edited to include current high scores for the game when the bot calls [setGameScore](https://core.telegram.org/bots/api/#setgamescore), or manually edited using [editMessageText](https://core.telegram.org/bots/api/#editmessagetext). 0-4096 characters.',
      }),
    ),
    text_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. Special entities that appear in *text*, such as usernames, URLs, bot commands, etc.',
      }),
    ),
    title: Type.String({ description: 'Title of the game' }),
  },
  {
    ref: 'Game',
    description:
      'This object represents a game. Use BotFather to create and edit games, their short names will act as unique identifiers.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#game' },
  },
)

export type Game = Static<typeof GameSchema>

export const InvoiceSchema = Type.Object(
  {
    currency: Type.String({
      description: 'Three-letter ISO 4217 [currency](/bots/payments#supported-currencies) code',
    }),
    description: Type.String({ description: 'Product description' }),
    start_parameter: Type.String({
      description: 'Unique bot deep-linking parameter that can be used to generate this invoice',
    }),
    title: Type.String({ description: 'Product name' }),
    total_amount: Type.Integer({
      description:
        'Total price in the *smallest units* of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
    }),
  },
  {
    ref: 'Invoice',
    description: 'This object contains basic information about an invoice.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#invoice' },
  },
)

export type Invoice = Static<typeof InvoiceSchema>

export const EncryptedCredentialsSchema = Type.Object(
  {
    data: Type.String({
      description:
        "Base64-encoded encrypted JSON-serialized data with unique user's payload, data hashes and secrets required for [EncryptedPassportElement](https://core.telegram.org/bots/api/#encryptedpassportelement) decryption and authentication",
    }),
    hash: Type.String({ description: 'Base64-encoded data hash for data authentication' }),
    secret: Type.String({
      description:
        "Base64-encoded secret, encrypted with the bot's public RSA key, required for data decryption",
    }),
  },
  {
    ref: 'EncryptedCredentials',
    description:
      'Contains data required for decrypting and authenticating [EncryptedPassportElement](https://core.telegram.org/bots/api/#encryptedpassportelement). See the [Telegram Passport Documentation](https://core.telegram.org/passport#receiving-information) for a complete description of the data decryption and authentication processes.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#encryptedcredentials' },
  },
)

export type EncryptedCredentials = Static<typeof EncryptedCredentialsSchema>

export const PassportFileSchema = Type.Object(
  {
    file_date: Type.Integer({ description: 'Unix time when the file was uploaded' }),
    file_id: Type.String({
      description: 'Identifier for this file, which can be used to download or reuse the file',
    }),
    file_size: Type.Integer({ description: 'File size' }),
    file_unique_id: Type.String({
      description:
        "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
  },
  {
    ref: 'PassportFile',
    description:
      "This object represents a file uploaded to Telegram Passport. Currently all Telegram Passport files are in JPEG format when decrypted and don't exceed 10MB.",
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportfile' },
  },
)

export type PassportFile = Static<typeof PassportFileSchema>

export const EncryptedPassportElementSchema = Type.Object(
  {
    data: Type.Optional(
      Type.String({
        description:
          '*Optional*. Base64-encoded encrypted Telegram Passport element data provided by the user, available for “personal\\_details”, “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport” and “address” types. Can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api/#encryptedcredentials).',
      }),
    ),
    email: Type.Optional(
      Type.String({
        description: "*Optional*. User's verified email address, available only for “email” type",
      }),
    ),
    files: Type.Optional(
      Type.Array(PassportFileSchema, {
        description:
          '*Optional*. Array of encrypted files with documents provided by the user, available for “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration” and “temporary\\_registration” types. Files can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api/#encryptedcredentials).',
      }),
    ),
    front_side: Type.Optional(PassportFileSchema),
    hash: Type.String({
      description:
        'Base64-encoded element hash for using in [PassportElementErrorUnspecified](https://core.telegram.org/bots/api/#passportelementerrorunspecified)',
    }),
    phone_number: Type.Optional(
      Type.String({
        description:
          "*Optional*. User's verified phone number, available only for “phone\\_number” type",
      }),
    ),
    reverse_side: Type.Optional(PassportFileSchema),
    selfie: Type.Optional(PassportFileSchema),
    translation: Type.Optional(
      Type.Array(PassportFileSchema, {
        description:
          '*Optional*. Array of encrypted files with translated versions of documents provided by the user. Available if requested for “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration” and “temporary\\_registration” types. Files can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api/#encryptedcredentials).',
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('personal_details'),
        Type.Literal('passport'),
        Type.Literal('driver_license'),
        Type.Literal('identity_card'),
        Type.Literal('internal_passport'),
        Type.Literal('address'),
        Type.Literal('utility_bill'),
        Type.Literal('bank_statement'),
        Type.Literal('rental_agreement'),
        Type.Literal('passport_registration'),
        Type.Literal('temporary_registration'),
        Type.Literal('phone_number'),
        Type.Literal('email'),
      ],
      {
        description:
          'Element type. One of “personal\\_details”, “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “address”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”, “phone\\_number”, “email”.',
      },
    ),
  },
  {
    ref: 'EncryptedPassportElement',
    description:
      'Contains information about documents or other Telegram Passport elements shared with the bot by the user.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#encryptedpassportelement' },
  },
)

export type EncryptedPassportElement = Static<typeof EncryptedPassportElementSchema>

export const PassportDataSchema = Type.Object(
  {
    credentials: EncryptedCredentialsSchema,
    data: Type.Array(EncryptedPassportElementSchema, {
      description:
        'Array with information about documents and other Telegram Passport elements that was shared with the bot',
    }),
  },
  {
    ref: 'PassportData',
    description:
      'Contains information about Telegram Passport data shared with the bot by the user.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportdata' },
  },
)

export type PassportData = Static<typeof PassportDataSchema>

export const PollOptionSchema = Type.Object(
  {
    text: Type.String({ description: 'Option text, 1-100 characters' }),
    voter_count: Type.Integer({ description: 'Number of users that voted for this option' }),
  },
  {
    ref: 'PollOption',
    description: 'This object contains information about one answer option in a poll.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#polloption' },
  },
)

export type PollOption = Static<typeof PollOptionSchema>

export const PollSchema = Type.Object(
  {
    allows_multiple_answers: Type.Boolean({
      description: 'True, if the poll allows multiple answers',
    }),
    close_date: Type.Optional(
      Type.Integer({
        description:
          '*Optional*. Point in time (Unix timestamp) when the poll will be automatically closed',
      }),
    ),
    correct_option_id: Type.Optional(
      Type.Integer({
        description:
          '*Optional*. 0-based identifier of the correct answer option. Available only for polls in the quiz mode, which are closed, or was sent (not forwarded) by the bot or to the private chat with the bot.',
      }),
    ),
    explanation: Type.Optional(
      Type.String({
        description:
          '*Optional*. Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters',
      }),
    ),
    explanation_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. Special entities like usernames, URLs, bot commands, etc. that appear in the *explanation*',
      }),
    ),
    id: Type.String({ description: 'Unique poll identifier' }),
    is_anonymous: Type.Boolean({ description: 'True, if the poll is anonymous' }),
    is_closed: Type.Boolean({ description: 'True, if the poll is closed' }),
    open_period: Type.Optional(
      Type.Integer({
        description: '*Optional*. Amount of time in seconds the poll will be active after creation',
      }),
    ),
    options: Type.Array(PollOptionSchema, { description: 'List of poll options' }),
    question: Type.String({ description: 'Poll question, 1-255 characters' }),
    total_voter_count: Type.Integer({
      description: 'Total number of users that voted in the poll',
    }),
    type: Type.String({ description: 'Poll type, currently can be “regular” or “quiz”' }),
  },
  {
    ref: 'Poll',
    description: 'This object contains information about a poll.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#poll' },
  },
)

export type Poll = Static<typeof PollSchema>

export const ProximityAlertTriggeredSchema = Type.Object(
  {
    distance: Type.Integer({ description: 'The distance between the users' }),
    traveler: UserSchema,
    watcher: UserSchema,
  },
  {
    ref: 'ProximityAlertTriggered',
    description:
      'This object represents the content of a service message, sent whenever a user in the chat triggers a proximity alert set by another user.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#proximityalerttriggered' },
  },
)

export type ProximityAlertTriggered = Static<typeof ProximityAlertTriggeredSchema>

export const LoginUrlSchema = Type.Object(
  {
    bot_username: Type.Optional(
      Type.String({
        description:
          "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
      }),
    ),
    forward_text: Type.Optional(
      Type.String({ description: '*Optional*. New text of the button in forwarded messages.' }),
    ),
    request_write_access: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
      }),
    ),
    url: Type.String({
      description:
        'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
    }),
  },
  {
    ref: 'LoginUrl',
    description:
      'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#loginurl' },
  },
)

export type LoginUrl = Static<typeof LoginUrlSchema>

export const InlineKeyboardButtonSchema = Type.Object(
  {
    callback_data: Type.Optional(
      Type.String({
        description:
          '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
      }),
    ),
    callback_game: Type.Optional(CallbackGameSchema),
    login_url: Type.Optional(LoginUrlSchema),
    pay: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
      }),
    ),
    switch_inline_query: Type.Optional(
      Type.String({
        description:
          "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
      }),
    ),
    switch_inline_query_current_chat: Type.Optional(
      Type.String({
        description:
          "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
      }),
    ),
    text: Type.String({ description: 'Label text on the button' }),
    url: Type.Optional(
      Type.String({
        description: '*Optional*. HTTP or tg:// url to be opened when button is pressed',
      }),
    ),
  },
  {
    ref: 'InlineKeyboardButton',
    description:
      'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton' },
  },
)

export type InlineKeyboardButton = Static<typeof InlineKeyboardButtonSchema>

export const InlineKeyboardMarkupSchema = Type.Object(
  {
    inline_keyboard: Type.Array(Type.Array(InlineKeyboardButtonSchema), {
      description:
        'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
    }),
  },
  {
    ref: 'InlineKeyboardMarkup',
    description:
      'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup' },
  },
)

export type InlineKeyboardMarkup = Static<typeof InlineKeyboardMarkupSchema>

export const MaskPositionSchema = Type.Object(
  {
    point: Type.Union(
      [Type.Literal('forehead'), Type.Literal('eyes'), Type.Literal('mouth'), Type.Literal('chin')],
      {
        description:
          'The part of the face relative to which the mask should be placed. One of “forehead”, “eyes”, “mouth”, or “chin”.',
      },
    ),
    scale: Type.Number({
      description: 'Mask scaling coefficient. For example, 2.0 means double size.',
    }),
    x_shift: Type.Number({
      description:
        'Shift by X-axis measured in widths of the mask scaled to the face size, from left to right. For example, choosing -1.0 will place mask just to the left of the default mask position.',
    }),
    y_shift: Type.Number({
      description:
        'Shift by Y-axis measured in heights of the mask scaled to the face size, from top to bottom. For example, 1.0 will place the mask just below the default mask position.',
    }),
  },
  {
    ref: 'MaskPosition',
    description:
      'This object describes the position on faces where a mask should be placed by default.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#maskposition' },
  },
)

export type MaskPosition = Static<typeof MaskPositionSchema>

export const StickerSchema = Type.Object(
  {
    emoji: Type.Optional(
      Type.String({ description: '*Optional*. Emoji associated with the sticker' }),
    ),
    file_id: Type.String({
      description: 'Identifier for this file, which can be used to download or reuse the file',
    }),
    file_size: Type.Optional(Type.Integer({ description: '*Optional*. File size' })),
    file_unique_id: Type.String({
      description:
        "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
    height: Type.Integer({ description: 'Sticker height' }),
    is_animated: Type.Boolean({
      description:
        '*True*, if the sticker is [animated](https://telegram.org/blog/animated-stickers)',
    }),
    mask_position: Type.Optional(MaskPositionSchema),
    set_name: Type.Optional(
      Type.String({
        description: '*Optional*. Name of the sticker set to which the sticker belongs',
      }),
    ),
    thumb: Type.Optional(PhotoSizeSchema),
    width: Type.Integer({ description: 'Sticker width' }),
  },
  {
    ref: 'Sticker',
    description: 'This object represents a sticker.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#sticker' },
  },
)

export type Sticker = Static<typeof StickerSchema>

export const ShippingAddressSchema = Type.Object(
  {
    city: Type.String({ description: 'City' }),
    country_code: Type.String({ description: 'ISO 3166-1 alpha-2 country code' }),
    post_code: Type.String({ description: 'Address post code' }),
    state: Type.String({ description: 'State, if applicable' }),
    street_line1: Type.String({ description: 'First line for the address' }),
    street_line2: Type.String({ description: 'Second line for the address' }),
  },
  {
    ref: 'ShippingAddress',
    description: 'This object represents a shipping address.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#shippingaddress' },
  },
)

export type ShippingAddress = Static<typeof ShippingAddressSchema>

export const OrderInfoSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: '*Optional*. User email' })),
    name: Type.Optional(Type.String({ description: '*Optional*. User name' })),
    phone_number: Type.Optional(Type.String({ description: "*Optional*. User's phone number" })),
    shipping_address: Type.Optional(ShippingAddressSchema),
  },
  {
    ref: 'OrderInfo',
    description: 'This object represents information about an order.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#orderinfo' },
  },
)

export type OrderInfo = Static<typeof OrderInfoSchema>

export const SuccessfulPaymentSchema = Type.Object(
  {
    currency: Type.String({
      description: 'Three-letter ISO 4217 [currency](/bots/payments#supported-currencies) code',
    }),
    invoice_payload: Type.String({ description: 'Bot specified invoice payload' }),
    order_info: Type.Optional(OrderInfoSchema),
    provider_payment_charge_id: Type.String({ description: 'Provider payment identifier' }),
    shipping_option_id: Type.Optional(
      Type.String({
        description: '*Optional*. Identifier of the shipping option chosen by the user',
      }),
    ),
    telegram_payment_charge_id: Type.String({ description: 'Telegram payment identifier' }),
    total_amount: Type.Integer({
      description:
        'Total price in the *smallest units* of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
    }),
  },
  {
    ref: 'SuccessfulPayment',
    description: 'This object contains basic information about a successful payment.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#successfulpayment' },
  },
)

export type SuccessfulPayment = Static<typeof SuccessfulPaymentSchema>

export const VenueSchema = Type.Object(
  {
    address: Type.String({ description: 'Address of the venue' }),
    foursquare_id: Type.Optional(
      Type.String({ description: '*Optional*. Foursquare identifier of the venue' }),
    ),
    foursquare_type: Type.Optional(
      Type.String({
        description:
          '*Optional*. Foursquare type of the venue. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
      }),
    ),
    google_place_id: Type.Optional(
      Type.String({ description: '*Optional*. Google Places identifier of the venue' }),
    ),
    google_place_type: Type.Optional(
      Type.String({
        description:
          '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
      }),
    ),
    location: LocationSchema,
    title: Type.String({ description: 'Name of the venue' }),
  },
  {
    ref: 'Venue',
    description: 'This object represents a venue.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#venue' },
  },
)

export type Venue = Static<typeof VenueSchema>

export const VideoSchema = Type.Object(
  {
    duration: Type.Integer({
      description: 'Duration of the video in seconds as defined by sender',
    }),
    file_id: Type.String({
      description: 'Identifier for this file, which can be used to download or reuse the file',
    }),
    file_name: Type.Optional(
      Type.String({ description: '*Optional*. Original filename as defined by sender' }),
    ),
    file_size: Type.Optional(Type.Integer({ description: '*Optional*. File size' })),
    file_unique_id: Type.String({
      description:
        "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
    height: Type.Integer({ description: 'Video height as defined by sender' }),
    mime_type: Type.Optional(
      Type.String({ description: '*Optional*. Mime type of a file as defined by sender' }),
    ),
    thumb: Type.Optional(PhotoSizeSchema),
    width: Type.Integer({ description: 'Video width as defined by sender' }),
  },
  {
    ref: 'Video',
    description: 'This object represents a video file.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#video' },
  },
)

export type Video = Static<typeof VideoSchema>

export const VideoNoteSchema = Type.Object(
  {
    duration: Type.Integer({
      description: 'Duration of the video in seconds as defined by sender',
    }),
    file_id: Type.String({
      description: 'Identifier for this file, which can be used to download or reuse the file',
    }),
    file_size: Type.Optional(Type.Integer({ description: '*Optional*. File size' })),
    file_unique_id: Type.String({
      description:
        "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
    length: Type.Integer({
      description: 'Video width and height (diameter of the video message) as defined by sender',
    }),
    thumb: Type.Optional(PhotoSizeSchema),
  },
  {
    ref: 'VideoNote',
    description:
      'This object represents a [video message](https://telegram.org/blog/video-messages-and-telescope) (available in Telegram apps as of [v.4.0](https://telegram.org/blog/video-messages-and-telescope)).',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#videonote' },
  },
)

export type VideoNote = Static<typeof VideoNoteSchema>

export const VoiceSchema = Type.Object(
  {
    duration: Type.Integer({
      description: 'Duration of the audio in seconds as defined by sender',
    }),
    file_id: Type.String({
      description: 'Identifier for this file, which can be used to download or reuse the file',
    }),
    file_size: Type.Optional(Type.Integer({ description: '*Optional*. File size' })),
    file_unique_id: Type.String({
      description:
        "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
    mime_type: Type.Optional(
      Type.String({ description: '*Optional*. MIME type of the file as defined by sender' }),
    ),
  },
  {
    ref: 'Voice',
    description: 'This object represents a voice note.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#voice' },
  },
)

export type Voice = Static<typeof VoiceSchema>

export const MessageSchema = Type.Cyclic(
  {
    ChatSchema: Type.Object(
      {
        bio: Type.Optional(
          Type.String({
            description:
              '*Optional*. Bio of the other party in a private chat. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          }),
        ),
        can_set_sticker_set: Type.Optional(
          Type.Boolean({
            description:
              '*Optional*. True, if the bot can change the group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          }),
        ),
        description: Type.Optional(
          Type.String({
            description:
              '*Optional*. Description, for groups, supergroups and channel chats. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          }),
        ),
        first_name: Type.Optional(
          Type.String({
            description: '*Optional*. First name of the other party in a private chat',
          }),
        ),
        id: Type.Integer({
          description:
            'Unique identifier for this chat. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
        }),
        invite_link: Type.Optional(
          Type.String({
            description:
              '*Optional*. Chat invite link, for groups, supergroups and channel chats. Each administrator in a chat generates their own invite links, so the bot must first generate the link using [exportChatInviteLink](https://core.telegram.org/bots/api/#exportchatinvitelink). Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          }),
        ),
        last_name: Type.Optional(
          Type.String({
            description: '*Optional*. Last name of the other party in a private chat',
          }),
        ),
        linked_chat_id: Type.Optional(
          Type.Integer({
            description:
              '*Optional*. Unique identifier for the linked chat, i.e. the discussion group identifier for a channel and vice versa; for supergroups and channel chats. This identifier may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          }),
        ),
        location: Type.Optional(ChatLocationSchema),
        permissions: Type.Optional(ChatPermissionsSchema),
        photo: Type.Optional(ChatPhotoSchema),
        pinned_message: Type.Optional(Type.Ref('MessageSchema')),
        slow_mode_delay: Type.Optional(
          Type.Integer({
            description:
              '*Optional*. For supergroups, the minimum allowed delay between consecutive messages sent by each unpriviledged user. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          }),
        ),
        sticker_set_name: Type.Optional(
          Type.String({
            description:
              '*Optional*. For supergroups, name of group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          }),
        ),
        title: Type.Optional(
          Type.String({
            description: '*Optional*. Title, for supergroups, channels and group chats',
          }),
        ),
        type: Type.Union(
          [
            Type.Literal('private'),
            Type.Literal('group'),
            Type.Literal('supergroup'),
            Type.Literal('channel'),
          ],
          {
            description:
              'Type of chat, can be either “private”, “group”, “supergroup” or “channel”',
          },
        ),
        username: Type.Optional(
          Type.String({
            description:
              '*Optional*. Username, for private chats, supergroups and channels if available',
          }),
        ),
      },
      {
        description: 'This object represents a chat.',
        externalDocs: { url: 'https://core.telegram.org/bots/api/#chat' },
      },
    ),
    MessageSchema: Type.Object(
      {
        animation: Type.Optional(AnimationSchema),
        audio: Type.Optional(AudioSchema),
        author_signature: Type.Optional(
          Type.String({
            description:
              '*Optional*. Signature of the post author for messages in channels, or the custom title of an anonymous group administrator',
          }),
        ),
        caption: Type.Optional(
          Type.String({
            description:
              '*Optional*. Caption for the animation, audio, document, photo, video or voice, 0-1024 characters',
          }),
        ),
        caption_entities: Type.Optional(
          Type.Array(MessageEntitySchema, {
            description:
              '*Optional*. For messages with a caption, special entities like usernames, URLs, bot commands, etc. that appear in the caption',
          }),
        ),
        channel_chat_created: Type.Optional(
          Type.Boolean({
            description:
              "*Optional*. Service message: the channel has been created. This field can't be received in a message coming through updates, because bot can't be a member of a channel when it is created. It can only be found in reply\\_to\\_message if someone replies to a very first message in a channel.",
          }),
        ),
        chat: Type.Ref('ChatSchema'),
        connected_website: Type.Optional(
          Type.String({
            description:
              '*Optional*. The domain name of the website on which the user has logged in. [More about Telegram Login »](/widgets/login)',
          }),
        ),
        contact: Type.Optional(ContactSchema),
        date: Type.Integer({ description: 'Date the message was sent in Unix time' }),
        delete_chat_photo: Type.Optional(
          Type.Boolean({ description: '*Optional*. Service message: the chat photo was deleted' }),
        ),
        dice: Type.Optional(DiceSchema),
        document: Type.Optional(DocumentSchema),
        edit_date: Type.Optional(
          Type.Integer({
            description: '*Optional*. Date the message was last edited in Unix time',
          }),
        ),
        entities: Type.Optional(
          Type.Array(MessageEntitySchema, {
            description:
              '*Optional*. For text messages, special entities like usernames, URLs, bot commands, etc. that appear in the text',
          }),
        ),
        forward_date: Type.Optional(
          Type.Integer({
            description:
              '*Optional*. For forwarded messages, date the original message was sent in Unix time',
          }),
        ),
        forward_from: Type.Optional(UserSchema),
        forward_from_chat: Type.Optional(Type.Ref('ChatSchema')),
        forward_from_message_id: Type.Optional(
          Type.Integer({
            description:
              '*Optional*. For messages forwarded from channels, identifier of the original message in the channel',
          }),
        ),
        forward_sender_name: Type.Optional(
          Type.String({
            description:
              "*Optional*. Sender's name for messages forwarded from users who disallow adding a link to their account in forwarded messages",
          }),
        ),
        forward_signature: Type.Optional(
          Type.String({
            description:
              '*Optional*. For messages forwarded from channels, signature of the post author if present',
          }),
        ),
        from: Type.Optional(UserSchema),
        game: Type.Optional(GameSchema),
        group_chat_created: Type.Optional(
          Type.Boolean({ description: '*Optional*. Service message: the group has been created' }),
        ),
        invoice: Type.Optional(InvoiceSchema),
        left_chat_member: Type.Optional(UserSchema),
        location: Type.Optional(LocationSchema),
        media_group_id: Type.Optional(
          Type.String({
            description:
              '*Optional*. The unique identifier of a media message group this message belongs to',
          }),
        ),
        message_id: Type.Integer({ description: 'Unique message identifier inside this chat' }),
        migrate_from_chat_id: Type.Optional(
          Type.Integer({
            description:
              '*Optional*. The supergroup has been migrated from a group with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
          }),
        ),
        migrate_to_chat_id: Type.Optional(
          Type.Integer({
            description:
              '*Optional*. The group has been migrated to a supergroup with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
          }),
        ),
        new_chat_members: Type.Optional(
          Type.Array(UserSchema, {
            description:
              '*Optional*. New members that were added to the group or supergroup and information about them (the bot itself may be one of these members)',
          }),
        ),
        new_chat_photo: Type.Optional(
          Type.Array(PhotoSizeSchema, {
            description: '*Optional*. A chat photo was change to this value',
          }),
        ),
        new_chat_title: Type.Optional(
          Type.String({ description: '*Optional*. A chat title was changed to this value' }),
        ),
        passport_data: Type.Optional(PassportDataSchema),
        photo: Type.Optional(
          Type.Array(PhotoSizeSchema, {
            description: '*Optional*. Message is a photo, available sizes of the photo',
          }),
        ),
        pinned_message: Type.Optional(Type.Ref('MessageSchema')),
        poll: Type.Optional(PollSchema),
        proximity_alert_triggered: Type.Optional(ProximityAlertTriggeredSchema),
        reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
        reply_to_message: Type.Optional(Type.Ref('MessageSchema')),
        sender_chat: Type.Optional(Type.Ref('ChatSchema')),
        sticker: Type.Optional(StickerSchema),
        successful_payment: Type.Optional(SuccessfulPaymentSchema),
        supergroup_chat_created: Type.Optional(
          Type.Boolean({
            description:
              "*Optional*. Service message: the supergroup has been created. This field can't be received in a message coming through updates, because bot can't be a member of a supergroup when it is created. It can only be found in reply\\_to\\_message if someone replies to a very first message in a directly created supergroup.",
          }),
        ),
        text: Type.Optional(
          Type.String({
            description:
              '*Optional*. For text messages, the actual UTF-8 text of the message, 0-4096 characters',
          }),
        ),
        venue: Type.Optional(VenueSchema),
        via_bot: Type.Optional(UserSchema),
        video: Type.Optional(VideoSchema),
        video_note: Type.Optional(VideoNoteSchema),
        voice: Type.Optional(VoiceSchema),
      },
      {
        description: 'This object represents a message.',
        externalDocs: { url: 'https://core.telegram.org/bots/api/#message' },
      },
    ),
  },
  'MessageSchema',
  { ref: 'Message' },
)

export type Message = Static<typeof MessageSchema>

export const ChatSchema = Type.Cyclic(
  {
    MessageSchema: Type.Object(
      {
        animation: Type.Optional(AnimationSchema),
        audio: Type.Optional(AudioSchema),
        author_signature: Type.Optional(
          Type.String({
            description:
              '*Optional*. Signature of the post author for messages in channels, or the custom title of an anonymous group administrator',
          }),
        ),
        caption: Type.Optional(
          Type.String({
            description:
              '*Optional*. Caption for the animation, audio, document, photo, video or voice, 0-1024 characters',
          }),
        ),
        caption_entities: Type.Optional(
          Type.Array(MessageEntitySchema, {
            description:
              '*Optional*. For messages with a caption, special entities like usernames, URLs, bot commands, etc. that appear in the caption',
          }),
        ),
        channel_chat_created: Type.Optional(
          Type.Boolean({
            description:
              "*Optional*. Service message: the channel has been created. This field can't be received in a message coming through updates, because bot can't be a member of a channel when it is created. It can only be found in reply\\_to\\_message if someone replies to a very first message in a channel.",
          }),
        ),
        chat: Type.Ref('ChatSchema'),
        connected_website: Type.Optional(
          Type.String({
            description:
              '*Optional*. The domain name of the website on which the user has logged in. [More about Telegram Login »](/widgets/login)',
          }),
        ),
        contact: Type.Optional(ContactSchema),
        date: Type.Integer({ description: 'Date the message was sent in Unix time' }),
        delete_chat_photo: Type.Optional(
          Type.Boolean({ description: '*Optional*. Service message: the chat photo was deleted' }),
        ),
        dice: Type.Optional(DiceSchema),
        document: Type.Optional(DocumentSchema),
        edit_date: Type.Optional(
          Type.Integer({
            description: '*Optional*. Date the message was last edited in Unix time',
          }),
        ),
        entities: Type.Optional(
          Type.Array(MessageEntitySchema, {
            description:
              '*Optional*. For text messages, special entities like usernames, URLs, bot commands, etc. that appear in the text',
          }),
        ),
        forward_date: Type.Optional(
          Type.Integer({
            description:
              '*Optional*. For forwarded messages, date the original message was sent in Unix time',
          }),
        ),
        forward_from: Type.Optional(UserSchema),
        forward_from_chat: Type.Optional(Type.Ref('ChatSchema')),
        forward_from_message_id: Type.Optional(
          Type.Integer({
            description:
              '*Optional*. For messages forwarded from channels, identifier of the original message in the channel',
          }),
        ),
        forward_sender_name: Type.Optional(
          Type.String({
            description:
              "*Optional*. Sender's name for messages forwarded from users who disallow adding a link to their account in forwarded messages",
          }),
        ),
        forward_signature: Type.Optional(
          Type.String({
            description:
              '*Optional*. For messages forwarded from channels, signature of the post author if present',
          }),
        ),
        from: Type.Optional(UserSchema),
        game: Type.Optional(GameSchema),
        group_chat_created: Type.Optional(
          Type.Boolean({ description: '*Optional*. Service message: the group has been created' }),
        ),
        invoice: Type.Optional(InvoiceSchema),
        left_chat_member: Type.Optional(UserSchema),
        location: Type.Optional(LocationSchema),
        media_group_id: Type.Optional(
          Type.String({
            description:
              '*Optional*. The unique identifier of a media message group this message belongs to',
          }),
        ),
        message_id: Type.Integer({ description: 'Unique message identifier inside this chat' }),
        migrate_from_chat_id: Type.Optional(
          Type.Integer({
            description:
              '*Optional*. The supergroup has been migrated from a group with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
          }),
        ),
        migrate_to_chat_id: Type.Optional(
          Type.Integer({
            description:
              '*Optional*. The group has been migrated to a supergroup with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
          }),
        ),
        new_chat_members: Type.Optional(
          Type.Array(UserSchema, {
            description:
              '*Optional*. New members that were added to the group or supergroup and information about them (the bot itself may be one of these members)',
          }),
        ),
        new_chat_photo: Type.Optional(
          Type.Array(PhotoSizeSchema, {
            description: '*Optional*. A chat photo was change to this value',
          }),
        ),
        new_chat_title: Type.Optional(
          Type.String({ description: '*Optional*. A chat title was changed to this value' }),
        ),
        passport_data: Type.Optional(PassportDataSchema),
        photo: Type.Optional(
          Type.Array(PhotoSizeSchema, {
            description: '*Optional*. Message is a photo, available sizes of the photo',
          }),
        ),
        pinned_message: Type.Optional(Type.Ref('MessageSchema')),
        poll: Type.Optional(PollSchema),
        proximity_alert_triggered: Type.Optional(ProximityAlertTriggeredSchema),
        reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
        reply_to_message: Type.Optional(Type.Ref('MessageSchema')),
        sender_chat: Type.Optional(Type.Ref('ChatSchema')),
        sticker: Type.Optional(StickerSchema),
        successful_payment: Type.Optional(SuccessfulPaymentSchema),
        supergroup_chat_created: Type.Optional(
          Type.Boolean({
            description:
              "*Optional*. Service message: the supergroup has been created. This field can't be received in a message coming through updates, because bot can't be a member of a supergroup when it is created. It can only be found in reply\\_to\\_message if someone replies to a very first message in a directly created supergroup.",
          }),
        ),
        text: Type.Optional(
          Type.String({
            description:
              '*Optional*. For text messages, the actual UTF-8 text of the message, 0-4096 characters',
          }),
        ),
        venue: Type.Optional(VenueSchema),
        via_bot: Type.Optional(UserSchema),
        video: Type.Optional(VideoSchema),
        video_note: Type.Optional(VideoNoteSchema),
        voice: Type.Optional(VoiceSchema),
      },
      {
        description: 'This object represents a message.',
        externalDocs: { url: 'https://core.telegram.org/bots/api/#message' },
      },
    ),
    ChatSchema: Type.Object(
      {
        bio: Type.Optional(
          Type.String({
            description:
              '*Optional*. Bio of the other party in a private chat. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          }),
        ),
        can_set_sticker_set: Type.Optional(
          Type.Boolean({
            description:
              '*Optional*. True, if the bot can change the group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          }),
        ),
        description: Type.Optional(
          Type.String({
            description:
              '*Optional*. Description, for groups, supergroups and channel chats. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          }),
        ),
        first_name: Type.Optional(
          Type.String({
            description: '*Optional*. First name of the other party in a private chat',
          }),
        ),
        id: Type.Integer({
          description:
            'Unique identifier for this chat. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
        }),
        invite_link: Type.Optional(
          Type.String({
            description:
              '*Optional*. Chat invite link, for groups, supergroups and channel chats. Each administrator in a chat generates their own invite links, so the bot must first generate the link using [exportChatInviteLink](https://core.telegram.org/bots/api/#exportchatinvitelink). Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          }),
        ),
        last_name: Type.Optional(
          Type.String({
            description: '*Optional*. Last name of the other party in a private chat',
          }),
        ),
        linked_chat_id: Type.Optional(
          Type.Integer({
            description:
              '*Optional*. Unique identifier for the linked chat, i.e. the discussion group identifier for a channel and vice versa; for supergroups and channel chats. This identifier may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          }),
        ),
        location: Type.Optional(ChatLocationSchema),
        permissions: Type.Optional(ChatPermissionsSchema),
        photo: Type.Optional(ChatPhotoSchema),
        pinned_message: Type.Optional(Type.Ref('MessageSchema')),
        slow_mode_delay: Type.Optional(
          Type.Integer({
            description:
              '*Optional*. For supergroups, the minimum allowed delay between consecutive messages sent by each unpriviledged user. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          }),
        ),
        sticker_set_name: Type.Optional(
          Type.String({
            description:
              '*Optional*. For supergroups, name of group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
          }),
        ),
        title: Type.Optional(
          Type.String({
            description: '*Optional*. Title, for supergroups, channels and group chats',
          }),
        ),
        type: Type.Union(
          [
            Type.Literal('private'),
            Type.Literal('group'),
            Type.Literal('supergroup'),
            Type.Literal('channel'),
          ],
          {
            description:
              'Type of chat, can be either “private”, “group”, “supergroup” or “channel”',
          },
        ),
        username: Type.Optional(
          Type.String({
            description:
              '*Optional*. Username, for private chats, supergroups and channels if available',
          }),
        ),
      },
      {
        description: 'This object represents a chat.',
        externalDocs: { url: 'https://core.telegram.org/bots/api/#chat' },
      },
    ),
  },
  'ChatSchema',
  { ref: 'Chat' },
)

export type Chat = Static<typeof ChatSchema>

export const CallbackQuerySchema = Type.Object(
  {
    chat_instance: Type.String({
      description:
        'Global identifier, uniquely corresponding to the chat to which the message with the callback button was sent. Useful for high scores in [games](https://core.telegram.org/bots/api/#games).',
    }),
    data: Type.Optional(
      Type.String({
        description:
          '*Optional*. Data associated with the callback button. Be aware that a bad client can send arbitrary data in this field.',
      }),
    ),
    from: UserSchema,
    game_short_name: Type.Optional(
      Type.String({
        description:
          '*Optional*. Short name of a [Game](https://core.telegram.org/bots/api/#games) to be returned, serves as the unique identifier for the game',
      }),
    ),
    id: Type.String({ description: 'Unique identifier for this query' }),
    inline_message_id: Type.Optional(
      Type.String({
        description:
          '*Optional*. Identifier of the message sent via the bot in inline mode, that originated the query.',
      }),
    ),
    message: Type.Optional(MessageSchema),
  },
  {
    ref: 'CallbackQuery',
    description:
      'This object represents an incoming callback query from a callback button in an [inline keyboard](/bots#inline-keyboards-and-on-the-fly-updating). If the button that originated the query was attached to a message sent by the bot, the field *message* will be present. If the button was attached to a message sent via the bot (in [inline mode](https://core.telegram.org/bots/api/#inline-mode)), the field *inline\\_message\\_id* will be present. Exactly one of the fields *data* or *game\\_short\\_name* will be present.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#callbackquery' },
  },
)

export type CallbackQuery = Static<typeof CallbackQuerySchema>

export const ChatMemberSchema = Type.Object(
  {
    can_add_web_page_previews: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Restricted only. True, if the user is allowed to add web page previews to their messages',
      }),
    ),
    can_be_edited: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Administrators only. True, if the bot is allowed to edit administrator privileges of that user',
      }),
    ),
    can_change_info: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Administrators and restricted only. True, if the user is allowed to change the chat title, photo and other settings',
      }),
    ),
    can_delete_messages: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Administrators only. True, if the administrator can delete messages of other users',
      }),
    ),
    can_edit_messages: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Administrators only. True, if the administrator can edit messages of other users and can pin messages; channels only',
      }),
    ),
    can_invite_users: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Administrators and restricted only. True, if the user is allowed to invite new users to the chat',
      }),
    ),
    can_pin_messages: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Administrators and restricted only. True, if the user is allowed to pin messages; groups and supergroups only',
      }),
    ),
    can_post_messages: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Administrators only. True, if the administrator can post in the channel; channels only',
      }),
    ),
    can_promote_members: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Administrators only. True, if the administrator can add new administrators with a subset of their own privileges or demote administrators that he has promoted, directly or indirectly (promoted by administrators that were appointed by the user)',
      }),
    ),
    can_restrict_members: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Administrators only. True, if the administrator can restrict, ban or unban chat members',
      }),
    ),
    can_send_media_messages: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Restricted only. True, if the user is allowed to send audios, documents, photos, videos, video notes and voice notes',
      }),
    ),
    can_send_messages: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Restricted only. True, if the user is allowed to send text messages, contacts, locations and venues',
      }),
    ),
    can_send_other_messages: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Restricted only. True, if the user is allowed to send animations, games, stickers and use inline bots',
      }),
    ),
    can_send_polls: Type.Optional(
      Type.Boolean({
        description: '*Optional*. Restricted only. True, if the user is allowed to send polls',
      }),
    ),
    custom_title: Type.Optional(
      Type.String({
        description: '*Optional*. Owner and administrators only. Custom title for this user',
      }),
    ),
    is_anonymous: Type.Optional(
      Type.Boolean({
        description:
          "*Optional*. Owner and administrators only. True, if the user's presence in the chat is hidden",
      }),
    ),
    is_member: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Restricted only. True, if the user is a member of the chat at the moment of the request',
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('creator'),
        Type.Literal('administrator'),
        Type.Literal('member'),
        Type.Literal('restricted'),
        Type.Literal('left'),
        Type.Literal('kicked'),
      ],
      {
        description:
          "The member's status in the chat. Can be “creator”, “administrator”, “member”, “restricted”, “left” or “kicked”",
      },
    ),
    until_date: Type.Optional(
      Type.Integer({
        description:
          '*Optional*. Restricted and kicked only. Date when restrictions will be lifted for this user; unix time',
      }),
    ),
    user: UserSchema,
  },
  {
    ref: 'ChatMember',
    description: 'This object contains information about one member of a chat.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#chatmember' },
  },
)

export type ChatMember = Static<typeof ChatMemberSchema>

export const ChosenInlineResultSchema = Type.Object(
  {
    from: UserSchema,
    inline_message_id: Type.Optional(
      Type.String({
        description:
          '*Optional*. Identifier of the sent inline message. Available only if there is an [inline keyboard](https://core.telegram.org/bots/api/#inlinekeyboardmarkup) attached to the message. Will be also received in [callback queries](https://core.telegram.org/bots/api/#callbackquery) and can be used to [edit](https://core.telegram.org/bots/api/#updating-messages) the message.',
      }),
    ),
    location: Type.Optional(LocationSchema),
    query: Type.String({ description: 'The query that was used to obtain the result' }),
    result_id: Type.String({ description: 'The unique identifier for the result that was chosen' }),
  },
  {
    ref: 'ChosenInlineResult',
    description:
      'Represents a [result](https://core.telegram.org/bots/api/#inlinequeryresult) of an inline query that was chosen by the user and sent to their chat partner.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#choseninlineresult' },
  },
)

export type ChosenInlineResult = Static<typeof ChosenInlineResultSchema>

export const ResponseParametersSchema = Type.Object(
  {
    migrate_to_chat_id: Type.Optional(
      Type.Integer({
        description:
          '*Optional*. The group has been migrated to a supergroup with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
      }),
    ),
    retry_after: Type.Optional(
      Type.Integer({
        description:
          '*Optional*. In case of exceeding flood control, the number of seconds left to wait before the request can be repeated',
      }),
    ),
  },
  {
    ref: 'ResponseParameters',
    description: 'Contains information about why a request was unsuccessful.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#responseparameters' },
  },
)

export type ResponseParameters = Static<typeof ResponseParametersSchema>

export const ErrorSchema = Type.Object(
  {
    description: Type.String(),
    error_code: Type.Integer(),
    ok: Type.Optional(Type.Boolean({ default: false })),
    parameters: Type.Optional(ResponseParametersSchema),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const FileSchema = Type.Object(
  {
    file_id: Type.String({
      description: 'Identifier for this file, which can be used to download or reuse the file',
    }),
    file_path: Type.Optional(
      Type.String({
        description:
          '*Optional*. File path. Use `https://api.telegram.org/file/bot<token>/<file_path>` to get the file.',
      }),
    ),
    file_size: Type.Optional(Type.Integer({ description: '*Optional*. File size, if known' })),
    file_unique_id: Type.String({
      description:
        "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
  },
  {
    ref: 'File',
    description:
      'This object represents a file ready to be downloaded. The file can be downloaded via the link `https://api.telegram.org/file/bot<token>/<file_path>`. It is guaranteed that the link will be valid for at least 1 hour. When the link expires, a new one can be requested by calling [getFile](https://core.telegram.org/bots/api/#getfile).\n\nMaximum file size to download is 20 MB',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#file' },
  },
)

export type File = Static<typeof FileSchema>

export const ForceReplySchema = Type.Object(
  {
    force_reply: Type.Boolean({
      description:
        "Shows reply interface to the user, as if they manually selected the bot's message and tapped 'Reply'",
    }),
    selective: Type.Optional(
      Type.Boolean({
        description:
          "*Optional*. Use this parameter if you want to force reply from specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.",
      }),
    ),
  },
  {
    ref: 'ForceReply',
    description:
      "Upon receiving a message with this object, Telegram clients will display a reply interface to the user (act as if the user has selected the bot's message and tapped 'Reply'). This can be extremely useful if you want to create user-friendly step-by-step interfaces without having to sacrifice [privacy mode](/bots#privacy-mode).",
    externalDocs: { url: 'https://core.telegram.org/bots/api/#forcereply' },
  },
)

export type ForceReply = Static<typeof ForceReplySchema>

export const GameHighScoreSchema = Type.Object(
  {
    position: Type.Integer({ description: 'Position in high score table for the game' }),
    score: Type.Integer({ description: 'Score' }),
    user: UserSchema,
  },
  {
    ref: 'GameHighScore',
    description: 'This object represents one row of the high scores table for a game.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#gamehighscore' },
  },
)

export type GameHighScore = Static<typeof GameHighScoreSchema>

export const InlineQuerySchema = Type.Object(
  {
    from: UserSchema,
    id: Type.String({ description: 'Unique identifier for this query' }),
    location: Type.Optional(LocationSchema),
    offset: Type.String({
      description: 'Offset of the results to be returned, can be controlled by the bot',
    }),
    query: Type.String({ description: 'Text of the query (up to 256 characters)' }),
  },
  {
    ref: 'InlineQuery',
    description:
      'This object represents an incoming inline query. When the user sends an empty query, your bot could return some default or trending results.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequery' },
  },
)

export type InlineQuery = Static<typeof InlineQuerySchema>

export const InputTextMessageContentSchema = Type.Object(
  {
    disable_web_page_preview: Type.Optional(
      Type.Boolean({
        description: '*Optional*. Disables link previews for links in the sent message',
      }),
    ),
    entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
      }),
    ),
    message_text: Type.String({ description: 'Text of the message to be sent, 1-4096 characters' }),
    parse_mode: Type.Optional(
      Type.String({
        description:
          '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
  },
  {
    ref: 'InputTextMessageContent',
    description:
      'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent' },
  },
)

export type InputTextMessageContent = Static<typeof InputTextMessageContentSchema>

export const InputLocationMessageContentSchema = Type.Object(
  {
    heading: Type.Optional(
      Type.Integer({
        description:
          '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
      }),
    ),
    horizontal_accuracy: Type.Optional(
      Type.Number({
        description:
          '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
      }),
    ),
    latitude: Type.Number({ description: 'Latitude of the location in degrees' }),
    live_period: Type.Optional(
      Type.Integer({
        description:
          '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
      }),
    ),
    longitude: Type.Number({ description: 'Longitude of the location in degrees' }),
    proximity_alert_radius: Type.Optional(
      Type.Integer({
        description:
          '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
      }),
    ),
  },
  {
    ref: 'InputLocationMessageContent',
    description:
      'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent' },
  },
)

export type InputLocationMessageContent = Static<typeof InputLocationMessageContentSchema>

export const InputVenueMessageContentSchema = Type.Object(
  {
    address: Type.String({ description: 'Address of the venue' }),
    foursquare_id: Type.Optional(
      Type.String({ description: '*Optional*. Foursquare identifier of the venue, if known' }),
    ),
    foursquare_type: Type.Optional(
      Type.String({
        description:
          '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
      }),
    ),
    google_place_id: Type.Optional(
      Type.String({ description: '*Optional*. Google Places identifier of the venue' }),
    ),
    google_place_type: Type.Optional(
      Type.String({
        description:
          '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
      }),
    ),
    latitude: Type.Number({ description: 'Latitude of the venue in degrees' }),
    longitude: Type.Number({ description: 'Longitude of the venue in degrees' }),
    title: Type.String({ description: 'Name of the venue' }),
  },
  {
    ref: 'InputVenueMessageContent',
    description:
      'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent' },
  },
)

export type InputVenueMessageContent = Static<typeof InputVenueMessageContentSchema>

export const InputContactMessageContentSchema = Type.Object(
  {
    first_name: Type.String({ description: "Contact's first name" }),
    last_name: Type.Optional(Type.String({ description: "*Optional*. Contact's last name" })),
    phone_number: Type.String({ description: "Contact's phone number" }),
    vcard: Type.Optional(
      Type.String({
        description:
          '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
      }),
    ),
  },
  {
    ref: 'InputContactMessageContent',
    description:
      'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a contact message to be sent as the result of an inline query.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputcontactmessagecontent' },
  },
)

export type InputContactMessageContent = Static<typeof InputContactMessageContentSchema>

export const InputMessageContentSchema = Type.Union(
  [
    InputTextMessageContentSchema,
    InputLocationMessageContentSchema,
    InputVenueMessageContentSchema,
    InputContactMessageContentSchema,
  ],
  {
    ref: 'InputMessageContent',
    description:
      'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmessagecontent' },
  },
)

export type InputMessageContent = Static<typeof InputMessageContentSchema>

export const InlineQueryResultCachedAudioSchema = Type.Object(
  {
    audio_file_id: Type.String({ description: 'A valid file identifier for the audio file' }),
    caption: Type.Optional(
      Type.String({ description: '*Optional*. Caption, 0-1024 characters after entities parsing' }),
    ),
    caption_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: Type.Optional(InputMessageContentSchema),
    parse_mode: Type.Optional(
      Type.String({
        description:
          '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    type: Type.String({ description: 'Type of the result, must be *audio*' }),
  },
  {
    ref: 'InlineQueryResultCachedAudio',
    description:
      'Represents a link to an MP3 audio file stored on the Telegram servers. By default, this audio file will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the audio.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedaudio' },
  },
)

export type InlineQueryResultCachedAudio = Static<typeof InlineQueryResultCachedAudioSchema>

export const InlineQueryResultCachedDocumentSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({
        description:
          '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: '*Optional*. Short description of the result' }),
    ),
    document_file_id: Type.String({ description: 'A valid file identifier for the file' }),
    id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: Type.Optional(InputMessageContentSchema),
    parse_mode: Type.Optional(
      Type.String({
        description:
          '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    title: Type.String({ description: 'Title for the result' }),
    type: Type.String({ description: 'Type of the result, must be *document*' }),
  },
  {
    ref: 'InlineQueryResultCachedDocument',
    description:
      'Represents a link to a file stored on the Telegram servers. By default, this file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the file.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcacheddocument' },
  },
)

export type InlineQueryResultCachedDocument = Static<typeof InlineQueryResultCachedDocumentSchema>

export const InlineQueryResultCachedGifSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({
        description:
          '*Optional*. Caption of the GIF file to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    gif_file_id: Type.String({ description: 'A valid file identifier for the GIF file' }),
    id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: Type.Optional(InputMessageContentSchema),
    parse_mode: Type.Optional(
      Type.String({
        description:
          '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    title: Type.Optional(Type.String({ description: '*Optional*. Title for the result' })),
    type: Type.String({ description: 'Type of the result, must be *gif*' }),
  },
  {
    ref: 'InlineQueryResultCachedGif',
    description:
      'Represents a link to an animated GIF file stored on the Telegram servers. By default, this animated GIF file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with specified content instead of the animation.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedgif' },
  },
)

export type InlineQueryResultCachedGif = Static<typeof InlineQueryResultCachedGifSchema>

export const InlineQueryResultCachedMpeg4GifSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({
        description:
          '*Optional*. Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: Type.Optional(InputMessageContentSchema),
    mpeg4_file_id: Type.String({ description: 'A valid file identifier for the MP4 file' }),
    parse_mode: Type.Optional(
      Type.String({
        description:
          '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    title: Type.Optional(Type.String({ description: '*Optional*. Title for the result' })),
    type: Type.String({ description: 'Type of the result, must be *mpeg4\\_gif*' }),
  },
  {
    ref: 'InlineQueryResultCachedMpeg4Gif',
    description:
      'Represents a link to a video animation (H.264/MPEG-4 AVC video without sound) stored on the Telegram servers. By default, this animated MPEG-4 file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedmpeg4gif' },
  },
)

export type InlineQueryResultCachedMpeg4Gif = Static<typeof InlineQueryResultCachedMpeg4GifSchema>

export const InlineQueryResultCachedPhotoSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({
        description:
          '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: '*Optional*. Short description of the result' }),
    ),
    id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: Type.Optional(InputMessageContentSchema),
    parse_mode: Type.Optional(
      Type.String({
        description:
          '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    photo_file_id: Type.String({ description: 'A valid file identifier of the photo' }),
    reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    title: Type.Optional(Type.String({ description: '*Optional*. Title for the result' })),
    type: Type.String({ description: 'Type of the result, must be *photo*' }),
  },
  {
    ref: 'InlineQueryResultCachedPhoto',
    description:
      'Represents a link to a photo stored on the Telegram servers. By default, this photo will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the photo.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedphoto' },
  },
)

export type InlineQueryResultCachedPhoto = Static<typeof InlineQueryResultCachedPhotoSchema>

export const InlineQueryResultCachedStickerSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: Type.Optional(InputMessageContentSchema),
    reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    sticker_file_id: Type.String({ description: 'A valid file identifier of the sticker' }),
    type: Type.String({ description: 'Type of the result, must be *sticker*' }),
  },
  {
    ref: 'InlineQueryResultCachedSticker',
    description:
      'Represents a link to a sticker stored on the Telegram servers. By default, this sticker will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the sticker.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedsticker' },
  },
)

export type InlineQueryResultCachedSticker = Static<typeof InlineQueryResultCachedStickerSchema>

export const InlineQueryResultCachedVideoSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({
        description:
          '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: '*Optional*. Short description of the result' }),
    ),
    id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: Type.Optional(InputMessageContentSchema),
    parse_mode: Type.Optional(
      Type.String({
        description:
          '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    title: Type.String({ description: 'Title for the result' }),
    type: Type.String({ description: 'Type of the result, must be *video*' }),
    video_file_id: Type.String({ description: 'A valid file identifier for the video file' }),
  },
  {
    ref: 'InlineQueryResultCachedVideo',
    description:
      'Represents a link to a video file stored on the Telegram servers. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the video.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedvideo' },
  },
)

export type InlineQueryResultCachedVideo = Static<typeof InlineQueryResultCachedVideoSchema>

export const InlineQueryResultCachedVoiceSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({ description: '*Optional*. Caption, 0-1024 characters after entities parsing' }),
    ),
    caption_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: Type.Optional(InputMessageContentSchema),
    parse_mode: Type.Optional(
      Type.String({
        description:
          '*Optional*. Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    title: Type.String({ description: 'Voice message title' }),
    type: Type.String({ description: 'Type of the result, must be *voice*' }),
    voice_file_id: Type.String({ description: 'A valid file identifier for the voice message' }),
  },
  {
    ref: 'InlineQueryResultCachedVoice',
    description:
      'Represents a link to a voice message stored on the Telegram servers. By default, this voice message will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the voice message.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedvoice' },
  },
)

export type InlineQueryResultCachedVoice = Static<typeof InlineQueryResultCachedVoiceSchema>

export const InlineQueryResultArticleSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: '*Optional*. Short description of the result' }),
    ),
    hide_url: Type.Optional(
      Type.Boolean({
        description:
          "*Optional*. Pass *True*, if you don't want the URL to be shown in the message",
      }),
    ),
    id: Type.String({ description: 'Unique identifier for this result, 1-64 Bytes' }),
    input_message_content: InputMessageContentSchema,
    reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    thumb_height: Type.Optional(Type.Integer({ description: '*Optional*. Thumbnail height' })),
    thumb_url: Type.Optional(
      Type.String({ description: '*Optional*. Url of the thumbnail for the result' }),
    ),
    thumb_width: Type.Optional(Type.Integer({ description: '*Optional*. Thumbnail width' })),
    title: Type.String({ description: 'Title of the result' }),
    type: Type.String({ description: 'Type of the result, must be *article*' }),
    url: Type.Optional(Type.String({ description: '*Optional*. URL of the result' })),
  },
  {
    ref: 'InlineQueryResultArticle',
    description: 'Represents a link to an article or web page.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultarticle' },
  },
)

export type InlineQueryResultArticle = Static<typeof InlineQueryResultArticleSchema>

export const InlineQueryResultAudioSchema = Type.Object(
  {
    audio_duration: Type.Optional(
      Type.Integer({ description: '*Optional*. Audio duration in seconds' }),
    ),
    audio_url: Type.String({ description: 'A valid URL for the audio file' }),
    caption: Type.Optional(
      Type.String({ description: '*Optional*. Caption, 0-1024 characters after entities parsing' }),
    ),
    caption_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: Type.Optional(InputMessageContentSchema),
    parse_mode: Type.Optional(
      Type.String({
        description:
          '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    performer: Type.Optional(Type.String({ description: '*Optional*. Performer' })),
    reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    title: Type.String({ description: 'Title' }),
    type: Type.String({ description: 'Type of the result, must be *audio*' }),
  },
  {
    ref: 'InlineQueryResultAudio',
    description:
      'Represents a link to an MP3 audio file. By default, this audio file will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the audio.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultaudio' },
  },
)

export type InlineQueryResultAudio = Static<typeof InlineQueryResultAudioSchema>

export const InlineQueryResultContactSchema = Type.Object(
  {
    first_name: Type.String({ description: "Contact's first name" }),
    id: Type.String({ description: 'Unique identifier for this result, 1-64 Bytes' }),
    input_message_content: Type.Optional(InputMessageContentSchema),
    last_name: Type.Optional(Type.String({ description: "*Optional*. Contact's last name" })),
    phone_number: Type.String({ description: "Contact's phone number" }),
    reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    thumb_height: Type.Optional(Type.Integer({ description: '*Optional*. Thumbnail height' })),
    thumb_url: Type.Optional(
      Type.String({ description: '*Optional*. Url of the thumbnail for the result' }),
    ),
    thumb_width: Type.Optional(Type.Integer({ description: '*Optional*. Thumbnail width' })),
    type: Type.String({ description: 'Type of the result, must be *contact*' }),
    vcard: Type.Optional(
      Type.String({
        description:
          '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
      }),
    ),
  },
  {
    ref: 'InlineQueryResultContact',
    description:
      'Represents a contact with a phone number. By default, this contact will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the contact.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcontact' },
  },
)

export type InlineQueryResultContact = Static<typeof InlineQueryResultContactSchema>

export const InlineQueryResultGameSchema = Type.Object(
  {
    game_short_name: Type.String({ description: 'Short name of the game' }),
    id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    type: Type.String({ description: 'Type of the result, must be *game*' }),
  },
  {
    ref: 'InlineQueryResultGame',
    description: 'Represents a [Game](https://core.telegram.org/bots/api/#games).',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultgame' },
  },
)

export type InlineQueryResultGame = Static<typeof InlineQueryResultGameSchema>

export const InlineQueryResultDocumentSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({
        description:
          '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: '*Optional*. Short description of the result' }),
    ),
    document_url: Type.String({ description: 'A valid URL for the file' }),
    id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: Type.Optional(InputMessageContentSchema),
    mime_type: Type.Union([Type.Literal('application/pdf'), Type.Literal('application/zip')], {
      description:
        'Mime type of the content of the file, either “application/pdf” or “application/zip”',
    }),
    parse_mode: Type.Optional(
      Type.String({
        description:
          '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    thumb_height: Type.Optional(Type.Integer({ description: '*Optional*. Thumbnail height' })),
    thumb_url: Type.Optional(
      Type.String({ description: '*Optional*. URL of the thumbnail (jpeg only) for the file' }),
    ),
    thumb_width: Type.Optional(Type.Integer({ description: '*Optional*. Thumbnail width' })),
    title: Type.String({ description: 'Title for the result' }),
    type: Type.String({ description: 'Type of the result, must be *document*' }),
  },
  {
    ref: 'InlineQueryResultDocument',
    description:
      'Represents a link to a file. By default, this file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the file. Currently, only **.PDF** and **.ZIP** files can be sent using this method.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultdocument' },
  },
)

export type InlineQueryResultDocument = Static<typeof InlineQueryResultDocumentSchema>

export const InlineQueryResultGifSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({
        description:
          '*Optional*. Caption of the GIF file to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    gif_duration: Type.Optional(Type.Integer({ description: '*Optional*. Duration of the GIF' })),
    gif_height: Type.Optional(Type.Integer({ description: '*Optional*. Height of the GIF' })),
    gif_url: Type.String({
      description: 'A valid URL for the GIF file. File size must not exceed 1MB',
    }),
    gif_width: Type.Optional(Type.Integer({ description: '*Optional*. Width of the GIF' })),
    id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: Type.Optional(InputMessageContentSchema),
    parse_mode: Type.Optional(
      Type.String({
        description:
          '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    thumb_mime_type: Type.Optional(
      Type.Union(
        [Type.Literal('image/jpeg'), Type.Literal('image/gif'), Type.Literal('video/mp4')],
        {
          description:
            '*Optional*. MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”',
          default: 'image/jpeg',
        },
      ),
    ),
    thumb_url: Type.String({
      description: 'URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result',
    }),
    title: Type.Optional(Type.String({ description: '*Optional*. Title for the result' })),
    type: Type.String({ description: 'Type of the result, must be *gif*' }),
  },
  {
    ref: 'InlineQueryResultGif',
    description:
      'Represents a link to an animated GIF file. By default, this animated GIF file will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultgif' },
  },
)

export type InlineQueryResultGif = Static<typeof InlineQueryResultGifSchema>

export const InlineQueryResultLocationSchema = Type.Object(
  {
    heading: Type.Optional(
      Type.Integer({
        description:
          '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
      }),
    ),
    horizontal_accuracy: Type.Optional(
      Type.Number({
        description:
          '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
      }),
    ),
    id: Type.String({ description: 'Unique identifier for this result, 1-64 Bytes' }),
    input_message_content: Type.Optional(InputMessageContentSchema),
    latitude: Type.Number({ description: 'Location latitude in degrees' }),
    live_period: Type.Optional(
      Type.Integer({
        description:
          '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
      }),
    ),
    longitude: Type.Number({ description: 'Location longitude in degrees' }),
    proximity_alert_radius: Type.Optional(
      Type.Integer({
        description:
          '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
      }),
    ),
    reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    thumb_height: Type.Optional(Type.Integer({ description: '*Optional*. Thumbnail height' })),
    thumb_url: Type.Optional(
      Type.String({ description: '*Optional*. Url of the thumbnail for the result' }),
    ),
    thumb_width: Type.Optional(Type.Integer({ description: '*Optional*. Thumbnail width' })),
    title: Type.String({ description: 'Location title' }),
    type: Type.String({ description: 'Type of the result, must be *location*' }),
  },
  {
    ref: 'InlineQueryResultLocation',
    description:
      'Represents a location on a map. By default, the location will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the location.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultlocation' },
  },
)

export type InlineQueryResultLocation = Static<typeof InlineQueryResultLocationSchema>

export const InlineQueryResultMpeg4GifSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({
        description:
          '*Optional*. Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: Type.Optional(InputMessageContentSchema),
    mpeg4_duration: Type.Optional(Type.Integer({ description: '*Optional*. Video duration' })),
    mpeg4_height: Type.Optional(Type.Integer({ description: '*Optional*. Video height' })),
    mpeg4_url: Type.String({
      description: 'A valid URL for the MP4 file. File size must not exceed 1MB',
    }),
    mpeg4_width: Type.Optional(Type.Integer({ description: '*Optional*. Video width' })),
    parse_mode: Type.Optional(
      Type.String({
        description:
          '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    thumb_mime_type: Type.Optional(
      Type.Union(
        [Type.Literal('image/jpeg'), Type.Literal('image/gif'), Type.Literal('video/mp4')],
        {
          description:
            '*Optional*. MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”',
          default: 'image/jpeg',
        },
      ),
    ),
    thumb_url: Type.String({
      description: 'URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result',
    }),
    title: Type.Optional(Type.String({ description: '*Optional*. Title for the result' })),
    type: Type.String({ description: 'Type of the result, must be *mpeg4\\_gif*' }),
  },
  {
    ref: 'InlineQueryResultMpeg4Gif',
    description:
      'Represents a link to a video animation (H.264/MPEG-4 AVC video without sound). By default, this animated MPEG-4 file will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultmpeg4gif' },
  },
)

export type InlineQueryResultMpeg4Gif = Static<typeof InlineQueryResultMpeg4GifSchema>

export const InlineQueryResultPhotoSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({
        description:
          '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: '*Optional*. Short description of the result' }),
    ),
    id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: Type.Optional(InputMessageContentSchema),
    parse_mode: Type.Optional(
      Type.String({
        description:
          '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    photo_height: Type.Optional(Type.Integer({ description: '*Optional*. Height of the photo' })),
    photo_url: Type.String({
      description:
        'A valid URL of the photo. Photo must be in **jpeg** format. Photo size must not exceed 5MB',
    }),
    photo_width: Type.Optional(Type.Integer({ description: '*Optional*. Width of the photo' })),
    reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    thumb_url: Type.String({ description: 'URL of the thumbnail for the photo' }),
    title: Type.Optional(Type.String({ description: '*Optional*. Title for the result' })),
    type: Type.String({ description: 'Type of the result, must be *photo*' }),
  },
  {
    ref: 'InlineQueryResultPhoto',
    description:
      'Represents a link to a photo. By default, this photo will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the photo.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultphoto' },
  },
)

export type InlineQueryResultPhoto = Static<typeof InlineQueryResultPhotoSchema>

export const InlineQueryResultVenueSchema = Type.Object(
  {
    address: Type.String({ description: 'Address of the venue' }),
    foursquare_id: Type.Optional(
      Type.String({ description: '*Optional*. Foursquare identifier of the venue if known' }),
    ),
    foursquare_type: Type.Optional(
      Type.String({
        description:
          '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
      }),
    ),
    google_place_id: Type.Optional(
      Type.String({ description: '*Optional*. Google Places identifier of the venue' }),
    ),
    google_place_type: Type.Optional(
      Type.String({
        description:
          '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
      }),
    ),
    id: Type.String({ description: 'Unique identifier for this result, 1-64 Bytes' }),
    input_message_content: Type.Optional(InputMessageContentSchema),
    latitude: Type.Number({ description: 'Latitude of the venue location in degrees' }),
    longitude: Type.Number({ description: 'Longitude of the venue location in degrees' }),
    reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    thumb_height: Type.Optional(Type.Integer({ description: '*Optional*. Thumbnail height' })),
    thumb_url: Type.Optional(
      Type.String({ description: '*Optional*. Url of the thumbnail for the result' }),
    ),
    thumb_width: Type.Optional(Type.Integer({ description: '*Optional*. Thumbnail width' })),
    title: Type.String({ description: 'Title of the venue' }),
    type: Type.String({ description: 'Type of the result, must be *venue*' }),
  },
  {
    ref: 'InlineQueryResultVenue',
    description:
      'Represents a venue. By default, the venue will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the venue.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultvenue' },
  },
)

export type InlineQueryResultVenue = Static<typeof InlineQueryResultVenueSchema>

export const InlineQueryResultVideoSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({
        description:
          '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: '*Optional*. Short description of the result' }),
    ),
    id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: Type.Optional(InputMessageContentSchema),
    mime_type: Type.String({
      description: 'Mime type of the content of video url, “text/html” or “video/mp4”',
    }),
    parse_mode: Type.Optional(
      Type.String({
        description:
          '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    thumb_url: Type.String({ description: 'URL of the thumbnail (jpeg only) for the video' }),
    title: Type.String({ description: 'Title for the result' }),
    type: Type.String({ description: 'Type of the result, must be *video*' }),
    video_duration: Type.Optional(
      Type.Integer({ description: '*Optional*. Video duration in seconds' }),
    ),
    video_height: Type.Optional(Type.Integer({ description: '*Optional*. Video height' })),
    video_url: Type.String({
      description: 'A valid URL for the embedded video player or video file',
    }),
    video_width: Type.Optional(Type.Integer({ description: '*Optional*. Video width' })),
  },
  {
    ref: 'InlineQueryResultVideo',
    description:
      'Represents a link to a page containing an embedded video player or a video file. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the video.\n\nIf an InlineQueryResultVideo message contains an embedded video (e.g., YouTube), you **must** replace its content using *input\\_message\\_content*.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultvideo' },
  },
)

export type InlineQueryResultVideo = Static<typeof InlineQueryResultVideoSchema>

export const InlineQueryResultVoiceSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({ description: '*Optional*. Caption, 0-1024 characters after entities parsing' }),
    ),
    caption_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: Type.Optional(InputMessageContentSchema),
    parse_mode: Type.Optional(
      Type.String({
        description:
          '*Optional*. Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    title: Type.String({ description: 'Recording title' }),
    type: Type.String({ description: 'Type of the result, must be *voice*' }),
    voice_duration: Type.Optional(
      Type.Integer({ description: '*Optional*. Recording duration in seconds' }),
    ),
    voice_url: Type.String({ description: 'A valid URL for the voice recording' }),
  },
  {
    ref: 'InlineQueryResultVoice',
    description:
      'Represents a link to a voice recording in an .OGG container encoded with OPUS. By default, this voice recording will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the the voice message.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultvoice' },
  },
)

export type InlineQueryResultVoice = Static<typeof InlineQueryResultVoiceSchema>

export const InlineQueryResultSchema = Type.Union(
  [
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
  ],
  {
    ref: 'InlineQueryResult',
    description:
      'This object represents one result of an inline query. Telegram clients currently support results of the following 20 types:',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresult' },
  },
)

export type InlineQueryResult = Static<typeof InlineQueryResultSchema>

export const InputFileSchema = Type.Any({
  ref: 'InputFile',
  description:
    'This object represents the contents of a file to be uploaded. Must be posted using multipart/form-data in the usual way that files are uploaded via the browser.',
  externalDocs: { url: 'https://core.telegram.org/bots/api/#inputfile' },
})

export type InputFile = Static<typeof InputFileSchema>

export const InputMediaAnimationSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({
        description:
          '*Optional*. Caption of the animation to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    duration: Type.Optional(Type.Integer({ description: '*Optional*. Animation duration' })),
    height: Type.Optional(Type.Integer({ description: '*Optional*. Animation height' })),
    media: Type.String({
      description:
        'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
    }),
    parse_mode: Type.Optional(
      Type.String({
        description:
          '*Optional*. Mode for parsing entities in the animation caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    thumb: Type.Optional(
      Type.Union([InputFileSchema, Type.String()], {
        description:
          "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
      }),
    ),
    type: Type.String({ description: 'Type of the result, must be *animation*' }),
    width: Type.Optional(Type.Integer({ description: '*Optional*. Animation width' })),
  },
  {
    ref: 'InputMediaAnimation',
    description:
      'Represents an animation file (GIF or H.264/MPEG-4 AVC video without sound) to be sent.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaanimation' },
  },
)

export type InputMediaAnimation = Static<typeof InputMediaAnimationSchema>

export const InputMediaDocumentSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({
        description:
          '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    disable_content_type_detection: Type.Optional(
      Type.Boolean({
        description:
          '*Optional*. Disables automatic server-side content type detection for files uploaded using multipart/form-data. Always true, if the document is sent as part of an album.',
      }),
    ),
    media: Type.String({
      description:
        'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
    }),
    parse_mode: Type.Optional(
      Type.String({
        description:
          '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    thumb: Type.Optional(
      Type.Union([InputFileSchema, Type.String()], {
        description:
          "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
      }),
    ),
    type: Type.String({ description: 'Type of the result, must be *document*' }),
  },
  {
    ref: 'InputMediaDocument',
    description: 'Represents a general file to be sent.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediadocument' },
  },
)

export type InputMediaDocument = Static<typeof InputMediaDocumentSchema>

export const InputMediaAudioSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({
        description:
          '*Optional*. Caption of the audio to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    duration: Type.Optional(
      Type.Integer({ description: '*Optional*. Duration of the audio in seconds' }),
    ),
    media: Type.String({
      description:
        'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
    }),
    parse_mode: Type.Optional(
      Type.String({
        description:
          '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    performer: Type.Optional(Type.String({ description: '*Optional*. Performer of the audio' })),
    thumb: Type.Optional(
      Type.Union([InputFileSchema, Type.String()], {
        description:
          "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
      }),
    ),
    title: Type.Optional(Type.String({ description: '*Optional*. Title of the audio' })),
    type: Type.String({ description: 'Type of the result, must be *audio*' }),
  },
  {
    ref: 'InputMediaAudio',
    description: 'Represents an audio file to be treated as music to be sent.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaaudio' },
  },
)

export type InputMediaAudio = Static<typeof InputMediaAudioSchema>

export const InputMediaPhotoSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({
        description:
          '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    media: Type.String({
      description:
        'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
    }),
    parse_mode: Type.Optional(
      Type.String({
        description:
          '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    type: Type.String({ description: 'Type of the result, must be *photo*' }),
  },
  {
    ref: 'InputMediaPhoto',
    description: 'Represents a photo to be sent.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaphoto' },
  },
)

export type InputMediaPhoto = Static<typeof InputMediaPhotoSchema>

export const InputMediaVideoSchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({
        description:
          '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: Type.Optional(
      Type.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    duration: Type.Optional(Type.Integer({ description: '*Optional*. Video duration' })),
    height: Type.Optional(Type.Integer({ description: '*Optional*. Video height' })),
    media: Type.String({
      description:
        'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
    }),
    parse_mode: Type.Optional(
      Type.String({
        description:
          '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    supports_streaming: Type.Optional(
      Type.Boolean({
        description: '*Optional*. Pass *True*, if the uploaded video is suitable for streaming',
      }),
    ),
    thumb: Type.Optional(
      Type.Union([InputFileSchema, Type.String()], {
        description:
          "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
      }),
    ),
    type: Type.String({ description: 'Type of the result, must be *video*' }),
    width: Type.Optional(Type.Integer({ description: '*Optional*. Video width' })),
  },
  {
    ref: 'InputMediaVideo',
    description: 'Represents a video to be sent.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediavideo' },
  },
)

export type InputMediaVideo = Static<typeof InputMediaVideoSchema>

export const InputMediaSchema = Type.Union(
  [
    InputMediaAnimationSchema,
    InputMediaDocumentSchema,
    InputMediaAudioSchema,
    InputMediaPhotoSchema,
    InputMediaVideoSchema,
  ],
  {
    ref: 'InputMedia',
    description:
      'This object represents the content of a media message to be sent. It should be one of',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmedia' },
  },
)

export type InputMedia = Static<typeof InputMediaSchema>

export const KeyboardButtonPollTypeSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          '*Optional*. If *quiz* is passed, the user will be allowed to create only polls in the quiz mode. If *regular* is passed, only regular polls will be allowed. Otherwise, the user will be allowed to create a poll of any type.',
      }),
    ),
  },
  {
    ref: 'KeyboardButtonPollType',
    description:
      'This object represents type of a poll, which is allowed to be created and sent when the corresponding button is pressed.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#keyboardbuttonpolltype' },
  },
)

export type KeyboardButtonPollType = Static<typeof KeyboardButtonPollTypeSchema>

export const KeyboardButtonSchema = Type.Object(
  {
    request_contact: Type.Optional(
      Type.Boolean({
        description:
          "*Optional*. If *True*, the user's phone number will be sent as a contact when the button is pressed. Available in private chats only",
      }),
    ),
    request_location: Type.Optional(
      Type.Boolean({
        description:
          "*Optional*. If *True*, the user's current location will be sent when the button is pressed. Available in private chats only",
      }),
    ),
    request_poll: Type.Optional(KeyboardButtonPollTypeSchema),
    text: Type.String({
      description:
        'Text of the button. If none of the optional fields are used, it will be sent as a message when the button is pressed',
    }),
  },
  {
    ref: 'KeyboardButton',
    description:
      'This object represents one button of the reply keyboard. For simple text buttons *String* can be used instead of this object to specify text of the button. Optional fields *request\\_contact*, *request\\_location*, and *request\\_poll* are mutually exclusive.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#keyboardbutton' },
  },
)

export type KeyboardButton = Static<typeof KeyboardButtonSchema>

export const LabeledPriceSchema = Type.Object(
  {
    amount: Type.Integer({
      description:
        'Price of the product in the *smallest units* of the [currency](/bots/payments#supported-currencies) (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
    }),
    label: Type.String({ description: 'Portion label' }),
  },
  {
    ref: 'LabeledPrice',
    description: 'This object represents a portion of the price for goods or services.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#labeledprice' },
  },
)

export type LabeledPrice = Static<typeof LabeledPriceSchema>

export const MessageIdSchema = Type.Object(
  { message_id: Type.Integer({ description: 'Unique message identifier' }) },
  {
    ref: 'MessageId',
    description: 'This object represents a unique message identifier.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#messageid' },
  },
)

export type MessageId = Static<typeof MessageIdSchema>

export const PassportElementErrorDataFieldSchema = Type.Object(
  {
    data_hash: Type.String({ description: 'Base64-encoded data hash' }),
    field_name: Type.String({ description: 'Name of the data field which has the error' }),
    message: Type.String({ description: 'Error message' }),
    source: Type.String({ description: 'Error source, must be *data*' }),
    type: Type.Union(
      [
        Type.Literal('personal_details'),
        Type.Literal('passport'),
        Type.Literal('driver_license'),
        Type.Literal('identity_card'),
        Type.Literal('internal_passport'),
        Type.Literal('address'),
      ],
      {
        description:
          "The section of the user's Telegram Passport which has the error, one of “personal\\_details”, “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “address”",
      },
    ),
  },
  {
    ref: 'PassportElementErrorDataField',
    description:
      "Represents an issue in one of the data fields that was provided by the user. The error is considered resolved when the field's value changes.",
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrordatafield' },
  },
)

export type PassportElementErrorDataField = Static<typeof PassportElementErrorDataFieldSchema>

export const PassportElementErrorFrontSideSchema = Type.Object(
  {
    file_hash: Type.String({
      description: 'Base64-encoded hash of the file with the front side of the document',
    }),
    message: Type.String({ description: 'Error message' }),
    source: Type.String({ description: 'Error source, must be *front\\_side*' }),
    type: Type.Union(
      [
        Type.Literal('passport'),
        Type.Literal('driver_license'),
        Type.Literal('identity_card'),
        Type.Literal('internal_passport'),
      ],
      {
        description:
          "The section of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”",
      },
    ),
  },
  {
    ref: 'PassportElementErrorFrontSide',
    description:
      'Represents an issue with the front side of a document. The error is considered resolved when the file with the front side of the document changes.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorfrontside' },
  },
)

export type PassportElementErrorFrontSide = Static<typeof PassportElementErrorFrontSideSchema>

export const PassportElementErrorReverseSideSchema = Type.Object(
  {
    file_hash: Type.String({
      description: 'Base64-encoded hash of the file with the reverse side of the document',
    }),
    message: Type.String({ description: 'Error message' }),
    source: Type.String({ description: 'Error source, must be *reverse\\_side*' }),
    type: Type.Union([Type.Literal('driver_license'), Type.Literal('identity_card')], {
      description:
        "The section of the user's Telegram Passport which has the issue, one of “driver\\_license”, “identity\\_card”",
    }),
  },
  {
    ref: 'PassportElementErrorReverseSide',
    description:
      'Represents an issue with the reverse side of a document. The error is considered resolved when the file with reverse side of the document changes.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorreverseside' },
  },
)

export type PassportElementErrorReverseSide = Static<typeof PassportElementErrorReverseSideSchema>

export const PassportElementErrorSelfieSchema = Type.Object(
  {
    file_hash: Type.String({ description: 'Base64-encoded hash of the file with the selfie' }),
    message: Type.String({ description: 'Error message' }),
    source: Type.String({ description: 'Error source, must be *selfie*' }),
    type: Type.Union(
      [
        Type.Literal('passport'),
        Type.Literal('driver_license'),
        Type.Literal('identity_card'),
        Type.Literal('internal_passport'),
      ],
      {
        description:
          "The section of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”",
      },
    ),
  },
  {
    ref: 'PassportElementErrorSelfie',
    description:
      'Represents an issue with the selfie with a document. The error is considered resolved when the file with the selfie changes.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorselfie' },
  },
)

export type PassportElementErrorSelfie = Static<typeof PassportElementErrorSelfieSchema>

export const PassportElementErrorFileSchema = Type.Object(
  {
    file_hash: Type.String({ description: 'Base64-encoded file hash' }),
    message: Type.String({ description: 'Error message' }),
    source: Type.String({ description: 'Error source, must be *file*' }),
    type: Type.Union(
      [
        Type.Literal('utility_bill'),
        Type.Literal('bank_statement'),
        Type.Literal('rental_agreement'),
        Type.Literal('passport_registration'),
        Type.Literal('temporary_registration'),
      ],
      {
        description:
          "The section of the user's Telegram Passport which has the issue, one of “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
      },
    ),
  },
  {
    ref: 'PassportElementErrorFile',
    description:
      'Represents an issue with a document scan. The error is considered resolved when the file with the document scan changes.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorfile' },
  },
)

export type PassportElementErrorFile = Static<typeof PassportElementErrorFileSchema>

export const PassportElementErrorFilesSchema = Type.Object(
  {
    file_hashes: Type.Array(Type.String(), { description: 'List of base64-encoded file hashes' }),
    message: Type.String({ description: 'Error message' }),
    source: Type.String({ description: 'Error source, must be *files*' }),
    type: Type.Union(
      [
        Type.Literal('utility_bill'),
        Type.Literal('bank_statement'),
        Type.Literal('rental_agreement'),
        Type.Literal('passport_registration'),
        Type.Literal('temporary_registration'),
      ],
      {
        description:
          "The section of the user's Telegram Passport which has the issue, one of “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
      },
    ),
  },
  {
    ref: 'PassportElementErrorFiles',
    description:
      'Represents an issue with a list of scans. The error is considered resolved when the list of files containing the scans changes.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorfiles' },
  },
)

export type PassportElementErrorFiles = Static<typeof PassportElementErrorFilesSchema>

export const PassportElementErrorTranslationFileSchema = Type.Object(
  {
    file_hash: Type.String({ description: 'Base64-encoded file hash' }),
    message: Type.String({ description: 'Error message' }),
    source: Type.String({ description: 'Error source, must be *translation\\_file*' }),
    type: Type.Union(
      [
        Type.Literal('passport'),
        Type.Literal('driver_license'),
        Type.Literal('identity_card'),
        Type.Literal('internal_passport'),
        Type.Literal('utility_bill'),
        Type.Literal('bank_statement'),
        Type.Literal('rental_agreement'),
        Type.Literal('passport_registration'),
        Type.Literal('temporary_registration'),
      ],
      {
        description:
          "Type of element of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
      },
    ),
  },
  {
    ref: 'PassportElementErrorTranslationFile',
    description:
      'Represents an issue with one of the files that constitute the translation of a document. The error is considered resolved when the file changes.',
    externalDocs: {
      url: 'https://core.telegram.org/bots/api/#passportelementerrortranslationfile',
    },
  },
)

export type PassportElementErrorTranslationFile = Static<
  typeof PassportElementErrorTranslationFileSchema
>

export const PassportElementErrorTranslationFilesSchema = Type.Object(
  {
    file_hashes: Type.Array(Type.String(), { description: 'List of base64-encoded file hashes' }),
    message: Type.String({ description: 'Error message' }),
    source: Type.String({ description: 'Error source, must be *translation\\_files*' }),
    type: Type.Union(
      [
        Type.Literal('passport'),
        Type.Literal('driver_license'),
        Type.Literal('identity_card'),
        Type.Literal('internal_passport'),
        Type.Literal('utility_bill'),
        Type.Literal('bank_statement'),
        Type.Literal('rental_agreement'),
        Type.Literal('passport_registration'),
        Type.Literal('temporary_registration'),
      ],
      {
        description:
          "Type of element of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
      },
    ),
  },
  {
    ref: 'PassportElementErrorTranslationFiles',
    description:
      'Represents an issue with the translated version of a document. The error is considered resolved when a file with the document translation change.',
    externalDocs: {
      url: 'https://core.telegram.org/bots/api/#passportelementerrortranslationfiles',
    },
  },
)

export type PassportElementErrorTranslationFiles = Static<
  typeof PassportElementErrorTranslationFilesSchema
>

export const PassportElementErrorUnspecifiedSchema = Type.Object(
  {
    element_hash: Type.String({ description: 'Base64-encoded element hash' }),
    message: Type.String({ description: 'Error message' }),
    source: Type.String({ description: 'Error source, must be *unspecified*' }),
    type: Type.String({
      description: "Type of element of the user's Telegram Passport which has the issue",
    }),
  },
  {
    ref: 'PassportElementErrorUnspecified',
    description:
      'Represents an issue in an unspecified place. The error is considered resolved when new data is added.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorunspecified' },
  },
)

export type PassportElementErrorUnspecified = Static<typeof PassportElementErrorUnspecifiedSchema>

export const PassportElementErrorSchema = Type.Union(
  [
    PassportElementErrorDataFieldSchema,
    PassportElementErrorFrontSideSchema,
    PassportElementErrorReverseSideSchema,
    PassportElementErrorSelfieSchema,
    PassportElementErrorFileSchema,
    PassportElementErrorFilesSchema,
    PassportElementErrorTranslationFileSchema,
    PassportElementErrorTranslationFilesSchema,
    PassportElementErrorUnspecifiedSchema,
  ],
  {
    ref: 'PassportElementError',
    description:
      'This object represents an error in the Telegram Passport element which was submitted that should be resolved by the user. It should be one of:',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerror' },
  },
)

export type PassportElementError = Static<typeof PassportElementErrorSchema>

export const PollAnswerSchema = Type.Object(
  {
    option_ids: Type.Array(Type.Integer(), {
      description:
        '0-based identifiers of answer options, chosen by the user. May be empty if the user retracted their vote.',
    }),
    poll_id: Type.String({ description: 'Unique poll identifier' }),
    user: UserSchema,
  },
  {
    ref: 'PollAnswer',
    description: 'This object represents an answer of a user in a non-anonymous poll.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#pollanswer' },
  },
)

export type PollAnswer = Static<typeof PollAnswerSchema>

export const PreCheckoutQuerySchema = Type.Object(
  {
    currency: Type.String({
      description: 'Three-letter ISO 4217 [currency](/bots/payments#supported-currencies) code',
    }),
    from: UserSchema,
    id: Type.String({ description: 'Unique query identifier' }),
    invoice_payload: Type.String({ description: 'Bot specified invoice payload' }),
    order_info: Type.Optional(OrderInfoSchema),
    shipping_option_id: Type.Optional(
      Type.String({
        description: '*Optional*. Identifier of the shipping option chosen by the user',
      }),
    ),
    total_amount: Type.Integer({
      description:
        'Total price in the *smallest units* of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
    }),
  },
  {
    ref: 'PreCheckoutQuery',
    description: 'This object contains information about an incoming pre-checkout query.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#precheckoutquery' },
  },
)

export type PreCheckoutQuery = Static<typeof PreCheckoutQuerySchema>

export const ReplyKeyboardMarkupSchema = Type.Object(
  {
    keyboard: Type.Array(Type.Array(KeyboardButtonSchema), {
      description:
        'Array of button rows, each represented by an Array of [KeyboardButton](https://core.telegram.org/bots/api/#keyboardbutton) objects',
    }),
    one_time_keyboard: Type.Optional(
      Type.Boolean({
        description:
          "*Optional*. Requests clients to hide the keyboard as soon as it's been used. The keyboard will still be available, but clients will automatically display the usual letter-keyboard in the chat – the user can press a special button in the input field to see the custom keyboard again. Defaults to *false*.",
        default: false,
      }),
    ),
    resize_keyboard: Type.Optional(
      Type.Boolean({
        description:
          "*Optional*. Requests clients to resize the keyboard vertically for optimal fit (e.g., make the keyboard smaller if there are just two rows of buttons). Defaults to *false*, in which case the custom keyboard is always of the same height as the app's standard keyboard.",
        default: false,
      }),
    ),
    selective: Type.Optional(
      Type.Boolean({
        description:
          "*Optional*. Use this parameter if you want to show the keyboard to specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.  \n\n*Example:* A user requests to change the bot's language, bot replies to the request with a keyboard to select the new language. Other users in the group don't see the keyboard.",
      }),
    ),
  },
  {
    ref: 'ReplyKeyboardMarkup',
    description:
      'This object represents a [custom keyboard](https://core.telegram.org/bots#keyboards) with reply options (see [Introduction to bots](https://core.telegram.org/bots#keyboards) for details and examples).',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#replykeyboardmarkup' },
  },
)

export type ReplyKeyboardMarkup = Static<typeof ReplyKeyboardMarkupSchema>

export const ReplyKeyboardRemoveSchema = Type.Object(
  {
    remove_keyboard: Type.Boolean({
      description:
        'Requests clients to remove the custom keyboard (user will not be able to summon this keyboard; if you want to hide the keyboard from sight but keep it accessible, use *one\\_time\\_keyboard* in [ReplyKeyboardMarkup](https://core.telegram.org/bots/api/#replykeyboardmarkup))',
    }),
    selective: Type.Optional(
      Type.Boolean({
        description:
          "*Optional*. Use this parameter if you want to remove the keyboard for specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.  \n\n*Example:* A user votes in a poll, bot returns confirmation message in reply to the vote and removes the keyboard for that user, while still showing the keyboard with poll options to users who haven't voted yet.",
      }),
    ),
  },
  {
    ref: 'ReplyKeyboardRemove',
    description:
      'Upon receiving a message with this object, Telegram clients will remove the current custom keyboard and display the default letter-keyboard. By default, custom keyboards are displayed until a new keyboard is sent by a bot. An exception is made for one-time keyboards that are hidden immediately after the user presses a button (see [ReplyKeyboardMarkup](https://core.telegram.org/bots/api/#replykeyboardmarkup)).',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#replykeyboardremove' },
  },
)

export type ReplyKeyboardRemove = Static<typeof ReplyKeyboardRemoveSchema>

export const ShippingOptionSchema = Type.Object(
  {
    id: Type.String({ description: 'Shipping option identifier' }),
    prices: Type.Array(LabeledPriceSchema, { description: 'List of price portions' }),
    title: Type.String({ description: 'Option title' }),
  },
  {
    ref: 'ShippingOption',
    description: 'This object represents one shipping option.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#shippingoption' },
  },
)

export type ShippingOption = Static<typeof ShippingOptionSchema>

export const ShippingQuerySchema = Type.Object(
  {
    from: UserSchema,
    id: Type.String({ description: 'Unique query identifier' }),
    invoice_payload: Type.String({ description: 'Bot specified invoice payload' }),
    shipping_address: ShippingAddressSchema,
  },
  {
    ref: 'ShippingQuery',
    description: 'This object contains information about an incoming shipping query.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#shippingquery' },
  },
)

export type ShippingQuery = Static<typeof ShippingQuerySchema>

export const StickerSetSchema = Type.Object(
  {
    contains_masks: Type.Boolean({ description: '*True*, if the sticker set contains masks' }),
    is_animated: Type.Boolean({
      description:
        '*True*, if the sticker set contains [animated stickers](https://telegram.org/blog/animated-stickers)',
    }),
    name: Type.String({ description: 'Sticker set name' }),
    stickers: Type.Array(StickerSchema, { description: 'List of all set stickers' }),
    thumb: Type.Optional(PhotoSizeSchema),
    title: Type.String({ description: 'Sticker set title' }),
  },
  {
    ref: 'StickerSet',
    description: 'This object represents a sticker set.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#stickerset' },
  },
)

export type StickerSet = Static<typeof StickerSetSchema>

export const UpdateSchema = Type.Object(
  {
    callback_query: Type.Optional(CallbackQuerySchema),
    channel_post: Type.Optional(MessageSchema),
    chosen_inline_result: Type.Optional(ChosenInlineResultSchema),
    edited_channel_post: Type.Optional(MessageSchema),
    edited_message: Type.Optional(MessageSchema),
    inline_query: Type.Optional(InlineQuerySchema),
    message: Type.Optional(MessageSchema),
    poll: Type.Optional(PollSchema),
    poll_answer: Type.Optional(PollAnswerSchema),
    pre_checkout_query: Type.Optional(PreCheckoutQuerySchema),
    shipping_query: Type.Optional(ShippingQuerySchema),
    update_id: Type.Integer({
      description:
        "The update's unique identifier. Update identifiers start from a certain positive number and increase sequentially. This ID becomes especially handy if you're using [Webhooks](https://core.telegram.org/bots/api/#setwebhook), since it allows you to ignore repeated updates or to restore the correct update sequence, should they get out of order. If there are no new updates for at least a week, then identifier of the next update will be chosen randomly instead of sequentially.",
    }),
  },
  {
    ref: 'Update',
    description:
      'This [object](https://core.telegram.org/bots/api/#available-types) represents an incoming update.  \nAt most **one** of the optional parameters can be present in any given update.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#update' },
  },
)

export type Update = Static<typeof UpdateSchema>

export const UserProfilePhotosSchema = Type.Object(
  {
    photos: Type.Array(Type.Array(PhotoSizeSchema), {
      description: 'Requested profile pictures (in up to 4 sizes each)',
    }),
    total_count: Type.Integer({
      description: 'Total number of profile pictures the target user has',
    }),
  },
  {
    ref: 'UserProfilePhotos',
    description: "This object represent a user's profile pictures.",
    externalDocs: { url: 'https://core.telegram.org/bots/api/#userprofilephotos' },
  },
)

export type UserProfilePhotos = Static<typeof UserProfilePhotosSchema>

export const WebhookInfoSchema = Type.Object(
  {
    allowed_updates: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '*Optional*. A list of update types the bot is subscribed to. Defaults to all update types',
      }),
    ),
    has_custom_certificate: Type.Boolean({
      description: 'True, if a custom certificate was provided for webhook certificate checks',
    }),
    ip_address: Type.Optional(
      Type.String({ description: '*Optional*. Currently used webhook IP address' }),
    ),
    last_error_date: Type.Optional(
      Type.Integer({
        description:
          '*Optional*. Unix time for the most recent error that happened when trying to deliver an update via webhook',
      }),
    ),
    last_error_message: Type.Optional(
      Type.String({
        description:
          '*Optional*. Error message in human-readable format for the most recent error that happened when trying to deliver an update via webhook',
      }),
    ),
    max_connections: Type.Optional(
      Type.Integer({
        description:
          '*Optional*. Maximum allowed number of simultaneous HTTPS connections to the webhook for update delivery',
      }),
    ),
    pending_update_count: Type.Integer({ description: 'Number of updates awaiting delivery' }),
    url: Type.String({ description: 'Webhook URL, may be empty if webhook is not set up' }),
  },
  {
    ref: 'WebhookInfo',
    description: 'Contains information about the current status of a webhook.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#webhookinfo' },
  },
)

export type WebhookInfo = Static<typeof WebhookInfoSchema>
