import { t } from 'elysia'

export const PhotoSizeSchema = t.Object(
  {
    file_id: t.String({
      description: 'Identifier for this file, which can be used to download or reuse the file',
    }),
    file_size: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. File size' }),
    ),
    file_unique_id: t.String({
      description:
        "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
    height: t.Integer({ maximum: 9007199254740991, description: 'Photo height' }),
    width: t.Integer({ maximum: 9007199254740991, description: 'Photo width' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#photosize' },
    description:
      'This object represents one size of a photo or a [file](https://core.telegram.org/bots/api/#document) / [sticker](https://core.telegram.org/bots/api/#sticker) thumbnail.',
  },
)

export const AnimationSchema = t.Object(
  {
    duration: t.Integer({
      maximum: 9007199254740991,
      description: 'Duration of the video in seconds as defined by sender',
    }),
    file_id: t.String({
      description: 'Identifier for this file, which can be used to download or reuse the file',
    }),
    file_name: t.Optional(
      t.String({ description: '*Optional*. Original animation filename as defined by sender' }),
    ),
    file_size: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. File size' }),
    ),
    file_unique_id: t.String({
      description:
        "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
    height: t.Integer({
      maximum: 9007199254740991,
      description: 'Video height as defined by sender',
    }),
    mime_type: t.Optional(
      t.String({ description: '*Optional*. MIME type of the file as defined by sender' }),
    ),
    thumb: t.Optional(PhotoSizeSchema),
    width: t.Integer({
      maximum: 9007199254740991,
      description: 'Video width as defined by sender',
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#animation' },
    description:
      'This object represents an animation file (GIF or H.264/MPEG-4 AVC video without sound).',
  },
)

export const AudioSchema = t.Object(
  {
    duration: t.Integer({
      maximum: 9007199254740991,
      description: 'Duration of the audio in seconds as defined by sender',
    }),
    file_id: t.String({
      description: 'Identifier for this file, which can be used to download or reuse the file',
    }),
    file_name: t.Optional(
      t.String({ description: '*Optional*. Original filename as defined by sender' }),
    ),
    file_size: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. File size' }),
    ),
    file_unique_id: t.String({
      description:
        "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
    mime_type: t.Optional(
      t.String({ description: '*Optional*. MIME type of the file as defined by sender' }),
    ),
    performer: t.Optional(
      t.String({
        description: '*Optional*. Performer of the audio as defined by sender or by audio tags',
      }),
    ),
    thumb: t.Optional(PhotoSizeSchema),
    title: t.Optional(
      t.String({
        description: '*Optional*. Title of the audio as defined by sender or by audio tags',
      }),
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#audio' },
    description:
      'This object represents an audio file to be treated as music by the Telegram clients.',
  },
)

export const BotCommandSchema = t.Object(
  {
    command: t.String({
      description:
        'Text of the command, 1-32 characters. Can contain only lowercase English letters, digits and underscores.',
    }),
    description: t.String({ description: 'Description of the command, 3-256 characters.' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#botcommand' },
    description: 'This object represents a bot command.',
  },
)

export const CallbackGameSchema = t.Unknown()

export const UserSchema = t.Object(
  {
    can_join_groups: t.Optional(
      t.Boolean({
        description:
          '*Optional*. True, if the bot can be invited to groups. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
      }),
    ),
    can_read_all_group_messages: t.Optional(
      t.Boolean({
        description:
          '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
      }),
    ),
    first_name: t.String({ description: "User's or bot's first name" }),
    id: t.Integer({
      maximum: 9007199254740991,
      description: 'Unique identifier for this user or bot',
    }),
    is_bot: t.Boolean({ description: 'True, if this user is a bot' }),
    language_code: t.Optional(
      t.String({
        description:
          "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
      }),
    ),
    last_name: t.Optional(t.String({ description: "*Optional*. User's or bot's last name" })),
    supports_inline_queries: t.Optional(
      t.Boolean({
        description:
          '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
      }),
    ),
    username: t.Optional(t.String({ description: "*Optional*. User's or bot's username" })),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
    description: 'This object represents a Telegram user or bot.',
  },
)

export const MessageEntitySchema = t.Object(
  {
    language: t.Optional(
      t.String({
        description: '*Optional*. For “pre” only, the programming language of the entity text',
      }),
    ),
    length: t.Integer({
      maximum: 9007199254740991,
      description: 'Length of the entity in UTF-16 code units',
    }),
    offset: t.Integer({
      maximum: 9007199254740991,
      description: 'Offset in UTF-16 code units to the start of the entity',
    }),
    type: t.UnionEnum(
      [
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
      ],
      {
        description:
          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
        default: undefined,
      },
    ),
    url: t.Optional(
      t.String({
        description:
          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
      }),
    ),
    user: t.Optional(UserSchema),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#messageentity' },
    description:
      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
  },
)

export const LocationSchema = t.Object(
  {
    heading: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '*Optional*. The direction in which user is moving, in degrees; 1-360. For active live locations only.',
      }),
    ),
    horizontal_accuracy: t.Optional(
      t.Number({
        description:
          '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
      }),
    ),
    latitude: t.Number({ description: 'Latitude as defined by sender' }),
    live_period: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '*Optional*. Time relative to the message sending date, during which the location can be updated, in seconds. For active live locations only.',
      }),
    ),
    longitude: t.Number({ description: 'Longitude as defined by sender' }),
    proximity_alert_radius: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '*Optional*. Maximum distance for proximity alerts about approaching another chat member, in meters. For sent live locations only.',
      }),
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#location' },
    description: 'This object represents a point on the map.',
  },
)

export const ChatLocationSchema = t.Object(
  {
    address: t.String({
      description: 'Location address; 1-64 characters, as defined by the chat owner',
    }),
    location: LocationSchema,
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#chatlocation' },
    description: 'Represents a location to which a chat is connected.',
  },
)

export const ChatPermissionsSchema = t.Object(
  {
    can_add_web_page_previews: t.Optional(
      t.Boolean({
        description:
          '*Optional*. True, if the user is allowed to add web page previews to their messages, implies can\\_send\\_media\\_messages',
      }),
    ),
    can_change_info: t.Optional(
      t.Boolean({
        description:
          '*Optional*. True, if the user is allowed to change the chat title, photo and other settings. Ignored in public supergroups',
      }),
    ),
    can_invite_users: t.Optional(
      t.Boolean({
        description: '*Optional*. True, if the user is allowed to invite new users to the chat',
      }),
    ),
    can_pin_messages: t.Optional(
      t.Boolean({
        description:
          '*Optional*. True, if the user is allowed to pin messages. Ignored in public supergroups',
      }),
    ),
    can_send_media_messages: t.Optional(
      t.Boolean({
        description:
          '*Optional*. True, if the user is allowed to send audios, documents, photos, videos, video notes and voice notes, implies can\\_send\\_messages',
      }),
    ),
    can_send_messages: t.Optional(
      t.Boolean({
        description:
          '*Optional*. True, if the user is allowed to send text messages, contacts, locations and venues',
      }),
    ),
    can_send_other_messages: t.Optional(
      t.Boolean({
        description:
          '*Optional*. True, if the user is allowed to send animations, games, stickers and use inline bots, implies can\\_send\\_media\\_messages',
      }),
    ),
    can_send_polls: t.Optional(
      t.Boolean({
        description:
          '*Optional*. True, if the user is allowed to send polls, implies can\\_send\\_messages',
      }),
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#chatpermissions' },
    description: 'Describes actions that a non-administrator user is allowed to take in a chat.',
  },
)

export const ChatPhotoSchema = t.Object(
  {
    big_file_id: t.String({
      description:
        'File identifier of big (640x640) chat photo. This file\\_id can be used only for photo download and only for as long as the photo is not changed.',
    }),
    big_file_unique_id: t.String({
      description:
        "Unique file identifier of big (640x640) chat photo, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
    small_file_id: t.String({
      description:
        'File identifier of small (160x160) chat photo. This file\\_id can be used only for photo download and only for as long as the photo is not changed.',
    }),
    small_file_unique_id: t.String({
      description:
        "Unique file identifier of small (160x160) chat photo, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#chatphoto' },
    description: 'This object represents a chat photo.',
  },
)

export const ContactSchema = t.Object(
  {
    first_name: t.String({ description: "Contact's first name" }),
    last_name: t.Optional(t.String({ description: "*Optional*. Contact's last name" })),
    phone_number: t.String({ description: "Contact's phone number" }),
    user_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: "*Optional*. Contact's user identifier in Telegram",
      }),
    ),
    vcard: t.Optional(
      t.String({
        description:
          '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard)',
      }),
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#contact' },
    description: 'This object represents a phone contact.',
  },
)

export const DiceSchema = t.Object(
  {
    emoji: t.String({ description: 'Emoji on which the dice throw animation is based' }),
    value: t.Integer({
      maximum: 9007199254740991,
      description:
        'Value of the dice, 1-6 for “<img alt="🎲" src="//telegram.org/img/emoji/40/F09F8EB2.png" height="20" width="20" />” and “<img alt="🎯" src="//telegram.org/img/emoji/40/F09F8EAF.png" height="20" width="20" />” base emoji, 1-5 for “<img alt="🏀" src="//telegram.org/img/emoji/40/F09F8F80.png" height="20" width="20" />” and “<img alt="⚽" src="//telegram.org/img/emoji/40/E29ABD.png" height="20" width="20" />” base emoji, 1-64 for “<img alt="🎰" src="//telegram.org/img/emoji/40/F09F8EB0.png" height="20" width="20" />” base emoji',
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#dice' },
    description: 'This object represents an animated emoji that displays a random value.',
  },
)

export const DocumentSchema = t.Object(
  {
    file_id: t.String({
      description: 'Identifier for this file, which can be used to download or reuse the file',
    }),
    file_name: t.Optional(
      t.String({ description: '*Optional*. Original filename as defined by sender' }),
    ),
    file_size: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. File size' }),
    ),
    file_unique_id: t.String({
      description:
        "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
    mime_type: t.Optional(
      t.String({ description: '*Optional*. MIME type of the file as defined by sender' }),
    ),
    thumb: t.Optional(PhotoSizeSchema),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#document' },
    description:
      'This object represents a general file (as opposed to [photos](https://core.telegram.org/bots/api/#photosize), [voice messages](https://core.telegram.org/bots/api/#voice) and [audio files](https://core.telegram.org/bots/api/#audio)).',
  },
)

export const GameSchema = t.Object(
  {
    animation: t.Optional(AnimationSchema),
    description: t.String({ description: 'Description of the game' }),
    photo: t.Array(PhotoSizeSchema, {
      description: 'Photo that will be displayed in the game message in chats.',
    }),
    text: t.Optional(
      t.String({
        description:
          '*Optional*. Brief description of the game or high scores included in the game message. Can be automatically edited to include current high scores for the game when the bot calls [setGameScore](https://core.telegram.org/bots/api/#setgamescore), or manually edited using [editMessageText](https://core.telegram.org/bots/api/#editmessagetext). 0-4096 characters.',
      }),
    ),
    text_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. Special entities that appear in *text*, such as usernames, URLs, bot commands, etc.',
      }),
    ),
    title: t.String({ description: 'Title of the game' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#game' },
    description:
      'This object represents a game. Use BotFather to create and edit games, their short names will act as unique identifiers.',
  },
)

export const InvoiceSchema = t.Object(
  {
    currency: t.String({
      description: 'Three-letter ISO 4217 [currency](/bots/payments#supported-currencies) code',
    }),
    description: t.String({ description: 'Product description' }),
    start_parameter: t.String({
      description: 'Unique bot deep-linking parameter that can be used to generate this invoice',
    }),
    title: t.String({ description: 'Product name' }),
    total_amount: t.Integer({
      maximum: 9007199254740991,
      description:
        'Total price in the *smallest units* of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#invoice' },
    description: 'This object contains basic information about an invoice.',
  },
)

export const EncryptedCredentialsSchema = t.Object(
  {
    data: t.String({
      description:
        "Base64-encoded encrypted JSON-serialized data with unique user's payload, data hashes and secrets required for [EncryptedPassportElement](https://core.telegram.org/bots/api/#encryptedpassportelement) decryption and authentication",
    }),
    hash: t.String({ description: 'Base64-encoded data hash for data authentication' }),
    secret: t.String({
      description:
        "Base64-encoded secret, encrypted with the bot's public RSA key, required for data decryption",
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#encryptedcredentials' },
    description:
      'Contains data required for decrypting and authenticating [EncryptedPassportElement](https://core.telegram.org/bots/api/#encryptedpassportelement). See the [Telegram Passport Documentation](https://core.telegram.org/passport#receiving-information) for a complete description of the data decryption and authentication processes.',
  },
)

export const PassportFileSchema = t.Object(
  {
    file_date: t.Integer({
      maximum: 9007199254740991,
      description: 'Unix time when the file was uploaded',
    }),
    file_id: t.String({
      description: 'Identifier for this file, which can be used to download or reuse the file',
    }),
    file_size: t.Integer({ maximum: 9007199254740991, description: 'File size' }),
    file_unique_id: t.String({
      description:
        "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportfile' },
    description:
      "This object represents a file uploaded to Telegram Passport. Currently all Telegram Passport files are in JPEG format when decrypted and don't exceed 10MB.",
  },
)

export const EncryptedPassportElementSchema = t.Object(
  {
    data: t.Optional(
      t.String({
        description:
          '*Optional*. Base64-encoded encrypted Telegram Passport element data provided by the user, available for “personal\\_details”, “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport” and “address” types. Can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api/#encryptedcredentials).',
      }),
    ),
    email: t.Optional(
      t.String({
        description: "*Optional*. User's verified email address, available only for “email” type",
      }),
    ),
    files: t.Optional(
      t.Array(PassportFileSchema, {
        description:
          '*Optional*. Array of encrypted files with documents provided by the user, available for “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration” and “temporary\\_registration” types. Files can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api/#encryptedcredentials).',
      }),
    ),
    front_side: t.Optional(PassportFileSchema),
    hash: t.String({
      description:
        'Base64-encoded element hash for using in [PassportElementErrorUnspecified](https://core.telegram.org/bots/api/#passportelementerrorunspecified)',
    }),
    phone_number: t.Optional(
      t.String({
        description:
          "*Optional*. User's verified phone number, available only for “phone\\_number” type",
      }),
    ),
    reverse_side: t.Optional(PassportFileSchema),
    selfie: t.Optional(PassportFileSchema),
    translation: t.Optional(
      t.Array(PassportFileSchema, {
        description:
          '*Optional*. Array of encrypted files with translated versions of documents provided by the user. Available if requested for “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration” and “temporary\\_registration” types. Files can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api/#encryptedcredentials).',
      }),
    ),
    type: t.UnionEnum(
      [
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
      ],
      {
        description:
          'Element type. One of “personal\\_details”, “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “address”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”, “phone\\_number”, “email”.',
        default: undefined,
      },
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#encryptedpassportelement' },
    description:
      'Contains information about documents or other Telegram Passport elements shared with the bot by the user.',
  },
)

export const PassportDataSchema = t.Object(
  {
    credentials: EncryptedCredentialsSchema,
    data: t.Array(EncryptedPassportElementSchema, {
      description:
        'Array with information about documents and other Telegram Passport elements that was shared with the bot',
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportdata' },
    description:
      'Contains information about Telegram Passport data shared with the bot by the user.',
  },
)

export const PollOptionSchema = t.Object(
  {
    text: t.String({ description: 'Option text, 1-100 characters' }),
    voter_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of users that voted for this option',
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#polloption' },
    description: 'This object contains information about one answer option in a poll.',
  },
)

export const PollSchema = t.Object(
  {
    allows_multiple_answers: t.Boolean({
      description: 'True, if the poll allows multiple answers',
    }),
    close_date: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '*Optional*. Point in time (Unix timestamp) when the poll will be automatically closed',
      }),
    ),
    correct_option_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '*Optional*. 0-based identifier of the correct answer option. Available only for polls in the quiz mode, which are closed, or was sent (not forwarded) by the bot or to the private chat with the bot.',
      }),
    ),
    explanation: t.Optional(
      t.String({
        description:
          '*Optional*. Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters',
      }),
    ),
    explanation_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. Special entities like usernames, URLs, bot commands, etc. that appear in the *explanation*',
      }),
    ),
    id: t.String({ description: 'Unique poll identifier' }),
    is_anonymous: t.Boolean({ description: 'True, if the poll is anonymous' }),
    is_closed: t.Boolean({ description: 'True, if the poll is closed' }),
    open_period: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '*Optional*. Amount of time in seconds the poll will be active after creation',
      }),
    ),
    options: t.Array(PollOptionSchema, { description: 'List of poll options' }),
    question: t.String({ description: 'Poll question, 1-255 characters' }),
    total_voter_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of users that voted in the poll',
    }),
    type: t.String({ description: 'Poll type, currently can be “regular” or “quiz”' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#poll' },
    description: 'This object contains information about a poll.',
  },
)

export const ProximityAlertTriggeredSchema = t.Object(
  {
    distance: t.Integer({
      maximum: 9007199254740991,
      description: 'The distance between the users',
    }),
    traveler: UserSchema,
    watcher: UserSchema,
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#proximityalerttriggered' },
    description:
      'This object represents the content of a service message, sent whenever a user in the chat triggers a proximity alert set by another user.',
  },
)

export const LoginUrlSchema = t.Object(
  {
    bot_username: t.Optional(
      t.String({
        description:
          "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
      }),
    ),
    forward_text: t.Optional(
      t.String({ description: '*Optional*. New text of the button in forwarded messages.' }),
    ),
    request_write_access: t.Optional(
      t.Boolean({
        description:
          '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
      }),
    ),
    url: t.String({
      description:
        'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#loginurl' },
    description:
      'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
  },
)

export const InlineKeyboardButtonSchema = t.Object(
  {
    callback_data: t.Optional(
      t.String({
        description:
          '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
      }),
    ),
    callback_game: t.Optional(CallbackGameSchema),
    login_url: t.Optional(LoginUrlSchema),
    pay: t.Optional(
      t.Boolean({
        description:
          '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
      }),
    ),
    switch_inline_query: t.Optional(
      t.String({
        description:
          "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
      }),
    ),
    switch_inline_query_current_chat: t.Optional(
      t.String({
        description:
          "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
      }),
    ),
    text: t.String({ description: 'Label text on the button' }),
    url: t.Optional(
      t.String({
        description: '*Optional*. HTTP or tg:// url to be opened when button is pressed',
      }),
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton' },
    description:
      'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
  },
)

export const InlineKeyboardMarkupSchema = t.Object(
  {
    inline_keyboard: t.Array(t.Array(InlineKeyboardButtonSchema), {
      description:
        'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup' },
    description:
      'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
  },
)

export const MaskPositionSchema = t.Object(
  {
    point: t.UnionEnum(['forehead', 'eyes', 'mouth', 'chin'], {
      description:
        'The part of the face relative to which the mask should be placed. One of “forehead”, “eyes”, “mouth”, or “chin”.',
      default: undefined,
    }),
    scale: t.Number({
      description: 'Mask scaling coefficient. For example, 2.0 means double size.',
    }),
    x_shift: t.Number({
      description:
        'Shift by X-axis measured in widths of the mask scaled to the face size, from left to right. For example, choosing -1.0 will place mask just to the left of the default mask position.',
    }),
    y_shift: t.Number({
      description:
        'Shift by Y-axis measured in heights of the mask scaled to the face size, from top to bottom. For example, 1.0 will place the mask just below the default mask position.',
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#maskposition' },
    description:
      'This object describes the position on faces where a mask should be placed by default.',
  },
)

export const StickerSchema = t.Object(
  {
    emoji: t.Optional(t.String({ description: '*Optional*. Emoji associated with the sticker' })),
    file_id: t.String({
      description: 'Identifier for this file, which can be used to download or reuse the file',
    }),
    file_size: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. File size' }),
    ),
    file_unique_id: t.String({
      description:
        "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
    height: t.Integer({ maximum: 9007199254740991, description: 'Sticker height' }),
    is_animated: t.Boolean({
      description:
        '*True*, if the sticker is [animated](https://telegram.org/blog/animated-stickers)',
    }),
    mask_position: t.Optional(MaskPositionSchema),
    set_name: t.Optional(
      t.String({ description: '*Optional*. Name of the sticker set to which the sticker belongs' }),
    ),
    thumb: t.Optional(PhotoSizeSchema),
    width: t.Integer({ maximum: 9007199254740991, description: 'Sticker width' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#sticker' },
    description: 'This object represents a sticker.',
  },
)

export const ShippingAddressSchema = t.Object(
  {
    city: t.String({ description: 'City' }),
    country_code: t.String({ description: 'ISO 3166-1 alpha-2 country code' }),
    post_code: t.String({ description: 'Address post code' }),
    state: t.String({ description: 'State, if applicable' }),
    street_line1: t.String({ description: 'First line for the address' }),
    street_line2: t.String({ description: 'Second line for the address' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#shippingaddress' },
    description: 'This object represents a shipping address.',
  },
)

export const OrderInfoSchema = t.Object(
  {
    email: t.Optional(t.String({ description: '*Optional*. User email' })),
    name: t.Optional(t.String({ description: '*Optional*. User name' })),
    phone_number: t.Optional(t.String({ description: "*Optional*. User's phone number" })),
    shipping_address: t.Optional(ShippingAddressSchema),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#orderinfo' },
    description: 'This object represents information about an order.',
  },
)

export const SuccessfulPaymentSchema = t.Object(
  {
    currency: t.String({
      description: 'Three-letter ISO 4217 [currency](/bots/payments#supported-currencies) code',
    }),
    invoice_payload: t.String({ description: 'Bot specified invoice payload' }),
    order_info: t.Optional(OrderInfoSchema),
    provider_payment_charge_id: t.String({ description: 'Provider payment identifier' }),
    shipping_option_id: t.Optional(
      t.String({ description: '*Optional*. Identifier of the shipping option chosen by the user' }),
    ),
    telegram_payment_charge_id: t.String({ description: 'Telegram payment identifier' }),
    total_amount: t.Integer({
      maximum: 9007199254740991,
      description:
        'Total price in the *smallest units* of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#successfulpayment' },
    description: 'This object contains basic information about a successful payment.',
  },
)

export const VenueSchema = t.Object(
  {
    address: t.String({ description: 'Address of the venue' }),
    foursquare_id: t.Optional(
      t.String({ description: '*Optional*. Foursquare identifier of the venue' }),
    ),
    foursquare_type: t.Optional(
      t.String({
        description:
          '*Optional*. Foursquare type of the venue. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
      }),
    ),
    google_place_id: t.Optional(
      t.String({ description: '*Optional*. Google Places identifier of the venue' }),
    ),
    google_place_type: t.Optional(
      t.String({
        description:
          '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
      }),
    ),
    location: LocationSchema,
    title: t.String({ description: 'Name of the venue' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#venue' },
    description: 'This object represents a venue.',
  },
)

export const VideoSchema = t.Object(
  {
    duration: t.Integer({
      maximum: 9007199254740991,
      description: 'Duration of the video in seconds as defined by sender',
    }),
    file_id: t.String({
      description: 'Identifier for this file, which can be used to download or reuse the file',
    }),
    file_name: t.Optional(
      t.String({ description: '*Optional*. Original filename as defined by sender' }),
    ),
    file_size: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. File size' }),
    ),
    file_unique_id: t.String({
      description:
        "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
    height: t.Integer({
      maximum: 9007199254740991,
      description: 'Video height as defined by sender',
    }),
    mime_type: t.Optional(
      t.String({ description: '*Optional*. Mime type of a file as defined by sender' }),
    ),
    thumb: t.Optional(PhotoSizeSchema),
    width: t.Integer({
      maximum: 9007199254740991,
      description: 'Video width as defined by sender',
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#video' },
    description: 'This object represents a video file.',
  },
)

export const VideoNoteSchema = t.Object(
  {
    duration: t.Integer({
      maximum: 9007199254740991,
      description: 'Duration of the video in seconds as defined by sender',
    }),
    file_id: t.String({
      description: 'Identifier for this file, which can be used to download or reuse the file',
    }),
    file_size: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. File size' }),
    ),
    file_unique_id: t.String({
      description:
        "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
    length: t.Integer({
      maximum: 9007199254740991,
      description: 'Video width and height (diameter of the video message) as defined by sender',
    }),
    thumb: t.Optional(PhotoSizeSchema),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#videonote' },
    description:
      'This object represents a [video message](https://telegram.org/blog/video-messages-and-telescope) (available in Telegram apps as of [v.4.0](https://telegram.org/blog/video-messages-and-telescope)).',
  },
)

export const VoiceSchema = t.Object(
  {
    duration: t.Integer({
      maximum: 9007199254740991,
      description: 'Duration of the audio in seconds as defined by sender',
    }),
    file_id: t.String({
      description: 'Identifier for this file, which can be used to download or reuse the file',
    }),
    file_size: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. File size' }),
    ),
    file_unique_id: t.String({
      description:
        "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
    mime_type: t.Optional(
      t.String({ description: '*Optional*. MIME type of the file as defined by sender' }),
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#voice' },
    description: 'This object represents a voice note.',
  },
)

export const MessageSchema = t.Recursive((Self) =>
  t.Object(
    {
      animation: t.Optional(AnimationSchema),
      audio: t.Optional(AudioSchema),
      author_signature: t.Optional(
        t.String({
          description:
            '*Optional*. Signature of the post author for messages in channels, or the custom title of an anonymous group administrator',
        }),
      ),
      caption: t.Optional(
        t.String({
          description:
            '*Optional*. Caption for the animation, audio, document, photo, video or voice, 0-1024 characters',
        }),
      ),
      caption_entities: t.Optional(
        t.Array(MessageEntitySchema, {
          description:
            '*Optional*. For messages with a caption, special entities like usernames, URLs, bot commands, etc. that appear in the caption',
        }),
      ),
      channel_chat_created: t.Optional(
        t.Boolean({
          description:
            "*Optional*. Service message: the channel has been created. This field can't be received in a message coming through updates, because bot can't be a member of a channel when it is created. It can only be found in reply\\_to\\_message if someone replies to a very first message in a channel.",
        }),
      ),
      chat: t.Object(
        {
          bio: t.Optional(
            t.String({
              description:
                '*Optional*. Bio of the other party in a private chat. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
            }),
          ),
          can_set_sticker_set: t.Optional(
            t.Boolean({
              description:
                '*Optional*. True, if the bot can change the group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
            }),
          ),
          description: t.Optional(
            t.String({
              description:
                '*Optional*. Description, for groups, supergroups and channel chats. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
            }),
          ),
          first_name: t.Optional(
            t.String({
              description: '*Optional*. First name of the other party in a private chat',
            }),
          ),
          id: t.Integer({
            maximum: 9007199254740991,
            description:
              'Unique identifier for this chat. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
          }),
          invite_link: t.Optional(
            t.String({
              description:
                '*Optional*. Chat invite link, for groups, supergroups and channel chats. Each administrator in a chat generates their own invite links, so the bot must first generate the link using [exportChatInviteLink](https://core.telegram.org/bots/api/#exportchatinvitelink). Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
            }),
          ),
          last_name: t.Optional(
            t.String({ description: '*Optional*. Last name of the other party in a private chat' }),
          ),
          linked_chat_id: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                '*Optional*. Unique identifier for the linked chat, i.e. the discussion group identifier for a channel and vice versa; for supergroups and channel chats. This identifier may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
            }),
          ),
          location: t.Optional(ChatLocationSchema),
          permissions: t.Optional(ChatPermissionsSchema),
          photo: t.Optional(ChatPhotoSchema),
          pinned_message: t.Optional(Self),
          slow_mode_delay: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                '*Optional*. For supergroups, the minimum allowed delay between consecutive messages sent by each unpriviledged user. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
            }),
          ),
          sticker_set_name: t.Optional(
            t.String({
              description:
                '*Optional*. For supergroups, name of group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
            }),
          ),
          title: t.Optional(
            t.String({
              description: '*Optional*. Title, for supergroups, channels and group chats',
            }),
          ),
          type: t.UnionEnum(['private', 'group', 'supergroup', 'channel'], {
            description:
              'Type of chat, can be either “private”, “group”, “supergroup” or “channel”',
            default: undefined,
          }),
          username: t.Optional(
            t.String({
              description:
                '*Optional*. Username, for private chats, supergroups and channels if available',
            }),
          ),
        },
        {
          externalDocs: { url: 'https://core.telegram.org/bots/api/#chat' },
          description: 'This object represents a chat.',
        },
      ),
      connected_website: t.Optional(
        t.String({
          description:
            '*Optional*. The domain name of the website on which the user has logged in. [More about Telegram Login »](/widgets/login)',
        }),
      ),
      contact: t.Optional(ContactSchema),
      date: t.Integer({
        maximum: 9007199254740991,
        description: 'Date the message was sent in Unix time',
      }),
      delete_chat_photo: t.Optional(
        t.Boolean({ description: '*Optional*. Service message: the chat photo was deleted' }),
      ),
      dice: t.Optional(DiceSchema),
      document: t.Optional(DocumentSchema),
      edit_date: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: '*Optional*. Date the message was last edited in Unix time',
        }),
      ),
      entities: t.Optional(
        t.Array(MessageEntitySchema, {
          description:
            '*Optional*. For text messages, special entities like usernames, URLs, bot commands, etc. that appear in the text',
        }),
      ),
      forward_date: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            '*Optional*. For forwarded messages, date the original message was sent in Unix time',
        }),
      ),
      forward_from: t.Optional(UserSchema),
      forward_from_chat: t.Optional(
        t.Object(
          {
            bio: t.Optional(
              t.String({
                description:
                  '*Optional*. Bio of the other party in a private chat. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
              }),
            ),
            can_set_sticker_set: t.Optional(
              t.Boolean({
                description:
                  '*Optional*. True, if the bot can change the group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
              }),
            ),
            description: t.Optional(
              t.String({
                description:
                  '*Optional*. Description, for groups, supergroups and channel chats. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
              }),
            ),
            first_name: t.Optional(
              t.String({
                description: '*Optional*. First name of the other party in a private chat',
              }),
            ),
            id: t.Integer({
              maximum: 9007199254740991,
              description:
                'Unique identifier for this chat. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
            }),
            invite_link: t.Optional(
              t.String({
                description:
                  '*Optional*. Chat invite link, for groups, supergroups and channel chats. Each administrator in a chat generates their own invite links, so the bot must first generate the link using [exportChatInviteLink](https://core.telegram.org/bots/api/#exportchatinvitelink). Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
              }),
            ),
            last_name: t.Optional(
              t.String({
                description: '*Optional*. Last name of the other party in a private chat',
              }),
            ),
            linked_chat_id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  '*Optional*. Unique identifier for the linked chat, i.e. the discussion group identifier for a channel and vice versa; for supergroups and channel chats. This identifier may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
              }),
            ),
            location: t.Optional(ChatLocationSchema),
            permissions: t.Optional(ChatPermissionsSchema),
            photo: t.Optional(ChatPhotoSchema),
            pinned_message: t.Optional(Self),
            slow_mode_delay: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  '*Optional*. For supergroups, the minimum allowed delay between consecutive messages sent by each unpriviledged user. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
              }),
            ),
            sticker_set_name: t.Optional(
              t.String({
                description:
                  '*Optional*. For supergroups, name of group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
              }),
            ),
            title: t.Optional(
              t.String({
                description: '*Optional*. Title, for supergroups, channels and group chats',
              }),
            ),
            type: t.UnionEnum(['private', 'group', 'supergroup', 'channel'], {
              description:
                'Type of chat, can be either “private”, “group”, “supergroup” or “channel”',
              default: undefined,
            }),
            username: t.Optional(
              t.String({
                description:
                  '*Optional*. Username, for private chats, supergroups and channels if available',
              }),
            ),
          },
          {
            externalDocs: { url: 'https://core.telegram.org/bots/api/#chat' },
            description: 'This object represents a chat.',
          },
        ),
      ),
      forward_from_message_id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            '*Optional*. For messages forwarded from channels, identifier of the original message in the channel',
        }),
      ),
      forward_sender_name: t.Optional(
        t.String({
          description:
            "*Optional*. Sender's name for messages forwarded from users who disallow adding a link to their account in forwarded messages",
        }),
      ),
      forward_signature: t.Optional(
        t.String({
          description:
            '*Optional*. For messages forwarded from channels, signature of the post author if present',
        }),
      ),
      from: t.Optional(UserSchema),
      game: t.Optional(GameSchema),
      group_chat_created: t.Optional(
        t.Boolean({ description: '*Optional*. Service message: the group has been created' }),
      ),
      invoice: t.Optional(InvoiceSchema),
      left_chat_member: t.Optional(UserSchema),
      location: t.Optional(LocationSchema),
      media_group_id: t.Optional(
        t.String({
          description:
            '*Optional*. The unique identifier of a media message group this message belongs to',
        }),
      ),
      message_id: t.Integer({
        maximum: 9007199254740991,
        description: 'Unique message identifier inside this chat',
      }),
      migrate_from_chat_id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            '*Optional*. The supergroup has been migrated from a group with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
        }),
      ),
      migrate_to_chat_id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            '*Optional*. The group has been migrated to a supergroup with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
        }),
      ),
      new_chat_members: t.Optional(
        t.Array(UserSchema, {
          description:
            '*Optional*. New members that were added to the group or supergroup and information about them (the bot itself may be one of these members)',
        }),
      ),
      new_chat_photo: t.Optional(
        t.Array(PhotoSizeSchema, {
          description: '*Optional*. A chat photo was change to this value',
        }),
      ),
      new_chat_title: t.Optional(
        t.String({ description: '*Optional*. A chat title was changed to this value' }),
      ),
      passport_data: t.Optional(PassportDataSchema),
      photo: t.Optional(
        t.Array(PhotoSizeSchema, {
          description: '*Optional*. Message is a photo, available sizes of the photo',
        }),
      ),
      pinned_message: t.Optional(Self),
      poll: t.Optional(PollSchema),
      proximity_alert_triggered: t.Optional(ProximityAlertTriggeredSchema),
      reply_markup: t.Optional(InlineKeyboardMarkupSchema),
      reply_to_message: t.Optional(Self),
      sender_chat: t.Optional(
        t.Object(
          {
            bio: t.Optional(
              t.String({
                description:
                  '*Optional*. Bio of the other party in a private chat. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
              }),
            ),
            can_set_sticker_set: t.Optional(
              t.Boolean({
                description:
                  '*Optional*. True, if the bot can change the group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
              }),
            ),
            description: t.Optional(
              t.String({
                description:
                  '*Optional*. Description, for groups, supergroups and channel chats. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
              }),
            ),
            first_name: t.Optional(
              t.String({
                description: '*Optional*. First name of the other party in a private chat',
              }),
            ),
            id: t.Integer({
              maximum: 9007199254740991,
              description:
                'Unique identifier for this chat. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
            }),
            invite_link: t.Optional(
              t.String({
                description:
                  '*Optional*. Chat invite link, for groups, supergroups and channel chats. Each administrator in a chat generates their own invite links, so the bot must first generate the link using [exportChatInviteLink](https://core.telegram.org/bots/api/#exportchatinvitelink). Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
              }),
            ),
            last_name: t.Optional(
              t.String({
                description: '*Optional*. Last name of the other party in a private chat',
              }),
            ),
            linked_chat_id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  '*Optional*. Unique identifier for the linked chat, i.e. the discussion group identifier for a channel and vice versa; for supergroups and channel chats. This identifier may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
              }),
            ),
            location: t.Optional(ChatLocationSchema),
            permissions: t.Optional(ChatPermissionsSchema),
            photo: t.Optional(ChatPhotoSchema),
            pinned_message: t.Optional(Self),
            slow_mode_delay: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  '*Optional*. For supergroups, the minimum allowed delay between consecutive messages sent by each unpriviledged user. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
              }),
            ),
            sticker_set_name: t.Optional(
              t.String({
                description:
                  '*Optional*. For supergroups, name of group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
              }),
            ),
            title: t.Optional(
              t.String({
                description: '*Optional*. Title, for supergroups, channels and group chats',
              }),
            ),
            type: t.UnionEnum(['private', 'group', 'supergroup', 'channel'], {
              description:
                'Type of chat, can be either “private”, “group”, “supergroup” or “channel”',
              default: undefined,
            }),
            username: t.Optional(
              t.String({
                description:
                  '*Optional*. Username, for private chats, supergroups and channels if available',
              }),
            ),
          },
          {
            externalDocs: { url: 'https://core.telegram.org/bots/api/#chat' },
            description: 'This object represents a chat.',
          },
        ),
      ),
      sticker: t.Optional(StickerSchema),
      successful_payment: t.Optional(SuccessfulPaymentSchema),
      supergroup_chat_created: t.Optional(
        t.Boolean({
          description:
            "*Optional*. Service message: the supergroup has been created. This field can't be received in a message coming through updates, because bot can't be a member of a supergroup when it is created. It can only be found in reply\\_to\\_message if someone replies to a very first message in a directly created supergroup.",
        }),
      ),
      text: t.Optional(
        t.String({
          description:
            '*Optional*. For text messages, the actual UTF-8 text of the message, 0-4096 characters',
        }),
      ),
      venue: t.Optional(VenueSchema),
      via_bot: t.Optional(UserSchema),
      video: t.Optional(VideoSchema),
      video_note: t.Optional(VideoNoteSchema),
      voice: t.Optional(VoiceSchema),
    },
    {
      externalDocs: { url: 'https://core.telegram.org/bots/api/#message' },
      description: 'This object represents a message.',
    },
  ),
)

