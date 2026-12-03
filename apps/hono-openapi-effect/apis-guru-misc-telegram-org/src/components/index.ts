import { Effect, Schema } from 'effect'

export const PhotoSizeSchema = Schema.Struct({
  file_id: Schema.String.annotate({
    description: 'Identifier for this file, which can be used to download or reuse the file',
  }),
  file_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. File size' }),
  ),
  file_unique_id: Schema.String.annotate({
    description:
      "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  }),
  height: Schema.Number.check(Schema.isInt()).annotate({ description: 'Photo height' }),
  width: Schema.Number.check(Schema.isInt()).annotate({ description: 'Photo width' }),
})
  .annotate({
    description:
      'This object represents one size of a photo or a [file](https://core.telegram.org/bots/api/#document) / [sticker](https://core.telegram.org/bots/api/#sticker) thumbnail.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#photosize' },
  })
  .annotate({ identifier: 'PhotoSize' })

export type PhotoSize = Schema.Schema.Type<typeof PhotoSizeSchema>

export const AnimationSchema = Schema.Struct({
  duration: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Duration of the video in seconds as defined by sender',
  }),
  file_id: Schema.String.annotate({
    description: 'Identifier for this file, which can be used to download or reuse the file',
  }),
  file_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. Original animation filename as defined by sender',
    }),
  ),
  file_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. File size' }),
  ),
  file_unique_id: Schema.String.annotate({
    description:
      "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  }),
  height: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Video height as defined by sender',
  }),
  mime_type: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. MIME type of the file as defined by sender',
    }),
  ),
  thumb: Schema.optionalKey(PhotoSizeSchema),
  width: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Video width as defined by sender',
  }),
})
  .annotate({
    description:
      'This object represents an animation file (GIF or H.264/MPEG-4 AVC video without sound).',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#animation' },
  })
  .annotate({ identifier: 'Animation' })

export type Animation = Schema.Schema.Type<typeof AnimationSchema>

export const AudioSchema = Schema.Struct({
  duration: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Duration of the audio in seconds as defined by sender',
  }),
  file_id: Schema.String.annotate({
    description: 'Identifier for this file, which can be used to download or reuse the file',
  }),
  file_name: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Original filename as defined by sender' }),
  ),
  file_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. File size' }),
  ),
  file_unique_id: Schema.String.annotate({
    description:
      "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  }),
  mime_type: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. MIME type of the file as defined by sender',
    }),
  ),
  performer: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. Performer of the audio as defined by sender or by audio tags',
    }),
  ),
  thumb: Schema.optionalKey(PhotoSizeSchema),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. Title of the audio as defined by sender or by audio tags',
    }),
  ),
})
  .annotate({
    description:
      'This object represents an audio file to be treated as music by the Telegram clients.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#audio' },
  })
  .annotate({ identifier: 'Audio' })

export type Audio = Schema.Schema.Type<typeof AudioSchema>

export const BotCommandSchema = Schema.Struct({
  command: Schema.String.annotate({
    description:
      'Text of the command, 1-32 characters. Can contain only lowercase English letters, digits and underscores.',
  }),
  description: Schema.String.annotate({
    description: 'Description of the command, 3-256 characters.',
  }),
})
  .annotate({
    description: 'This object represents a bot command.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#botcommand' },
  })
  .annotate({ identifier: 'BotCommand' })

export type BotCommand = Schema.Schema.Type<typeof BotCommandSchema>

export const CallbackGameSchema = Schema.Unknown.annotate({
  description:
    'A placeholder, currently holds no information. Use [BotFather](https://t.me/botfather) to set up your game.',
  jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#callbackgame' },
}).annotate({ identifier: 'CallbackGame' })

export type CallbackGame = Schema.Schema.Type<typeof CallbackGameSchema>

export const UserSchema = Schema.Struct({
  can_join_groups: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. True, if the bot can be invited to groups. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
    }),
  ),
  can_read_all_group_messages: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
    }),
  ),
  first_name: Schema.String.annotate({ description: "User's or bot's first name" }),
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Unique identifier for this user or bot',
  }),
  is_bot: Schema.Boolean.annotate({ description: 'True, if this user is a bot' }),
  language_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: "*Optional*. User's or bot's last name" }),
  ),
  supports_inline_queries: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: "*Optional*. User's or bot's username" }),
  ),
})
  .annotate({
    description: 'This object represents a Telegram user or bot.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
  })
  .annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const MessageEntitySchema = Schema.Struct({
  language: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. For “pre” only, the programming language of the entity text',
    }),
  ),
  length: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Length of the entity in UTF-16 code units',
  }),
  offset: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Offset in UTF-16 code units to the start of the entity',
  }),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
    }),
  ),
  user: Schema.optionalKey(UserSchema),
})
  .annotate({
    description:
      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#messageentity' },
  })
  .annotate({ identifier: 'MessageEntity' })

export type MessageEntity = Schema.Schema.Type<typeof MessageEntitySchema>

export const LocationSchema = Schema.Struct({
  heading: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. The direction in which user is moving, in degrees; 1-360. For active live locations only.',
    }),
  ),
  horizontal_accuracy: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
    }),
  ),
  latitude: Schema.Number.annotate({ description: 'Latitude as defined by sender' }),
  live_period: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. Time relative to the message sending date, during which the location can be updated, in seconds. For active live locations only.',
    }),
  ),
  longitude: Schema.Number.annotate({ description: 'Longitude as defined by sender' }),
  proximity_alert_radius: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. Maximum distance for proximity alerts about approaching another chat member, in meters. For sent live locations only.',
    }),
  ),
})
  .annotate({
    description: 'This object represents a point on the map.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#location' },
  })
  .annotate({ identifier: 'Location' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ChatLocationSchema = Schema.Struct({
  address: Schema.String.annotate({
    description: 'Location address; 1-64 characters, as defined by the chat owner',
  }),
  location: LocationSchema,
})
  .annotate({
    description: 'Represents a location to which a chat is connected.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#chatlocation' },
  })
  .annotate({ identifier: 'ChatLocation' })

export type ChatLocation = Schema.Schema.Type<typeof ChatLocationSchema>

export const ChatPermissionsSchema = Schema.Struct({
  can_add_web_page_previews: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. True, if the user is allowed to add web page previews to their messages, implies can\\_send\\_media\\_messages',
    }),
  ),
  can_change_info: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. True, if the user is allowed to change the chat title, photo and other settings. Ignored in public supergroups',
    }),
  ),
  can_invite_users: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '*Optional*. True, if the user is allowed to invite new users to the chat',
    }),
  ),
  can_pin_messages: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. True, if the user is allowed to pin messages. Ignored in public supergroups',
    }),
  ),
  can_send_media_messages: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. True, if the user is allowed to send audios, documents, photos, videos, video notes and voice notes, implies can\\_send\\_messages',
    }),
  ),
  can_send_messages: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. True, if the user is allowed to send text messages, contacts, locations and venues',
    }),
  ),
  can_send_other_messages: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. True, if the user is allowed to send animations, games, stickers and use inline bots, implies can\\_send\\_media\\_messages',
    }),
  ),
  can_send_polls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. True, if the user is allowed to send polls, implies can\\_send\\_messages',
    }),
  ),
})
  .annotate({
    description: 'Describes actions that a non-administrator user is allowed to take in a chat.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#chatpermissions' },
  })
  .annotate({ identifier: 'ChatPermissions' })

export type ChatPermissions = Schema.Schema.Type<typeof ChatPermissionsSchema>

export const ChatPhotoSchema = Schema.Struct({
  big_file_id: Schema.String.annotate({
    description:
      'File identifier of big (640x640) chat photo. This file\\_id can be used only for photo download and only for as long as the photo is not changed.',
  }),
  big_file_unique_id: Schema.String.annotate({
    description:
      "Unique file identifier of big (640x640) chat photo, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  }),
  small_file_id: Schema.String.annotate({
    description:
      'File identifier of small (160x160) chat photo. This file\\_id can be used only for photo download and only for as long as the photo is not changed.',
  }),
  small_file_unique_id: Schema.String.annotate({
    description:
      "Unique file identifier of small (160x160) chat photo, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  }),
})
  .annotate({
    description: 'This object represents a chat photo.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#chatphoto' },
  })
  .annotate({ identifier: 'ChatPhoto' })

export type ChatPhoto = Schema.Schema.Type<typeof ChatPhotoSchema>

export const ContactSchema = Schema.Struct({
  first_name: Schema.String.annotate({ description: "Contact's first name" }),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: "*Optional*. Contact's last name" }),
  ),
  phone_number: Schema.String.annotate({ description: "Contact's phone number" }),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "*Optional*. Contact's user identifier in Telegram",
    }),
  ),
  vcard: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard)',
    }),
  ),
})
  .annotate({
    description: 'This object represents a phone contact.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#contact' },
  })
  .annotate({ identifier: 'Contact' })

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const DiceSchema = Schema.Struct({
  emoji: Schema.String.annotate({
    description: 'Emoji on which the dice throw animation is based',
  }),
  value: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Value of the dice, 1-6 for “<img alt="🎲" src="//telegram.org/img/emoji/40/F09F8EB2.png" height="20" width="20" />” and “<img alt="🎯" src="//telegram.org/img/emoji/40/F09F8EAF.png" height="20" width="20" />” base emoji, 1-5 for “<img alt="🏀" src="//telegram.org/img/emoji/40/F09F8F80.png" height="20" width="20" />” and “<img alt="⚽" src="//telegram.org/img/emoji/40/E29ABD.png" height="20" width="20" />” base emoji, 1-64 for “<img alt="🎰" src="//telegram.org/img/emoji/40/F09F8EB0.png" height="20" width="20" />” base emoji',
  }),
})
  .annotate({
    description: 'This object represents an animated emoji that displays a random value.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#dice' },
  })
  .annotate({ identifier: 'Dice' })

export type Dice = Schema.Schema.Type<typeof DiceSchema>

export const DocumentSchema = Schema.Struct({
  file_id: Schema.String.annotate({
    description: 'Identifier for this file, which can be used to download or reuse the file',
  }),
  file_name: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Original filename as defined by sender' }),
  ),
  file_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. File size' }),
  ),
  file_unique_id: Schema.String.annotate({
    description:
      "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  }),
  mime_type: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. MIME type of the file as defined by sender',
    }),
  ),
  thumb: Schema.optionalKey(PhotoSizeSchema),
})
  .annotate({
    description:
      'This object represents a general file (as opposed to [photos](https://core.telegram.org/bots/api/#photosize), [voice messages](https://core.telegram.org/bots/api/#voice) and [audio files](https://core.telegram.org/bots/api/#audio)).',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#document' },
  })
  .annotate({ identifier: 'Document' })

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const GameSchema = Schema.Struct({
  animation: Schema.optionalKey(AnimationSchema),
  description: Schema.String.annotate({ description: 'Description of the game' }),
  photo: Schema.Array(PhotoSizeSchema).annotate({
    description: 'Photo that will be displayed in the game message in chats.',
  }),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Brief description of the game or high scores included in the game message. Can be automatically edited to include current high scores for the game when the bot calls [setGameScore](https://core.telegram.org/bots/api/#setgamescore), or manually edited using [editMessageText](https://core.telegram.org/bots/api/#editmessagetext). 0-4096 characters.',
    }),
  ),
  text_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. Special entities that appear in *text*, such as usernames, URLs, bot commands, etc.',
    }),
  ),
  title: Schema.String.annotate({ description: 'Title of the game' }),
})
  .annotate({
    description:
      'This object represents a game. Use BotFather to create and edit games, their short names will act as unique identifiers.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#game' },
  })
  .annotate({ identifier: 'Game' })

export type Game = Schema.Schema.Type<typeof GameSchema>

