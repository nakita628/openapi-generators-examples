import * as z from 'zod'

export const PhotoSizeSchema = z
  .object({
    file_id: z
      .string()
      .meta({
        description: 'Identifier for this file, which can be used to download or reuse the file',
      }),
    file_size: z.int().meta({ description: '*Optional*. File size' }).exactOptional(),
    file_unique_id: z
      .string()
      .meta({
        description:
          "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
      }),
    height: z.int().meta({ description: 'Photo height' }),
    width: z.int().meta({ description: 'Photo width' }),
  })
  .meta({
    description:
      'This object represents one size of a photo or a [file](https://core.telegram.org/bots/api/#document) / [sticker](https://core.telegram.org/bots/api/#sticker) thumbnail.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#photosize' },
  })
  .meta({ ref: 'PhotoSize' })

export type PhotoSize = z.infer<typeof PhotoSizeSchema>

export const AnimationSchema = z
  .object({
    duration: z
      .int()
      .meta({ description: 'Duration of the video in seconds as defined by sender' }),
    file_id: z
      .string()
      .meta({
        description: 'Identifier for this file, which can be used to download or reuse the file',
      }),
    file_name: z
      .string()
      .meta({ description: '*Optional*. Original animation filename as defined by sender' })
      .exactOptional(),
    file_size: z.int().meta({ description: '*Optional*. File size' }).exactOptional(),
    file_unique_id: z
      .string()
      .meta({
        description:
          "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
      }),
    height: z.int().meta({ description: 'Video height as defined by sender' }),
    mime_type: z
      .string()
      .meta({ description: '*Optional*. MIME type of the file as defined by sender' })
      .exactOptional(),
    thumb: PhotoSizeSchema.exactOptional(),
    width: z.int().meta({ description: 'Video width as defined by sender' }),
  })
  .meta({
    description:
      'This object represents an animation file (GIF or H.264/MPEG-4 AVC video without sound).',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#animation' },
  })
  .meta({ ref: 'Animation' })

export type Animation = z.infer<typeof AnimationSchema>

export const AudioSchema = z
  .object({
    duration: z
      .int()
      .meta({ description: 'Duration of the audio in seconds as defined by sender' }),
    file_id: z
      .string()
      .meta({
        description: 'Identifier for this file, which can be used to download or reuse the file',
      }),
    file_name: z
      .string()
      .meta({ description: '*Optional*. Original filename as defined by sender' })
      .exactOptional(),
    file_size: z.int().meta({ description: '*Optional*. File size' }).exactOptional(),
    file_unique_id: z
      .string()
      .meta({
        description:
          "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
      }),
    mime_type: z
      .string()
      .meta({ description: '*Optional*. MIME type of the file as defined by sender' })
      .exactOptional(),
    performer: z
      .string()
      .meta({
        description: '*Optional*. Performer of the audio as defined by sender or by audio tags',
      })
      .exactOptional(),
    thumb: PhotoSizeSchema.exactOptional(),
    title: z
      .string()
      .meta({ description: '*Optional*. Title of the audio as defined by sender or by audio tags' })
      .exactOptional(),
  })
  .meta({
    description:
      'This object represents an audio file to be treated as music by the Telegram clients.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#audio' },
  })
  .meta({ ref: 'Audio' })

export type Audio = z.infer<typeof AudioSchema>

export const BotCommandSchema = z
  .object({
    command: z
      .string()
      .meta({
        description:
          'Text of the command, 1-32 characters. Can contain only lowercase English letters, digits and underscores.',
      }),
    description: z.string().meta({ description: 'Description of the command, 3-256 characters.' }),
  })
  .meta({
    description: 'This object represents a bot command.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#botcommand' },
  })
  .meta({ ref: 'BotCommand' })

export type BotCommand = z.infer<typeof BotCommandSchema>

export const CallbackGameSchema = z
  .any()
  .meta({
    description:
      'A placeholder, currently holds no information. Use [BotFather](https://t.me/botfather) to set up your game.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#callbackgame' },
  })
  .meta({ ref: 'CallbackGame' })

export type CallbackGame = z.infer<typeof CallbackGameSchema>

export const UserSchema = z
  .object({
    can_join_groups: z
      .boolean()
      .meta({
        description:
          '*Optional*. True, if the bot can be invited to groups. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
      })
      .exactOptional(),
    can_read_all_group_messages: z
      .boolean()
      .meta({
        description:
          '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
      })
      .exactOptional(),
    first_name: z.string().meta({ description: "User's or bot's first name" }),
    id: z.int().meta({ description: 'Unique identifier for this user or bot' }),
    is_bot: z.boolean().meta({ description: 'True, if this user is a bot' }),
    language_code: z
      .string()
      .meta({
        description:
          "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
      })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: "*Optional*. User's or bot's last name" })
      .exactOptional(),
    supports_inline_queries: z
      .boolean()
      .meta({
        description:
          '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: "*Optional*. User's or bot's username" })
      .exactOptional(),
  })
  .meta({
    description: 'This object represents a Telegram user or bot.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const MessageEntitySchema = z
  .object({
    language: z
      .string()
      .meta({
        description: '*Optional*. For “pre” only, the programming language of the entity text',
      })
      .exactOptional(),
    length: z.int().meta({ description: 'Length of the entity in UTF-16 code units' }),
    offset: z.int().meta({ description: 'Offset in UTF-16 code units to the start of the entity' }),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
      }),
    url: z
      .string()
      .meta({
        description:
          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
      })
      .exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({
    description:
      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#messageentity' },
  })
  .meta({ ref: 'MessageEntity' })

export type MessageEntity = z.infer<typeof MessageEntitySchema>

export const LocationSchema = z
  .object({
    heading: z
      .int()
      .meta({
        description:
          '*Optional*. The direction in which user is moving, in degrees; 1-360. For active live locations only.',
      })
      .exactOptional(),
    horizontal_accuracy: z
      .number()
      .meta({
        description:
          '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
      })
      .exactOptional(),
    latitude: z.number().meta({ description: 'Latitude as defined by sender' }),
    live_period: z
      .int()
      .meta({
        description:
          '*Optional*. Time relative to the message sending date, during which the location can be updated, in seconds. For active live locations only.',
      })
      .exactOptional(),
    longitude: z.number().meta({ description: 'Longitude as defined by sender' }),
    proximity_alert_radius: z
      .int()
      .meta({
        description:
          '*Optional*. Maximum distance for proximity alerts about approaching another chat member, in meters. For sent live locations only.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'This object represents a point on the map.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#location' },
  })
  .meta({ ref: 'Location' })

export type Location = z.infer<typeof LocationSchema>

export const ChatLocationSchema = z
  .object({
    address: z
      .string()
      .meta({ description: 'Location address; 1-64 characters, as defined by the chat owner' }),
    location: LocationSchema,
  })
  .meta({
    description: 'Represents a location to which a chat is connected.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#chatlocation' },
  })
  .meta({ ref: 'ChatLocation' })

export type ChatLocation = z.infer<typeof ChatLocationSchema>

export const ChatPermissionsSchema = z
  .object({
    can_add_web_page_previews: z
      .boolean()
      .meta({
        description:
          '*Optional*. True, if the user is allowed to add web page previews to their messages, implies can\\_send\\_media\\_messages',
      })
      .exactOptional(),
    can_change_info: z
      .boolean()
      .meta({
        description:
          '*Optional*. True, if the user is allowed to change the chat title, photo and other settings. Ignored in public supergroups',
      })
      .exactOptional(),
    can_invite_users: z
      .boolean()
      .meta({
        description: '*Optional*. True, if the user is allowed to invite new users to the chat',
      })
      .exactOptional(),
    can_pin_messages: z
      .boolean()
      .meta({
        description:
          '*Optional*. True, if the user is allowed to pin messages. Ignored in public supergroups',
      })
      .exactOptional(),
    can_send_media_messages: z
      .boolean()
      .meta({
        description:
          '*Optional*. True, if the user is allowed to send audios, documents, photos, videos, video notes and voice notes, implies can\\_send\\_messages',
      })
      .exactOptional(),
    can_send_messages: z
      .boolean()
      .meta({
        description:
          '*Optional*. True, if the user is allowed to send text messages, contacts, locations and venues',
      })
      .exactOptional(),
    can_send_other_messages: z
      .boolean()
      .meta({
        description:
          '*Optional*. True, if the user is allowed to send animations, games, stickers and use inline bots, implies can\\_send\\_media\\_messages',
      })
      .exactOptional(),
    can_send_polls: z
      .boolean()
      .meta({
        description:
          '*Optional*. True, if the user is allowed to send polls, implies can\\_send\\_messages',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Describes actions that a non-administrator user is allowed to take in a chat.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#chatpermissions' },
  })
  .meta({ ref: 'ChatPermissions' })

export type ChatPermissions = z.infer<typeof ChatPermissionsSchema>

export const ChatPhotoSchema = z
  .object({
    big_file_id: z
      .string()
      .meta({
        description:
          'File identifier of big (640x640) chat photo. This file\\_id can be used only for photo download and only for as long as the photo is not changed.',
      }),
    big_file_unique_id: z
      .string()
      .meta({
        description:
          "Unique file identifier of big (640x640) chat photo, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
      }),
    small_file_id: z
      .string()
      .meta({
        description:
          'File identifier of small (160x160) chat photo. This file\\_id can be used only for photo download and only for as long as the photo is not changed.',
      }),
    small_file_unique_id: z
      .string()
      .meta({
        description:
          "Unique file identifier of small (160x160) chat photo, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
      }),
  })
  .meta({
    description: 'This object represents a chat photo.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#chatphoto' },
  })
  .meta({ ref: 'ChatPhoto' })

export type ChatPhoto = z.infer<typeof ChatPhotoSchema>

export const ContactSchema = z
  .object({
    first_name: z.string().meta({ description: "Contact's first name" }),
    last_name: z.string().meta({ description: "*Optional*. Contact's last name" }).exactOptional(),
    phone_number: z.string().meta({ description: "Contact's phone number" }),
    user_id: z
      .int()
      .meta({ description: "*Optional*. Contact's user identifier in Telegram" })
      .exactOptional(),
    vcard: z
      .string()
      .meta({
        description:
          '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard)',
      })
      .exactOptional(),
  })
  .meta({
    description: 'This object represents a phone contact.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#contact' },
  })
  .meta({ ref: 'Contact' })

export type Contact = z.infer<typeof ContactSchema>

export const DiceSchema = z
  .object({
    emoji: z.string().meta({ description: 'Emoji on which the dice throw animation is based' }),
    value: z
      .int()
      .meta({
        description:
          'Value of the dice, 1-6 for “<img alt="🎲" src="//telegram.org/img/emoji/40/F09F8EB2.png" height="20" width="20" />” and “<img alt="🎯" src="//telegram.org/img/emoji/40/F09F8EAF.png" height="20" width="20" />” base emoji, 1-5 for “<img alt="🏀" src="//telegram.org/img/emoji/40/F09F8F80.png" height="20" width="20" />” and “<img alt="⚽" src="//telegram.org/img/emoji/40/E29ABD.png" height="20" width="20" />” base emoji, 1-64 for “<img alt="🎰" src="//telegram.org/img/emoji/40/F09F8EB0.png" height="20" width="20" />” base emoji',
      }),
  })
  .meta({
    description: 'This object represents an animated emoji that displays a random value.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#dice' },
  })
  .meta({ ref: 'Dice' })

export type Dice = z.infer<typeof DiceSchema>

export const DocumentSchema = z
  .object({
    file_id: z
      .string()
      .meta({
        description: 'Identifier for this file, which can be used to download or reuse the file',
      }),
    file_name: z
      .string()
      .meta({ description: '*Optional*. Original filename as defined by sender' })
      .exactOptional(),
    file_size: z.int().meta({ description: '*Optional*. File size' }).exactOptional(),
    file_unique_id: z
      .string()
      .meta({
        description:
          "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
      }),
    mime_type: z
      .string()
      .meta({ description: '*Optional*. MIME type of the file as defined by sender' })
      .exactOptional(),
    thumb: PhotoSizeSchema.exactOptional(),
  })
  .meta({
    description:
      'This object represents a general file (as opposed to [photos](https://core.telegram.org/bots/api/#photosize), [voice messages](https://core.telegram.org/bots/api/#voice) and [audio files](https://core.telegram.org/bots/api/#audio)).',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#document' },
  })
  .meta({ ref: 'Document' })

export type Document = z.infer<typeof DocumentSchema>

export const GameSchema = z
  .object({
    animation: AnimationSchema.exactOptional(),
    description: z.string().meta({ description: 'Description of the game' }),
    photo: z
      .array(PhotoSizeSchema)
      .meta({ description: 'Photo that will be displayed in the game message in chats.' }),
    text: z
      .string()
      .meta({
        description:
          '*Optional*. Brief description of the game or high scores included in the game message. Can be automatically edited to include current high scores for the game when the bot calls [setGameScore](https://core.telegram.org/bots/api/#setgamescore), or manually edited using [editMessageText](https://core.telegram.org/bots/api/#editmessagetext). 0-4096 characters.',
      })
      .exactOptional(),
    text_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. Special entities that appear in *text*, such as usernames, URLs, bot commands, etc.',
      })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of the game' }),
  })
  .meta({
    description:
      'This object represents a game. Use BotFather to create and edit games, their short names will act as unique identifiers.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#game' },
  })
  .meta({ ref: 'Game' })