export const ChatSchema = t.Object(
  {
    bio: t.Optional(
      t.String({
        description:
          '*Optional*. Bio of the other party in a private chat. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      }),
    ),
    can_set_sticker_set: t.Optional(
      t.Boolean({
        description:
          '*Optional*. True, if the bot can change the group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          '*Optional*. Description, for groups, supergroups and channel chats. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      }),
    ),
    first_name: t.Optional(
      t.String({ description: '*Optional*. First name of the other party in a private chat' }),
    ),
    id: t.Integer({
      maximum: 9007199254740991,
      description:
        'Unique identifier for this chat. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
    }),
    invite_link: t.Optional(
      t.String({
        description:
          '*Optional*. Chat invite link, for groups, supergroups and channel chats. Each administrator in a chat generates their own invite links, so the bot must first generate the link using [exportChatInviteLink](https://core.telegram.org/bots/api/#exportchatinvitelink). Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      }),
    ),
    last_name: t.Optional(
      t.String({ description: '*Optional*. Last name of the other party in a private chat' }),
    ),
    linked_chat_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '*Optional*. Unique identifier for the linked chat, i.e. the discussion group identifier for a channel and vice versa; for supergroups and channel chats. This identifier may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      }),
    ),
    location: t.Optional(ChatLocationSchema),
    permissions: t.Optional(ChatPermissionsSchema),
    photo: t.Optional(ChatPhotoSchema),
    pinned_message: t.Optional(MessageSchema),
    slow_mode_delay: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '*Optional*. For supergroups, the minimum allowed delay between consecutive messages sent by each unpriviledged user. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      }),
    ),
    sticker_set_name: t.Optional(
      t.String({
        description:
          '*Optional*. For supergroups, name of group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      }),
    ),
    title: t.Optional(
      t.String({ description: '*Optional*. Title, for supergroups, channels and group chats' }),
    ),
    type: t.UnionEnum(['private', 'group', 'supergroup', 'channel'], {
      description: 'Type of chat, can be either “private”, “group”, “supergroup” or “channel”',
      default: undefined,
    }),
    username: t.Optional(
      t.String({
        description:
          '*Optional*. Username, for private chats, supergroups and channels if available',
      }),
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#chat' },
    description: 'This object represents a chat.',
  },
)

export const CallbackQuerySchema = t.Object(
  {
    chat_instance: t.String({
      description:
        'Global identifier, uniquely corresponding to the chat to which the message with the callback button was sent. Useful for high scores in [games](https://core.telegram.org/bots/api/#games).',
    }),
    data: t.Optional(
      t.String({
        description:
          '*Optional*. Data associated with the callback button. Be aware that a bad client can send arbitrary data in this field.',
      }),
    ),
    from: UserSchema,
    game_short_name: t.Optional(
      t.String({
        description:
          '*Optional*. Short name of a [Game](https://core.telegram.org/bots/api/#games) to be returned, serves as the unique identifier for the game',
      }),
    ),
    id: t.String({ description: 'Unique identifier for this query' }),
    inline_message_id: t.Optional(
      t.String({
        description:
          '*Optional*. Identifier of the message sent via the bot in inline mode, that originated the query.',
      }),
    ),
    message: t.Optional(MessageSchema),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#callbackquery' },
    description:
      'This object represents an incoming callback query from a callback button in an [inline keyboard](/bots#inline-keyboards-and-on-the-fly-updating). If the button that originated the query was attached to a message sent by the bot, the field *message* will be present. If the button was attached to a message sent via the bot (in [inline mode](https://core.telegram.org/bots/api/#inline-mode)), the field *inline\\_message\\_id* will be present. Exactly one of the fields *data* or *game\\_short\\_name* will be present.',
  },
)

export const ChatMemberSchema = t.Object(
  {
    can_add_web_page_previews: t.Optional(
      t.Boolean({
        description:
          '*Optional*. Restricted only. True, if the user is allowed to add web page previews to their messages',
      }),
    ),
    can_be_edited: t.Optional(
      t.Boolean({
        description:
          '*Optional*. Administrators only. True, if the bot is allowed to edit administrator privileges of that user',
      }),
    ),
    can_change_info: t.Optional(
      t.Boolean({
        description:
          '*Optional*. Administrators and restricted only. True, if the user is allowed to change the chat title, photo and other settings',
      }),
    ),
    can_delete_messages: t.Optional(
      t.Boolean({
        description:
          '*Optional*. Administrators only. True, if the administrator can delete messages of other users',
      }),
    ),
    can_edit_messages: t.Optional(
      t.Boolean({
        description:
          '*Optional*. Administrators only. True, if the administrator can edit messages of other users and can pin messages; channels only',
      }),
    ),
    can_invite_users: t.Optional(
      t.Boolean({
        description:
          '*Optional*. Administrators and restricted only. True, if the user is allowed to invite new users to the chat',
      }),
    ),
    can_pin_messages: t.Optional(
      t.Boolean({
        description:
          '*Optional*. Administrators and restricted only. True, if the user is allowed to pin messages; groups and supergroups only',
      }),
    ),
    can_post_messages: t.Optional(
      t.Boolean({
        description:
          '*Optional*. Administrators only. True, if the administrator can post in the channel; channels only',
      }),
    ),
    can_promote_members: t.Optional(
      t.Boolean({
        description:
          '*Optional*. Administrators only. True, if the administrator can add new administrators with a subset of their own privileges or demote administrators that he has promoted, directly or indirectly (promoted by administrators that were appointed by the user)',
      }),
    ),
    can_restrict_members: t.Optional(
      t.Boolean({
        description:
          '*Optional*. Administrators only. True, if the administrator can restrict, ban or unban chat members',
      }),
    ),
    can_send_media_messages: t.Optional(
      t.Boolean({
        description:
          '*Optional*. Restricted only. True, if the user is allowed to send audios, documents, photos, videos, video notes and voice notes',
      }),
    ),
    can_send_messages: t.Optional(
      t.Boolean({
        description:
          '*Optional*. Restricted only. True, if the user is allowed to send text messages, contacts, locations and venues',
      }),
    ),
    can_send_other_messages: t.Optional(
      t.Boolean({
        description:
          '*Optional*. Restricted only. True, if the user is allowed to send animations, games, stickers and use inline bots',
      }),
    ),
    can_send_polls: t.Optional(
      t.Boolean({
        description: '*Optional*. Restricted only. True, if the user is allowed to send polls',
      }),
    ),
    custom_title: t.Optional(
      t.String({
        description: '*Optional*. Owner and administrators only. Custom title for this user',
      }),
    ),
    is_anonymous: t.Optional(
      t.Boolean({
        description:
          "*Optional*. Owner and administrators only. True, if the user's presence in the chat is hidden",
      }),
    ),
    is_member: t.Optional(
      t.Boolean({
        description:
          '*Optional*. Restricted only. True, if the user is a member of the chat at the moment of the request',
      }),
    ),
    status: t.UnionEnum(['creator', 'administrator', 'member', 'restricted', 'left', 'kicked'], {
      description:
        "The member's status in the chat. Can be “creator”, “administrator”, “member”, “restricted”, “left” or “kicked”",
      default: undefined,
    }),
    until_date: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '*Optional*. Restricted and kicked only. Date when restrictions will be lifted for this user; unix time',
      }),
    ),
    user: UserSchema,
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#chatmember' },
    description: 'This object contains information about one member of a chat.',
  },
)

export const ChosenInlineResultSchema = t.Object(
  {
    from: UserSchema,
    inline_message_id: t.Optional(
      t.String({
        description:
          '*Optional*. Identifier of the sent inline message. Available only if there is an [inline keyboard](https://core.telegram.org/bots/api/#inlinekeyboardmarkup) attached to the message. Will be also received in [callback queries](https://core.telegram.org/bots/api/#callbackquery) and can be used to [edit](https://core.telegram.org/bots/api/#updating-messages) the message.',
      }),
    ),
    location: t.Optional(LocationSchema),
    query: t.String({ description: 'The query that was used to obtain the result' }),
    result_id: t.String({ description: 'The unique identifier for the result that was chosen' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#choseninlineresult' },
    description:
      'Represents a [result](https://core.telegram.org/bots/api/#inlinequeryresult) of an inline query that was chosen by the user and sent to their chat partner.',
  },
)

export const ResponseParametersSchema = t.Object(
  {
    migrate_to_chat_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '*Optional*. The group has been migrated to a supergroup with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
      }),
    ),
    retry_after: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '*Optional*. In case of exceeding flood control, the number of seconds left to wait before the request can be repeated',
      }),
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#responseparameters' },
    description: 'Contains information about why a request was unsuccessful.',
  },
)