export const InvoiceSchema = Schema.Struct({
  currency: Schema.String.annotate({
    description: 'Three-letter ISO 4217 [currency](/bots/payments#supported-currencies) code',
  }),
  description: Schema.String.annotate({ description: 'Product description' }),
  start_parameter: Schema.String.annotate({
    description: 'Unique bot deep-linking parameter that can be used to generate this invoice',
  }),
  title: Schema.String.annotate({ description: 'Product name' }),
  total_amount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Total price in the *smallest units* of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
  }),
})
  .annotate({
    description: 'This object contains basic information about an invoice.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#invoice' },
  })
  .annotate({ identifier: 'Invoice' })

export type Invoice = Schema.Schema.Type<typeof InvoiceSchema>

export const EncryptedCredentialsSchema = Schema.Struct({
  data: Schema.String.annotate({
    description:
      "Base64-encoded encrypted JSON-serialized data with unique user's payload, data hashes and secrets required for [EncryptedPassportElement](https://core.telegram.org/bots/api/#encryptedpassportelement) decryption and authentication",
  }),
  hash: Schema.String.annotate({ description: 'Base64-encoded data hash for data authentication' }),
  secret: Schema.String.annotate({
    description:
      "Base64-encoded secret, encrypted with the bot's public RSA key, required for data decryption",
  }),
})
  .annotate({
    description:
      'Contains data required for decrypting and authenticating [EncryptedPassportElement](https://core.telegram.org/bots/api/#encryptedpassportelement). See the [Telegram Passport Documentation](https://core.telegram.org/passport#receiving-information) for a complete description of the data decryption and authentication processes.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#encryptedcredentials' },
  })
  .annotate({ identifier: 'EncryptedCredentials' })

export type EncryptedCredentials = Schema.Schema.Type<typeof EncryptedCredentialsSchema>

export const PassportFileSchema = Schema.Struct({
  file_date: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Unix time when the file was uploaded',
  }),
  file_id: Schema.String.annotate({
    description: 'Identifier for this file, which can be used to download or reuse the file',
  }),
  file_size: Schema.Number.check(Schema.isInt()).annotate({ description: 'File size' }),
  file_unique_id: Schema.String.annotate({
    description:
      "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  }),
})
  .annotate({
    description:
      "This object represents a file uploaded to Telegram Passport. Currently all Telegram Passport files are in JPEG format when decrypted and don't exceed 10MB.",
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#passportfile' },
  })
  .annotate({ identifier: 'PassportFile' })

export type PassportFile = Schema.Schema.Type<typeof PassportFileSchema>

export const EncryptedPassportElementSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Base64-encoded encrypted Telegram Passport element data provided by the user, available for “personal\\_details”, “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport” and “address” types. Can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api/#encryptedcredentials).',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: "*Optional*. User's verified email address, available only for “email” type",
    }),
  ),
  files: Schema.optionalKey(
    Schema.Array(PassportFileSchema).annotate({
      description:
        '*Optional*. Array of encrypted files with documents provided by the user, available for “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration” and “temporary\\_registration” types. Files can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api/#encryptedcredentials).',
    }),
  ),
  front_side: Schema.optionalKey(PassportFileSchema),
  hash: Schema.String.annotate({
    description:
      'Base64-encoded element hash for using in [PassportElementErrorUnspecified](https://core.telegram.org/bots/api/#passportelementerrorunspecified)',
  }),
  phone_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "*Optional*. User's verified phone number, available only for “phone\\_number” type",
    }),
  ),
  reverse_side: Schema.optionalKey(PassportFileSchema),
  selfie: Schema.optionalKey(PassportFileSchema),
  translation: Schema.optionalKey(
    Schema.Array(PassportFileSchema).annotate({
      description:
        '*Optional*. Array of encrypted files with translated versions of documents provided by the user. Available if requested for “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration” and “temporary\\_registration” types. Files can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api/#encryptedcredentials).',
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      'Element type. One of “personal\\_details”, “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “address”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”, “phone\\_number”, “email”.',
  }),
})
  .annotate({
    description:
      'Contains information about documents or other Telegram Passport elements shared with the bot by the user.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#encryptedpassportelement' },
  })
  .annotate({ identifier: 'EncryptedPassportElement' })

export type EncryptedPassportElement = Schema.Schema.Type<typeof EncryptedPassportElementSchema>

export const PassportDataSchema = Schema.Struct({
  credentials: EncryptedCredentialsSchema,
  data: Schema.Array(EncryptedPassportElementSchema).annotate({
    description:
      'Array with information about documents and other Telegram Passport elements that was shared with the bot',
  }),
})
  .annotate({
    description:
      'Contains information about Telegram Passport data shared with the bot by the user.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#passportdata' },
  })
  .annotate({ identifier: 'PassportData' })

export type PassportData = Schema.Schema.Type<typeof PassportDataSchema>

export const PollOptionSchema = Schema.Struct({
  text: Schema.String.annotate({ description: 'Option text, 1-100 characters' }),
  voter_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of users that voted for this option',
  }),
})
  .annotate({
    description: 'This object contains information about one answer option in a poll.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#polloption' },
  })
  .annotate({ identifier: 'PollOption' })

export type PollOption = Schema.Schema.Type<typeof PollOptionSchema>

export const PollSchema = Schema.Struct({
  allows_multiple_answers: Schema.Boolean.annotate({
    description: 'True, if the poll allows multiple answers',
  }),
  close_date: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. Point in time (Unix timestamp) when the poll will be automatically closed',
    }),
  ),
  correct_option_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. 0-based identifier of the correct answer option. Available only for polls in the quiz mode, which are closed, or was sent (not forwarded) by the bot or to the private chat with the bot.',
    }),
  ),
  explanation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters',
    }),
  ),
  explanation_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. Special entities like usernames, URLs, bot commands, etc. that appear in the *explanation*',
    }),
  ),
  id: Schema.String.annotate({ description: 'Unique poll identifier' }),
  is_anonymous: Schema.Boolean.annotate({ description: 'True, if the poll is anonymous' }),
  is_closed: Schema.Boolean.annotate({ description: 'True, if the poll is closed' }),
  open_period: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '*Optional*. Amount of time in seconds the poll will be active after creation',
    }),
  ),
  options: Schema.Array(PollOptionSchema).annotate({ description: 'List of poll options' }),
  question: Schema.String.annotate({ description: 'Poll question, 1-255 characters' }),
  total_voter_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of users that voted in the poll',
  }),
  type: Schema.String.annotate({ description: 'Poll type, currently can be “regular” or “quiz”' }),
})
  .annotate({
    description: 'This object contains information about a poll.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#poll' },
  })
  .annotate({ identifier: 'Poll' })

export type Poll = Schema.Schema.Type<typeof PollSchema>

export const ProximityAlertTriggeredSchema = Schema.Struct({
  distance: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The distance between the users',
  }),
  traveler: UserSchema,
  watcher: UserSchema,
})
  .annotate({
    description:
      'This object represents the content of a service message, sent whenever a user in the chat triggers a proximity alert set by another user.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#proximityalerttriggered' },
  })
  .annotate({ identifier: 'ProximityAlertTriggered' })

export type ProximityAlertTriggered = Schema.Schema.Type<typeof ProximityAlertTriggeredSchema>

export const LoginUrlSchema = Schema.Struct({
  bot_username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
    }),
  ),
  forward_text: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. New text of the button in forwarded messages.',
    }),
  ),
  request_write_access: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
    }),
  ),
  url: Schema.String.annotate({
    description:
      'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
  }),
})
  .annotate({
    description:
      'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#loginurl' },
  })
  .annotate({ identifier: 'LoginUrl' })

export type LoginUrl = Schema.Schema.Type<typeof LoginUrlSchema>

export const InlineKeyboardButtonSchema = Schema.Struct({
  callback_data: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
    }),
  ),
  callback_game: Schema.optionalKey(CallbackGameSchema),
  login_url: Schema.optionalKey(LoginUrlSchema),
  pay: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
    }),
  ),
  switch_inline_query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
    }),
  ),
  switch_inline_query_current_chat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
    }),
  ),
  text: Schema.String.annotate({ description: 'Label text on the button' }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. HTTP or tg:// url to be opened when button is pressed',
    }),
  ),
})
  .annotate({
    description:
      'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton' },
  })
  .annotate({ identifier: 'InlineKeyboardButton' })

export type InlineKeyboardButton = Schema.Schema.Type<typeof InlineKeyboardButtonSchema>

export const InlineKeyboardMarkupSchema = Schema.Struct({
  inline_keyboard: Schema.Array(Schema.Array(InlineKeyboardButtonSchema)).annotate({
    description:
      'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
  }),
})
  .annotate({
    description:
      'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup' },
  })
  .annotate({ identifier: 'InlineKeyboardMarkup' })

export type InlineKeyboardMarkup = Schema.Schema.Type<typeof InlineKeyboardMarkupSchema>

export const MaskPositionSchema = Schema.Struct({
  point: Schema.Literals(['forehead', 'eyes', 'mouth', 'chin']).annotate({
    description:
      'The part of the face relative to which the mask should be placed. One of “forehead”, “eyes”, “mouth”, or “chin”.',
  }),
  scale: Schema.Number.annotate({
    description: 'Mask scaling coefficient. For example, 2.0 means double size.',
  }),
  x_shift: Schema.Number.annotate({
    description:
      'Shift by X-axis measured in widths of the mask scaled to the face size, from left to right. For example, choosing -1.0 will place mask just to the left of the default mask position.',
  }),
  y_shift: Schema.Number.annotate({
    description:
      'Shift by Y-axis measured in heights of the mask scaled to the face size, from top to bottom. For example, 1.0 will place the mask just below the default mask position.',
  }),
})
  .annotate({
    description:
      'This object describes the position on faces where a mask should be placed by default.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#maskposition' },
  })
  .annotate({ identifier: 'MaskPosition' })

export type MaskPosition = Schema.Schema.Type<typeof MaskPositionSchema>

export const StickerSchema = Schema.Struct({
  emoji: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Emoji associated with the sticker' }),
  ),
  file_id: Schema.String.annotate({
    description: 'Identifier for this file, which can be used to download or reuse the file',
  }),
  file_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. File size' }),
  ),
  file_unique_id: Schema.String.annotate({
    description:
      "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  }),
  height: Schema.Number.check(Schema.isInt()).annotate({ description: 'Sticker height' }),
  is_animated: Schema.Boolean.annotate({
    description:
      '*True*, if the sticker is [animated](https://telegram.org/blog/animated-stickers)',
  }),
  mask_position: Schema.optionalKey(MaskPositionSchema),
  set_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. Name of the sticker set to which the sticker belongs',
    }),
  ),
  thumb: Schema.optionalKey(PhotoSizeSchema),
  width: Schema.Number.check(Schema.isInt()).annotate({ description: 'Sticker width' }),
})
  .annotate({
    description: 'This object represents a sticker.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#sticker' },
  })
  .annotate({ identifier: 'Sticker' })

export type Sticker = Schema.Schema.Type<typeof StickerSchema>

export const ShippingAddressSchema = Schema.Struct({
  city: Schema.String.annotate({ description: 'City' }),
  country_code: Schema.String.annotate({ description: 'ISO 3166-1 alpha-2 country code' }),
  post_code: Schema.String.annotate({ description: 'Address post code' }),
  state: Schema.String.annotate({ description: 'State, if applicable' }),
  street_line1: Schema.String.annotate({ description: 'First line for the address' }),
  street_line2: Schema.String.annotate({ description: 'Second line for the address' }),
})
  .annotate({
    description: 'This object represents a shipping address.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#shippingaddress' },
  })
  .annotate({ identifier: 'ShippingAddress' })

export type ShippingAddress = Schema.Schema.Type<typeof ShippingAddressSchema>

export const OrderInfoSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String.annotate({ description: '*Optional*. User email' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: '*Optional*. User name' })),
  phone_number: Schema.optionalKey(
    Schema.String.annotate({ description: "*Optional*. User's phone number" }),
  ),
  shipping_address: Schema.optionalKey(ShippingAddressSchema),
})
  .annotate({
    description: 'This object represents information about an order.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#orderinfo' },
  })
  .annotate({ identifier: 'OrderInfo' })