export type Game = z.infer<typeof GameSchema>

export const InvoiceSchema = z
  .object({
    currency: z
      .string()
      .meta({
        description: 'Three-letter ISO 4217 [currency](/bots/payments#supported-currencies) code',
      }),
    description: z.string().meta({ description: 'Product description' }),
    start_parameter: z
      .string()
      .meta({
        description: 'Unique bot deep-linking parameter that can be used to generate this invoice',
      }),
    title: z.string().meta({ description: 'Product name' }),
    total_amount: z
      .int()
      .meta({
        description:
          'Total price in the *smallest units* of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
      }),
  })
  .meta({
    description: 'This object contains basic information about an invoice.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#invoice' },
  })
  .meta({ ref: 'Invoice' })

export type Invoice = z.infer<typeof InvoiceSchema>

export const EncryptedCredentialsSchema = z
  .object({
    data: z
      .string()
      .meta({
        description:
          "Base64-encoded encrypted JSON-serialized data with unique user's payload, data hashes and secrets required for [EncryptedPassportElement](https://core.telegram.org/bots/api/#encryptedpassportelement) decryption and authentication",
      }),
    hash: z.string().meta({ description: 'Base64-encoded data hash for data authentication' }),
    secret: z
      .string()
      .meta({
        description:
          "Base64-encoded secret, encrypted with the bot's public RSA key, required for data decryption",
      }),
  })
  .meta({
    description:
      'Contains data required for decrypting and authenticating [EncryptedPassportElement](https://core.telegram.org/bots/api/#encryptedpassportelement). See the [Telegram Passport Documentation](https://core.telegram.org/passport#receiving-information) for a complete description of the data decryption and authentication processes.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#encryptedcredentials' },
  })
  .meta({ ref: 'EncryptedCredentials' })

export type EncryptedCredentials = z.infer<typeof EncryptedCredentialsSchema>

export const PassportFileSchema = z
  .object({
    file_date: z.int().meta({ description: 'Unix time when the file was uploaded' }),
    file_id: z
      .string()
      .meta({
        description: 'Identifier for this file, which can be used to download or reuse the file',
      }),
    file_size: z.int().meta({ description: 'File size' }),
    file_unique_id: z
      .string()
      .meta({
        description:
          "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
      }),
  })
  .meta({
    description:
      "This object represents a file uploaded to Telegram Passport. Currently all Telegram Passport files are in JPEG format when decrypted and don't exceed 10MB.",
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportfile' },
  })
  .meta({ ref: 'PassportFile' })

export type PassportFile = z.infer<typeof PassportFileSchema>

export const EncryptedPassportElementSchema = z
  .object({
    data: z
      .string()
      .meta({
        description:
          '*Optional*. Base64-encoded encrypted Telegram Passport element data provided by the user, available for “personal\\_details”, “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport” and “address” types. Can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api/#encryptedcredentials).',
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description: "*Optional*. User's verified email address, available only for “email” type",
      })
      .exactOptional(),
    files: z
      .array(PassportFileSchema)
      .meta({
        description:
          '*Optional*. Array of encrypted files with documents provided by the user, available for “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration” and “temporary\\_registration” types. Files can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api/#encryptedcredentials).',
      })
      .exactOptional(),
    front_side: PassportFileSchema.exactOptional(),
    hash: z
      .string()
      .meta({
        description:
          'Base64-encoded element hash for using in [PassportElementErrorUnspecified](https://core.telegram.org/bots/api/#passportelementerrorunspecified)',
      }),
    phone_number: z
      .string()
      .meta({
        description:
          "*Optional*. User's verified phone number, available only for “phone\\_number” type",
      })
      .exactOptional(),
    reverse_side: PassportFileSchema.exactOptional(),
    selfie: PassportFileSchema.exactOptional(),
    translation: z
      .array(PassportFileSchema)
      .meta({
        description:
          '*Optional*. Array of encrypted files with translated versions of documents provided by the user. Available if requested for “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration” and “temporary\\_registration” types. Files can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api/#encryptedcredentials).',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'Element type. One of “personal\\_details”, “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “address”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”, “phone\\_number”, “email”.',
      }),
  })
  .meta({
    description:
      'Contains information about documents or other Telegram Passport elements shared with the bot by the user.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#encryptedpassportelement' },
  })
  .meta({ ref: 'EncryptedPassportElement' })

export type EncryptedPassportElement = z.infer<typeof EncryptedPassportElementSchema>

export const PassportDataSchema = z
  .object({
    credentials: EncryptedCredentialsSchema,
    data: z
      .array(EncryptedPassportElementSchema)
      .meta({
        description:
          'Array with information about documents and other Telegram Passport elements that was shared with the bot',
      }),
  })
  .meta({
    description:
      'Contains information about Telegram Passport data shared with the bot by the user.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportdata' },
  })
  .meta({ ref: 'PassportData' })

export type PassportData = z.infer<typeof PassportDataSchema>

export const PollOptionSchema = z
  .object({
    text: z.string().meta({ description: 'Option text, 1-100 characters' }),
    voter_count: z.int().meta({ description: 'Number of users that voted for this option' }),
  })
  .meta({
    description: 'This object contains information about one answer option in a poll.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#polloption' },
  })
  .meta({ ref: 'PollOption' })

export type PollOption = z.infer<typeof PollOptionSchema>

export const PollSchema = z
  .object({
    allows_multiple_answers: z
      .boolean()
      .meta({ description: 'True, if the poll allows multiple answers' }),
    close_date: z
      .int()
      .meta({
        description:
          '*Optional*. Point in time (Unix timestamp) when the poll will be automatically closed',
      })
      .exactOptional(),
    correct_option_id: z
      .int()
      .meta({
        description:
          '*Optional*. 0-based identifier of the correct answer option. Available only for polls in the quiz mode, which are closed, or was sent (not forwarded) by the bot or to the private chat with the bot.',
      })
      .exactOptional(),
    explanation: z
      .string()
      .meta({
        description:
          '*Optional*. Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters',
      })
      .exactOptional(),
    explanation_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. Special entities like usernames, URLs, bot commands, etc. that appear in the *explanation*',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique poll identifier' }),
    is_anonymous: z.boolean().meta({ description: 'True, if the poll is anonymous' }),
    is_closed: z.boolean().meta({ description: 'True, if the poll is closed' }),
    open_period: z
      .int()
      .meta({
        description: '*Optional*. Amount of time in seconds the poll will be active after creation',
      })
      .exactOptional(),
    options: z.array(PollOptionSchema).meta({ description: 'List of poll options' }),
    question: z.string().meta({ description: 'Poll question, 1-255 characters' }),
    total_voter_count: z
      .int()
      .meta({ description: 'Total number of users that voted in the poll' }),
    type: z.string().meta({ description: 'Poll type, currently can be “regular” or “quiz”' }),
  })
  .meta({
    description: 'This object contains information about a poll.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#poll' },
  })
  .meta({ ref: 'Poll' })

export type Poll = z.infer<typeof PollSchema>

export const ProximityAlertTriggeredSchema = z
  .object({
    distance: z.int().meta({ description: 'The distance between the users' }),
    traveler: UserSchema,
    watcher: UserSchema,
  })
  .meta({
    description:
      'This object represents the content of a service message, sent whenever a user in the chat triggers a proximity alert set by another user.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#proximityalerttriggered' },
  })
  .meta({ ref: 'ProximityAlertTriggered' })

export type ProximityAlertTriggered = z.infer<typeof ProximityAlertTriggeredSchema>

export const LoginUrlSchema = z
  .object({
    bot_username: z
      .string()
      .meta({
        description:
          "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
      })
      .exactOptional(),
    forward_text: z
      .string()
      .meta({ description: '*Optional*. New text of the button in forwarded messages.' })
      .exactOptional(),
    request_write_access: z
      .boolean()
      .meta({
        description:
          '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
      }),
  })
  .meta({
    description:
      'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#loginurl' },
  })
  .meta({ ref: 'LoginUrl' })

export type LoginUrl = z.infer<typeof LoginUrlSchema>

export const InlineKeyboardButtonSchema = z
  .object({
    callback_data: z
      .string()
      .meta({
        description:
          '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
      })
      .exactOptional(),
    callback_game: CallbackGameSchema.exactOptional(),
    login_url: LoginUrlSchema.exactOptional(),
    pay: z
      .boolean()
      .meta({
        description:
          '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
      })
      .exactOptional(),
    switch_inline_query: z
      .string()
      .meta({
        description:
          "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
      })
      .exactOptional(),
    switch_inline_query_current_chat: z
      .string()
      .meta({
        description:
          "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
      })
      .exactOptional(),
    text: z.string().meta({ description: 'Label text on the button' }),
    url: z
      .string()
      .meta({ description: '*Optional*. HTTP or tg:// url to be opened when button is pressed' })
      .exactOptional(),
  })
  .meta({
    description:
      'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton' },
  })
  .meta({ ref: 'InlineKeyboardButton' })

export type InlineKeyboardButton = z.infer<typeof InlineKeyboardButtonSchema>

export const InlineKeyboardMarkupSchema = z
  .object({
    inline_keyboard: z
      .array(z.array(InlineKeyboardButtonSchema))
      .meta({
        description:
          'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
      }),
  })
  .meta({
    description:
      'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup' },
  })
  .meta({ ref: 'InlineKeyboardMarkup' })

export type InlineKeyboardMarkup = z.infer<typeof InlineKeyboardMarkupSchema>

export const MaskPositionSchema = z
  .object({
    point: z
      .enum(['forehead', 'eyes', 'mouth', 'chin'])
      .meta({
        description:
          'The part of the face relative to which the mask should be placed. One of “forehead”, “eyes”, “mouth”, or “chin”.',
      }),
    scale: z
      .number()
      .meta({ description: 'Mask scaling coefficient. For example, 2.0 means double size.' }),
    x_shift: z
      .number()
      .meta({
        description:
          'Shift by X-axis measured in widths of the mask scaled to the face size, from left to right. For example, choosing -1.0 will place mask just to the left of the default mask position.',
      }),
    y_shift: z
      .number()
      .meta({
        description:
          'Shift by Y-axis measured in heights of the mask scaled to the face size, from top to bottom. For example, 1.0 will place the mask just below the default mask position.',
      }),
  })
  .meta({
    description:
      'This object describes the position on faces where a mask should be placed by default.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#maskposition' },
  })
  .meta({ ref: 'MaskPosition' })

export type MaskPosition = z.infer<typeof MaskPositionSchema>

export const StickerSchema = z
  .object({
    emoji: z
      .string()
      .meta({ description: '*Optional*. Emoji associated with the sticker' })
      .exactOptional(),
    file_id: z
      .string()
      .meta({
        description: 'Identifier for this file, which can be used to download or reuse the file',
      }),
    file_size: z.int().meta({ description: '*Optional*. File size' }).exactOptional(),
    file_unique_id: z
      .string()
      .meta({
        description:
          "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
      }),
    height: z.int().meta({ description: 'Sticker height' }),
    is_animated: z
      .boolean()
      .meta({
        description:
          '*True*, if the sticker is [animated](https://telegram.org/blog/animated-stickers)',
      }),
    mask_position: MaskPositionSchema.exactOptional(),
    set_name: z
      .string()
      .meta({ description: '*Optional*. Name of the sticker set to which the sticker belongs' })
      .exactOptional(),
    thumb: PhotoSizeSchema.exactOptional(),
    width: z.int().meta({ description: 'Sticker width' }),
  })
  .meta({
    description: 'This object represents a sticker.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#sticker' },
  })
  .meta({ ref: 'Sticker' })

export type Sticker = z.infer<typeof StickerSchema>

export const ShippingAddressSchema = z
  .object({
    city: z.string().meta({ description: 'City' }),
    country_code: z.string().meta({ description: 'ISO 3166-1 alpha-2 country code' }),
    post_code: z.string().meta({ description: 'Address post code' }),
    state: z.string().meta({ description: 'State, if applicable' }),
    street_line1: z.string().meta({ description: 'First line for the address' }),
    street_line2: z.string().meta({ description: 'Second line for the address' }),
  })
  .meta({
    description: 'This object represents a shipping address.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#shippingaddress' },
  })
  .meta({ ref: 'ShippingAddress' })

export type ShippingAddress = z.infer<typeof ShippingAddressSchema>

export const OrderInfoSchema = z
  .object({
    email: z.string().meta({ description: '*Optional*. User email' }).exactOptional(),
    name: z.string().meta({ description: '*Optional*. User name' }).exactOptional(),
    phone_number: z
      .string()
      .meta({ description: "*Optional*. User's phone number" })
      .exactOptional(),
    shipping_address: ShippingAddressSchema.exactOptional(),
  })
  .meta({
    description: 'This object represents information about an order.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#orderinfo' },
  })
  .meta({ ref: 'OrderInfo' })

export type OrderInfo = z.infer<typeof OrderInfoSchema>