export const ErrorSchema = t.Object({
  description: t.String(),
  error_code: t.Integer({ maximum: 9007199254740991 }),
  ok: t.Boolean({ default: false }),
  parameters: t.Optional(ResponseParametersSchema),
})

export const FileSchema = t.Object(
  {
    file_id: t.String({
      description: 'Identifier for this file, which can be used to download or reuse the file',
    }),
    file_path: t.Optional(
      t.String({
        description:
          '*Optional*. File path. Use `https://api.telegram.org/file/bot<token>/<file_path>` to get the file.',
      }),
    ),
    file_size: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. File size, if known' }),
    ),
    file_unique_id: t.String({
      description:
        "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#file' },
    description:
      'This object represents a file ready to be downloaded. The file can be downloaded via the link `https://api.telegram.org/file/bot<token>/<file_path>`. It is guaranteed that the link will be valid for at least 1 hour. When the link expires, a new one can be requested by calling [getFile](https://core.telegram.org/bots/api/#getfile).\n\nMaximum file size to download is 20 MB',
  },
)

export const ForceReplySchema = t.Object(
  {
    force_reply: t.Boolean({
      description:
        "Shows reply interface to the user, as if they manually selected the bot's message and tapped 'Reply'",
    }),
    selective: t.Optional(
      t.Boolean({
        description:
          "*Optional*. Use this parameter if you want to force reply from specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.",
      }),
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#forcereply' },
    description:
      "Upon receiving a message with this object, Telegram clients will display a reply interface to the user (act as if the user has selected the bot's message and tapped 'Reply'). This can be extremely useful if you want to create user-friendly step-by-step interfaces without having to sacrifice [privacy mode](/bots#privacy-mode).",
  },
)

export const GameHighScoreSchema = t.Object(
  {
    position: t.Integer({
      maximum: 9007199254740991,
      description: 'Position in high score table for the game',
    }),
    score: t.Integer({ maximum: 9007199254740991, description: 'Score' }),
    user: UserSchema,
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#gamehighscore' },
    description: 'This object represents one row of the high scores table for a game.',
  },
)

export const InlineQuerySchema = t.Object(
  {
    from: UserSchema,
    id: t.String({ description: 'Unique identifier for this query' }),
    location: t.Optional(LocationSchema),
    offset: t.String({
      description: 'Offset of the results to be returned, can be controlled by the bot',
    }),
    query: t.String({ description: 'Text of the query (up to 256 characters)' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequery' },
    description:
      'This object represents an incoming inline query. When the user sends an empty query, your bot could return some default or trending results.',
  },
)

export const InputTextMessageContentSchema = t.Object(
  {
    disable_web_page_preview: t.Optional(
      t.Boolean({
        description: '*Optional*. Disables link previews for links in the sent message',
      }),
    ),
    entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
      }),
    ),
    message_text: t.String({ description: 'Text of the message to be sent, 1-4096 characters' }),
    parse_mode: t.Optional(
      t.String({
        description:
          '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent' },
    description:
      'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
  },
)

export const InputLocationMessageContentSchema = t.Object(
  {
    heading: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
      }),
    ),
    horizontal_accuracy: t.Optional(
      t.Number({
        description:
          '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
      }),
    ),
    latitude: t.Number({ description: 'Latitude of the location in degrees' }),
    live_period: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
      }),
    ),
    longitude: t.Number({ description: 'Longitude of the location in degrees' }),
    proximity_alert_radius: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
      }),
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent' },
    description:
      'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
  },
)