export type OrderInfo = Schema.Schema.Type<typeof OrderInfoSchema>

export const SuccessfulPaymentSchema = Schema.Struct({
  currency: Schema.String.annotate({
    description: 'Three-letter ISO 4217 [currency](/bots/payments#supported-currencies) code',
  }),
  invoice_payload: Schema.String.annotate({ description: 'Bot specified invoice payload' }),
  order_info: Schema.optionalKey(OrderInfoSchema),
  provider_payment_charge_id: Schema.String.annotate({
    description: 'Provider payment identifier',
  }),
  shipping_option_id: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. Identifier of the shipping option chosen by the user',
    }),
  ),
  telegram_payment_charge_id: Schema.String.annotate({
    description: 'Telegram payment identifier',
  }),
  total_amount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Total price in the *smallest units* of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
  }),
})
  .annotate({
    description: 'This object contains basic information about a successful payment.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#successfulpayment' },
  })
  .annotate({ identifier: 'SuccessfulPayment' })

export type SuccessfulPayment = Schema.Schema.Type<typeof SuccessfulPaymentSchema>

export const VenueSchema = Schema.Struct({
  address: Schema.String.annotate({ description: 'Address of the venue' }),
  foursquare_id: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Foursquare identifier of the venue' }),
  ),
  foursquare_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Foursquare type of the venue. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
    }),
  ),
  google_place_id: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Google Places identifier of the venue' }),
  ),
  google_place_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
    }),
  ),
  location: LocationSchema,
  title: Schema.String.annotate({ description: 'Name of the venue' }),
})
  .annotate({
    description: 'This object represents a venue.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#venue' },
  })
  .annotate({ identifier: 'Venue' })

export type Venue = Schema.Schema.Type<typeof VenueSchema>

export const VideoSchema = Schema.Struct({
  duration: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Duration of the video in seconds as defined by sender',
  }),
  file_id: Schema.String.annotate({
    description: 'Identifier for this file, which can be used to download or reuse the file',
  }),
  file_name: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Original filename as defined by sender' }),
  ),
  file_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. File size' }),
  ),
  file_unique_id: Schema.String.annotate({
    description:
      "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  }),
  height: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Video height as defined by sender',
  }),
  mime_type: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Mime type of a file as defined by sender' }),
  ),
  thumb: Schema.optionalKey(PhotoSizeSchema),
  width: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Video width as defined by sender',
  }),
})
  .annotate({
    description: 'This object represents a video file.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#video' },
  })
  .annotate({ identifier: 'Video' })

export type Video = Schema.Schema.Type<typeof VideoSchema>

export const VideoNoteSchema = Schema.Struct({
  duration: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Duration of the video in seconds as defined by sender',
  }),
  file_id: Schema.String.annotate({
    description: 'Identifier for this file, which can be used to download or reuse the file',
  }),
  file_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. File size' }),
  ),
  file_unique_id: Schema.String.annotate({
    description:
      "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  }),
  length: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Video width and height (diameter of the video message) as defined by sender',
  }),
  thumb: Schema.optionalKey(PhotoSizeSchema),
})
  .annotate({
    description:
      'This object represents a [video message](https://telegram.org/blog/video-messages-and-telescope) (available in Telegram apps as of [v.4.0](https://telegram.org/blog/video-messages-and-telescope)).',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#videonote' },
  })
  .annotate({ identifier: 'VideoNote' })

export type VideoNote = Schema.Schema.Type<typeof VideoNoteSchema>

export const VoiceSchema = Schema.Struct({
  duration: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Duration of the audio in seconds as defined by sender',
  }),
  file_id: Schema.String.annotate({
    description: 'Identifier for this file, which can be used to download or reuse the file',
  }),
  file_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. File size' }),
  ),
  file_unique_id: Schema.String.annotate({
    description:
      "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  }),
  mime_type: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. MIME type of the file as defined by sender',
    }),
  ),
})
  .annotate({
    description: 'This object represents a voice note.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#voice' },
  })
  .annotate({ identifier: 'Voice' })

export type Voice = Schema.Schema.Type<typeof VoiceSchema>

type MessageType = {
  animation?: Schema.Schema.Type<typeof AnimationSchema>
  audio?: Schema.Schema.Type<typeof AudioSchema>
  author_signature?: string
  caption?: string
  caption_entities?: readonly Schema.Schema.Type<typeof MessageEntitySchema>[]
  channel_chat_created?: boolean
  chat: Schema.Schema.Type<typeof ChatSchema>
  connected_website?: string
  contact?: Schema.Schema.Type<typeof ContactSchema>
  date: number
  delete_chat_photo?: boolean
  dice?: Schema.Schema.Type<typeof DiceSchema>
  document?: Schema.Schema.Type<typeof DocumentSchema>
  edit_date?: number
  entities?: readonly Schema.Schema.Type<typeof MessageEntitySchema>[]
  forward_date?: number
  forward_from?: Schema.Schema.Type<typeof UserSchema>
  forward_from_chat?: Schema.Schema.Type<typeof ChatSchema>
  forward_from_message_id?: number
  forward_sender_name?: string
  forward_signature?: string
  from?: Schema.Schema.Type<typeof UserSchema>
  game?: Schema.Schema.Type<typeof GameSchema>
  group_chat_created?: boolean
  invoice?: Schema.Schema.Type<typeof InvoiceSchema>
  left_chat_member?: Schema.Schema.Type<typeof UserSchema>
  location?: Schema.Schema.Type<typeof LocationSchema>
  media_group_id?: string
  message_id: number
  migrate_from_chat_id?: number
  migrate_to_chat_id?: number
  new_chat_members?: readonly Schema.Schema.Type<typeof UserSchema>[]
  new_chat_photo?: readonly Schema.Schema.Type<typeof PhotoSizeSchema>[]
  new_chat_title?: string
  passport_data?: Schema.Schema.Type<typeof PassportDataSchema>
  photo?: readonly Schema.Schema.Type<typeof PhotoSizeSchema>[]
  pinned_message?: MessageType
  poll?: Schema.Schema.Type<typeof PollSchema>
  proximity_alert_triggered?: Schema.Schema.Type<typeof ProximityAlertTriggeredSchema>
  reply_markup?: Schema.Schema.Type<typeof InlineKeyboardMarkupSchema>
  reply_to_message?: MessageType
  sender_chat?: Schema.Schema.Type<typeof ChatSchema>
  sticker?: Schema.Schema.Type<typeof StickerSchema>
  successful_payment?: Schema.Schema.Type<typeof SuccessfulPaymentSchema>
  supergroup_chat_created?: boolean
  text?: string
  venue?: Schema.Schema.Type<typeof VenueSchema>
  via_bot?: Schema.Schema.Type<typeof UserSchema>
  video?: Schema.Schema.Type<typeof VideoSchema>
  video_note?: Schema.Schema.Type<typeof VideoNoteSchema>
  voice?: Schema.Schema.Type<typeof VoiceSchema>
}

export const MessageSchema: Schema.Codec<MessageType, unknown> = Schema.Struct({
  animation: Schema.optionalKey(AnimationSchema),
  audio: Schema.optionalKey(AudioSchema),
  author_signature: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Signature of the post author for messages in channels, or the custom title of an anonymous group administrator',
    }),
  ),
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Caption for the animation, audio, document, photo, video or voice, 0-1024 characters',
    }),
  ),
  caption_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. For messages with a caption, special entities like usernames, URLs, bot commands, etc. that appear in the caption',
    }),
  ),
  channel_chat_created: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "*Optional*. Service message: the channel has been created. This field can't be received in a message coming through updates, because bot can't be a member of a channel when it is created. It can only be found in reply\\_to\\_message if someone replies to a very first message in a channel.",
    }),
  ),
  chat: Schema.suspend(() => ChatSchema),
  connected_website: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. The domain name of the website on which the user has logged in. [More about Telegram Login »](/widgets/login)',
    }),
  ),
  contact: Schema.optionalKey(ContactSchema),
  date: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Date the message was sent in Unix time',
  }),
  delete_chat_photo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '*Optional*. Service message: the chat photo was deleted',
    }),
  ),
  dice: Schema.optionalKey(DiceSchema),
  document: Schema.optionalKey(DocumentSchema),
  edit_date: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '*Optional*. Date the message was last edited in Unix time',
    }),
  ),
  entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. For text messages, special entities like usernames, URLs, bot commands, etc. that appear in the text',
    }),
  ),
  forward_date: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. For forwarded messages, date the original message was sent in Unix time',
    }),
  ),
  forward_from: Schema.optionalKey(UserSchema),
  forward_from_chat: Schema.optionalKey(Schema.suspend(() => ChatSchema)),
  forward_from_message_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. For messages forwarded from channels, identifier of the original message in the channel',
    }),
  ),
  forward_sender_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "*Optional*. Sender's name for messages forwarded from users who disallow adding a link to their account in forwarded messages",
    }),
  ),
  forward_signature: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. For messages forwarded from channels, signature of the post author if present',
    }),
  ),
  from: Schema.optionalKey(UserSchema),
  game: Schema.optionalKey(GameSchema),
  group_chat_created: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '*Optional*. Service message: the group has been created',
    }),
  ),
  invoice: Schema.optionalKey(InvoiceSchema),
  left_chat_member: Schema.optionalKey(UserSchema),
  location: Schema.optionalKey(LocationSchema),
  media_group_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. The unique identifier of a media message group this message belongs to',
    }),
  ),
  message_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Unique message identifier inside this chat',
  }),
  migrate_from_chat_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. The supergroup has been migrated from a group with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
    }),
  ),
  migrate_to_chat_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. The group has been migrated to a supergroup with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
    }),
  ),
  new_chat_members: Schema.optionalKey(
    Schema.Array(UserSchema).annotate({
      description:
        '*Optional*. New members that were added to the group or supergroup and information about them (the bot itself may be one of these members)',
    }),
  ),
  new_chat_photo: Schema.optionalKey(
    Schema.Array(PhotoSizeSchema).annotate({
      description: '*Optional*. A chat photo was change to this value',
    }),
  ),
  new_chat_title: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. A chat title was changed to this value' }),
  ),
  passport_data: Schema.optionalKey(PassportDataSchema),
  photo: Schema.optionalKey(
    Schema.Array(PhotoSizeSchema).annotate({
      description: '*Optional*. Message is a photo, available sizes of the photo',
    }),
  ),
  pinned_message: Schema.optionalKey(Schema.suspend(() => MessageSchema)),
  poll: Schema.optionalKey(PollSchema),
  proximity_alert_triggered: Schema.optionalKey(ProximityAlertTriggeredSchema),
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  reply_to_message: Schema.optionalKey(Schema.suspend(() => MessageSchema)),
  sender_chat: Schema.optionalKey(Schema.suspend(() => ChatSchema)),
  sticker: Schema.optionalKey(StickerSchema),
  successful_payment: Schema.optionalKey(SuccessfulPaymentSchema),
  supergroup_chat_created: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "*Optional*. Service message: the supergroup has been created. This field can't be received in a message coming through updates, because bot can't be a member of a supergroup when it is created. It can only be found in reply\\_to\\_message if someone replies to a very first message in a directly created supergroup.",
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. For text messages, the actual UTF-8 text of the message, 0-4096 characters',
    }),
  ),
  venue: Schema.optionalKey(VenueSchema),
  via_bot: Schema.optionalKey(UserSchema),
  video: Schema.optionalKey(VideoSchema),
  video_note: Schema.optionalKey(VideoNoteSchema),
  voice: Schema.optionalKey(VoiceSchema),
})
  .annotate({
    description: 'This object represents a message.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#message' },
  })
  .annotate({ identifier: 'Message' })

export type Message = Schema.Schema.Type<typeof MessageSchema>