export const SuccessfulPaymentSchema = z
  .object({
    currency: z
      .string()
      .meta({
        description: 'Three-letter ISO 4217 [currency](/bots/payments#supported-currencies) code',
      }),
    invoice_payload: z.string().meta({ description: 'Bot specified invoice payload' }),
    order_info: OrderInfoSchema.exactOptional(),
    provider_payment_charge_id: z.string().meta({ description: 'Provider payment identifier' }),
    shipping_option_id: z
      .string()
      .meta({ description: '*Optional*. Identifier of the shipping option chosen by the user' })
      .exactOptional(),
    telegram_payment_charge_id: z.string().meta({ description: 'Telegram payment identifier' }),
    total_amount: z
      .int()
      .meta({
        description:
          'Total price in the *smallest units* of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
      }),
  })
  .meta({
    description: 'This object contains basic information about a successful payment.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#successfulpayment' },
  })
  .meta({ ref: 'SuccessfulPayment' })

export type SuccessfulPayment = z.infer<typeof SuccessfulPaymentSchema>

export const VenueSchema = z
  .object({
    address: z.string().meta({ description: 'Address of the venue' }),
    foursquare_id: z
      .string()
      .meta({ description: '*Optional*. Foursquare identifier of the venue' })
      .exactOptional(),
    foursquare_type: z
      .string()
      .meta({
        description:
          '*Optional*. Foursquare type of the venue. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
      })
      .exactOptional(),
    google_place_id: z
      .string()
      .meta({ description: '*Optional*. Google Places identifier of the venue' })
      .exactOptional(),
    google_place_type: z
      .string()
      .meta({
        description:
          '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
      })
      .exactOptional(),
    location: LocationSchema,
    title: z.string().meta({ description: 'Name of the venue' }),
  })
  .meta({
    description: 'This object represents a venue.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#venue' },
  })
  .meta({ ref: 'Venue' })

export type Venue = z.infer<typeof VenueSchema>

export const VideoSchema = z
  .object({
    duration: z
      .int()
      .meta({ description: 'Duration of the video in seconds as defined by sender' }),
    file_id: z
      .string()
      .meta({
        description: 'Identifier for this file, which can be used to download or reuse the file',
      }),
    file_name: z
      .string()
      .meta({ description: '*Optional*. Original filename as defined by sender' })
      .exactOptional(),
    file_size: z.int().meta({ description: '*Optional*. File size' }).exactOptional(),
    file_unique_id: z
      .string()
      .meta({
        description:
          "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
      }),
    height: z.int().meta({ description: 'Video height as defined by sender' }),
    mime_type: z
      .string()
      .meta({ description: '*Optional*. Mime type of a file as defined by sender' })
      .exactOptional(),
    thumb: PhotoSizeSchema.exactOptional(),
    width: z.int().meta({ description: 'Video width as defined by sender' }),
  })
  .meta({
    description: 'This object represents a video file.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#video' },
  })
  .meta({ ref: 'Video' })

export type Video = z.infer<typeof VideoSchema>

export const VideoNoteSchema = z
  .object({
    duration: z
      .int()
      .meta({ description: 'Duration of the video in seconds as defined by sender' }),
    file_id: z
      .string()
      .meta({
        description: 'Identifier for this file, which can be used to download or reuse the file',
      }),
    file_size: z.int().meta({ description: '*Optional*. File size' }).exactOptional(),
    file_unique_id: z
      .string()
      .meta({
        description:
          "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
      }),
    length: z
      .int()
      .meta({
        description: 'Video width and height (diameter of the video message) as defined by sender',
      }),
    thumb: PhotoSizeSchema.exactOptional(),
  })
  .meta({
    description:
      'This object represents a [video message](https://telegram.org/blog/video-messages-and-telescope) (available in Telegram apps as of [v.4.0](https://telegram.org/blog/video-messages-and-telescope)).',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#videonote' },
  })
  .meta({ ref: 'VideoNote' })

export type VideoNote = z.infer<typeof VideoNoteSchema>

export const VoiceSchema = z
  .object({
    duration: z
      .int()
      .meta({ description: 'Duration of the audio in seconds as defined by sender' }),
    file_id: z
      .string()
      .meta({
        description: 'Identifier for this file, which can be used to download or reuse the file',
      }),
    file_size: z.int().meta({ description: '*Optional*. File size' }).exactOptional(),
    file_unique_id: z
      .string()
      .meta({
        description:
          "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
      }),
    mime_type: z
      .string()
      .meta({ description: '*Optional*. MIME type of the file as defined by sender' })
      .exactOptional(),
  })
  .meta({
    description: 'This object represents a voice note.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#voice' },
  })
  .meta({ ref: 'Voice' })

export type Voice = z.infer<typeof VoiceSchema>

type MessageType = {
  animation?: z.infer<typeof AnimationSchema>
  audio?: z.infer<typeof AudioSchema>
  author_signature?: string
  caption?: string
  caption_entities?: z.infer<typeof MessageEntitySchema>[]
  channel_chat_created?: boolean
  chat: z.infer<typeof ChatSchema>
  connected_website?: string
  contact?: z.infer<typeof ContactSchema>
  date: number
  delete_chat_photo?: boolean
  dice?: z.infer<typeof DiceSchema>
  document?: z.infer<typeof DocumentSchema>
  edit_date?: number
  entities?: z.infer<typeof MessageEntitySchema>[]
  forward_date?: number
  forward_from?: z.infer<typeof UserSchema>
  forward_from_chat?: z.infer<typeof ChatSchema>
  forward_from_message_id?: number
  forward_sender_name?: string
  forward_signature?: string
  from?: z.infer<typeof UserSchema>
  game?: z.infer<typeof GameSchema>
  group_chat_created?: boolean
  invoice?: z.infer<typeof InvoiceSchema>
  left_chat_member?: z.infer<typeof UserSchema>
  location?: z.infer<typeof LocationSchema>
  media_group_id?: string
  message_id: number
  migrate_from_chat_id?: number
  migrate_to_chat_id?: number
  new_chat_members?: z.infer<typeof UserSchema>[]
  new_chat_photo?: z.infer<typeof PhotoSizeSchema>[]
  new_chat_title?: string
  passport_data?: z.infer<typeof PassportDataSchema>
  photo?: z.infer<typeof PhotoSizeSchema>[]
  pinned_message?: MessageType
  poll?: z.infer<typeof PollSchema>
  proximity_alert_triggered?: z.infer<typeof ProximityAlertTriggeredSchema>
  reply_markup?: z.infer<typeof InlineKeyboardMarkupSchema>
  reply_to_message?: MessageType
  sender_chat?: z.infer<typeof ChatSchema>
  sticker?: z.infer<typeof StickerSchema>
  successful_payment?: z.infer<typeof SuccessfulPaymentSchema>
  supergroup_chat_created?: boolean
  text?: string
  venue?: z.infer<typeof VenueSchema>
  via_bot?: z.infer<typeof UserSchema>
  video?: z.infer<typeof VideoSchema>
  video_note?: z.infer<typeof VideoNoteSchema>
  voice?: z.infer<typeof VoiceSchema>
}

export const MessageSchema: z.ZodType<MessageType> = z
  .object({
    animation: AnimationSchema.exactOptional(),
    audio: AudioSchema.exactOptional(),
    author_signature: z
      .string()
      .meta({
        description:
          '*Optional*. Signature of the post author for messages in channels, or the custom title of an anonymous group administrator',
      })
      .exactOptional(),
    caption: z
      .string()
      .meta({
        description:
          '*Optional*. Caption for the animation, audio, document, photo, video or voice, 0-1024 characters',
      })
      .exactOptional(),
    caption_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. For messages with a caption, special entities like usernames, URLs, bot commands, etc. that appear in the caption',
      })
      .exactOptional(),
    channel_chat_created: z
      .boolean()
      .meta({
        description:
          "*Optional*. Service message: the channel has been created. This field can't be received in a message coming through updates, because bot can't be a member of a channel when it is created. It can only be found in reply\\_to\\_message if someone replies to a very first message in a channel.",
      })
      .exactOptional(),
    chat: z.lazy(() => ChatSchema),
    connected_website: z
      .string()
      .meta({
        description:
          '*Optional*. The domain name of the website on which the user has logged in. [More about Telegram Login »](/widgets/login)',
      })
      .exactOptional(),
    contact: ContactSchema.exactOptional(),
    date: z.int().meta({ description: 'Date the message was sent in Unix time' }),
    delete_chat_photo: z
      .boolean()
      .meta({ description: '*Optional*. Service message: the chat photo was deleted' })
      .exactOptional(),
    dice: DiceSchema.exactOptional(),
    document: DocumentSchema.exactOptional(),
    edit_date: z
      .int()
      .meta({ description: '*Optional*. Date the message was last edited in Unix time' })
      .exactOptional(),
    entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. For text messages, special entities like usernames, URLs, bot commands, etc. that appear in the text',
      })
      .exactOptional(),
    forward_date: z
      .int()
      .meta({
        description:
          '*Optional*. For forwarded messages, date the original message was sent in Unix time',
      })
      .exactOptional(),
    forward_from: UserSchema.exactOptional(),
    forward_from_chat: z.lazy(() => ChatSchema).exactOptional(),
    forward_from_message_id: z
      .int()
      .meta({
        description:
          '*Optional*. For messages forwarded from channels, identifier of the original message in the channel',
      })
      .exactOptional(),
    forward_sender_name: z
      .string()
      .meta({
        description:
          "*Optional*. Sender's name for messages forwarded from users who disallow adding a link to their account in forwarded messages",
      })
      .exactOptional(),
    forward_signature: z
      .string()
      .meta({
        description:
          '*Optional*. For messages forwarded from channels, signature of the post author if present',
      })
      .exactOptional(),
    from: UserSchema.exactOptional(),
    game: GameSchema.exactOptional(),
    group_chat_created: z
      .boolean()
      .meta({ description: '*Optional*. Service message: the group has been created' })
      .exactOptional(),
    invoice: InvoiceSchema.exactOptional(),
    left_chat_member: UserSchema.exactOptional(),
    location: LocationSchema.exactOptional(),
    media_group_id: z
      .string()
      .meta({
        description:
          '*Optional*. The unique identifier of a media message group this message belongs to',
      })
      .exactOptional(),
    message_id: z.int().meta({ description: 'Unique message identifier inside this chat' }),
    migrate_from_chat_id: z
      .int()
      .meta({
        description:
          '*Optional*. The supergroup has been migrated from a group with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
      })
      .exactOptional(),
    migrate_to_chat_id: z
      .int()
      .meta({
        description:
          '*Optional*. The group has been migrated to a supergroup with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
      })
      .exactOptional(),
    new_chat_members: z
      .array(UserSchema)
      .meta({
        description:
          '*Optional*. New members that were added to the group or supergroup and information about them (the bot itself may be one of these members)',
      })
      .exactOptional(),
    new_chat_photo: z
      .array(PhotoSizeSchema)
      .meta({ description: '*Optional*. A chat photo was change to this value' })
      .exactOptional(),
    new_chat_title: z
      .string()
      .meta({ description: '*Optional*. A chat title was changed to this value' })
      .exactOptional(),
    passport_data: PassportDataSchema.exactOptional(),
    photo: z
      .array(PhotoSizeSchema)
      .meta({ description: '*Optional*. Message is a photo, available sizes of the photo' })
      .exactOptional(),
    pinned_message: z.lazy(() => MessageSchema).exactOptional(),
    poll: PollSchema.exactOptional(),
    proximity_alert_triggered: ProximityAlertTriggeredSchema.exactOptional(),
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    reply_to_message: z.lazy(() => MessageSchema).exactOptional(),
    sender_chat: z.lazy(() => ChatSchema).exactOptional(),
    sticker: StickerSchema.exactOptional(),
    successful_payment: SuccessfulPaymentSchema.exactOptional(),
    supergroup_chat_created: z
      .boolean()
      .meta({
        description:
          "*Optional*. Service message: the supergroup has been created. This field can't be received in a message coming through updates, because bot can't be a member of a supergroup when it is created. It can only be found in reply\\_to\\_message if someone replies to a very first message in a directly created supergroup.",
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          '*Optional*. For text messages, the actual UTF-8 text of the message, 0-4096 characters',
      })
      .exactOptional(),
    venue: VenueSchema.exactOptional(),
    via_bot: UserSchema.exactOptional(),
    video: VideoSchema.exactOptional(),
    video_note: VideoNoteSchema.exactOptional(),
    voice: VoiceSchema.exactOptional(),
  })
  .meta({
    description: 'This object represents a message.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#message' },
  })
  .meta({ ref: 'Message' })

export type Message = z.infer<typeof MessageSchema>

type ChatType = {
  bio?: string
  can_set_sticker_set?: boolean
  description?: string
  first_name?: string
  id: number
  invite_link?: string
  last_name?: string
  linked_chat_id?: number
  location?: z.infer<typeof ChatLocationSchema>
  permissions?: z.infer<typeof ChatPermissionsSchema>
  photo?: z.infer<typeof ChatPhotoSchema>
  pinned_message?: z.infer<typeof MessageSchema>
  slow_mode_delay?: number
  sticker_set_name?: string
  title?: string
  type: 'private' | 'group' | 'supergroup' | 'channel'
  username?: string
}