export const InputVenueMessageContentSchema = t.Object(
  {
    address: t.String({ description: 'Address of the venue' }),
    foursquare_id: t.Optional(
      t.String({ description: '*Optional*. Foursquare identifier of the venue, if known' }),
    ),
    foursquare_type: t.Optional(
      t.String({
        description:
          '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
      }),
    ),
    google_place_id: t.Optional(
      t.String({ description: '*Optional*. Google Places identifier of the venue' }),
    ),
    google_place_type: t.Optional(
      t.String({
        description:
          '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
      }),
    ),
    latitude: t.Number({ description: 'Latitude of the venue in degrees' }),
    longitude: t.Number({ description: 'Longitude of the venue in degrees' }),
    title: t.String({ description: 'Name of the venue' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent' },
    description:
      'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
  },
)

export const InputContactMessageContentSchema = t.Object(
  {
    first_name: t.String({ description: "Contact's first name" }),
    last_name: t.Optional(t.String({ description: "*Optional*. Contact's last name" })),
    phone_number: t.String({ description: "Contact's phone number" }),
    vcard: t.Optional(
      t.String({
        description:
          '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
      }),
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputcontactmessagecontent' },
    description:
      'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a contact message to be sent as the result of an inline query.',
  },
)

export const InputMessageContentSchema = t.Union(
  [
    InputTextMessageContentSchema,
    InputLocationMessageContentSchema,
    InputVenueMessageContentSchema,
    InputContactMessageContentSchema,
  ],
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmessagecontent' },
    description:
      'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
  },
)

export const InlineQueryResultCachedAudioSchema = t.Object(
  {
    audio_file_id: t.String({ description: 'A valid file identifier for the audio file' }),
    caption: t.Optional(
      t.String({ description: '*Optional*. Caption, 0-1024 characters after entities parsing' }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    id: t.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: t.Optional(InputMessageContentSchema),
    parse_mode: t.Optional(
      t.String({
        description:
          '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    type: t.String({ description: 'Type of the result, must be *audio*' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedaudio' },
    description:
      'Represents a link to an MP3 audio file stored on the Telegram servers. By default, this audio file will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the audio.',
  },
)

export const InlineQueryResultCachedDocumentSchema = t.Object(
  {
    caption: t.Optional(
      t.String({
        description:
          '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    description: t.Optional(
      t.String({ description: '*Optional*. Short description of the result' }),
    ),
    document_file_id: t.String({ description: 'A valid file identifier for the file' }),
    id: t.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: t.Optional(InputMessageContentSchema),
    parse_mode: t.Optional(
      t.String({
        description:
          '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    title: t.String({ description: 'Title for the result' }),
    type: t.String({ description: 'Type of the result, must be *document*' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcacheddocument' },
    description:
      'Represents a link to a file stored on the Telegram servers. By default, this file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the file.',
  },
)

export const InlineQueryResultCachedGifSchema = t.Object(
  {
    caption: t.Optional(
      t.String({
        description:
          '*Optional*. Caption of the GIF file to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    gif_file_id: t.String({ description: 'A valid file identifier for the GIF file' }),
    id: t.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: t.Optional(InputMessageContentSchema),
    parse_mode: t.Optional(
      t.String({
        description:
          '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    title: t.Optional(t.String({ description: '*Optional*. Title for the result' })),
    type: t.String({ description: 'Type of the result, must be *gif*' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedgif' },
    description:
      'Represents a link to an animated GIF file stored on the Telegram servers. By default, this animated GIF file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with specified content instead of the animation.',
  },
)

export const InlineQueryResultCachedMpeg4GifSchema = t.Object(
  {
    caption: t.Optional(
      t.String({
        description:
          '*Optional*. Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    id: t.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: t.Optional(InputMessageContentSchema),
    mpeg4_file_id: t.String({ description: 'A valid file identifier for the MP4 file' }),
    parse_mode: t.Optional(
      t.String({
        description:
          '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    title: t.Optional(t.String({ description: '*Optional*. Title for the result' })),
    type: t.String({ description: 'Type of the result, must be *mpeg4\\_gif*' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedmpeg4gif' },
    description:
      'Represents a link to a video animation (H.264/MPEG-4 AVC video without sound) stored on the Telegram servers. By default, this animated MPEG-4 file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
  },
)

export const InlineQueryResultCachedPhotoSchema = t.Object(
  {
    caption: t.Optional(
      t.String({
        description:
          '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    description: t.Optional(
      t.String({ description: '*Optional*. Short description of the result' }),
    ),
    id: t.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: t.Optional(InputMessageContentSchema),
    parse_mode: t.Optional(
      t.String({
        description:
          '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    photo_file_id: t.String({ description: 'A valid file identifier of the photo' }),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    title: t.Optional(t.String({ description: '*Optional*. Title for the result' })),
    type: t.String({ description: 'Type of the result, must be *photo*' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedphoto' },
    description:
      'Represents a link to a photo stored on the Telegram servers. By default, this photo will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the photo.',
  },
)

export const InlineQueryResultCachedStickerSchema = t.Object(
  {
    id: t.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: t.Optional(InputMessageContentSchema),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    sticker_file_id: t.String({ description: 'A valid file identifier of the sticker' }),
    type: t.String({ description: 'Type of the result, must be *sticker*' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedsticker' },
    description:
      'Represents a link to a sticker stored on the Telegram servers. By default, this sticker will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the sticker.',
  },
)

export const InlineQueryResultCachedVideoSchema = t.Object(
  {
    caption: t.Optional(
      t.String({
        description:
          '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    description: t.Optional(
      t.String({ description: '*Optional*. Short description of the result' }),
    ),
    id: t.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: t.Optional(InputMessageContentSchema),
    parse_mode: t.Optional(
      t.String({
        description:
          '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    title: t.String({ description: 'Title for the result' }),
    type: t.String({ description: 'Type of the result, must be *video*' }),
    video_file_id: t.String({ description: 'A valid file identifier for the video file' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedvideo' },
    description:
      'Represents a link to a video file stored on the Telegram servers. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the video.',
  },
)

export const InlineQueryResultCachedVoiceSchema = t.Object(
  {
    caption: t.Optional(
      t.String({ description: '*Optional*. Caption, 0-1024 characters after entities parsing' }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    id: t.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: t.Optional(InputMessageContentSchema),
    parse_mode: t.Optional(
      t.String({
        description:
          '*Optional*. Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    title: t.String({ description: 'Voice message title' }),
    type: t.String({ description: 'Type of the result, must be *voice*' }),
    voice_file_id: t.String({ description: 'A valid file identifier for the voice message' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedvoice' },
    description:
      'Represents a link to a voice message stored on the Telegram servers. By default, this voice message will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the voice message.',
  },
)

export const InlineQueryResultArticleSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: '*Optional*. Short description of the result' }),
    ),
    hide_url: t.Optional(
      t.Boolean({
        description:
          "*Optional*. Pass *True*, if you don't want the URL to be shown in the message",
      }),
    ),
    id: t.String({ description: 'Unique identifier for this result, 1-64 Bytes' }),
    input_message_content: InputMessageContentSchema,
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    thumb_height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Thumbnail height' }),
    ),
    thumb_url: t.Optional(
      t.String({ description: '*Optional*. Url of the thumbnail for the result' }),
    ),
    thumb_width: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Thumbnail width' }),
    ),
    title: t.String({ description: 'Title of the result' }),
    type: t.String({ description: 'Type of the result, must be *article*' }),
    url: t.Optional(t.String({ description: '*Optional*. URL of the result' })),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultarticle' },
    description: 'Represents a link to an article or web page.',
  },
)

export const InlineQueryResultAudioSchema = t.Object(
  {
    audio_duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '*Optional*. Audio duration in seconds',
      }),
    ),
    audio_url: t.String({ description: 'A valid URL for the audio file' }),
    caption: t.Optional(
      t.String({ description: '*Optional*. Caption, 0-1024 characters after entities parsing' }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    id: t.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: t.Optional(InputMessageContentSchema),
    parse_mode: t.Optional(
      t.String({
        description:
          '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    performer: t.Optional(t.String({ description: '*Optional*. Performer' })),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    title: t.String({ description: 'Title' }),
    type: t.String({ description: 'Type of the result, must be *audio*' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultaudio' },
    description:
      'Represents a link to an MP3 audio file. By default, this audio file will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the audio.',
  },
)

export const InlineQueryResultContactSchema = t.Object(
  {
    first_name: t.String({ description: "Contact's first name" }),
    id: t.String({ description: 'Unique identifier for this result, 1-64 Bytes' }),
    input_message_content: t.Optional(InputMessageContentSchema),
    last_name: t.Optional(t.String({ description: "*Optional*. Contact's last name" })),
    phone_number: t.String({ description: "Contact's phone number" }),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    thumb_height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Thumbnail height' }),
    ),
    thumb_url: t.Optional(
      t.String({ description: '*Optional*. Url of the thumbnail for the result' }),
    ),
    thumb_width: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Thumbnail width' }),
    ),
    type: t.String({ description: 'Type of the result, must be *contact*' }),
    vcard: t.Optional(
      t.String({
        description:
          '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
      }),
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcontact' },
    description:
      'Represents a contact with a phone number. By default, this contact will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the contact.',
  },
)

export const InlineQueryResultGameSchema = t.Object(
  {
    game_short_name: t.String({ description: 'Short name of the game' }),
    id: t.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    type: t.String({ description: 'Type of the result, must be *game*' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultgame' },
    description: 'Represents a [Game](https://core.telegram.org/bots/api/#games).',
  },
)

export const InlineQueryResultDocumentSchema = t.Object(
  {
    caption: t.Optional(
      t.String({
        description:
          '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    description: t.Optional(
      t.String({ description: '*Optional*. Short description of the result' }),
    ),
    document_url: t.String({ description: 'A valid URL for the file' }),
    id: t.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: t.Optional(InputMessageContentSchema),
    mime_type: t.UnionEnum(['application/pdf', 'application/zip'], {
      description:
        'Mime type of the content of the file, either “application/pdf” or “application/zip”',
      default: undefined,
    }),
    parse_mode: t.Optional(
      t.String({
        description:
          '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    thumb_height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Thumbnail height' }),
    ),
    thumb_url: t.Optional(
      t.String({ description: '*Optional*. URL of the thumbnail (jpeg only) for the file' }),
    ),
    thumb_width: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Thumbnail width' }),
    ),
    title: t.String({ description: 'Title for the result' }),
    type: t.String({ description: 'Type of the result, must be *document*' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultdocument' },
    description:
      'Represents a link to a file. By default, this file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the file. Currently, only **.PDF** and **.ZIP** files can be sent using this method.',
  },
)

export const InlineQueryResultGifSchema = t.Object(
  {
    caption: t.Optional(
      t.String({
        description:
          '*Optional*. Caption of the GIF file to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    gif_duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Duration of the GIF' }),
    ),
    gif_height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Height of the GIF' }),
    ),
    gif_url: t.String({
      description: 'A valid URL for the GIF file. File size must not exceed 1MB',
    }),
    gif_width: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Width of the GIF' }),
    ),
    id: t.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: t.Optional(InputMessageContentSchema),
    parse_mode: t.Optional(
      t.String({
        description:
          '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    thumb_mime_type: t.Optional(
      t.UnionEnum(['image/jpeg', 'image/gif', 'video/mp4'], {
        description:
          '*Optional*. MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”',
        default: 'image/jpeg',
      }),
    ),
    thumb_url: t.String({
      description: 'URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result',
    }),
    title: t.Optional(t.String({ description: '*Optional*. Title for the result' })),
    type: t.String({ description: 'Type of the result, must be *gif*' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultgif' },
    description:
      'Represents a link to an animated GIF file. By default, this animated GIF file will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
  },
)

export const InlineQueryResultLocationSchema = t.Object(
  {
    heading: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
      }),
    ),
    horizontal_accuracy: t.Optional(
      t.Number({
        description:
          '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
      }),
    ),
    id: t.String({ description: 'Unique identifier for this result, 1-64 Bytes' }),
    input_message_content: t.Optional(InputMessageContentSchema),
    latitude: t.Number({ description: 'Location latitude in degrees' }),
    live_period: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
      }),
    ),
    longitude: t.Number({ description: 'Location longitude in degrees' }),
    proximity_alert_radius: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
      }),
    ),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    thumb_height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Thumbnail height' }),
    ),
    thumb_url: t.Optional(
      t.String({ description: '*Optional*. Url of the thumbnail for the result' }),
    ),
    thumb_width: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Thumbnail width' }),
    ),
    title: t.String({ description: 'Location title' }),
    type: t.String({ description: 'Type of the result, must be *location*' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultlocation' },
    description:
      'Represents a location on a map. By default, the location will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the location.',
  },
)

export const InlineQueryResultMpeg4GifSchema = t.Object(
  {
    caption: t.Optional(
      t.String({
        description:
          '*Optional*. Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    id: t.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: t.Optional(InputMessageContentSchema),
    mpeg4_duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Video duration' }),
    ),
    mpeg4_height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Video height' }),
    ),
    mpeg4_url: t.String({
      description: 'A valid URL for the MP4 file. File size must not exceed 1MB',
    }),
    mpeg4_width: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Video width' }),
    ),
    parse_mode: t.Optional(
      t.String({
        description:
          '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    thumb_mime_type: t.Optional(
      t.UnionEnum(['image/jpeg', 'image/gif', 'video/mp4'], {
        description:
          '*Optional*. MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”',
        default: 'image/jpeg',
      }),
    ),
    thumb_url: t.String({
      description: 'URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result',
    }),
    title: t.Optional(t.String({ description: '*Optional*. Title for the result' })),
    type: t.String({ description: 'Type of the result, must be *mpeg4\\_gif*' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultmpeg4gif' },
    description:
      'Represents a link to a video animation (H.264/MPEG-4 AVC video without sound). By default, this animated MPEG-4 file will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
  },
)

export const InlineQueryResultPhotoSchema = t.Object(
  {
    caption: t.Optional(
      t.String({
        description:
          '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    description: t.Optional(
      t.String({ description: '*Optional*. Short description of the result' }),
    ),
    id: t.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: t.Optional(InputMessageContentSchema),
    parse_mode: t.Optional(
      t.String({
        description:
          '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    photo_height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Height of the photo' }),
    ),
    photo_url: t.String({
      description:
        'A valid URL of the photo. Photo must be in **jpeg** format. Photo size must not exceed 5MB',
    }),
    photo_width: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Width of the photo' }),
    ),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    thumb_url: t.String({ description: 'URL of the thumbnail for the photo' }),
    title: t.Optional(t.String({ description: '*Optional*. Title for the result' })),
    type: t.String({ description: 'Type of the result, must be *photo*' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultphoto' },
    description:
      'Represents a link to a photo. By default, this photo will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the photo.',
  },
)

export const InlineQueryResultVenueSchema = t.Object(
  {
    address: t.String({ description: 'Address of the venue' }),
    foursquare_id: t.Optional(
      t.String({ description: '*Optional*. Foursquare identifier of the venue if known' }),
    ),
    foursquare_type: t.Optional(
      t.String({
        description:
          '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
      }),
    ),
    google_place_id: t.Optional(
      t.String({ description: '*Optional*. Google Places identifier of the venue' }),
    ),
    google_place_type: t.Optional(
      t.String({
        description:
          '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
      }),
    ),
    id: t.String({ description: 'Unique identifier for this result, 1-64 Bytes' }),
    input_message_content: t.Optional(InputMessageContentSchema),
    latitude: t.Number({ description: 'Latitude of the venue location in degrees' }),
    longitude: t.Number({ description: 'Longitude of the venue location in degrees' }),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    thumb_height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Thumbnail height' }),
    ),
    thumb_url: t.Optional(
      t.String({ description: '*Optional*. Url of the thumbnail for the result' }),
    ),
    thumb_width: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Thumbnail width' }),
    ),
    title: t.String({ description: 'Title of the venue' }),
    type: t.String({ description: 'Type of the result, must be *venue*' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultvenue' },
    description:
      'Represents a venue. By default, the venue will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the venue.',
  },
)

export const InlineQueryResultVideoSchema = t.Object(
  {
    caption: t.Optional(
      t.String({
        description:
          '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    description: t.Optional(
      t.String({ description: '*Optional*. Short description of the result' }),
    ),
    id: t.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: t.Optional(InputMessageContentSchema),
    mime_type: t.String({
      description: 'Mime type of the content of video url, “text/html” or “video/mp4”',
    }),
    parse_mode: t.Optional(
      t.String({
        description:
          '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    thumb_url: t.String({ description: 'URL of the thumbnail (jpeg only) for the video' }),
    title: t.String({ description: 'Title for the result' }),
    type: t.String({ description: 'Type of the result, must be *video*' }),
    video_duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '*Optional*. Video duration in seconds',
      }),
    ),
    video_height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Video height' }),
    ),
    video_url: t.String({ description: 'A valid URL for the embedded video player or video file' }),
    video_width: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Video width' }),
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultvideo' },
    description:
      'Represents a link to a page containing an embedded video player or a video file. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the video.\n\nIf an InlineQueryResultVideo message contains an embedded video (e.g., YouTube), you **must** replace its content using *input\\_message\\_content*.',
  },
)

export const InlineQueryResultVoiceSchema = t.Object(
  {
    caption: t.Optional(
      t.String({ description: '*Optional*. Caption, 0-1024 characters after entities parsing' }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    id: t.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: t.Optional(InputMessageContentSchema),
    parse_mode: t.Optional(
      t.String({
        description:
          '*Optional*. Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
    title: t.String({ description: 'Recording title' }),
    type: t.String({ description: 'Type of the result, must be *voice*' }),
    voice_duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '*Optional*. Recording duration in seconds',
      }),
    ),
    voice_url: t.String({ description: 'A valid URL for the voice recording' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultvoice' },
    description:
      'Represents a link to a voice recording in an .OGG container encoded with OPUS. By default, this voice recording will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the the voice message.',
  },
)

export const InlineQueryResultSchema = t.Union(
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
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresult' },
    description:
      'This object represents one result of an inline query. Telegram clients currently support results of the following 20 types:',
  },
)

export const InputFileSchema = t.Unknown()

export const InputMediaAnimationSchema = t.Object(
  {
    caption: t.Optional(
      t.String({
        description:
          '*Optional*. Caption of the animation to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Animation duration' }),
    ),
    height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Animation height' }),
    ),
    media: t.String({
      description:
        'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
    }),
    parse_mode: t.Optional(
      t.String({
        description:
          '*Optional*. Mode for parsing entities in the animation caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    thumb: t.Optional(
      t.Union([InputFileSchema, t.String()], {
        description:
          "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
      }),
    ),
    type: t.String({ description: 'Type of the result, must be *animation*' }),
    width: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Animation width' }),
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaanimation' },
    description:
      'Represents an animation file (GIF or H.264/MPEG-4 AVC video without sound) to be sent.',
  },
)

export const InputMediaDocumentSchema = t.Object(
  {
    caption: t.Optional(
      t.String({
        description:
          '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    disable_content_type_detection: t.Optional(
      t.Boolean({
        description:
          '*Optional*. Disables automatic server-side content type detection for files uploaded using multipart/form-data. Always true, if the document is sent as part of an album.',
      }),
    ),
    media: t.String({
      description:
        'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
    }),
    parse_mode: t.Optional(
      t.String({
        description:
          '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    thumb: t.Optional(
      t.Union([InputFileSchema, t.String()], {
        description:
          "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
      }),
    ),
    type: t.String({ description: 'Type of the result, must be *document*' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediadocument' },
    description: 'Represents a general file to be sent.',
  },
)

export const InputMediaAudioSchema = t.Object(
  {
    caption: t.Optional(
      t.String({
        description:
          '*Optional*. Caption of the audio to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '*Optional*. Duration of the audio in seconds',
      }),
    ),
    media: t.String({
      description:
        'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
    }),
    parse_mode: t.Optional(
      t.String({
        description:
          '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    performer: t.Optional(t.String({ description: '*Optional*. Performer of the audio' })),
    thumb: t.Optional(
      t.Union([InputFileSchema, t.String()], {
        description:
          "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
      }),
    ),
    title: t.Optional(t.String({ description: '*Optional*. Title of the audio' })),
    type: t.String({ description: 'Type of the result, must be *audio*' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaaudio' },
    description: 'Represents an audio file to be treated as music to be sent.',
  },
)

export const InputMediaPhotoSchema = t.Object(
  {
    caption: t.Optional(
      t.String({
        description:
          '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    media: t.String({
      description:
        'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
    }),
    parse_mode: t.Optional(
      t.String({
        description:
          '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    type: t.String({ description: 'Type of the result, must be *photo*' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaphoto' },
    description: 'Represents a photo to be sent.',
  },
)

export const InputMediaVideoSchema = t.Object(
  {
    caption: t.Optional(
      t.String({
        description:
          '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
      }),
    ),
    caption_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      }),
    ),
    duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Video duration' }),
    ),
    height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Video height' }),
    ),
    media: t.String({
      description:
        'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
    }),
    parse_mode: t.Optional(
      t.String({
        description:
          '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    supports_streaming: t.Optional(
      t.Boolean({
        description: '*Optional*. Pass *True*, if the uploaded video is suitable for streaming',
      }),
    ),
    thumb: t.Optional(
      t.Union([InputFileSchema, t.String()], {
        description:
          "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
      }),
    ),
    type: t.String({ description: 'Type of the result, must be *video*' }),
    width: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '*Optional*. Video width' }),
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediavideo' },
    description: 'Represents a video to be sent.',
  },
)

export const InputMediaSchema = t.Union(
  [
    InputMediaAnimationSchema,
    InputMediaDocumentSchema,
    InputMediaAudioSchema,
    InputMediaPhotoSchema,
    InputMediaVideoSchema,
  ],
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmedia' },
    description:
      'This object represents the content of a media message to be sent. It should be one of',
  },
)

export const KeyboardButtonPollTypeSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        description:
          '*Optional*. If *quiz* is passed, the user will be allowed to create only polls in the quiz mode. If *regular* is passed, only regular polls will be allowed. Otherwise, the user will be allowed to create a poll of any type.',
      }),
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#keyboardbuttonpolltype' },
    description:
      'This object represents type of a poll, which is allowed to be created and sent when the corresponding button is pressed.',
  },
)

export const KeyboardButtonSchema = t.Object(
  {
    request_contact: t.Optional(
      t.Boolean({
        description:
          "*Optional*. If *True*, the user's phone number will be sent as a contact when the button is pressed. Available in private chats only",
      }),
    ),
    request_location: t.Optional(
      t.Boolean({
        description:
          "*Optional*. If *True*, the user's current location will be sent when the button is pressed. Available in private chats only",
      }),
    ),
    request_poll: t.Optional(KeyboardButtonPollTypeSchema),
    text: t.String({
      description:
        'Text of the button. If none of the optional fields are used, it will be sent as a message when the button is pressed',
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#keyboardbutton' },
    description:
      'This object represents one button of the reply keyboard. For simple text buttons *String* can be used instead of this object to specify text of the button. Optional fields *request\\_contact*, *request\\_location*, and *request\\_poll* are mutually exclusive.',
  },
)

export const LabeledPriceSchema = t.Object(
  {
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        'Price of the product in the *smallest units* of the [currency](/bots/payments#supported-currencies) (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
    }),
    label: t.String({ description: 'Portion label' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#labeledprice' },
    description: 'This object represents a portion of the price for goods or services.',
  },
)

export const MessageIdSchema = t.Object(
  {
    message_id: t.Integer({ maximum: 9007199254740991, description: 'Unique message identifier' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#messageid' },
    description: 'This object represents a unique message identifier.',
  },
)

export const PassportElementErrorDataFieldSchema = t.Object(
  {
    data_hash: t.String({ description: 'Base64-encoded data hash' }),
    field_name: t.String({ description: 'Name of the data field which has the error' }),
    message: t.String({ description: 'Error message' }),
    source: t.String({ description: 'Error source, must be *data*' }),
    type: t.UnionEnum(
      [
        'personal_details',
        'passport',
        'driver_license',
        'identity_card',
        'internal_passport',
        'address',
      ],
      {
        description:
          "The section of the user's Telegram Passport which has the error, one of “personal\\_details”, “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “address”",
        default: undefined,
      },
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrordatafield' },
    description:
      "Represents an issue in one of the data fields that was provided by the user. The error is considered resolved when the field's value changes.",
  },
)

export const PassportElementErrorFrontSideSchema = t.Object(
  {
    file_hash: t.String({
      description: 'Base64-encoded hash of the file with the front side of the document',
    }),
    message: t.String({ description: 'Error message' }),
    source: t.String({ description: 'Error source, must be *front\\_side*' }),
    type: t.UnionEnum(['passport', 'driver_license', 'identity_card', 'internal_passport'], {
      description:
        "The section of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”",
      default: undefined,
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorfrontside' },
    description:
      'Represents an issue with the front side of a document. The error is considered resolved when the file with the front side of the document changes.',
  },
)

export const PassportElementErrorReverseSideSchema = t.Object(
  {
    file_hash: t.String({
      description: 'Base64-encoded hash of the file with the reverse side of the document',
    }),
    message: t.String({ description: 'Error message' }),
    source: t.String({ description: 'Error source, must be *reverse\\_side*' }),
    type: t.UnionEnum(['driver_license', 'identity_card'], {
      description:
        "The section of the user's Telegram Passport which has the issue, one of “driver\\_license”, “identity\\_card”",
      default: undefined,
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorreverseside' },
    description:
      'Represents an issue with the reverse side of a document. The error is considered resolved when the file with reverse side of the document changes.',
  },
)

export const PassportElementErrorSelfieSchema = t.Object(
  {
    file_hash: t.String({ description: 'Base64-encoded hash of the file with the selfie' }),
    message: t.String({ description: 'Error message' }),
    source: t.String({ description: 'Error source, must be *selfie*' }),
    type: t.UnionEnum(['passport', 'driver_license', 'identity_card', 'internal_passport'], {
      description:
        "The section of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”",
      default: undefined,
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorselfie' },
    description:
      'Represents an issue with the selfie with a document. The error is considered resolved when the file with the selfie changes.',
  },
)

export const PassportElementErrorFileSchema = t.Object(
  {
    file_hash: t.String({ description: 'Base64-encoded file hash' }),
    message: t.String({ description: 'Error message' }),
    source: t.String({ description: 'Error source, must be *file*' }),
    type: t.UnionEnum(
      [
        'utility_bill',
        'bank_statement',
        'rental_agreement',
        'passport_registration',
        'temporary_registration',
      ],
      {
        description:
          "The section of the user's Telegram Passport which has the issue, one of “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
        default: undefined,
      },
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorfile' },
    description:
      'Represents an issue with a document scan. The error is considered resolved when the file with the document scan changes.',
  },
)

export const PassportElementErrorFilesSchema = t.Object(
  {
    file_hashes: t.Array(t.String(), { description: 'List of base64-encoded file hashes' }),
    message: t.String({ description: 'Error message' }),
    source: t.String({ description: 'Error source, must be *files*' }),
    type: t.UnionEnum(
      [
        'utility_bill',
        'bank_statement',
        'rental_agreement',
        'passport_registration',
        'temporary_registration',
      ],
      {
        description:
          "The section of the user's Telegram Passport which has the issue, one of “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
        default: undefined,
      },
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorfiles' },
    description:
      'Represents an issue with a list of scans. The error is considered resolved when the list of files containing the scans changes.',
  },
)

export const PassportElementErrorTranslationFileSchema = t.Object(
  {
    file_hash: t.String({ description: 'Base64-encoded file hash' }),
    message: t.String({ description: 'Error message' }),
    source: t.String({ description: 'Error source, must be *translation\\_file*' }),
    type: t.UnionEnum(
      [
        'passport',
        'driver_license',
        'identity_card',
        'internal_passport',
        'utility_bill',
        'bank_statement',
        'rental_agreement',
        'passport_registration',
        'temporary_registration',
      ],
      {
        description:
          "Type of element of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
        default: undefined,
      },
    ),
  },
  {
    externalDocs: {
      url: 'https://core.telegram.org/bots/api/#passportelementerrortranslationfile',
    },
    description:
      'Represents an issue with one of the files that constitute the translation of a document. The error is considered resolved when the file changes.',
  },
)

export const PassportElementErrorTranslationFilesSchema = t.Object(
  {
    file_hashes: t.Array(t.String(), { description: 'List of base64-encoded file hashes' }),
    message: t.String({ description: 'Error message' }),
    source: t.String({ description: 'Error source, must be *translation\\_files*' }),
    type: t.UnionEnum(
      [
        'passport',
        'driver_license',
        'identity_card',
        'internal_passport',
        'utility_bill',
        'bank_statement',
        'rental_agreement',
        'passport_registration',
        'temporary_registration',
      ],
      {
        description:
          "Type of element of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
        default: undefined,
      },
    ),
  },
  {
    externalDocs: {
      url: 'https://core.telegram.org/bots/api/#passportelementerrortranslationfiles',
    },
    description:
      'Represents an issue with the translated version of a document. The error is considered resolved when a file with the document translation change.',
  },
)

export const PassportElementErrorUnspecifiedSchema = t.Object(
  {
    element_hash: t.String({ description: 'Base64-encoded element hash' }),
    message: t.String({ description: 'Error message' }),
    source: t.String({ description: 'Error source, must be *unspecified*' }),
    type: t.String({
      description: "Type of element of the user's Telegram Passport which has the issue",
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorunspecified' },
    description:
      'Represents an issue in an unspecified place. The error is considered resolved when new data is added.',
  },
)

export const PassportElementErrorSchema = t.Union(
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
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerror' },
    description:
      'This object represents an error in the Telegram Passport element which was submitted that should be resolved by the user. It should be one of:',
  },
)

export const PollAnswerSchema = t.Object(
  {
    option_ids: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description:
        '0-based identifiers of answer options, chosen by the user. May be empty if the user retracted their vote.',
    }),
    poll_id: t.String({ description: 'Unique poll identifier' }),
    user: UserSchema,
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#pollanswer' },
    description: 'This object represents an answer of a user in a non-anonymous poll.',
  },
)

export const PreCheckoutQuerySchema = t.Object(
  {
    currency: t.String({
      description: 'Three-letter ISO 4217 [currency](/bots/payments#supported-currencies) code',
    }),
    from: UserSchema,
    id: t.String({ description: 'Unique query identifier' }),
    invoice_payload: t.String({ description: 'Bot specified invoice payload' }),
    order_info: t.Optional(OrderInfoSchema),
    shipping_option_id: t.Optional(
      t.String({ description: '*Optional*. Identifier of the shipping option chosen by the user' }),
    ),
    total_amount: t.Integer({
      maximum: 9007199254740991,
      description:
        'Total price in the *smallest units* of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#precheckoutquery' },
    description: 'This object contains information about an incoming pre-checkout query.',
  },
)

export const ReplyKeyboardMarkupSchema = t.Object(
  {
    keyboard: t.Array(t.Array(KeyboardButtonSchema), {
      description:
        'Array of button rows, each represented by an Array of [KeyboardButton](https://core.telegram.org/bots/api/#keyboardbutton) objects',
    }),
    one_time_keyboard: t.Optional(
      t.Boolean({
        description:
          "*Optional*. Requests clients to hide the keyboard as soon as it's been used. The keyboard will still be available, but clients will automatically display the usual letter-keyboard in the chat – the user can press a special button in the input field to see the custom keyboard again. Defaults to *false*.",
        default: false,
      }),
    ),
    resize_keyboard: t.Optional(
      t.Boolean({
        description:
          "*Optional*. Requests clients to resize the keyboard vertically for optimal fit (e.g., make the keyboard smaller if there are just two rows of buttons). Defaults to *false*, in which case the custom keyboard is always of the same height as the app's standard keyboard.",
        default: false,
      }),
    ),
    selective: t.Optional(
      t.Boolean({
        description:
          "*Optional*. Use this parameter if you want to show the keyboard to specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.  \n\n*Example:* A user requests to change the bot's language, bot replies to the request with a keyboard to select the new language. Other users in the group don't see the keyboard.",
      }),
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#replykeyboardmarkup' },
    description:
      'This object represents a [custom keyboard](https://core.telegram.org/bots#keyboards) with reply options (see [Introduction to bots](https://core.telegram.org/bots#keyboards) for details and examples).',
  },
)

export const ReplyKeyboardRemoveSchema = t.Object(
  {
    remove_keyboard: t.Boolean({
      description:
        'Requests clients to remove the custom keyboard (user will not be able to summon this keyboard; if you want to hide the keyboard from sight but keep it accessible, use *one\\_time\\_keyboard* in [ReplyKeyboardMarkup](https://core.telegram.org/bots/api/#replykeyboardmarkup))',
    }),
    selective: t.Optional(
      t.Boolean({
        description:
          "*Optional*. Use this parameter if you want to remove the keyboard for specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.  \n\n*Example:* A user votes in a poll, bot returns confirmation message in reply to the vote and removes the keyboard for that user, while still showing the keyboard with poll options to users who haven't voted yet.",
      }),
    ),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#replykeyboardremove' },
    description:
      'Upon receiving a message with this object, Telegram clients will remove the current custom keyboard and display the default letter-keyboard. By default, custom keyboards are displayed until a new keyboard is sent by a bot. An exception is made for one-time keyboards that are hidden immediately after the user presses a button (see [ReplyKeyboardMarkup](https://core.telegram.org/bots/api/#replykeyboardmarkup)).',
  },
)

export const ShippingOptionSchema = t.Object(
  {
    id: t.String({ description: 'Shipping option identifier' }),
    prices: t.Array(LabeledPriceSchema, { description: 'List of price portions' }),
    title: t.String({ description: 'Option title' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#shippingoption' },
    description: 'This object represents one shipping option.',
  },
)

export const ShippingQuerySchema = t.Object(
  {
    from: UserSchema,
    id: t.String({ description: 'Unique query identifier' }),
    invoice_payload: t.String({ description: 'Bot specified invoice payload' }),
    shipping_address: ShippingAddressSchema,
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#shippingquery' },
    description: 'This object contains information about an incoming shipping query.',
  },
)

export const StickerSetSchema = t.Object(
  {
    contains_masks: t.Boolean({ description: '*True*, if the sticker set contains masks' }),
    is_animated: t.Boolean({
      description:
        '*True*, if the sticker set contains [animated stickers](https://telegram.org/blog/animated-stickers)',
    }),
    name: t.String({ description: 'Sticker set name' }),
    stickers: t.Array(StickerSchema, { description: 'List of all set stickers' }),
    thumb: t.Optional(PhotoSizeSchema),
    title: t.String({ description: 'Sticker set title' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#stickerset' },
    description: 'This object represents a sticker set.',
  },
)

export const UpdateSchema = t.Object(
  {
    callback_query: t.Optional(CallbackQuerySchema),
    channel_post: t.Optional(MessageSchema),
    chosen_inline_result: t.Optional(ChosenInlineResultSchema),
    edited_channel_post: t.Optional(MessageSchema),
    edited_message: t.Optional(MessageSchema),
    inline_query: t.Optional(InlineQuerySchema),
    message: t.Optional(MessageSchema),
    poll: t.Optional(PollSchema),
    poll_answer: t.Optional(PollAnswerSchema),
    pre_checkout_query: t.Optional(PreCheckoutQuerySchema),
    shipping_query: t.Optional(ShippingQuerySchema),
    update_id: t.Integer({
      maximum: 9007199254740991,
      description:
        "The update's unique identifier. Update identifiers start from a certain positive number and increase sequentially. This ID becomes especially handy if you're using [Webhooks](https://core.telegram.org/bots/api/#setwebhook), since it allows you to ignore repeated updates or to restore the correct update sequence, should they get out of order. If there are no new updates for at least a week, then identifier of the next update will be chosen randomly instead of sequentially.",
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#update' },
    description:
      'This [object](https://core.telegram.org/bots/api/#available-types) represents an incoming update.  \nAt most **one** of the optional parameters can be present in any given update.',
  },
)

export const UserProfilePhotosSchema = t.Object(
  {
    photos: t.Array(t.Array(PhotoSizeSchema), {
      description: 'Requested profile pictures (in up to 4 sizes each)',
    }),
    total_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of profile pictures the target user has',
    }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#userprofilephotos' },
    description: "This object represent a user's profile pictures.",
  },
)

export const WebhookInfoSchema = t.Object(
  {
    allowed_updates: t.Optional(
      t.Array(t.String(), {
        description:
          '*Optional*. A list of update types the bot is subscribed to. Defaults to all update types',
      }),
    ),
    has_custom_certificate: t.Boolean({
      description: 'True, if a custom certificate was provided for webhook certificate checks',
    }),
    ip_address: t.Optional(
      t.String({ description: '*Optional*. Currently used webhook IP address' }),
    ),
    last_error_date: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '*Optional*. Unix time for the most recent error that happened when trying to deliver an update via webhook',
      }),
    ),
    last_error_message: t.Optional(
      t.String({
        description:
          '*Optional*. Error message in human-readable format for the most recent error that happened when trying to deliver an update via webhook',
      }),
    ),
    max_connections: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '*Optional*. Maximum allowed number of simultaneous HTTPS connections to the webhook for update delivery',
      }),
    ),
    pending_update_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of updates awaiting delivery',
    }),
    url: t.String({ description: 'Webhook URL, may be empty if webhook is not set up' }),
  },
  {
    externalDocs: { url: 'https://core.telegram.org/bots/api/#webhookinfo' },
    description: 'Contains information about the current status of a webhook.',
  },
)