type ChatType = {
  bio?: string
  can_set_sticker_set?: boolean
  description?: string
  first_name?: string
  id: number
  invite_link?: string
  last_name?: string
  linked_chat_id?: number
  location?: Schema.Schema.Type<typeof ChatLocationSchema>
  permissions?: Schema.Schema.Type<typeof ChatPermissionsSchema>
  photo?: Schema.Schema.Type<typeof ChatPhotoSchema>
  pinned_message?: Schema.Schema.Type<typeof MessageSchema>
  slow_mode_delay?: number
  sticker_set_name?: string
  title?: string
  type: 'private' | 'group' | 'supergroup' | 'channel'
  username?: string
}

export const ChatSchema: Schema.Codec<ChatType, unknown> = Schema.Struct({
  bio: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Bio of the other party in a private chat. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
    }),
  ),
  can_set_sticker_set: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. True, if the bot can change the group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Description, for groups, supergroups and channel chats. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
    }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. First name of the other party in a private chat',
    }),
  ),
  id: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Unique identifier for this chat. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
  }),
  invite_link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Chat invite link, for groups, supergroups and channel chats. Each administrator in a chat generates their own invite links, so the bot must first generate the link using [exportChatInviteLink](https://core.telegram.org/bots/api/#exportchatinvitelink). Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. Last name of the other party in a private chat',
    }),
  ),
  linked_chat_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. Unique identifier for the linked chat, i.e. the discussion group identifier for a channel and vice versa; for supergroups and channel chats. This identifier may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
    }),
  ),
  location: Schema.optionalKey(ChatLocationSchema),
  permissions: Schema.optionalKey(ChatPermissionsSchema),
  photo: Schema.optionalKey(ChatPhotoSchema),
  pinned_message: Schema.optionalKey(Schema.suspend(() => MessageSchema)),
  slow_mode_delay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. For supergroups, the minimum allowed delay between consecutive messages sent by each unpriviledged user. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
    }),
  ),
  sticker_set_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. For supergroups, name of group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. Title, for supergroups, channels and group chats',
    }),
  ),
  type: Schema.Literals(['private', 'group', 'supergroup', 'channel']).annotate({
    description: 'Type of chat, can be either “private”, “group”, “supergroup” or “channel”',
  }),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. Username, for private chats, supergroups and channels if available',
    }),
  ),
})
  .annotate({
    description: 'This object represents a chat.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#chat' },
  })
  .annotate({ identifier: 'Chat' })

export type Chat = Schema.Schema.Type<typeof ChatSchema>

export const CallbackQuerySchema = Schema.Struct({
  chat_instance: Schema.String.annotate({
    description:
      'Global identifier, uniquely corresponding to the chat to which the message with the callback button was sent. Useful for high scores in [games](https://core.telegram.org/bots/api/#games).',
  }),
  data: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Data associated with the callback button. Be aware that a bad client can send arbitrary data in this field.',
    }),
  ),
  from: UserSchema,
  game_short_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Short name of a [Game](https://core.telegram.org/bots/api/#games) to be returned, serves as the unique identifier for the game',
    }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier for this query' }),
  inline_message_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Identifier of the message sent via the bot in inline mode, that originated the query.',
    }),
  ),
  message: Schema.optionalKey(MessageSchema),
})
  .annotate({
    description:
      'This object represents an incoming callback query from a callback button in an [inline keyboard](/bots#inline-keyboards-and-on-the-fly-updating). If the button that originated the query was attached to a message sent by the bot, the field *message* will be present. If the button was attached to a message sent via the bot (in [inline mode](https://core.telegram.org/bots/api/#inline-mode)), the field *inline\\_message\\_id* will be present. Exactly one of the fields *data* or *game\\_short\\_name* will be present.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#callbackquery' },
  })
  .annotate({ identifier: 'CallbackQuery' })

export type CallbackQuery = Schema.Schema.Type<typeof CallbackQuerySchema>

export const ChatMemberSchema = Schema.Struct({
  can_add_web_page_previews: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Restricted only. True, if the user is allowed to add web page previews to their messages',
    }),
  ),
  can_be_edited: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Administrators only. True, if the bot is allowed to edit administrator privileges of that user',
    }),
  ),
  can_change_info: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Administrators and restricted only. True, if the user is allowed to change the chat title, photo and other settings',
    }),
  ),
  can_delete_messages: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Administrators only. True, if the administrator can delete messages of other users',
    }),
  ),
  can_edit_messages: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Administrators only. True, if the administrator can edit messages of other users and can pin messages; channels only',
    }),
  ),
  can_invite_users: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Administrators and restricted only. True, if the user is allowed to invite new users to the chat',
    }),
  ),
  can_pin_messages: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Administrators and restricted only. True, if the user is allowed to pin messages; groups and supergroups only',
    }),
  ),
  can_post_messages: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Administrators only. True, if the administrator can post in the channel; channels only',
    }),
  ),
  can_promote_members: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Administrators only. True, if the administrator can add new administrators with a subset of their own privileges or demote administrators that he has promoted, directly or indirectly (promoted by administrators that were appointed by the user)',
    }),
  ),
  can_restrict_members: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Administrators only. True, if the administrator can restrict, ban or unban chat members',
    }),
  ),
  can_send_media_messages: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Restricted only. True, if the user is allowed to send audios, documents, photos, videos, video notes and voice notes',
    }),
  ),
  can_send_messages: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Restricted only. True, if the user is allowed to send text messages, contacts, locations and venues',
    }),
  ),
  can_send_other_messages: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Restricted only. True, if the user is allowed to send animations, games, stickers and use inline bots',
    }),
  ),
  can_send_polls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '*Optional*. Restricted only. True, if the user is allowed to send polls',
    }),
  ),
  custom_title: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. Owner and administrators only. Custom title for this user',
    }),
  ),
  is_anonymous: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "*Optional*. Owner and administrators only. True, if the user's presence in the chat is hidden",
    }),
  ),
  is_member: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Restricted only. True, if the user is a member of the chat at the moment of the request',
    }),
  ),
  status: Schema.Literals([
    'creator',
    'administrator',
    'member',
    'restricted',
    'left',
    'kicked',
  ]).annotate({
    description:
      "The member's status in the chat. Can be “creator”, “administrator”, “member”, “restricted”, “left” or “kicked”",
  }),
  until_date: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. Restricted and kicked only. Date when restrictions will be lifted for this user; unix time',
    }),
  ),
  user: UserSchema,
})
  .annotate({
    description: 'This object contains information about one member of a chat.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#chatmember' },
  })
  .annotate({ identifier: 'ChatMember' })

export type ChatMember = Schema.Schema.Type<typeof ChatMemberSchema>

export const ChosenInlineResultSchema = Schema.Struct({
  from: UserSchema,
  inline_message_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Identifier of the sent inline message. Available only if there is an [inline keyboard](https://core.telegram.org/bots/api/#inlinekeyboardmarkup) attached to the message. Will be also received in [callback queries](https://core.telegram.org/bots/api/#callbackquery) and can be used to [edit](https://core.telegram.org/bots/api/#updating-messages) the message.',
    }),
  ),
  location: Schema.optionalKey(LocationSchema),
  query: Schema.String.annotate({ description: 'The query that was used to obtain the result' }),
  result_id: Schema.String.annotate({
    description: 'The unique identifier for the result that was chosen',
  }),
})
  .annotate({
    description:
      'Represents a [result](https://core.telegram.org/bots/api/#inlinequeryresult) of an inline query that was chosen by the user and sent to their chat partner.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#choseninlineresult' },
  })
  .annotate({ identifier: 'ChosenInlineResult' })

export type ChosenInlineResult = Schema.Schema.Type<typeof ChosenInlineResultSchema>

export const ResponseParametersSchema = Schema.Struct({
  migrate_to_chat_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. The group has been migrated to a supergroup with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
    }),
  ),
  retry_after: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. In case of exceeding flood control, the number of seconds left to wait before the request can be repeated',
    }),
  ),
})
  .annotate({
    description: 'Contains information about why a request was unsuccessful.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#responseparameters' },
  })
  .annotate({ identifier: 'ResponseParameters' })

export type ResponseParameters = Schema.Schema.Type<typeof ResponseParametersSchema>

export const ErrorSchema = Schema.Struct({
  description: Schema.String,
  error_code: Schema.Number.check(Schema.isInt()),
  ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  parameters: Schema.optionalKey(ResponseParametersSchema),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const FileSchema = Schema.Struct({
  file_id: Schema.String.annotate({
    description: 'Identifier for this file, which can be used to download or reuse the file',
  }),
  file_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. File path. Use `https://api.telegram.org/file/bot<token>/<file_path>` to get the file.',
    }),
  ),
  file_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '*Optional*. File size, if known',
    }),
  ),
  file_unique_id: Schema.String.annotate({
    description:
      "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  }),
})
  .annotate({
    description:
      'This object represents a file ready to be downloaded. The file can be downloaded via the link `https://api.telegram.org/file/bot<token>/<file_path>`. It is guaranteed that the link will be valid for at least 1 hour. When the link expires, a new one can be requested by calling [getFile](https://core.telegram.org/bots/api/#getfile).\n\nMaximum file size to download is 20 MB',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#file' },
  })
  .annotate({ identifier: 'File' })

export type File = Schema.Schema.Type<typeof FileSchema>

export const ForceReplySchema = Schema.Struct({
  force_reply: Schema.Boolean.annotate({
    description:
      "Shows reply interface to the user, as if they manually selected the bot's message and tapped 'Reply'",
  }),
  selective: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "*Optional*. Use this parameter if you want to force reply from specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.",
    }),
  ),
})
  .annotate({
    description:
      "Upon receiving a message with this object, Telegram clients will display a reply interface to the user (act as if the user has selected the bot's message and tapped 'Reply'). This can be extremely useful if you want to create user-friendly step-by-step interfaces without having to sacrifice [privacy mode](/bots#privacy-mode).",
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#forcereply' },
  })
  .annotate({ identifier: 'ForceReply' })

export type ForceReply = Schema.Schema.Type<typeof ForceReplySchema>

export const GameHighScoreSchema = Schema.Struct({
  position: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Position in high score table for the game',
  }),
  score: Schema.Number.check(Schema.isInt()).annotate({ description: 'Score' }),
  user: UserSchema,
})
  .annotate({
    description: 'This object represents one row of the high scores table for a game.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#gamehighscore' },
  })
  .annotate({ identifier: 'GameHighScore' })

export type GameHighScore = Schema.Schema.Type<typeof GameHighScoreSchema>

export const InlineQuerySchema = Schema.Struct({
  from: UserSchema,
  id: Schema.String.annotate({ description: 'Unique identifier for this query' }),
  location: Schema.optionalKey(LocationSchema),
  offset: Schema.String.annotate({
    description: 'Offset of the results to be returned, can be controlled by the bot',
  }),
  query: Schema.String.annotate({ description: 'Text of the query (up to 256 characters)' }),
})
  .annotate({
    description:
      'This object represents an incoming inline query. When the user sends an empty query, your bot could return some default or trending results.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequery' },
  })
  .annotate({ identifier: 'InlineQuery' })

export type InlineQuery = Schema.Schema.Type<typeof InlineQuerySchema>

export const InputTextMessageContentSchema = Schema.Struct({
  disable_web_page_preview: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '*Optional*. Disables link previews for links in the sent message',
    }),
  ),
  entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
    }),
  ),
  message_text: Schema.String.annotate({
    description: 'Text of the message to be sent, 1-4096 characters',
  }),
  parse_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
    }),
  ),
})
  .annotate({
    description:
      'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent' },
  })
  .annotate({ identifier: 'InputTextMessageContent' })

export type InputTextMessageContent = Schema.Schema.Type<typeof InputTextMessageContentSchema>

export const InputLocationMessageContentSchema = Schema.Struct({
  heading: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
    }),
  ),
  horizontal_accuracy: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
    }),
  ),
  latitude: Schema.Number.annotate({ description: 'Latitude of the location in degrees' }),
  live_period: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
    }),
  ),
  longitude: Schema.Number.annotate({ description: 'Longitude of the location in degrees' }),
  proximity_alert_radius: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
    }),
  ),
})
  .annotate({
    description:
      'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
    },
  })
  .annotate({ identifier: 'InputLocationMessageContent' })