export const ChatSchema: z.ZodType<ChatType> = z
  .object({
    bio: z
      .string()
      .meta({
        description:
          '*Optional*. Bio of the other party in a private chat. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      })
      .exactOptional(),
    can_set_sticker_set: z
      .boolean()
      .meta({
        description:
          '*Optional*. True, if the bot can change the group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          '*Optional*. Description, for groups, supergroups and channel chats. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      })
      .exactOptional(),
    first_name: z
      .string()
      .meta({ description: '*Optional*. First name of the other party in a private chat' })
      .exactOptional(),
    id: z
      .int()
      .meta({
        description:
          'Unique identifier for this chat. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
      }),
    invite_link: z
      .string()
      .meta({
        description:
          '*Optional*. Chat invite link, for groups, supergroups and channel chats. Each administrator in a chat generates their own invite links, so the bot must first generate the link using [exportChatInviteLink](https://core.telegram.org/bots/api/#exportchatinvitelink). Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: '*Optional*. Last name of the other party in a private chat' })
      .exactOptional(),
    linked_chat_id: z
      .int()
      .meta({
        description:
          '*Optional*. Unique identifier for the linked chat, i.e. the discussion group identifier for a channel and vice versa; for supergroups and channel chats. This identifier may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      })
      .exactOptional(),
    location: ChatLocationSchema.exactOptional(),
    permissions: ChatPermissionsSchema.exactOptional(),
    photo: ChatPhotoSchema.exactOptional(),
    pinned_message: z.lazy(() => MessageSchema).exactOptional(),
    slow_mode_delay: z
      .int()
      .meta({
        description:
          '*Optional*. For supergroups, the minimum allowed delay between consecutive messages sent by each unpriviledged user. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      })
      .exactOptional(),
    sticker_set_name: z
      .string()
      .meta({
        description:
          '*Optional*. For supergroups, name of group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: '*Optional*. Title, for supergroups, channels and group chats' })
      .exactOptional(),
    type: z
      .enum(['private', 'group', 'supergroup', 'channel'])
      .meta({
        description: 'Type of chat, can be either “private”, “group”, “supergroup” or “channel”',
      }),
    username: z
      .string()
      .meta({
        description:
          '*Optional*. Username, for private chats, supergroups and channels if available',
      })
      .exactOptional(),
  })
  .meta({
    description: 'This object represents a chat.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#chat' },
  })
  .meta({ ref: 'Chat' })

export type Chat = z.infer<typeof ChatSchema>

export const CallbackQuerySchema = z
  .object({
    chat_instance: z
      .string()
      .meta({
        description:
          'Global identifier, uniquely corresponding to the chat to which the message with the callback button was sent. Useful for high scores in [games](https://core.telegram.org/bots/api/#games).',
      }),
    data: z
      .string()
      .meta({
        description:
          '*Optional*. Data associated with the callback button. Be aware that a bad client can send arbitrary data in this field.',
      })
      .exactOptional(),
    from: UserSchema,
    game_short_name: z
      .string()
      .meta({
        description:
          '*Optional*. Short name of a [Game](https://core.telegram.org/bots/api/#games) to be returned, serves as the unique identifier for the game',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier for this query' }),
    inline_message_id: z
      .string()
      .meta({
        description:
          '*Optional*. Identifier of the message sent via the bot in inline mode, that originated the query.',
      })
      .exactOptional(),
    message: MessageSchema.exactOptional(),
  })
  .meta({
    description:
      'This object represents an incoming callback query from a callback button in an [inline keyboard](/bots#inline-keyboards-and-on-the-fly-updating). If the button that originated the query was attached to a message sent by the bot, the field *message* will be present. If the button was attached to a message sent via the bot (in [inline mode](https://core.telegram.org/bots/api/#inline-mode)), the field *inline\\_message\\_id* will be present. Exactly one of the fields *data* or *game\\_short\\_name* will be present.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#callbackquery' },
  })
  .meta({ ref: 'CallbackQuery' })

export type CallbackQuery = z.infer<typeof CallbackQuerySchema>

export const ChatMemberSchema = z
  .object({
    can_add_web_page_previews: z
      .boolean()
      .meta({
        description:
          '*Optional*. Restricted only. True, if the user is allowed to add web page previews to their messages',
      })
      .exactOptional(),
    can_be_edited: z
      .boolean()
      .meta({
        description:
          '*Optional*. Administrators only. True, if the bot is allowed to edit administrator privileges of that user',
      })
      .exactOptional(),
    can_change_info: z
      .boolean()
      .meta({
        description:
          '*Optional*. Administrators and restricted only. True, if the user is allowed to change the chat title, photo and other settings',
      })
      .exactOptional(),
    can_delete_messages: z
      .boolean()
      .meta({
        description:
          '*Optional*. Administrators only. True, if the administrator can delete messages of other users',
      })
      .exactOptional(),
    can_edit_messages: z
      .boolean()
      .meta({
        description:
          '*Optional*. Administrators only. True, if the administrator can edit messages of other users and can pin messages; channels only',
      })
      .exactOptional(),
    can_invite_users: z
      .boolean()
      .meta({
        description:
          '*Optional*. Administrators and restricted only. True, if the user is allowed to invite new users to the chat',
      })
      .exactOptional(),
    can_pin_messages: z
      .boolean()
      .meta({
        description:
          '*Optional*. Administrators and restricted only. True, if the user is allowed to pin messages; groups and supergroups only',
      })
      .exactOptional(),
    can_post_messages: z
      .boolean()
      .meta({
        description:
          '*Optional*. Administrators only. True, if the administrator can post in the channel; channels only',
      })
      .exactOptional(),
    can_promote_members: z
      .boolean()
      .meta({
        description:
          '*Optional*. Administrators only. True, if the administrator can add new administrators with a subset of their own privileges or demote administrators that he has promoted, directly or indirectly (promoted by administrators that were appointed by the user)',
      })
      .exactOptional(),
    can_restrict_members: z
      .boolean()
      .meta({
        description:
          '*Optional*. Administrators only. True, if the administrator can restrict, ban or unban chat members',
      })
      .exactOptional(),
    can_send_media_messages: z
      .boolean()
      .meta({
        description:
          '*Optional*. Restricted only. True, if the user is allowed to send audios, documents, photos, videos, video notes and voice notes',
      })
      .exactOptional(),
    can_send_messages: z
      .boolean()
      .meta({
        description:
          '*Optional*. Restricted only. True, if the user is allowed to send text messages, contacts, locations and venues',
      })
      .exactOptional(),
    can_send_other_messages: z
      .boolean()
      .meta({
        description:
          '*Optional*. Restricted only. True, if the user is allowed to send animations, games, stickers and use inline bots',
      })
      .exactOptional(),
    can_send_polls: z
      .boolean()
      .meta({
        description: '*Optional*. Restricted only. True, if the user is allowed to send polls',
      })
      .exactOptional(),
    custom_title: z
      .string()
      .meta({
        description: '*Optional*. Owner and administrators only. Custom title for this user',
      })
      .exactOptional(),
    is_anonymous: z
      .boolean()
      .meta({
        description:
          "*Optional*. Owner and administrators only. True, if the user's presence in the chat is hidden",
      })
      .exactOptional(),
    is_member: z
      .boolean()
      .meta({
        description:
          '*Optional*. Restricted only. True, if the user is a member of the chat at the moment of the request',
      })
      .exactOptional(),
    status: z
      .enum(['creator', 'administrator', 'member', 'restricted', 'left', 'kicked'])
      .meta({
        description:
          "The member's status in the chat. Can be “creator”, “administrator”, “member”, “restricted”, “left” or “kicked”",
      }),
    until_date: z
      .int()
      .meta({
        description:
          '*Optional*. Restricted and kicked only. Date when restrictions will be lifted for this user; unix time',
      })
      .exactOptional(),
    user: UserSchema,
  })
  .meta({
    description: 'This object contains information about one member of a chat.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#chatmember' },
  })
  .meta({ ref: 'ChatMember' })

export type ChatMember = z.infer<typeof ChatMemberSchema>

export const ChosenInlineResultSchema = z
  .object({
    from: UserSchema,
    inline_message_id: z
      .string()
      .meta({
        description:
          '*Optional*. Identifier of the sent inline message. Available only if there is an [inline keyboard](https://core.telegram.org/bots/api/#inlinekeyboardmarkup) attached to the message. Will be also received in [callback queries](https://core.telegram.org/bots/api/#callbackquery) and can be used to [edit](https://core.telegram.org/bots/api/#updating-messages) the message.',
      })
      .exactOptional(),
    location: LocationSchema.exactOptional(),
    query: z.string().meta({ description: 'The query that was used to obtain the result' }),
    result_id: z
      .string()
      .meta({ description: 'The unique identifier for the result that was chosen' }),
  })
  .meta({
    description:
      'Represents a [result](https://core.telegram.org/bots/api/#inlinequeryresult) of an inline query that was chosen by the user and sent to their chat partner.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#choseninlineresult' },
  })
  .meta({ ref: 'ChosenInlineResult' })

export type ChosenInlineResult = z.infer<typeof ChosenInlineResultSchema>

export const ResponseParametersSchema = z
  .object({
    migrate_to_chat_id: z
      .int()
      .meta({
        description:
          '*Optional*. The group has been migrated to a supergroup with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
      })
      .exactOptional(),
    retry_after: z
      .int()
      .meta({
        description:
          '*Optional*. In case of exceeding flood control, the number of seconds left to wait before the request can be repeated',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about why a request was unsuccessful.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#responseparameters' },
  })
  .meta({ ref: 'ResponseParameters' })

export type ResponseParameters = z.infer<typeof ResponseParametersSchema>

export const ErrorSchema = z
  .object({
    description: z.string(),
    error_code: z.int(),
    ok: z.boolean().default(false),
    parameters: ResponseParametersSchema.exactOptional(),
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const FileSchema = z
  .object({
    file_id: z
      .string()
      .meta({
        description: 'Identifier for this file, which can be used to download or reuse the file',
      }),
    file_path: z
      .string()
      .meta({
        description:
          '*Optional*. File path. Use `https://api.telegram.org/file/bot<token>/<file_path>` to get the file.',
      })
      .exactOptional(),
    file_size: z.int().meta({ description: '*Optional*. File size, if known' }).exactOptional(),
    file_unique_id: z
      .string()
      .meta({
        description:
          "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
      }),
  })
  .meta({
    description:
      'This object represents a file ready to be downloaded. The file can be downloaded via the link `https://api.telegram.org/file/bot<token>/<file_path>`. It is guaranteed that the link will be valid for at least 1 hour. When the link expires, a new one can be requested by calling [getFile](https://core.telegram.org/bots/api/#getfile).\n\nMaximum file size to download is 20 MB',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#file' },
  })
  .meta({ ref: 'File' })

export type File = z.infer<typeof FileSchema>

export const ForceReplySchema = z
  .object({
    force_reply: z
      .boolean()
      .meta({
        description:
          "Shows reply interface to the user, as if they manually selected the bot's message and tapped 'Reply'",
      }),
    selective: z
      .boolean()
      .meta({
        description:
          "*Optional*. Use this parameter if you want to force reply from specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Upon receiving a message with this object, Telegram clients will display a reply interface to the user (act as if the user has selected the bot's message and tapped 'Reply'). This can be extremely useful if you want to create user-friendly step-by-step interfaces without having to sacrifice [privacy mode](/bots#privacy-mode).",
    externalDocs: { url: 'https://core.telegram.org/bots/api/#forcereply' },
  })
  .meta({ ref: 'ForceReply' })

export type ForceReply = z.infer<typeof ForceReplySchema>

export const GameHighScoreSchema = z
  .object({
    position: z.int().meta({ description: 'Position in high score table for the game' }),
    score: z.int().meta({ description: 'Score' }),
    user: UserSchema,
  })
  .meta({
    description: 'This object represents one row of the high scores table for a game.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#gamehighscore' },
  })
  .meta({ ref: 'GameHighScore' })

export type GameHighScore = z.infer<typeof GameHighScoreSchema>

export const InlineQuerySchema = z
  .object({
    from: UserSchema,
    id: z.string().meta({ description: 'Unique identifier for this query' }),
    location: LocationSchema.exactOptional(),
    offset: z
      .string()
      .meta({ description: 'Offset of the results to be returned, can be controlled by the bot' }),
    query: z.string().meta({ description: 'Text of the query (up to 256 characters)' }),
  })
  .meta({
    description:
      'This object represents an incoming inline query. When the user sends an empty query, your bot could return some default or trending results.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequery' },
  })
  .meta({ ref: 'InlineQuery' })

export type InlineQuery = z.infer<typeof InlineQuerySchema>

export const InputTextMessageContentSchema = z
  .object({
    disable_web_page_preview: z
      .boolean()
      .meta({ description: '*Optional*. Disables link previews for links in the sent message' })
      .exactOptional(),
    entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
      })
      .exactOptional(),
    message_text: z
      .string()
      .meta({ description: 'Text of the message to be sent, 1-4096 characters' }),
    parse_mode: z
      .string()
      .meta({
        description:
          '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent' },
  })
  .meta({ ref: 'InputTextMessageContent' })

export type InputTextMessageContent = z.infer<typeof InputTextMessageContentSchema>

export const InputLocationMessageContentSchema = z
  .object({
    heading: z
      .int()
      .meta({
        description:
          '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
      })
      .exactOptional(),
    horizontal_accuracy: z
      .number()
      .meta({
        description:
          '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
      })
      .exactOptional(),
    latitude: z.number().meta({ description: 'Latitude of the location in degrees' }),
    live_period: z
      .int()
      .meta({
        description:
          '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
      })
      .exactOptional(),
    longitude: z.number().meta({ description: 'Longitude of the location in degrees' }),
    proximity_alert_radius: z
      .int()
      .meta({
        description:
          '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent' },
  })
  .meta({ ref: 'InputLocationMessageContent' })

export type InputLocationMessageContent = z.infer<typeof InputLocationMessageContentSchema>

export const InputVenueMessageContentSchema = z
  .object({
    address: z.string().meta({ description: 'Address of the venue' }),
    foursquare_id: z
      .string()
      .meta({ description: '*Optional*. Foursquare identifier of the venue, if known' })
      .exactOptional(),
    foursquare_type: z
      .string()
      .meta({
        description:
          '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
      })
      .exactOptional(),
    google_place_id: z
      .string()
      .meta({ description: '*Optional*. Google Places identifier of the venue' })
      .exactOptional(),
    google_place_type: z
      .string()
      .meta({
        description:
          '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
      })
      .exactOptional(),
    latitude: z.number().meta({ description: 'Latitude of the venue in degrees' }),
    longitude: z.number().meta({ description: 'Longitude of the venue in degrees' }),
    title: z.string().meta({ description: 'Name of the venue' }),
  })
  .meta({
    description:
      'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent' },
  })
  .meta({ ref: 'InputVenueMessageContent' })

export type InputVenueMessageContent = z.infer<typeof InputVenueMessageContentSchema>

export const InputContactMessageContentSchema = z
  .object({
    first_name: z.string().meta({ description: "Contact's first name" }),
    last_name: z.string().meta({ description: "*Optional*. Contact's last name" }).exactOptional(),
    phone_number: z.string().meta({ description: "Contact's phone number" }),
    vcard: z
      .string()
      .meta({
        description:
          '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a contact message to be sent as the result of an inline query.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputcontactmessagecontent' },
  })
  .meta({ ref: 'InputContactMessageContent' })

export type InputContactMessageContent = z.infer<typeof InputContactMessageContentSchema>

export const InputMessageContentSchema = z
  .union([
    InputTextMessageContentSchema,
    InputLocationMessageContentSchema,
    InputVenueMessageContentSchema,
    InputContactMessageContentSchema,
  ])
  .meta({
    description:
      'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmessagecontent' },
  })
  .meta({ ref: 'InputMessageContent' })

export type InputMessageContent = z.infer<typeof InputMessageContentSchema>

export const InlineQueryResultCachedAudioSchema = z
  .object({
    audio_file_id: z.string().meta({ description: 'A valid file identifier for the audio file' }),
    caption: z
      .string()
      .meta({ description: '*Optional*. Caption, 0-1024 characters after entities parsing' })
      .exactOptional(),
    caption_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: InputMessageContentSchema.exactOptional(),
    parse_mode: z
      .string()
      .meta({
        description:
          '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      })
      .exactOptional(),
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    type: z.string().meta({ description: 'Type of the result, must be *audio*' }),
  })
  .meta({
    description:
      'Represents a link to an MP3 audio file stored on the Telegram servers. By default, this audio file will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the audio.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedaudio' },
  })
  .meta({ ref: 'InlineQueryResultCachedAudio' })

export type InlineQueryResultCachedAudio = z.infer<typeof InlineQueryResultCachedAudioSchema>

export const InlineQueryResultCachedDocumentSchema = z
  .object({
    caption: z
      .string()
      .meta({
        description:
          '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
      })
      .exactOptional(),
    caption_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: '*Optional*. Short description of the result' })
      .exactOptional(),
    document_file_id: z.string().meta({ description: 'A valid file identifier for the file' }),
    id: z.string().meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: InputMessageContentSchema.exactOptional(),
    parse_mode: z
      .string()
      .meta({
        description:
          '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      })
      .exactOptional(),
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    title: z.string().meta({ description: 'Title for the result' }),
    type: z.string().meta({ description: 'Type of the result, must be *document*' }),
  })
  .meta({
    description:
      'Represents a link to a file stored on the Telegram servers. By default, this file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the file.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcacheddocument' },
  })
  .meta({ ref: 'InlineQueryResultCachedDocument' })

export type InlineQueryResultCachedDocument = z.infer<typeof InlineQueryResultCachedDocumentSchema>

export const InlineQueryResultCachedGifSchema = z
  .object({
    caption: z
      .string()
      .meta({
        description:
          '*Optional*. Caption of the GIF file to be sent, 0-1024 characters after entities parsing',
      })
      .exactOptional(),
    caption_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      })
      .exactOptional(),
    gif_file_id: z.string().meta({ description: 'A valid file identifier for the GIF file' }),
    id: z.string().meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: InputMessageContentSchema.exactOptional(),
    parse_mode: z
      .string()
      .meta({
        description:
          '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      })
      .exactOptional(),
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    title: z.string().meta({ description: '*Optional*. Title for the result' }).exactOptional(),
    type: z.string().meta({ description: 'Type of the result, must be *gif*' }),
  })
  .meta({
    description:
      'Represents a link to an animated GIF file stored on the Telegram servers. By default, this animated GIF file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with specified content instead of the animation.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedgif' },
  })
  .meta({ ref: 'InlineQueryResultCachedGif' })

export type InlineQueryResultCachedGif = z.infer<typeof InlineQueryResultCachedGifSchema>

export const InlineQueryResultCachedMpeg4GifSchema = z
  .object({
    caption: z
      .string()
      .meta({
        description:
          '*Optional*. Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing',
      })
      .exactOptional(),
    caption_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: InputMessageContentSchema.exactOptional(),
    mpeg4_file_id: z.string().meta({ description: 'A valid file identifier for the MP4 file' }),
    parse_mode: z
      .string()
      .meta({
        description:
          '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      })
      .exactOptional(),
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    title: z.string().meta({ description: '*Optional*. Title for the result' }).exactOptional(),
    type: z.string().meta({ description: 'Type of the result, must be *mpeg4\\_gif*' }),
  })
  .meta({
    description:
      'Represents a link to a video animation (H.264/MPEG-4 AVC video without sound) stored on the Telegram servers. By default, this animated MPEG-4 file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedmpeg4gif' },
  })
  .meta({ ref: 'InlineQueryResultCachedMpeg4Gif' })

export type InlineQueryResultCachedMpeg4Gif = z.infer<typeof InlineQueryResultCachedMpeg4GifSchema>

export const InlineQueryResultCachedPhotoSchema = z
  .object({
    caption: z
      .string()
      .meta({
        description:
          '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
      })
      .exactOptional(),
    caption_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: '*Optional*. Short description of the result' })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: InputMessageContentSchema.exactOptional(),
    parse_mode: z
      .string()
      .meta({
        description:
          '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      })
      .exactOptional(),
    photo_file_id: z.string().meta({ description: 'A valid file identifier of the photo' }),
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    title: z.string().meta({ description: '*Optional*. Title for the result' }).exactOptional(),
    type: z.string().meta({ description: 'Type of the result, must be *photo*' }),
  })
  .meta({
    description:
      'Represents a link to a photo stored on the Telegram servers. By default, this photo will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the photo.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedphoto' },
  })
  .meta({ ref: 'InlineQueryResultCachedPhoto' })

export type InlineQueryResultCachedPhoto = z.infer<typeof InlineQueryResultCachedPhotoSchema>

export const InlineQueryResultCachedStickerSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: InputMessageContentSchema.exactOptional(),
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    sticker_file_id: z.string().meta({ description: 'A valid file identifier of the sticker' }),
    type: z.string().meta({ description: 'Type of the result, must be *sticker*' }),
  })
  .meta({
    description:
      'Represents a link to a sticker stored on the Telegram servers. By default, this sticker will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the sticker.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedsticker' },
  })
  .meta({ ref: 'InlineQueryResultCachedSticker' })

export type InlineQueryResultCachedSticker = z.infer<typeof InlineQueryResultCachedStickerSchema>

export const InlineQueryResultCachedVideoSchema = z
  .object({
    caption: z
      .string()
      .meta({
        description:
          '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
      })
      .exactOptional(),
    caption_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: '*Optional*. Short description of the result' })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: InputMessageContentSchema.exactOptional(),
    parse_mode: z
      .string()
      .meta({
        description:
          '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      })
      .exactOptional(),
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    title: z.string().meta({ description: 'Title for the result' }),
    type: z.string().meta({ description: 'Type of the result, must be *video*' }),
    video_file_id: z.string().meta({ description: 'A valid file identifier for the video file' }),
  })
  .meta({
    description:
      'Represents a link to a video file stored on the Telegram servers. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the video.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedvideo' },
  })
  .meta({ ref: 'InlineQueryResultCachedVideo' })

export type InlineQueryResultCachedVideo = z.infer<typeof InlineQueryResultCachedVideoSchema>

export const InlineQueryResultCachedVoiceSchema = z
  .object({
    caption: z
      .string()
      .meta({ description: '*Optional*. Caption, 0-1024 characters after entities parsing' })
      .exactOptional(),
    caption_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: InputMessageContentSchema.exactOptional(),
    parse_mode: z
      .string()
      .meta({
        description:
          '*Optional*. Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      })
      .exactOptional(),
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    title: z.string().meta({ description: 'Voice message title' }),
    type: z.string().meta({ description: 'Type of the result, must be *voice*' }),
    voice_file_id: z
      .string()
      .meta({ description: 'A valid file identifier for the voice message' }),
  })
  .meta({
    description:
      'Represents a link to a voice message stored on the Telegram servers. By default, this voice message will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the voice message.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedvoice' },
  })
  .meta({ ref: 'InlineQueryResultCachedVoice' })

export type InlineQueryResultCachedVoice = z.infer<typeof InlineQueryResultCachedVoiceSchema>

export const InlineQueryResultArticleSchema = z
  .object({
    description: z
      .string()
      .meta({ description: '*Optional*. Short description of the result' })
      .exactOptional(),
    hide_url: z
      .boolean()
      .meta({
        description:
          "*Optional*. Pass *True*, if you don't want the URL to be shown in the message",
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier for this result, 1-64 Bytes' }),
    input_message_content: InputMessageContentSchema,
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    thumb_height: z.int().meta({ description: '*Optional*. Thumbnail height' }).exactOptional(),
    thumb_url: z
      .string()
      .meta({ description: '*Optional*. Url of the thumbnail for the result' })
      .exactOptional(),
    thumb_width: z.int().meta({ description: '*Optional*. Thumbnail width' }).exactOptional(),
    title: z.string().meta({ description: 'Title of the result' }),
    type: z.string().meta({ description: 'Type of the result, must be *article*' }),
    url: z.string().meta({ description: '*Optional*. URL of the result' }).exactOptional(),
  })
  .meta({
    description: 'Represents a link to an article or web page.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultarticle' },
  })
  .meta({ ref: 'InlineQueryResultArticle' })

export type InlineQueryResultArticle = z.infer<typeof InlineQueryResultArticleSchema>

export const InlineQueryResultAudioSchema = z
  .object({
    audio_duration: z
      .int()
      .meta({ description: '*Optional*. Audio duration in seconds' })
      .exactOptional(),
    audio_url: z.string().meta({ description: 'A valid URL for the audio file' }),
    caption: z
      .string()
      .meta({ description: '*Optional*. Caption, 0-1024 characters after entities parsing' })
      .exactOptional(),
    caption_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: InputMessageContentSchema.exactOptional(),
    parse_mode: z
      .string()
      .meta({
        description:
          '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      })
      .exactOptional(),
    performer: z.string().meta({ description: '*Optional*. Performer' }).exactOptional(),
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    title: z.string().meta({ description: 'Title' }),
    type: z.string().meta({ description: 'Type of the result, must be *audio*' }),
  })
  .meta({
    description:
      'Represents a link to an MP3 audio file. By default, this audio file will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the audio.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultaudio' },
  })
  .meta({ ref: 'InlineQueryResultAudio' })

export type InlineQueryResultAudio = z.infer<typeof InlineQueryResultAudioSchema>

export const InlineQueryResultContactSchema = z
  .object({
    first_name: z.string().meta({ description: "Contact's first name" }),
    id: z.string().meta({ description: 'Unique identifier for this result, 1-64 Bytes' }),
    input_message_content: InputMessageContentSchema.exactOptional(),
    last_name: z.string().meta({ description: "*Optional*. Contact's last name" }).exactOptional(),
    phone_number: z.string().meta({ description: "Contact's phone number" }),
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    thumb_height: z.int().meta({ description: '*Optional*. Thumbnail height' }).exactOptional(),
    thumb_url: z
      .string()
      .meta({ description: '*Optional*. Url of the thumbnail for the result' })
      .exactOptional(),
    thumb_width: z.int().meta({ description: '*Optional*. Thumbnail width' }).exactOptional(),
    type: z.string().meta({ description: 'Type of the result, must be *contact*' }),
    vcard: z
      .string()
      .meta({
        description:
          '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a contact with a phone number. By default, this contact will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the contact.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcontact' },
  })
  .meta({ ref: 'InlineQueryResultContact' })

export type InlineQueryResultContact = z.infer<typeof InlineQueryResultContactSchema>

export const InlineQueryResultGameSchema = z
  .object({
    game_short_name: z.string().meta({ description: 'Short name of the game' }),
    id: z.string().meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    type: z.string().meta({ description: 'Type of the result, must be *game*' }),
  })
  .meta({
    description: 'Represents a [Game](https://core.telegram.org/bots/api/#games).',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultgame' },
  })
  .meta({ ref: 'InlineQueryResultGame' })

export type InlineQueryResultGame = z.infer<typeof InlineQueryResultGameSchema>

export const InlineQueryResultDocumentSchema = z
  .object({
    caption: z
      .string()
      .meta({
        description:
          '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
      })
      .exactOptional(),
    caption_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: '*Optional*. Short description of the result' })
      .exactOptional(),
    document_url: z.string().meta({ description: 'A valid URL for the file' }),
    id: z.string().meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: InputMessageContentSchema.exactOptional(),
    mime_type: z
      .enum(['application/pdf', 'application/zip'])
      .meta({
        description:
          'Mime type of the content of the file, either “application/pdf” or “application/zip”',
      }),
    parse_mode: z
      .string()
      .meta({
        description:
          '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      })
      .exactOptional(),
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    thumb_height: z.int().meta({ description: '*Optional*. Thumbnail height' }).exactOptional(),
    thumb_url: z
      .string()
      .meta({ description: '*Optional*. URL of the thumbnail (jpeg only) for the file' })
      .exactOptional(),
    thumb_width: z.int().meta({ description: '*Optional*. Thumbnail width' }).exactOptional(),
    title: z.string().meta({ description: 'Title for the result' }),
    type: z.string().meta({ description: 'Type of the result, must be *document*' }),
  })
  .meta({
    description:
      'Represents a link to a file. By default, this file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the file. Currently, only **.PDF** and **.ZIP** files can be sent using this method.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultdocument' },
  })
  .meta({ ref: 'InlineQueryResultDocument' })

export type InlineQueryResultDocument = z.infer<typeof InlineQueryResultDocumentSchema>

export const InlineQueryResultGifSchema = z
  .object({
    caption: z
      .string()
      .meta({
        description:
          '*Optional*. Caption of the GIF file to be sent, 0-1024 characters after entities parsing',
      })
      .exactOptional(),
    caption_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      })
      .exactOptional(),
    gif_duration: z.int().meta({ description: '*Optional*. Duration of the GIF' }).exactOptional(),
    gif_height: z.int().meta({ description: '*Optional*. Height of the GIF' }).exactOptional(),
    gif_url: z
      .string()
      .meta({ description: 'A valid URL for the GIF file. File size must not exceed 1MB' }),
    gif_width: z.int().meta({ description: '*Optional*. Width of the GIF' }).exactOptional(),
    id: z.string().meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: InputMessageContentSchema.exactOptional(),
    parse_mode: z
      .string()
      .meta({
        description:
          '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      })
      .exactOptional(),
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    thumb_mime_type: z
      .enum(['image/jpeg', 'image/gif', 'video/mp4'])
      .default('image/jpeg')
      .meta({
        description:
          '*Optional*. MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”',
      })
      .exactOptional(),
    thumb_url: z
      .string()
      .meta({
        description: 'URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result',
      }),
    title: z.string().meta({ description: '*Optional*. Title for the result' }).exactOptional(),
    type: z.string().meta({ description: 'Type of the result, must be *gif*' }),
  })
  .meta({
    description:
      'Represents a link to an animated GIF file. By default, this animated GIF file will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultgif' },
  })
  .meta({ ref: 'InlineQueryResultGif' })

export type InlineQueryResultGif = z.infer<typeof InlineQueryResultGifSchema>

export const InlineQueryResultLocationSchema = z
  .object({
    heading: z
      .int()
      .meta({
        description:
          '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
      })
      .exactOptional(),
    horizontal_accuracy: z
      .number()
      .meta({
        description:
          '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier for this result, 1-64 Bytes' }),
    input_message_content: InputMessageContentSchema.exactOptional(),
    latitude: z.number().meta({ description: 'Location latitude in degrees' }),
    live_period: z
      .int()
      .meta({
        description:
          '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
      })
      .exactOptional(),
    longitude: z.number().meta({ description: 'Location longitude in degrees' }),
    proximity_alert_radius: z
      .int()
      .meta({
        description:
          '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
      })
      .exactOptional(),
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    thumb_height: z.int().meta({ description: '*Optional*. Thumbnail height' }).exactOptional(),
    thumb_url: z
      .string()
      .meta({ description: '*Optional*. Url of the thumbnail for the result' })
      .exactOptional(),
    thumb_width: z.int().meta({ description: '*Optional*. Thumbnail width' }).exactOptional(),
    title: z.string().meta({ description: 'Location title' }),
    type: z.string().meta({ description: 'Type of the result, must be *location*' }),
  })
  .meta({
    description:
      'Represents a location on a map. By default, the location will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the location.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultlocation' },
  })
  .meta({ ref: 'InlineQueryResultLocation' })

export type InlineQueryResultLocation = z.infer<typeof InlineQueryResultLocationSchema>

export const InlineQueryResultMpeg4GifSchema = z
  .object({
    caption: z
      .string()
      .meta({
        description:
          '*Optional*. Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing',
      })
      .exactOptional(),
    caption_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: InputMessageContentSchema.exactOptional(),
    mpeg4_duration: z.int().meta({ description: '*Optional*. Video duration' }).exactOptional(),
    mpeg4_height: z.int().meta({ description: '*Optional*. Video height' }).exactOptional(),
    mpeg4_url: z
      .string()
      .meta({ description: 'A valid URL for the MP4 file. File size must not exceed 1MB' }),
    mpeg4_width: z.int().meta({ description: '*Optional*. Video width' }).exactOptional(),
    parse_mode: z
      .string()
      .meta({
        description:
          '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      })
      .exactOptional(),
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    thumb_mime_type: z
      .enum(['image/jpeg', 'image/gif', 'video/mp4'])
      .default('image/jpeg')
      .meta({
        description:
          '*Optional*. MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”',
      })
      .exactOptional(),
    thumb_url: z
      .string()
      .meta({
        description: 'URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result',
      }),
    title: z.string().meta({ description: '*Optional*. Title for the result' }).exactOptional(),
    type: z.string().meta({ description: 'Type of the result, must be *mpeg4\\_gif*' }),
  })
  .meta({
    description:
      'Represents a link to a video animation (H.264/MPEG-4 AVC video without sound). By default, this animated MPEG-4 file will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultmpeg4gif' },
  })
  .meta({ ref: 'InlineQueryResultMpeg4Gif' })

export type InlineQueryResultMpeg4Gif = z.infer<typeof InlineQueryResultMpeg4GifSchema>

export const InlineQueryResultPhotoSchema = z
  .object({
    caption: z
      .string()
      .meta({
        description:
          '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
      })
      .exactOptional(),
    caption_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: '*Optional*. Short description of the result' })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: InputMessageContentSchema.exactOptional(),
    parse_mode: z
      .string()
      .meta({
        description:
          '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      })
      .exactOptional(),
    photo_height: z.int().meta({ description: '*Optional*. Height of the photo' }).exactOptional(),
    photo_url: z
      .string()
      .meta({
        description:
          'A valid URL of the photo. Photo must be in **jpeg** format. Photo size must not exceed 5MB',
      }),
    photo_width: z.int().meta({ description: '*Optional*. Width of the photo' }).exactOptional(),
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    thumb_url: z.string().meta({ description: 'URL of the thumbnail for the photo' }),
    title: z.string().meta({ description: '*Optional*. Title for the result' }).exactOptional(),
    type: z.string().meta({ description: 'Type of the result, must be *photo*' }),
  })
  .meta({
    description:
      'Represents a link to a photo. By default, this photo will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the photo.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultphoto' },
  })
  .meta({ ref: 'InlineQueryResultPhoto' })

export type InlineQueryResultPhoto = z.infer<typeof InlineQueryResultPhotoSchema>

export const InlineQueryResultVenueSchema = z
  .object({
    address: z.string().meta({ description: 'Address of the venue' }),
    foursquare_id: z
      .string()
      .meta({ description: '*Optional*. Foursquare identifier of the venue if known' })
      .exactOptional(),
    foursquare_type: z
      .string()
      .meta({
        description:
          '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
      })
      .exactOptional(),
    google_place_id: z
      .string()
      .meta({ description: '*Optional*. Google Places identifier of the venue' })
      .exactOptional(),
    google_place_type: z
      .string()
      .meta({
        description:
          '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier for this result, 1-64 Bytes' }),
    input_message_content: InputMessageContentSchema.exactOptional(),
    latitude: z.number().meta({ description: 'Latitude of the venue location in degrees' }),
    longitude: z.number().meta({ description: 'Longitude of the venue location in degrees' }),
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    thumb_height: z.int().meta({ description: '*Optional*. Thumbnail height' }).exactOptional(),
    thumb_url: z
      .string()
      .meta({ description: '*Optional*. Url of the thumbnail for the result' })
      .exactOptional(),
    thumb_width: z.int().meta({ description: '*Optional*. Thumbnail width' }).exactOptional(),
    title: z.string().meta({ description: 'Title of the venue' }),
    type: z.string().meta({ description: 'Type of the result, must be *venue*' }),
  })
  .meta({
    description:
      'Represents a venue. By default, the venue will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the venue.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultvenue' },
  })
  .meta({ ref: 'InlineQueryResultVenue' })

export type InlineQueryResultVenue = z.infer<typeof InlineQueryResultVenueSchema>

export const InlineQueryResultVideoSchema = z
  .object({
    caption: z
      .string()
      .meta({
        description:
          '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
      })
      .exactOptional(),
    caption_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: '*Optional*. Short description of the result' })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: InputMessageContentSchema.exactOptional(),
    mime_type: z
      .string()
      .meta({ description: 'Mime type of the content of video url, “text/html” or “video/mp4”' }),
    parse_mode: z
      .string()
      .meta({
        description:
          '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      })
      .exactOptional(),
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    thumb_url: z.string().meta({ description: 'URL of the thumbnail (jpeg only) for the video' }),
    title: z.string().meta({ description: 'Title for the result' }),
    type: z.string().meta({ description: 'Type of the result, must be *video*' }),
    video_duration: z
      .int()
      .meta({ description: '*Optional*. Video duration in seconds' })
      .exactOptional(),
    video_height: z.int().meta({ description: '*Optional*. Video height' }).exactOptional(),
    video_url: z
      .string()
      .meta({ description: 'A valid URL for the embedded video player or video file' }),
    video_width: z.int().meta({ description: '*Optional*. Video width' }).exactOptional(),
  })
  .meta({
    description:
      'Represents a link to a page containing an embedded video player or a video file. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the video.\n\nIf an InlineQueryResultVideo message contains an embedded video (e.g., YouTube), you **must** replace its content using *input\\_message\\_content*.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultvideo' },
  })
  .meta({ ref: 'InlineQueryResultVideo' })

export type InlineQueryResultVideo = z.infer<typeof InlineQueryResultVideoSchema>

export const InlineQueryResultVoiceSchema = z
  .object({
    caption: z
      .string()
      .meta({ description: '*Optional*. Caption, 0-1024 characters after entities parsing' })
      .exactOptional(),
    caption_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
    input_message_content: InputMessageContentSchema.exactOptional(),
    parse_mode: z
      .string()
      .meta({
        description:
          '*Optional*. Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      })
      .exactOptional(),
    reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    title: z.string().meta({ description: 'Recording title' }),
    type: z.string().meta({ description: 'Type of the result, must be *voice*' }),
    voice_duration: z
      .int()
      .meta({ description: '*Optional*. Recording duration in seconds' })
      .exactOptional(),
    voice_url: z.string().meta({ description: 'A valid URL for the voice recording' }),
  })
  .meta({
    description:
      'Represents a link to a voice recording in an .OGG container encoded with OPUS. By default, this voice recording will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the the voice message.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultvoice' },
  })
  .meta({ ref: 'InlineQueryResultVoice' })

export type InlineQueryResultVoice = z.infer<typeof InlineQueryResultVoiceSchema>

export const InlineQueryResultSchema = z
  .union([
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
  ])
  .meta({
    description:
      'This object represents one result of an inline query. Telegram clients currently support results of the following 20 types:',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresult' },
  })
  .meta({ ref: 'InlineQueryResult' })

export type InlineQueryResult = z.infer<typeof InlineQueryResultSchema>

export const InputFileSchema = z
  .any()
  .meta({
    description:
      'This object represents the contents of a file to be uploaded. Must be posted using multipart/form-data in the usual way that files are uploaded via the browser.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputfile' },
  })
  .meta({ ref: 'InputFile' })

export type InputFile = z.infer<typeof InputFileSchema>

export const InputMediaAnimationSchema = z
  .object({
    caption: z
      .string()
      .meta({
        description:
          '*Optional*. Caption of the animation to be sent, 0-1024 characters after entities parsing',
      })
      .exactOptional(),
    caption_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      })
      .exactOptional(),
    duration: z.int().meta({ description: '*Optional*. Animation duration' }).exactOptional(),
    height: z.int().meta({ description: '*Optional*. Animation height' }).exactOptional(),
    media: z
      .string()
      .meta({
        description:
          'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
      }),
    parse_mode: z
      .string()
      .meta({
        description:
          '*Optional*. Mode for parsing entities in the animation caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      })
      .exactOptional(),
    thumb: z
      .union([InputFileSchema, z.string()])
      .meta({
        description:
          "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
      })
      .exactOptional(),
    type: z.string().meta({ description: 'Type of the result, must be *animation*' }),
    width: z.int().meta({ description: '*Optional*. Animation width' }).exactOptional(),
  })
  .meta({
    description:
      'Represents an animation file (GIF or H.264/MPEG-4 AVC video without sound) to be sent.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaanimation' },
  })
  .meta({ ref: 'InputMediaAnimation' })

export type InputMediaAnimation = z.infer<typeof InputMediaAnimationSchema>

export const InputMediaDocumentSchema = z
  .object({
    caption: z
      .string()
      .meta({
        description:
          '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
      })
      .exactOptional(),
    caption_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      })
      .exactOptional(),
    disable_content_type_detection: z
      .boolean()
      .meta({
        description:
          '*Optional*. Disables automatic server-side content type detection for files uploaded using multipart/form-data. Always true, if the document is sent as part of an album.',
      })
      .exactOptional(),
    media: z
      .string()
      .meta({
        description:
          'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
      }),
    parse_mode: z
      .string()
      .meta({
        description:
          '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      })
      .exactOptional(),
    thumb: z
      .union([InputFileSchema, z.string()])
      .meta({
        description:
          "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
      })
      .exactOptional(),
    type: z.string().meta({ description: 'Type of the result, must be *document*' }),
  })
  .meta({
    description: 'Represents a general file to be sent.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediadocument' },
  })
  .meta({ ref: 'InputMediaDocument' })

export type InputMediaDocument = z.infer<typeof InputMediaDocumentSchema>

export const InputMediaAudioSchema = z
  .object({
    caption: z
      .string()
      .meta({
        description:
          '*Optional*. Caption of the audio to be sent, 0-1024 characters after entities parsing',
      })
      .exactOptional(),
    caption_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      })
      .exactOptional(),
    duration: z
      .int()
      .meta({ description: '*Optional*. Duration of the audio in seconds' })
      .exactOptional(),
    media: z
      .string()
      .meta({
        description:
          'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
      }),
    parse_mode: z
      .string()
      .meta({
        description:
          '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      })
      .exactOptional(),
    performer: z
      .string()
      .meta({ description: '*Optional*. Performer of the audio' })
      .exactOptional(),
    thumb: z
      .union([InputFileSchema, z.string()])
      .meta({
        description:
          "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
      })
      .exactOptional(),
    title: z.string().meta({ description: '*Optional*. Title of the audio' }).exactOptional(),
    type: z.string().meta({ description: 'Type of the result, must be *audio*' }),
  })
  .meta({
    description: 'Represents an audio file to be treated as music to be sent.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaaudio' },
  })
  .meta({ ref: 'InputMediaAudio' })

export type InputMediaAudio = z.infer<typeof InputMediaAudioSchema>

export const InputMediaPhotoSchema = z
  .object({
    caption: z
      .string()
      .meta({
        description:
          '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
      })
      .exactOptional(),
    caption_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      })
      .exactOptional(),
    media: z
      .string()
      .meta({
        description:
          'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
      }),
    parse_mode: z
      .string()
      .meta({
        description:
          '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      })
      .exactOptional(),
    type: z.string().meta({ description: 'Type of the result, must be *photo*' }),
  })
  .meta({
    description: 'Represents a photo to be sent.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaphoto' },
  })
  .meta({ ref: 'InputMediaPhoto' })

export type InputMediaPhoto = z.infer<typeof InputMediaPhotoSchema>

export const InputMediaVideoSchema = z
  .object({
    caption: z
      .string()
      .meta({
        description:
          '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
      })
      .exactOptional(),
    caption_entities: z
      .array(MessageEntitySchema)
      .meta({
        description:
          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
      })
      .exactOptional(),
    duration: z.int().meta({ description: '*Optional*. Video duration' }).exactOptional(),
    height: z.int().meta({ description: '*Optional*. Video height' }).exactOptional(),
    media: z
      .string()
      .meta({
        description:
          'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
      }),
    parse_mode: z
      .string()
      .meta({
        description:
          '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      })
      .exactOptional(),
    supports_streaming: z
      .boolean()
      .meta({
        description: '*Optional*. Pass *True*, if the uploaded video is suitable for streaming',
      })
      .exactOptional(),
    thumb: z
      .union([InputFileSchema, z.string()])
      .meta({
        description:
          "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
      })
      .exactOptional(),
    type: z.string().meta({ description: 'Type of the result, must be *video*' }),
    width: z.int().meta({ description: '*Optional*. Video width' }).exactOptional(),
  })
  .meta({
    description: 'Represents a video to be sent.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediavideo' },
  })
  .meta({ ref: 'InputMediaVideo' })

export type InputMediaVideo = z.infer<typeof InputMediaVideoSchema>

export const InputMediaSchema = z
  .union([
    InputMediaAnimationSchema,
    InputMediaDocumentSchema,
    InputMediaAudioSchema,
    InputMediaPhotoSchema,
    InputMediaVideoSchema,
  ])
  .meta({
    description:
      'This object represents the content of a media message to be sent. It should be one of',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmedia' },
  })
  .meta({ ref: 'InputMedia' })

export type InputMedia = z.infer<typeof InputMediaSchema>

export const KeyboardButtonPollTypeSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          '*Optional*. If *quiz* is passed, the user will be allowed to create only polls in the quiz mode. If *regular* is passed, only regular polls will be allowed. Otherwise, the user will be allowed to create a poll of any type.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This object represents type of a poll, which is allowed to be created and sent when the corresponding button is pressed.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#keyboardbuttonpolltype' },
  })
  .meta({ ref: 'KeyboardButtonPollType' })

export type KeyboardButtonPollType = z.infer<typeof KeyboardButtonPollTypeSchema>

export const KeyboardButtonSchema = z
  .object({
    request_contact: z
      .boolean()
      .meta({
        description:
          "*Optional*. If *True*, the user's phone number will be sent as a contact when the button is pressed. Available in private chats only",
      })
      .exactOptional(),
    request_location: z
      .boolean()
      .meta({
        description:
          "*Optional*. If *True*, the user's current location will be sent when the button is pressed. Available in private chats only",
      })
      .exactOptional(),
    request_poll: KeyboardButtonPollTypeSchema.exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'Text of the button. If none of the optional fields are used, it will be sent as a message when the button is pressed',
      }),
  })
  .meta({
    description:
      'This object represents one button of the reply keyboard. For simple text buttons *String* can be used instead of this object to specify text of the button. Optional fields *request\\_contact*, *request\\_location*, and *request\\_poll* are mutually exclusive.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#keyboardbutton' },
  })
  .meta({ ref: 'KeyboardButton' })

export type KeyboardButton = z.infer<typeof KeyboardButtonSchema>

export const LabeledPriceSchema = z
  .object({
    amount: z
      .int()
      .meta({
        description:
          'Price of the product in the *smallest units* of the [currency](/bots/payments#supported-currencies) (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
      }),
    label: z.string().meta({ description: 'Portion label' }),
  })
  .meta({
    description: 'This object represents a portion of the price for goods or services.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#labeledprice' },
  })
  .meta({ ref: 'LabeledPrice' })