export type InputLocationMessageContent = Schema.Schema.Type<
  typeof InputLocationMessageContentSchema
>

export const InputVenueMessageContentSchema = Schema.Struct({
  address: Schema.String.annotate({ description: 'Address of the venue' }),
  foursquare_id: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. Foursquare identifier of the venue, if known',
    }),
  ),
  foursquare_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
    }),
  ),
  google_place_id: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Google Places identifier of the venue' }),
  ),
  google_place_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
    }),
  ),
  latitude: Schema.Number.annotate({ description: 'Latitude of the venue in degrees' }),
  longitude: Schema.Number.annotate({ description: 'Longitude of the venue in degrees' }),
  title: Schema.String.annotate({ description: 'Name of the venue' }),
})
  .annotate({
    description:
      'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent' },
  })
  .annotate({ identifier: 'InputVenueMessageContent' })

export type InputVenueMessageContent = Schema.Schema.Type<typeof InputVenueMessageContentSchema>

export const InputContactMessageContentSchema = Schema.Struct({
  first_name: Schema.String.annotate({ description: "Contact's first name" }),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: "*Optional*. Contact's last name" }),
  ),
  phone_number: Schema.String.annotate({ description: "Contact's phone number" }),
  vcard: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
    }),
  ),
})
  .annotate({
    description:
      'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a contact message to be sent as the result of an inline query.',
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#inputcontactmessagecontent',
    },
  })
  .annotate({ identifier: 'InputContactMessageContent' })

export type InputContactMessageContent = Schema.Schema.Type<typeof InputContactMessageContentSchema>

export const InputMessageContentSchema = Schema.Union([
  InputTextMessageContentSchema,
  InputLocationMessageContentSchema,
  InputVenueMessageContentSchema,
  InputContactMessageContentSchema,
])
  .annotate({
    description:
      'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inputmessagecontent' },
  })
  .annotate({ identifier: 'InputMessageContent' })

export type InputMessageContent = Schema.Schema.Type<typeof InputMessageContentSchema>

export const InlineQueryResultCachedAudioSchema = Schema.Struct({
  audio_file_id: Schema.String.annotate({
    description: 'A valid file identifier for the audio file',
  }),
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. Caption, 0-1024 characters after entities parsing',
    }),
  ),
  caption_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier for this result, 1-64 bytes' }),
  input_message_content: Schema.optionalKey(InputMessageContentSchema),
  parse_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
    }),
  ),
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  type: Schema.String.annotate({ description: 'Type of the result, must be *audio*' }),
})
  .annotate({
    description:
      'Represents a link to an MP3 audio file stored on the Telegram servers. By default, this audio file will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the audio.',
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedaudio',
    },
  })
  .annotate({ identifier: 'InlineQueryResultCachedAudio' })

export type InlineQueryResultCachedAudio = Schema.Schema.Type<
  typeof InlineQueryResultCachedAudioSchema
>

export const InlineQueryResultCachedDocumentSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
    }),
  ),
  caption_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Short description of the result' }),
  ),
  document_file_id: Schema.String.annotate({ description: 'A valid file identifier for the file' }),
  id: Schema.String.annotate({ description: 'Unique identifier for this result, 1-64 bytes' }),
  input_message_content: Schema.optionalKey(InputMessageContentSchema),
  parse_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
    }),
  ),
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  title: Schema.String.annotate({ description: 'Title for the result' }),
  type: Schema.String.annotate({ description: 'Type of the result, must be *document*' }),
})
  .annotate({
    description:
      'Represents a link to a file stored on the Telegram servers. By default, this file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the file.',
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcacheddocument',
    },
  })
  .annotate({ identifier: 'InlineQueryResultCachedDocument' })

export type InlineQueryResultCachedDocument = Schema.Schema.Type<
  typeof InlineQueryResultCachedDocumentSchema
>

export const InlineQueryResultCachedGifSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Caption of the GIF file to be sent, 0-1024 characters after entities parsing',
    }),
  ),
  caption_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    }),
  ),
  gif_file_id: Schema.String.annotate({ description: 'A valid file identifier for the GIF file' }),
  id: Schema.String.annotate({ description: 'Unique identifier for this result, 1-64 bytes' }),
  input_message_content: Schema.optionalKey(InputMessageContentSchema),
  parse_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
    }),
  ),
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Title for the result' }),
  ),
  type: Schema.String.annotate({ description: 'Type of the result, must be *gif*' }),
})
  .annotate({
    description:
      'Represents a link to an animated GIF file stored on the Telegram servers. By default, this animated GIF file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with specified content instead of the animation.',
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedgif',
    },
  })
  .annotate({ identifier: 'InlineQueryResultCachedGif' })

export type InlineQueryResultCachedGif = Schema.Schema.Type<typeof InlineQueryResultCachedGifSchema>

export const InlineQueryResultCachedMpeg4GifSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing',
    }),
  ),
  caption_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier for this result, 1-64 bytes' }),
  input_message_content: Schema.optionalKey(InputMessageContentSchema),
  mpeg4_file_id: Schema.String.annotate({
    description: 'A valid file identifier for the MP4 file',
  }),
  parse_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
    }),
  ),
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Title for the result' }),
  ),
  type: Schema.String.annotate({ description: 'Type of the result, must be *mpeg4\\_gif*' }),
})
  .annotate({
    description:
      'Represents a link to a video animation (H.264/MPEG-4 AVC video without sound) stored on the Telegram servers. By default, this animated MPEG-4 file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedmpeg4gif',
    },
  })
  .annotate({ identifier: 'InlineQueryResultCachedMpeg4Gif' })

export type InlineQueryResultCachedMpeg4Gif = Schema.Schema.Type<
  typeof InlineQueryResultCachedMpeg4GifSchema
>

export const InlineQueryResultCachedPhotoSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
    }),
  ),
  caption_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Short description of the result' }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier for this result, 1-64 bytes' }),
  input_message_content: Schema.optionalKey(InputMessageContentSchema),
  parse_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
    }),
  ),
  photo_file_id: Schema.String.annotate({ description: 'A valid file identifier of the photo' }),
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Title for the result' }),
  ),
  type: Schema.String.annotate({ description: 'Type of the result, must be *photo*' }),
})
  .annotate({
    description:
      'Represents a link to a photo stored on the Telegram servers. By default, this photo will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the photo.',
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedphoto',
    },
  })
  .annotate({ identifier: 'InlineQueryResultCachedPhoto' })

export type InlineQueryResultCachedPhoto = Schema.Schema.Type<
  typeof InlineQueryResultCachedPhotoSchema
>

export const InlineQueryResultCachedStickerSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier for this result, 1-64 bytes' }),
  input_message_content: Schema.optionalKey(InputMessageContentSchema),
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  sticker_file_id: Schema.String.annotate({
    description: 'A valid file identifier of the sticker',
  }),
  type: Schema.String.annotate({ description: 'Type of the result, must be *sticker*' }),
})
  .annotate({
    description:
      'Represents a link to a sticker stored on the Telegram servers. By default, this sticker will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the sticker.',
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedsticker',
    },
  })
  .annotate({ identifier: 'InlineQueryResultCachedSticker' })

export type InlineQueryResultCachedSticker = Schema.Schema.Type<
  typeof InlineQueryResultCachedStickerSchema
>

export const InlineQueryResultCachedVideoSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
    }),
  ),
  caption_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Short description of the result' }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier for this result, 1-64 bytes' }),
  input_message_content: Schema.optionalKey(InputMessageContentSchema),
  parse_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
    }),
  ),
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  title: Schema.String.annotate({ description: 'Title for the result' }),
  type: Schema.String.annotate({ description: 'Type of the result, must be *video*' }),
  video_file_id: Schema.String.annotate({
    description: 'A valid file identifier for the video file',
  }),
})
  .annotate({
    description:
      'Represents a link to a video file stored on the Telegram servers. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the video.',
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedvideo',
    },
  })
  .annotate({ identifier: 'InlineQueryResultCachedVideo' })

export type InlineQueryResultCachedVideo = Schema.Schema.Type<
  typeof InlineQueryResultCachedVideoSchema
>

export const InlineQueryResultCachedVoiceSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. Caption, 0-1024 characters after entities parsing',
    }),
  ),
  caption_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier for this result, 1-64 bytes' }),
  input_message_content: Schema.optionalKey(InputMessageContentSchema),
  parse_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
    }),
  ),
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  title: Schema.String.annotate({ description: 'Voice message title' }),
  type: Schema.String.annotate({ description: 'Type of the result, must be *voice*' }),
  voice_file_id: Schema.String.annotate({
    description: 'A valid file identifier for the voice message',
  }),
})
  .annotate({
    description:
      'Represents a link to a voice message stored on the Telegram servers. By default, this voice message will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the voice message.',
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedvoice',
    },
  })
  .annotate({ identifier: 'InlineQueryResultCachedVoice' })

export type InlineQueryResultCachedVoice = Schema.Schema.Type<
  typeof InlineQueryResultCachedVoiceSchema
>

export const InlineQueryResultArticleSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Short description of the result' }),
  ),
  hide_url: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "*Optional*. Pass *True*, if you don't want the URL to be shown in the message",
    }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier for this result, 1-64 Bytes' }),
  input_message_content: InputMessageContentSchema,
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  thumb_height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Thumbnail height' }),
  ),
  thumb_url: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Url of the thumbnail for the result' }),
  ),
  thumb_width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Thumbnail width' }),
  ),
  title: Schema.String.annotate({ description: 'Title of the result' }),
  type: Schema.String.annotate({ description: 'Type of the result, must be *article*' }),
  url: Schema.optionalKey(Schema.String.annotate({ description: '*Optional*. URL of the result' })),
})
  .annotate({
    description: 'Represents a link to an article or web page.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultarticle' },
  })
  .annotate({ identifier: 'InlineQueryResultArticle' })

export type InlineQueryResultArticle = Schema.Schema.Type<typeof InlineQueryResultArticleSchema>

export const InlineQueryResultAudioSchema = Schema.Struct({
  audio_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '*Optional*. Audio duration in seconds',
    }),
  ),
  audio_url: Schema.String.annotate({ description: 'A valid URL for the audio file' }),
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. Caption, 0-1024 characters after entities parsing',
    }),
  ),
  caption_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier for this result, 1-64 bytes' }),
  input_message_content: Schema.optionalKey(InputMessageContentSchema),
  parse_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
    }),
  ),
  performer: Schema.optionalKey(Schema.String.annotate({ description: '*Optional*. Performer' })),
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  title: Schema.String.annotate({ description: 'Title' }),
  type: Schema.String.annotate({ description: 'Type of the result, must be *audio*' }),
})
  .annotate({
    description:
      'Represents a link to an MP3 audio file. By default, this audio file will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the audio.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultaudio' },
  })
  .annotate({ identifier: 'InlineQueryResultAudio' })

export type InlineQueryResultAudio = Schema.Schema.Type<typeof InlineQueryResultAudioSchema>

export const InlineQueryResultContactSchema = Schema.Struct({
  first_name: Schema.String.annotate({ description: "Contact's first name" }),
  id: Schema.String.annotate({ description: 'Unique identifier for this result, 1-64 Bytes' }),
  input_message_content: Schema.optionalKey(InputMessageContentSchema),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: "*Optional*. Contact's last name" }),
  ),
  phone_number: Schema.String.annotate({ description: "Contact's phone number" }),
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  thumb_height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Thumbnail height' }),
  ),
  thumb_url: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Url of the thumbnail for the result' }),
  ),
  thumb_width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Thumbnail width' }),
  ),
  type: Schema.String.annotate({ description: 'Type of the result, must be *contact*' }),
  vcard: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
    }),
  ),
})
  .annotate({
    description:
      'Represents a contact with a phone number. By default, this contact will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the contact.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultcontact' },
  })
  .annotate({ identifier: 'InlineQueryResultContact' })

export type InlineQueryResultContact = Schema.Schema.Type<typeof InlineQueryResultContactSchema>