export type LabeledPrice = z.infer<typeof LabeledPriceSchema>

export const MessageIdSchema = z
  .object({ message_id: z.int().meta({ description: 'Unique message identifier' }) })
  .meta({
    description: 'This object represents a unique message identifier.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#messageid' },
  })
  .meta({ ref: 'MessageId' })

export type MessageId = z.infer<typeof MessageIdSchema>

export const PassportElementErrorDataFieldSchema = z
  .object({
    data_hash: z.string().meta({ description: 'Base64-encoded data hash' }),
    field_name: z.string().meta({ description: 'Name of the data field which has the error' }),
    message: z.string().meta({ description: 'Error message' }),
    source: z.string().meta({ description: 'Error source, must be *data*' }),
    type: z
      .enum([
        'personal_details',
        'passport',
        'driver_license',
        'identity_card',
        'internal_passport',
        'address',
      ])
      .meta({
        description:
          "The section of the user's Telegram Passport which has the error, one of “personal\\_details”, “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “address”",
      }),
  })
  .meta({
    description:
      "Represents an issue in one of the data fields that was provided by the user. The error is considered resolved when the field's value changes.",
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrordatafield' },
  })
  .meta({ ref: 'PassportElementErrorDataField' })

export type PassportElementErrorDataField = z.infer<typeof PassportElementErrorDataFieldSchema>

export const PassportElementErrorFrontSideSchema = z
  .object({
    file_hash: z
      .string()
      .meta({ description: 'Base64-encoded hash of the file with the front side of the document' }),
    message: z.string().meta({ description: 'Error message' }),
    source: z.string().meta({ description: 'Error source, must be *front\\_side*' }),
    type: z
      .enum(['passport', 'driver_license', 'identity_card', 'internal_passport'])
      .meta({
        description:
          "The section of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”",
      }),
  })
  .meta({
    description:
      'Represents an issue with the front side of a document. The error is considered resolved when the file with the front side of the document changes.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorfrontside' },
  })
  .meta({ ref: 'PassportElementErrorFrontSide' })

export type PassportElementErrorFrontSide = z.infer<typeof PassportElementErrorFrontSideSchema>

export const PassportElementErrorReverseSideSchema = z
  .object({
    file_hash: z
      .string()
      .meta({
        description: 'Base64-encoded hash of the file with the reverse side of the document',
      }),
    message: z.string().meta({ description: 'Error message' }),
    source: z.string().meta({ description: 'Error source, must be *reverse\\_side*' }),
    type: z
      .enum(['driver_license', 'identity_card'])
      .meta({
        description:
          "The section of the user's Telegram Passport which has the issue, one of “driver\\_license”, “identity\\_card”",
      }),
  })
  .meta({
    description:
      'Represents an issue with the reverse side of a document. The error is considered resolved when the file with reverse side of the document changes.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorreverseside' },
  })
  .meta({ ref: 'PassportElementErrorReverseSide' })

export type PassportElementErrorReverseSide = z.infer<typeof PassportElementErrorReverseSideSchema>

export const PassportElementErrorSelfieSchema = z
  .object({
    file_hash: z.string().meta({ description: 'Base64-encoded hash of the file with the selfie' }),
    message: z.string().meta({ description: 'Error message' }),
    source: z.string().meta({ description: 'Error source, must be *selfie*' }),
    type: z
      .enum(['passport', 'driver_license', 'identity_card', 'internal_passport'])
      .meta({
        description:
          "The section of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”",
      }),
  })
  .meta({
    description:
      'Represents an issue with the selfie with a document. The error is considered resolved when the file with the selfie changes.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorselfie' },
  })
  .meta({ ref: 'PassportElementErrorSelfie' })

export type PassportElementErrorSelfie = z.infer<typeof PassportElementErrorSelfieSchema>

export const PassportElementErrorFileSchema = z
  .object({
    file_hash: z.string().meta({ description: 'Base64-encoded file hash' }),
    message: z.string().meta({ description: 'Error message' }),
    source: z.string().meta({ description: 'Error source, must be *file*' }),
    type: z
      .enum([
        'utility_bill',
        'bank_statement',
        'rental_agreement',
        'passport_registration',
        'temporary_registration',
      ])
      .meta({
        description:
          "The section of the user's Telegram Passport which has the issue, one of “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
      }),
  })
  .meta({
    description:
      'Represents an issue with a document scan. The error is considered resolved when the file with the document scan changes.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorfile' },
  })
  .meta({ ref: 'PassportElementErrorFile' })

export type PassportElementErrorFile = z.infer<typeof PassportElementErrorFileSchema>

export const PassportElementErrorFilesSchema = z
  .object({
    file_hashes: z.array(z.string()).meta({ description: 'List of base64-encoded file hashes' }),
    message: z.string().meta({ description: 'Error message' }),
    source: z.string().meta({ description: 'Error source, must be *files*' }),
    type: z
      .enum([
        'utility_bill',
        'bank_statement',
        'rental_agreement',
        'passport_registration',
        'temporary_registration',
      ])
      .meta({
        description:
          "The section of the user's Telegram Passport which has the issue, one of “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
      }),
  })
  .meta({
    description:
      'Represents an issue with a list of scans. The error is considered resolved when the list of files containing the scans changes.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorfiles' },
  })
  .meta({ ref: 'PassportElementErrorFiles' })

export type PassportElementErrorFiles = z.infer<typeof PassportElementErrorFilesSchema>