export const InlineQueryResultGameSchema = Schema.Struct({
  game_short_name: Schema.String.annotate({ description: 'Short name of the game' }),
  id: Schema.String.annotate({ description: 'Unique identifier for this result, 1-64 bytes' }),
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  type: Schema.String.annotate({ description: 'Type of the result, must be *game*' }),
})
  .annotate({
    description: 'Represents a [Game](https://core.telegram.org/bots/api/#games).',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultgame' },
  })
  .annotate({ identifier: 'InlineQueryResultGame' })

export type InlineQueryResultGame = Schema.Schema.Type<typeof InlineQueryResultGameSchema>

export const InlineQueryResultDocumentSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
    }),
  ),
  caption_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Short description of the result' }),
  ),
  document_url: Schema.String.annotate({ description: 'A valid URL for the file' }),
  id: Schema.String.annotate({ description: 'Unique identifier for this result, 1-64 bytes' }),
  input_message_content: Schema.optionalKey(InputMessageContentSchema),
  mime_type: Schema.Literals(['application/pdf', 'application/zip']).annotate({
    description:
      'Mime type of the content of the file, either “application/pdf” or “application/zip”',
  }),
  parse_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
    }),
  ),
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  thumb_height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Thumbnail height' }),
  ),
  thumb_url: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. URL of the thumbnail (jpeg only) for the file',
    }),
  ),
  thumb_width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Thumbnail width' }),
  ),
  title: Schema.String.annotate({ description: 'Title for the result' }),
  type: Schema.String.annotate({ description: 'Type of the result, must be *document*' }),
})
  .annotate({
    description:
      'Represents a link to a file. By default, this file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the file. Currently, only **.PDF** and **.ZIP** files can be sent using this method.',
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#inlinequeryresultdocument',
    },
  })
  .annotate({ identifier: 'InlineQueryResultDocument' })

export type InlineQueryResultDocument = Schema.Schema.Type<typeof InlineQueryResultDocumentSchema>

export const InlineQueryResultGifSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Caption of the GIF file to be sent, 0-1024 characters after entities parsing',
    }),
  ),
  caption_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    }),
  ),
  gif_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '*Optional*. Duration of the GIF',
    }),
  ),
  gif_height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Height of the GIF' }),
  ),
  gif_url: Schema.String.annotate({
    description: 'A valid URL for the GIF file. File size must not exceed 1MB',
  }),
  gif_width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Width of the GIF' }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier for this result, 1-64 bytes' }),
  input_message_content: Schema.optionalKey(InputMessageContentSchema),
  parse_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
    }),
  ),
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  thumb_mime_type: Schema.Literals(['image/jpeg', 'image/gif', 'video/mp4'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('image/jpeg')))
    .annotate({
      description:
        '*Optional*. MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”',
    }),
  thumb_url: Schema.String.annotate({
    description: 'URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result',
  }),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Title for the result' }),
  ),
  type: Schema.String.annotate({ description: 'Type of the result, must be *gif*' }),
})
  .annotate({
    description:
      'Represents a link to an animated GIF file. By default, this animated GIF file will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultgif' },
  })
  .annotate({ identifier: 'InlineQueryResultGif' })

export type InlineQueryResultGif = Schema.Schema.Type<typeof InlineQueryResultGifSchema>

export const InlineQueryResultLocationSchema = Schema.Struct({
  heading: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
    }),
  ),
  horizontal_accuracy: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
    }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier for this result, 1-64 Bytes' }),
  input_message_content: Schema.optionalKey(InputMessageContentSchema),
  latitude: Schema.Number.annotate({ description: 'Location latitude in degrees' }),
  live_period: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
    }),
  ),
  longitude: Schema.Number.annotate({ description: 'Location longitude in degrees' }),
  proximity_alert_radius: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
    }),
  ),
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  thumb_height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Thumbnail height' }),
  ),
  thumb_url: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Url of the thumbnail for the result' }),
  ),
  thumb_width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Thumbnail width' }),
  ),
  title: Schema.String.annotate({ description: 'Location title' }),
  type: Schema.String.annotate({ description: 'Type of the result, must be *location*' }),
})
  .annotate({
    description:
      'Represents a location on a map. By default, the location will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the location.',
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#inlinequeryresultlocation',
    },
  })
  .annotate({ identifier: 'InlineQueryResultLocation' })

export type InlineQueryResultLocation = Schema.Schema.Type<typeof InlineQueryResultLocationSchema>

export const InlineQueryResultMpeg4GifSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing',
    }),
  ),
  caption_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier for this result, 1-64 bytes' }),
  input_message_content: Schema.optionalKey(InputMessageContentSchema),
  mpeg4_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Video duration' }),
  ),
  mpeg4_height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Video height' }),
  ),
  mpeg4_url: Schema.String.annotate({
    description: 'A valid URL for the MP4 file. File size must not exceed 1MB',
  }),
  mpeg4_width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Video width' }),
  ),
  parse_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
    }),
  ),
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  thumb_mime_type: Schema.Literals(['image/jpeg', 'image/gif', 'video/mp4'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('image/jpeg')))
    .annotate({
      description:
        '*Optional*. MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”',
    }),
  thumb_url: Schema.String.annotate({
    description: 'URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result',
  }),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Title for the result' }),
  ),
  type: Schema.String.annotate({ description: 'Type of the result, must be *mpeg4\\_gif*' }),
})
  .annotate({
    description:
      'Represents a link to a video animation (H.264/MPEG-4 AVC video without sound). By default, this animated MPEG-4 file will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#inlinequeryresultmpeg4gif',
    },
  })
  .annotate({ identifier: 'InlineQueryResultMpeg4Gif' })

export type InlineQueryResultMpeg4Gif = Schema.Schema.Type<typeof InlineQueryResultMpeg4GifSchema>

export const InlineQueryResultPhotoSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
    }),
  ),
  caption_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Short description of the result' }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier for this result, 1-64 bytes' }),
  input_message_content: Schema.optionalKey(InputMessageContentSchema),
  parse_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
    }),
  ),
  photo_height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '*Optional*. Height of the photo',
    }),
  ),
  photo_url: Schema.String.annotate({
    description:
      'A valid URL of the photo. Photo must be in **jpeg** format. Photo size must not exceed 5MB',
  }),
  photo_width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Width of the photo' }),
  ),
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  thumb_url: Schema.String.annotate({ description: 'URL of the thumbnail for the photo' }),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Title for the result' }),
  ),
  type: Schema.String.annotate({ description: 'Type of the result, must be *photo*' }),
})
  .annotate({
    description:
      'Represents a link to a photo. By default, this photo will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the photo.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultphoto' },
  })
  .annotate({ identifier: 'InlineQueryResultPhoto' })

export type InlineQueryResultPhoto = Schema.Schema.Type<typeof InlineQueryResultPhotoSchema>

export const InlineQueryResultVenueSchema = Schema.Struct({
  address: Schema.String.annotate({ description: 'Address of the venue' }),
  foursquare_id: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. Foursquare identifier of the venue if known',
    }),
  ),
  foursquare_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
    }),
  ),
  google_place_id: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Google Places identifier of the venue' }),
  ),
  google_place_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
    }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier for this result, 1-64 Bytes' }),
  input_message_content: Schema.optionalKey(InputMessageContentSchema),
  latitude: Schema.Number.annotate({ description: 'Latitude of the venue location in degrees' }),
  longitude: Schema.Number.annotate({ description: 'Longitude of the venue location in degrees' }),
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  thumb_height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Thumbnail height' }),
  ),
  thumb_url: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Url of the thumbnail for the result' }),
  ),
  thumb_width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Thumbnail width' }),
  ),
  title: Schema.String.annotate({ description: 'Title of the venue' }),
  type: Schema.String.annotate({ description: 'Type of the result, must be *venue*' }),
})
  .annotate({
    description:
      'Represents a venue. By default, the venue will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the venue.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultvenue' },
  })
  .annotate({ identifier: 'InlineQueryResultVenue' })

export type InlineQueryResultVenue = Schema.Schema.Type<typeof InlineQueryResultVenueSchema>

export const InlineQueryResultVideoSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
    }),
  ),
  caption_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Short description of the result' }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier for this result, 1-64 bytes' }),
  input_message_content: Schema.optionalKey(InputMessageContentSchema),
  mime_type: Schema.String.annotate({
    description: 'Mime type of the content of video url, “text/html” or “video/mp4”',
  }),
  parse_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
    }),
  ),
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  thumb_url: Schema.String.annotate({
    description: 'URL of the thumbnail (jpeg only) for the video',
  }),
  title: Schema.String.annotate({ description: 'Title for the result' }),
  type: Schema.String.annotate({ description: 'Type of the result, must be *video*' }),
  video_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '*Optional*. Video duration in seconds',
    }),
  ),
  video_height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Video height' }),
  ),
  video_url: Schema.String.annotate({
    description: 'A valid URL for the embedded video player or video file',
  }),
  video_width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Video width' }),
  ),
})
  .annotate({
    description:
      'Represents a link to a page containing an embedded video player or a video file. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the video.\n\nIf an InlineQueryResultVideo message contains an embedded video (e.g., YouTube), you **must** replace its content using *input\\_message\\_content*.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultvideo' },
  })
  .annotate({ identifier: 'InlineQueryResultVideo' })

export type InlineQueryResultVideo = Schema.Schema.Type<typeof InlineQueryResultVideoSchema>

export const InlineQueryResultVoiceSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. Caption, 0-1024 characters after entities parsing',
    }),
  ),
  caption_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier for this result, 1-64 bytes' }),
  input_message_content: Schema.optionalKey(InputMessageContentSchema),
  parse_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
    }),
  ),
  reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
  title: Schema.String.annotate({ description: 'Recording title' }),
  type: Schema.String.annotate({ description: 'Type of the result, must be *voice*' }),
  voice_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '*Optional*. Recording duration in seconds',
    }),
  ),
  voice_url: Schema.String.annotate({ description: 'A valid URL for the voice recording' }),
})
  .annotate({
    description:
      'Represents a link to a voice recording in an .OGG container encoded with OPUS. By default, this voice recording will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the the voice message.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultvoice' },
  })
  .annotate({ identifier: 'InlineQueryResultVoice' })

export type InlineQueryResultVoice = Schema.Schema.Type<typeof InlineQueryResultVoiceSchema>

export const InlineQueryResultSchema = Schema.Union([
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
  .annotate({
    description:
      'This object represents one result of an inline query. Telegram clients currently support results of the following 20 types:',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresult' },
  })
  .annotate({ identifier: 'InlineQueryResult' })

export type InlineQueryResult = Schema.Schema.Type<typeof InlineQueryResultSchema>

export const InputFileSchema = Schema.Unknown.annotate({
  description:
    'This object represents the contents of a file to be uploaded. Must be posted using multipart/form-data in the usual way that files are uploaded via the browser.',
  jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inputfile' },
}).annotate({ identifier: 'InputFile' })

export type InputFile = Schema.Schema.Type<typeof InputFileSchema>

export const InputMediaAnimationSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Caption of the animation to be sent, 0-1024 characters after entities parsing',
    }),
  ),
  caption_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Animation duration' }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Animation height' }),
  ),
  media: Schema.String.annotate({
    description:
      'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
  }),
  parse_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Mode for parsing entities in the animation caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
    }),
  ),
  thumb: Schema.optionalKey(
    Schema.Union([InputFileSchema, Schema.String]).annotate({
      description:
        "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
    }),
  ),
  type: Schema.String.annotate({ description: 'Type of the result, must be *animation*' }),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Animation width' }),
  ),
})
  .annotate({
    description:
      'Represents an animation file (GIF or H.264/MPEG-4 AVC video without sound) to be sent.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaanimation' },
  })
  .annotate({ identifier: 'InputMediaAnimation' })

export type InputMediaAnimation = Schema.Schema.Type<typeof InputMediaAnimationSchema>