export const PassportElementErrorTranslationFileSchema = z
  .object({
    file_hash: z.string().meta({ description: 'Base64-encoded file hash' }),
    message: z.string().meta({ description: 'Error message' }),
    source: z.string().meta({ description: 'Error source, must be *translation\\_file*' }),
    type: z
      .enum([
        'passport',
        'driver_license',
        'identity_card',
        'internal_passport',
        'utility_bill',
        'bank_statement',
        'rental_agreement',
        'passport_registration',
        'temporary_registration',
      ])
      .meta({
        description:
          "Type of element of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
      }),
  })
  .meta({
    description:
      'Represents an issue with one of the files that constitute the translation of a document. The error is considered resolved when the file changes.',
    externalDocs: {
      url: 'https://core.telegram.org/bots/api/#passportelementerrortranslationfile',
    },
  })
  .meta({ ref: 'PassportElementErrorTranslationFile' })

export type PassportElementErrorTranslationFile = z.infer<
  typeof PassportElementErrorTranslationFileSchema
>

export const PassportElementErrorTranslationFilesSchema = z
  .object({
    file_hashes: z.array(z.string()).meta({ description: 'List of base64-encoded file hashes' }),
    message: z.string().meta({ description: 'Error message' }),
    source: z.string().meta({ description: 'Error source, must be *translation\\_files*' }),
    type: z
      .enum([
        'passport',
        'driver_license',
        'identity_card',
        'internal_passport',
        'utility_bill',
        'bank_statement',
        'rental_agreement',
        'passport_registration',
        'temporary_registration',
      ])
      .meta({
        description:
          "Type of element of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
      }),
  })
  .meta({
    description:
      'Represents an issue with the translated version of a document. The error is considered resolved when a file with the document translation change.',
    externalDocs: {
      url: 'https://core.telegram.org/bots/api/#passportelementerrortranslationfiles',
    },
  })
  .meta({ ref: 'PassportElementErrorTranslationFiles' })

export type PassportElementErrorTranslationFiles = z.infer<
  typeof PassportElementErrorTranslationFilesSchema
>

export const PassportElementErrorUnspecifiedSchema = z
  .object({
    element_hash: z.string().meta({ description: 'Base64-encoded element hash' }),
    message: z.string().meta({ description: 'Error message' }),
    source: z.string().meta({ description: 'Error source, must be *unspecified*' }),
    type: z
      .string()
      .meta({ description: "Type of element of the user's Telegram Passport which has the issue" }),
  })
  .meta({
    description:
      'Represents an issue in an unspecified place. The error is considered resolved when new data is added.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorunspecified' },
  })
  .meta({ ref: 'PassportElementErrorUnspecified' })

export type PassportElementErrorUnspecified = z.infer<typeof PassportElementErrorUnspecifiedSchema>

export const PassportElementErrorSchema = z
  .union([
    PassportElementErrorDataFieldSchema,
    PassportElementErrorFrontSideSchema,
    PassportElementErrorReverseSideSchema,
    PassportElementErrorSelfieSchema,
    PassportElementErrorFileSchema,
    PassportElementErrorFilesSchema,
    PassportElementErrorTranslationFileSchema,
    PassportElementErrorTranslationFilesSchema,
    PassportElementErrorUnspecifiedSchema,
  ])
  .meta({
    description:
      'This object represents an error in the Telegram Passport element which was submitted that should be resolved by the user. It should be one of:',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerror' },
  })
  .meta({ ref: 'PassportElementError' })

export type PassportElementError = z.infer<typeof PassportElementErrorSchema>

export const PollAnswerSchema = z
  .object({
    option_ids: z
      .array(z.int())
      .meta({
        description:
          '0-based identifiers of answer options, chosen by the user. May be empty if the user retracted their vote.',
      }),
    poll_id: z.string().meta({ description: 'Unique poll identifier' }),
    user: UserSchema,
  })
  .meta({
    description: 'This object represents an answer of a user in a non-anonymous poll.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#pollanswer' },
  })
  .meta({ ref: 'PollAnswer' })

export type PollAnswer = z.infer<typeof PollAnswerSchema>

export const PreCheckoutQuerySchema = z
  .object({
    currency: z
      .string()
      .meta({
        description: 'Three-letter ISO 4217 [currency](/bots/payments#supported-currencies) code',
      }),
    from: UserSchema,
    id: z.string().meta({ description: 'Unique query identifier' }),
    invoice_payload: z.string().meta({ description: 'Bot specified invoice payload' }),
    order_info: OrderInfoSchema.exactOptional(),
    shipping_option_id: z
      .string()
      .meta({ description: '*Optional*. Identifier of the shipping option chosen by the user' })
      .exactOptional(),
    total_amount: z
      .int()
      .meta({
        description:
          'Total price in the *smallest units* of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
      }),
  })
  .meta({
    description: 'This object contains information about an incoming pre-checkout query.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#precheckoutquery' },
  })
  .meta({ ref: 'PreCheckoutQuery' })

export type PreCheckoutQuery = z.infer<typeof PreCheckoutQuerySchema>

export const ReplyKeyboardMarkupSchema = z
  .object({
    keyboard: z
      .array(z.array(KeyboardButtonSchema))
      .meta({
        description:
          'Array of button rows, each represented by an Array of [KeyboardButton](https://core.telegram.org/bots/api/#keyboardbutton) objects',
      }),
    one_time_keyboard: z
      .boolean()
      .default(false)
      .meta({
        description:
          "*Optional*. Requests clients to hide the keyboard as soon as it's been used. The keyboard will still be available, but clients will automatically display the usual letter-keyboard in the chat – the user can press a special button in the input field to see the custom keyboard again. Defaults to *false*.",
      })
      .exactOptional(),
    resize_keyboard: z
      .boolean()
      .default(false)
      .meta({
        description:
          "*Optional*. Requests clients to resize the keyboard vertically for optimal fit (e.g., make the keyboard smaller if there are just two rows of buttons). Defaults to *false*, in which case the custom keyboard is always of the same height as the app's standard keyboard.",
      })
      .exactOptional(),
    selective: z
      .boolean()
      .meta({
        description:
          "*Optional*. Use this parameter if you want to show the keyboard to specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.  \n\n*Example:* A user requests to change the bot's language, bot replies to the request with a keyboard to select the new language. Other users in the group don't see the keyboard.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This object represents a [custom keyboard](https://core.telegram.org/bots#keyboards) with reply options (see [Introduction to bots](https://core.telegram.org/bots#keyboards) for details and examples).',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#replykeyboardmarkup' },
  })
  .meta({ ref: 'ReplyKeyboardMarkup' })

export type ReplyKeyboardMarkup = z.infer<typeof ReplyKeyboardMarkupSchema>

export const ReplyKeyboardRemoveSchema = z
  .object({
    remove_keyboard: z
      .boolean()
      .meta({
        description:
          'Requests clients to remove the custom keyboard (user will not be able to summon this keyboard; if you want to hide the keyboard from sight but keep it accessible, use *one\\_time\\_keyboard* in [ReplyKeyboardMarkup](https://core.telegram.org/bots/api/#replykeyboardmarkup))',
      }),
    selective: z
      .boolean()
      .meta({
        description:
          "*Optional*. Use this parameter if you want to remove the keyboard for specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.  \n\n*Example:* A user votes in a poll, bot returns confirmation message in reply to the vote and removes the keyboard for that user, while still showing the keyboard with poll options to users who haven't voted yet.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Upon receiving a message with this object, Telegram clients will remove the current custom keyboard and display the default letter-keyboard. By default, custom keyboards are displayed until a new keyboard is sent by a bot. An exception is made for one-time keyboards that are hidden immediately after the user presses a button (see [ReplyKeyboardMarkup](https://core.telegram.org/bots/api/#replykeyboardmarkup)).',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#replykeyboardremove' },
  })
  .meta({ ref: 'ReplyKeyboardRemove' })

export type ReplyKeyboardRemove = z.infer<typeof ReplyKeyboardRemoveSchema>

export const ShippingOptionSchema = z
  .object({
    id: z.string().meta({ description: 'Shipping option identifier' }),
    prices: z.array(LabeledPriceSchema).meta({ description: 'List of price portions' }),
    title: z.string().meta({ description: 'Option title' }),
  })
  .meta({
    description: 'This object represents one shipping option.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#shippingoption' },
  })
  .meta({ ref: 'ShippingOption' })

export type ShippingOption = z.infer<typeof ShippingOptionSchema>

export const ShippingQuerySchema = z
  .object({
    from: UserSchema,
    id: z.string().meta({ description: 'Unique query identifier' }),
    invoice_payload: z.string().meta({ description: 'Bot specified invoice payload' }),
    shipping_address: ShippingAddressSchema,
  })
  .meta({
    description: 'This object contains information about an incoming shipping query.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#shippingquery' },
  })
  .meta({ ref: 'ShippingQuery' })

export type ShippingQuery = z.infer<typeof ShippingQuerySchema>

export const StickerSetSchema = z
  .object({
    contains_masks: z.boolean().meta({ description: '*True*, if the sticker set contains masks' }),
    is_animated: z
      .boolean()
      .meta({
        description:
          '*True*, if the sticker set contains [animated stickers](https://telegram.org/blog/animated-stickers)',
      }),
    name: z.string().meta({ description: 'Sticker set name' }),
    stickers: z.array(StickerSchema).meta({ description: 'List of all set stickers' }),
    thumb: PhotoSizeSchema.exactOptional(),
    title: z.string().meta({ description: 'Sticker set title' }),
  })
  .meta({
    description: 'This object represents a sticker set.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#stickerset' },
  })
  .meta({ ref: 'StickerSet' })

export type StickerSet = z.infer<typeof StickerSetSchema>

export const UpdateSchema = z
  .object({
    callback_query: CallbackQuerySchema.exactOptional(),
    channel_post: MessageSchema.exactOptional(),
    chosen_inline_result: ChosenInlineResultSchema.exactOptional(),
    edited_channel_post: MessageSchema.exactOptional(),
    edited_message: MessageSchema.exactOptional(),
    inline_query: InlineQuerySchema.exactOptional(),
    message: MessageSchema.exactOptional(),
    poll: PollSchema.exactOptional(),
    poll_answer: PollAnswerSchema.exactOptional(),
    pre_checkout_query: PreCheckoutQuerySchema.exactOptional(),
    shipping_query: ShippingQuerySchema.exactOptional(),
    update_id: z
      .int()
      .meta({
        description:
          "The update's unique identifier. Update identifiers start from a certain positive number and increase sequentially. This ID becomes especially handy if you're using [Webhooks](https://core.telegram.org/bots/api/#setwebhook), since it allows you to ignore repeated updates or to restore the correct update sequence, should they get out of order. If there are no new updates for at least a week, then identifier of the next update will be chosen randomly instead of sequentially.",
      }),
  })
  .meta({
    description:
      'This [object](https://core.telegram.org/bots/api/#available-types) represents an incoming update.  \nAt most **one** of the optional parameters can be present in any given update.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#update' },
  })
  .meta({ ref: 'Update' })

export type Update = z.infer<typeof UpdateSchema>

export const UserProfilePhotosSchema = z
  .object({
    photos: z
      .array(z.array(PhotoSizeSchema))
      .meta({ description: 'Requested profile pictures (in up to 4 sizes each)' }),
    total_count: z
      .int()
      .meta({ description: 'Total number of profile pictures the target user has' }),
  })
  .meta({
    description: "This object represent a user's profile pictures.",
    externalDocs: { url: 'https://core.telegram.org/bots/api/#userprofilephotos' },
  })
  .meta({ ref: 'UserProfilePhotos' })

export type UserProfilePhotos = z.infer<typeof UserProfilePhotosSchema>

export const WebhookInfoSchema = z
  .object({
    allowed_updates: z
      .array(z.string())
      .meta({
        description:
          '*Optional*. A list of update types the bot is subscribed to. Defaults to all update types',
      })
      .exactOptional(),
    has_custom_certificate: z
      .boolean()
      .meta({
        description: 'True, if a custom certificate was provided for webhook certificate checks',
      }),
    ip_address: z
      .string()
      .meta({ description: '*Optional*. Currently used webhook IP address' })
      .exactOptional(),
    last_error_date: z
      .int()
      .meta({
        description:
          '*Optional*. Unix time for the most recent error that happened when trying to deliver an update via webhook',
      })
      .exactOptional(),
    last_error_message: z
      .string()
      .meta({
        description:
          '*Optional*. Error message in human-readable format for the most recent error that happened when trying to deliver an update via webhook',
      })
      .exactOptional(),
    max_connections: z
      .int()
      .meta({
        description:
          '*Optional*. Maximum allowed number of simultaneous HTTPS connections to the webhook for update delivery',
      })
      .exactOptional(),
    pending_update_count: z.int().meta({ description: 'Number of updates awaiting delivery' }),
    url: z.string().meta({ description: 'Webhook URL, may be empty if webhook is not set up' }),
  })
  .meta({
    description: 'Contains information about the current status of a webhook.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#webhookinfo' },
  })
  .meta({ ref: 'WebhookInfo' })

export type WebhookInfo = z.infer<typeof WebhookInfoSchema>