export const InputMediaDocumentSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
    }),
  ),
  caption_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    }),
  ),
  disable_content_type_detection: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Disables automatic server-side content type detection for files uploaded using multipart/form-data. Always true, if the document is sent as part of an album.',
    }),
  ),
  media: Schema.String.annotate({
    description:
      'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
  }),
  parse_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
    }),
  ),
  thumb: Schema.optionalKey(
    Schema.Union([InputFileSchema, Schema.String]).annotate({
      description:
        "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
    }),
  ),
  type: Schema.String.annotate({ description: 'Type of the result, must be *document*' }),
})
  .annotate({
    description: 'Represents a general file to be sent.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediadocument' },
  })
  .annotate({ identifier: 'InputMediaDocument' })

export type InputMediaDocument = Schema.Schema.Type<typeof InputMediaDocumentSchema>

export const InputMediaAudioSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Caption of the audio to be sent, 0-1024 characters after entities parsing',
    }),
  ),
  caption_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '*Optional*. Duration of the audio in seconds',
    }),
  ),
  media: Schema.String.annotate({
    description:
      'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
  }),
  parse_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
    }),
  ),
  performer: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Performer of the audio' }),
  ),
  thumb: Schema.optionalKey(
    Schema.Union([InputFileSchema, Schema.String]).annotate({
      description:
        "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Title of the audio' }),
  ),
  type: Schema.String.annotate({ description: 'Type of the result, must be *audio*' }),
})
  .annotate({
    description: 'Represents an audio file to be treated as music to be sent.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaaudio' },
  })
  .annotate({ identifier: 'InputMediaAudio' })

export type InputMediaAudio = Schema.Schema.Type<typeof InputMediaAudioSchema>

export const InputMediaPhotoSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
    }),
  ),
  caption_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    }),
  ),
  media: Schema.String.annotate({
    description:
      'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
  }),
  parse_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
    }),
  ),
  type: Schema.String.annotate({ description: 'Type of the result, must be *photo*' }),
})
  .annotate({
    description: 'Represents a photo to be sent.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaphoto' },
  })
  .annotate({ identifier: 'InputMediaPhoto' })

export type InputMediaPhoto = Schema.Schema.Type<typeof InputMediaPhotoSchema>

export const InputMediaVideoSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
    }),
  ),
  caption_entities: Schema.optionalKey(
    Schema.Array(MessageEntitySchema).annotate({
      description:
        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Video duration' }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Video height' }),
  ),
  media: Schema.String.annotate({
    description:
      'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
  }),
  parse_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
    }),
  ),
  supports_streaming: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '*Optional*. Pass *True*, if the uploaded video is suitable for streaming',
    }),
  ),
  thumb: Schema.optionalKey(
    Schema.Union([InputFileSchema, Schema.String]).annotate({
      description:
        "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
    }),
  ),
  type: Schema.String.annotate({ description: 'Type of the result, must be *video*' }),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '*Optional*. Video width' }),
  ),
})
  .annotate({
    description: 'Represents a video to be sent.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediavideo' },
  })
  .annotate({ identifier: 'InputMediaVideo' })

export type InputMediaVideo = Schema.Schema.Type<typeof InputMediaVideoSchema>

export const InputMediaSchema = Schema.Union([
  InputMediaAnimationSchema,
  InputMediaDocumentSchema,
  InputMediaAudioSchema,
  InputMediaPhotoSchema,
  InputMediaVideoSchema,
])
  .annotate({
    description:
      'This object represents the content of a media message to be sent. It should be one of',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inputmedia' },
  })
  .annotate({ identifier: 'InputMedia' })

export type InputMedia = Schema.Schema.Type<typeof InputMediaSchema>

export const KeyboardButtonPollTypeSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. If *quiz* is passed, the user will be allowed to create only polls in the quiz mode. If *regular* is passed, only regular polls will be allowed. Otherwise, the user will be allowed to create a poll of any type.',
    }),
  ),
})
  .annotate({
    description:
      'This object represents type of a poll, which is allowed to be created and sent when the corresponding button is pressed.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#keyboardbuttonpolltype' },
  })
  .annotate({ identifier: 'KeyboardButtonPollType' })

export type KeyboardButtonPollType = Schema.Schema.Type<typeof KeyboardButtonPollTypeSchema>

export const KeyboardButtonSchema = Schema.Struct({
  request_contact: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "*Optional*. If *True*, the user's phone number will be sent as a contact when the button is pressed. Available in private chats only",
    }),
  ),
  request_location: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "*Optional*. If *True*, the user's current location will be sent when the button is pressed. Available in private chats only",
    }),
  ),
  request_poll: Schema.optionalKey(KeyboardButtonPollTypeSchema),
  text: Schema.String.annotate({
    description:
      'Text of the button. If none of the optional fields are used, it will be sent as a message when the button is pressed',
  }),
})
  .annotate({
    description:
      'This object represents one button of the reply keyboard. For simple text buttons *String* can be used instead of this object to specify text of the button. Optional fields *request\\_contact*, *request\\_location*, and *request\\_poll* are mutually exclusive.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#keyboardbutton' },
  })
  .annotate({ identifier: 'KeyboardButton' })

export type KeyboardButton = Schema.Schema.Type<typeof KeyboardButtonSchema>

export const LabeledPriceSchema = Schema.Struct({
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Price of the product in the *smallest units* of the [currency](/bots/payments#supported-currencies) (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
  }),
  label: Schema.String.annotate({ description: 'Portion label' }),
})
  .annotate({
    description: 'This object represents a portion of the price for goods or services.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#labeledprice' },
  })
  .annotate({ identifier: 'LabeledPrice' })

export type LabeledPrice = Schema.Schema.Type<typeof LabeledPriceSchema>

export const MessageIdSchema = Schema.Struct({
  message_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Unique message identifier',
  }),
})
  .annotate({
    description: 'This object represents a unique message identifier.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#messageid' },
  })
  .annotate({ identifier: 'MessageId' })

export type MessageId = Schema.Schema.Type<typeof MessageIdSchema>

export const PassportElementErrorDataFieldSchema = Schema.Struct({
  data_hash: Schema.String.annotate({ description: 'Base64-encoded data hash' }),
  field_name: Schema.String.annotate({ description: 'Name of the data field which has the error' }),
  message: Schema.String.annotate({ description: 'Error message' }),
  source: Schema.String.annotate({ description: 'Error source, must be *data*' }),
  type: Schema.Literals([
    'personal_details',
    'passport',
    'driver_license',
    'identity_card',
    'internal_passport',
    'address',
  ]).annotate({
    description:
      "The section of the user's Telegram Passport which has the error, one of “personal\\_details”, “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “address”",
  }),
})
  .annotate({
    description:
      "Represents an issue in one of the data fields that was provided by the user. The error is considered resolved when the field's value changes.",
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#passportelementerrordatafield',
    },
  })
  .annotate({ identifier: 'PassportElementErrorDataField' })

export type PassportElementErrorDataField = Schema.Schema.Type<
  typeof PassportElementErrorDataFieldSchema
>

export const PassportElementErrorFrontSideSchema = Schema.Struct({
  file_hash: Schema.String.annotate({
    description: 'Base64-encoded hash of the file with the front side of the document',
  }),
  message: Schema.String.annotate({ description: 'Error message' }),
  source: Schema.String.annotate({ description: 'Error source, must be *front\\_side*' }),
  type: Schema.Literals([
    'passport',
    'driver_license',
    'identity_card',
    'internal_passport',
  ]).annotate({
    description:
      "The section of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”",
  }),
})
  .annotate({
    description:
      'Represents an issue with the front side of a document. The error is considered resolved when the file with the front side of the document changes.',
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#passportelementerrorfrontside',
    },
  })
  .annotate({ identifier: 'PassportElementErrorFrontSide' })

export type PassportElementErrorFrontSide = Schema.Schema.Type<
  typeof PassportElementErrorFrontSideSchema
>

export const PassportElementErrorReverseSideSchema = Schema.Struct({
  file_hash: Schema.String.annotate({
    description: 'Base64-encoded hash of the file with the reverse side of the document',
  }),
  message: Schema.String.annotate({ description: 'Error message' }),
  source: Schema.String.annotate({ description: 'Error source, must be *reverse\\_side*' }),
  type: Schema.Literals(['driver_license', 'identity_card']).annotate({
    description:
      "The section of the user's Telegram Passport which has the issue, one of “driver\\_license”, “identity\\_card”",
  }),
})
  .annotate({
    description:
      'Represents an issue with the reverse side of a document. The error is considered resolved when the file with reverse side of the document changes.',
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#passportelementerrorreverseside',
    },
  })
  .annotate({ identifier: 'PassportElementErrorReverseSide' })

export type PassportElementErrorReverseSide = Schema.Schema.Type<
  typeof PassportElementErrorReverseSideSchema
>

export const PassportElementErrorSelfieSchema = Schema.Struct({
  file_hash: Schema.String.annotate({
    description: 'Base64-encoded hash of the file with the selfie',
  }),
  message: Schema.String.annotate({ description: 'Error message' }),
  source: Schema.String.annotate({ description: 'Error source, must be *selfie*' }),
  type: Schema.Literals([
    'passport',
    'driver_license',
    'identity_card',
    'internal_passport',
  ]).annotate({
    description:
      "The section of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”",
  }),
})
  .annotate({
    description:
      'Represents an issue with the selfie with a document. The error is considered resolved when the file with the selfie changes.',
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#passportelementerrorselfie',
    },
  })
  .annotate({ identifier: 'PassportElementErrorSelfie' })

export type PassportElementErrorSelfie = Schema.Schema.Type<typeof PassportElementErrorSelfieSchema>

export const PassportElementErrorFileSchema = Schema.Struct({
  file_hash: Schema.String.annotate({ description: 'Base64-encoded file hash' }),
  message: Schema.String.annotate({ description: 'Error message' }),
  source: Schema.String.annotate({ description: 'Error source, must be *file*' }),
  type: Schema.Literals([
    'utility_bill',
    'bank_statement',
    'rental_agreement',
    'passport_registration',
    'temporary_registration',
  ]).annotate({
    description:
      "The section of the user's Telegram Passport which has the issue, one of “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
  }),
})
  .annotate({
    description:
      'Represents an issue with a document scan. The error is considered resolved when the file with the document scan changes.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerrorfile' },
  })
  .annotate({ identifier: 'PassportElementErrorFile' })

export type PassportElementErrorFile = Schema.Schema.Type<typeof PassportElementErrorFileSchema>

export const PassportElementErrorFilesSchema = Schema.Struct({
  file_hashes: Schema.Array(Schema.String).annotate({
    description: 'List of base64-encoded file hashes',
  }),
  message: Schema.String.annotate({ description: 'Error message' }),
  source: Schema.String.annotate({ description: 'Error source, must be *files*' }),
  type: Schema.Literals([
    'utility_bill',
    'bank_statement',
    'rental_agreement',
    'passport_registration',
    'temporary_registration',
  ]).annotate({
    description:
      "The section of the user's Telegram Passport which has the issue, one of “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
  }),
})
  .annotate({
    description:
      'Represents an issue with a list of scans. The error is considered resolved when the list of files containing the scans changes.',
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#passportelementerrorfiles',
    },
  })
  .annotate({ identifier: 'PassportElementErrorFiles' })

export type PassportElementErrorFiles = Schema.Schema.Type<typeof PassportElementErrorFilesSchema>

export const PassportElementErrorTranslationFileSchema = Schema.Struct({
  file_hash: Schema.String.annotate({ description: 'Base64-encoded file hash' }),
  message: Schema.String.annotate({ description: 'Error message' }),
  source: Schema.String.annotate({ description: 'Error source, must be *translation\\_file*' }),
  type: Schema.Literals([
    'passport',
    'driver_license',
    'identity_card',
    'internal_passport',
    'utility_bill',
    'bank_statement',
    'rental_agreement',
    'passport_registration',
    'temporary_registration',
  ]).annotate({
    description:
      "Type of element of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
  }),
})
  .annotate({
    description:
      'Represents an issue with one of the files that constitute the translation of a document. The error is considered resolved when the file changes.',
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#passportelementerrortranslationfile',
    },
  })
  .annotate({ identifier: 'PassportElementErrorTranslationFile' })

export type PassportElementErrorTranslationFile = Schema.Schema.Type<
  typeof PassportElementErrorTranslationFileSchema
>

export const PassportElementErrorTranslationFilesSchema = Schema.Struct({
  file_hashes: Schema.Array(Schema.String).annotate({
    description: 'List of base64-encoded file hashes',
  }),
  message: Schema.String.annotate({ description: 'Error message' }),
  source: Schema.String.annotate({ description: 'Error source, must be *translation\\_files*' }),
  type: Schema.Literals([
    'passport',
    'driver_license',
    'identity_card',
    'internal_passport',
    'utility_bill',
    'bank_statement',
    'rental_agreement',
    'passport_registration',
    'temporary_registration',
  ]).annotate({
    description:
      "Type of element of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
  }),
})
  .annotate({
    description:
      'Represents an issue with the translated version of a document. The error is considered resolved when a file with the document translation change.',
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#passportelementerrortranslationfiles',
    },
  })
  .annotate({ identifier: 'PassportElementErrorTranslationFiles' })

export type PassportElementErrorTranslationFiles = Schema.Schema.Type<
  typeof PassportElementErrorTranslationFilesSchema
>

export const PassportElementErrorUnspecifiedSchema = Schema.Struct({
  element_hash: Schema.String.annotate({ description: 'Base64-encoded element hash' }),
  message: Schema.String.annotate({ description: 'Error message' }),
  source: Schema.String.annotate({ description: 'Error source, must be *unspecified*' }),
  type: Schema.String.annotate({
    description: "Type of element of the user's Telegram Passport which has the issue",
  }),
})
  .annotate({
    description:
      'Represents an issue in an unspecified place. The error is considered resolved when new data is added.',
    jsonSchemaExternalDocs: {
      url: 'https://core.telegram.org/bots/api/#passportelementerrorunspecified',
    },
  })
  .annotate({ identifier: 'PassportElementErrorUnspecified' })

export type PassportElementErrorUnspecified = Schema.Schema.Type<
  typeof PassportElementErrorUnspecifiedSchema
>

export const PassportElementErrorSchema = Schema.Union([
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
  .annotate({
    description:
      'This object represents an error in the Telegram Passport element which was submitted that should be resolved by the user. It should be one of:',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#passportelementerror' },
  })
  .annotate({ identifier: 'PassportElementError' })

export type PassportElementError = Schema.Schema.Type<typeof PassportElementErrorSchema>

export const PollAnswerSchema = Schema.Struct({
  option_ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description:
      '0-based identifiers of answer options, chosen by the user. May be empty if the user retracted their vote.',
  }),
  poll_id: Schema.String.annotate({ description: 'Unique poll identifier' }),
  user: UserSchema,
})
  .annotate({
    description: 'This object represents an answer of a user in a non-anonymous poll.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#pollanswer' },
  })
  .annotate({ identifier: 'PollAnswer' })

export type PollAnswer = Schema.Schema.Type<typeof PollAnswerSchema>

export const PreCheckoutQuerySchema = Schema.Struct({
  currency: Schema.String.annotate({
    description: 'Three-letter ISO 4217 [currency](/bots/payments#supported-currencies) code',
  }),
  from: UserSchema,
  id: Schema.String.annotate({ description: 'Unique query identifier' }),
  invoice_payload: Schema.String.annotate({ description: 'Bot specified invoice payload' }),
  order_info: Schema.optionalKey(OrderInfoSchema),
  shipping_option_id: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. Identifier of the shipping option chosen by the user',
    }),
  ),
  total_amount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Total price in the *smallest units* of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
  }),
})
  .annotate({
    description: 'This object contains information about an incoming pre-checkout query.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#precheckoutquery' },
  })
  .annotate({ identifier: 'PreCheckoutQuery' })

export type PreCheckoutQuery = Schema.Schema.Type<typeof PreCheckoutQuerySchema>

export const ReplyKeyboardMarkupSchema = Schema.Struct({
  keyboard: Schema.Array(Schema.Array(KeyboardButtonSchema)).annotate({
    description:
      'Array of button rows, each represented by an Array of [KeyboardButton](https://core.telegram.org/bots/api/#keyboardbutton) objects',
  }),
  one_time_keyboard: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      "*Optional*. Requests clients to hide the keyboard as soon as it's been used. The keyboard will still be available, but clients will automatically display the usual letter-keyboard in the chat – the user can press a special button in the input field to see the custom keyboard again. Defaults to *false*.",
  }),
  resize_keyboard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "*Optional*. Requests clients to resize the keyboard vertically for optimal fit (e.g., make the keyboard smaller if there are just two rows of buttons). Defaults to *false*, in which case the custom keyboard is always of the same height as the app's standard keyboard.",
  }),
  selective: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "*Optional*. Use this parameter if you want to show the keyboard to specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.  \n\n*Example:* A user requests to change the bot's language, bot replies to the request with a keyboard to select the new language. Other users in the group don't see the keyboard.",
    }),
  ),
})
  .annotate({
    description:
      'This object represents a [custom keyboard](https://core.telegram.org/bots#keyboards) with reply options (see [Introduction to bots](https://core.telegram.org/bots#keyboards) for details and examples).',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#replykeyboardmarkup' },
  })
  .annotate({ identifier: 'ReplyKeyboardMarkup' })

export type ReplyKeyboardMarkup = Schema.Schema.Type<typeof ReplyKeyboardMarkupSchema>

export const ReplyKeyboardRemoveSchema = Schema.Struct({
  remove_keyboard: Schema.Boolean.annotate({
    description:
      'Requests clients to remove the custom keyboard (user will not be able to summon this keyboard; if you want to hide the keyboard from sight but keep it accessible, use *one\\_time\\_keyboard* in [ReplyKeyboardMarkup](https://core.telegram.org/bots/api/#replykeyboardmarkup))',
  }),
  selective: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "*Optional*. Use this parameter if you want to remove the keyboard for specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.  \n\n*Example:* A user votes in a poll, bot returns confirmation message in reply to the vote and removes the keyboard for that user, while still showing the keyboard with poll options to users who haven't voted yet.",
    }),
  ),
})
  .annotate({
    description:
      'Upon receiving a message with this object, Telegram clients will remove the current custom keyboard and display the default letter-keyboard. By default, custom keyboards are displayed until a new keyboard is sent by a bot. An exception is made for one-time keyboards that are hidden immediately after the user presses a button (see [ReplyKeyboardMarkup](https://core.telegram.org/bots/api/#replykeyboardmarkup)).',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#replykeyboardremove' },
  })
  .annotate({ identifier: 'ReplyKeyboardRemove' })

export type ReplyKeyboardRemove = Schema.Schema.Type<typeof ReplyKeyboardRemoveSchema>

export const ShippingOptionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Shipping option identifier' }),
  prices: Schema.Array(LabeledPriceSchema).annotate({ description: 'List of price portions' }),
  title: Schema.String.annotate({ description: 'Option title' }),
})
  .annotate({
    description: 'This object represents one shipping option.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#shippingoption' },
  })
  .annotate({ identifier: 'ShippingOption' })

export type ShippingOption = Schema.Schema.Type<typeof ShippingOptionSchema>

export const ShippingQuerySchema = Schema.Struct({
  from: UserSchema,
  id: Schema.String.annotate({ description: 'Unique query identifier' }),
  invoice_payload: Schema.String.annotate({ description: 'Bot specified invoice payload' }),
  shipping_address: ShippingAddressSchema,
})
  .annotate({
    description: 'This object contains information about an incoming shipping query.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#shippingquery' },
  })
  .annotate({ identifier: 'ShippingQuery' })

export type ShippingQuery = Schema.Schema.Type<typeof ShippingQuerySchema>

export const StickerSetSchema = Schema.Struct({
  contains_masks: Schema.Boolean.annotate({
    description: '*True*, if the sticker set contains masks',
  }),
  is_animated: Schema.Boolean.annotate({
    description:
      '*True*, if the sticker set contains [animated stickers](https://telegram.org/blog/animated-stickers)',
  }),
  name: Schema.String.annotate({ description: 'Sticker set name' }),
  stickers: Schema.Array(StickerSchema).annotate({ description: 'List of all set stickers' }),
  thumb: Schema.optionalKey(PhotoSizeSchema),
  title: Schema.String.annotate({ description: 'Sticker set title' }),
})
  .annotate({
    description: 'This object represents a sticker set.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#stickerset' },
  })
  .annotate({ identifier: 'StickerSet' })

export type StickerSet = Schema.Schema.Type<typeof StickerSetSchema>

export const UpdateSchema = Schema.Struct({
  callback_query: Schema.optionalKey(CallbackQuerySchema),
  channel_post: Schema.optionalKey(MessageSchema),
  chosen_inline_result: Schema.optionalKey(ChosenInlineResultSchema),
  edited_channel_post: Schema.optionalKey(MessageSchema),
  edited_message: Schema.optionalKey(MessageSchema),
  inline_query: Schema.optionalKey(InlineQuerySchema),
  message: Schema.optionalKey(MessageSchema),
  poll: Schema.optionalKey(PollSchema),
  poll_answer: Schema.optionalKey(PollAnswerSchema),
  pre_checkout_query: Schema.optionalKey(PreCheckoutQuerySchema),
  shipping_query: Schema.optionalKey(ShippingQuerySchema),
  update_id: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "The update's unique identifier. Update identifiers start from a certain positive number and increase sequentially. This ID becomes especially handy if you're using [Webhooks](https://core.telegram.org/bots/api/#setwebhook), since it allows you to ignore repeated updates or to restore the correct update sequence, should they get out of order. If there are no new updates for at least a week, then identifier of the next update will be chosen randomly instead of sequentially.",
  }),
})
  .annotate({
    description:
      'This [object](https://core.telegram.org/bots/api/#available-types) represents an incoming update.  \nAt most **one** of the optional parameters can be present in any given update.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#update' },
  })
  .annotate({ identifier: 'Update' })

export type Update = Schema.Schema.Type<typeof UpdateSchema>

export const UserProfilePhotosSchema = Schema.Struct({
  photos: Schema.Array(Schema.Array(PhotoSizeSchema)).annotate({
    description: 'Requested profile pictures (in up to 4 sizes each)',
  }),
  total_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of profile pictures the target user has',
  }),
})
  .annotate({
    description: "This object represent a user's profile pictures.",
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#userprofilephotos' },
  })
  .annotate({ identifier: 'UserProfilePhotos' })

export type UserProfilePhotos = Schema.Schema.Type<typeof UserProfilePhotosSchema>

export const WebhookInfoSchema = Schema.Struct({
  allowed_updates: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '*Optional*. A list of update types the bot is subscribed to. Defaults to all update types',
    }),
  ),
  has_custom_certificate: Schema.Boolean.annotate({
    description: 'True, if a custom certificate was provided for webhook certificate checks',
  }),
  ip_address: Schema.optionalKey(
    Schema.String.annotate({ description: '*Optional*. Currently used webhook IP address' }),
  ),
  last_error_date: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. Unix time for the most recent error that happened when trying to deliver an update via webhook',
    }),
  ),
  last_error_message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Error message in human-readable format for the most recent error that happened when trying to deliver an update via webhook',
    }),
  ),
  max_connections: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Optional*. Maximum allowed number of simultaneous HTTPS connections to the webhook for update delivery',
    }),
  ),
  pending_update_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of updates awaiting delivery',
  }),
  url: Schema.String.annotate({
    description: 'Webhook URL, may be empty if webhook is not set up',
  }),
})
  .annotate({
    description: 'Contains information about the current status of a webhook.',
    jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#webhookinfo' },
  })
  .annotate({ identifier: 'WebhookInfo' })

export type WebhookInfo = Schema.Schema.Type<typeof WebhookInfoSchema>
