import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const PhotoSizeSchema = type({
  file_id: type('string').describe(
    'Identifier for this file, which can be used to download or reuse the file',
  ),
  'file_size?': type('number.integer').describe('*Optional*. File size'),
  file_unique_id: type('string').describe(
    "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  ),
  height: type('number.integer').describe('Photo height'),
  width: type('number.integer').describe('Photo width'),
})
  .describe(
    'This object represents one size of a photo or a [file](https://core.telegram.org/bots/api/#document) / [sticker](https://core.telegram.org/bots/api/#sticker) thumbnail.',
  )
  .configure({ ref: 'PhotoSize' })

export type PhotoSize = typeof PhotoSizeSchema.infer

export const AnimationSchema = type({
  duration: type('number.integer').describe(
    'Duration of the video in seconds as defined by sender',
  ),
  file_id: type('string').describe(
    'Identifier for this file, which can be used to download or reuse the file',
  ),
  'file_name?': type('string').describe(
    '*Optional*. Original animation filename as defined by sender',
  ),
  'file_size?': type('number.integer').describe('*Optional*. File size'),
  file_unique_id: type('string').describe(
    "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  ),
  height: type('number.integer').describe('Video height as defined by sender'),
  'mime_type?': type('string').describe('*Optional*. MIME type of the file as defined by sender'),
  'thumb?': PhotoSizeSchema,
  width: type('number.integer').describe('Video width as defined by sender'),
})
  .describe(
    'This object represents an animation file (GIF or H.264/MPEG-4 AVC video without sound).',
  )
  .configure({ ref: 'Animation' })

export type Animation = typeof AnimationSchema.infer

export const AudioSchema = type({
  duration: type('number.integer').describe(
    'Duration of the audio in seconds as defined by sender',
  ),
  file_id: type('string').describe(
    'Identifier for this file, which can be used to download or reuse the file',
  ),
  'file_name?': type('string').describe('*Optional*. Original filename as defined by sender'),
  'file_size?': type('number.integer').describe('*Optional*. File size'),
  file_unique_id: type('string').describe(
    "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  ),
  'mime_type?': type('string').describe('*Optional*. MIME type of the file as defined by sender'),
  'performer?': type('string').describe(
    '*Optional*. Performer of the audio as defined by sender or by audio tags',
  ),
  'thumb?': PhotoSizeSchema,
  'title?': type('string').describe(
    '*Optional*. Title of the audio as defined by sender or by audio tags',
  ),
})
  .describe('This object represents an audio file to be treated as music by the Telegram clients.')
  .configure({ ref: 'Audio' })

export type Audio = typeof AudioSchema.infer

export const BotCommandSchema = type({
  command: type('string').describe(
    'Text of the command, 1-32 characters. Can contain only lowercase English letters, digits and underscores.',
  ),
  description: type('string').describe('Description of the command, 3-256 characters.'),
})
  .describe('This object represents a bot command.')
  .configure({ ref: 'BotCommand' })

export type BotCommand = typeof BotCommandSchema.infer

export const CallbackGameSchema = type('unknown')
  .describe(
    'A placeholder, currently holds no information. Use [BotFather](https://t.me/botfather) to set up your game.',
  )
  .configure({ ref: 'CallbackGame' })

export type CallbackGame = typeof CallbackGameSchema.infer

export const UserSchema = type({
  'can_join_groups?': type('boolean').describe(
    '*Optional*. True, if the bot can be invited to groups. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
  ),
  'can_read_all_group_messages?': type('boolean').describe(
    '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
  ),
  first_name: type('string').describe("User's or bot's first name"),
  id: type('number.integer').describe('Unique identifier for this user or bot'),
  is_bot: type('boolean').describe('True, if this user is a bot'),
  'language_code?': type('string').describe(
    "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
  ),
  'last_name?': type('string').describe("*Optional*. User's or bot's last name"),
  'supports_inline_queries?': type('boolean').describe(
    '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
  ),
  'username?': type('string').describe("*Optional*. User's or bot's username"),
})
  .describe('This object represents a Telegram user or bot.')
  .configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const MessageEntitySchema = type({
  'language?': type('string').describe(
    '*Optional*. For “pre” only, the programming language of the entity text',
  ),
  length: type('number.integer').describe('Length of the entity in UTF-16 code units'),
  offset: type('number.integer').describe('Offset in UTF-16 code units to the start of the entity'),
  type: type(
    "'mention' | 'hashtag' | 'cashtag' | 'bot_command' | 'url' | 'email' | 'phone_number' | 'bold' | 'italic' | 'underline' | 'strikethrough' | 'code' | 'pre' | 'text_link' | 'text_mention'",
  ).describe(
    'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
  ),
  'url?': type('string').describe(
    '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
  ),
  'user?': UserSchema,
})
  .describe(
    'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
  )
  .configure({ ref: 'MessageEntity' })

export type MessageEntity = typeof MessageEntitySchema.infer

export const LocationSchema = type({
  'heading?': type('number.integer').describe(
    '*Optional*. The direction in which user is moving, in degrees; 1-360. For active live locations only.',
  ),
  'horizontal_accuracy?': type('number').describe(
    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
  ),
  latitude: type('number').describe('Latitude as defined by sender'),
  'live_period?': type('number.integer').describe(
    '*Optional*. Time relative to the message sending date, during which the location can be updated, in seconds. For active live locations only.',
  ),
  longitude: type('number').describe('Longitude as defined by sender'),
  'proximity_alert_radius?': type('number.integer').describe(
    '*Optional*. Maximum distance for proximity alerts about approaching another chat member, in meters. For sent live locations only.',
  ),
})
  .describe('This object represents a point on the map.')
  .configure({ ref: 'Location' })

export type Location = typeof LocationSchema.infer

export const ChatLocationSchema = type({
  address: type('string').describe(
    'Location address; 1-64 characters, as defined by the chat owner',
  ),
  location: LocationSchema,
})
  .describe('Represents a location to which a chat is connected.')
  .configure({ ref: 'ChatLocation' })

export type ChatLocation = typeof ChatLocationSchema.infer

export const ChatPermissionsSchema = type({
  'can_add_web_page_previews?': type('boolean').describe(
    '*Optional*. True, if the user is allowed to add web page previews to their messages, implies can\\_send\\_media\\_messages',
  ),
  'can_change_info?': type('boolean').describe(
    '*Optional*. True, if the user is allowed to change the chat title, photo and other settings. Ignored in public supergroups',
  ),
  'can_invite_users?': type('boolean').describe(
    '*Optional*. True, if the user is allowed to invite new users to the chat',
  ),
  'can_pin_messages?': type('boolean').describe(
    '*Optional*. True, if the user is allowed to pin messages. Ignored in public supergroups',
  ),
  'can_send_media_messages?': type('boolean').describe(
    '*Optional*. True, if the user is allowed to send audios, documents, photos, videos, video notes and voice notes, implies can\\_send\\_messages',
  ),
  'can_send_messages?': type('boolean').describe(
    '*Optional*. True, if the user is allowed to send text messages, contacts, locations and venues',
  ),
  'can_send_other_messages?': type('boolean').describe(
    '*Optional*. True, if the user is allowed to send animations, games, stickers and use inline bots, implies can\\_send\\_media\\_messages',
  ),
  'can_send_polls?': type('boolean').describe(
    '*Optional*. True, if the user is allowed to send polls, implies can\\_send\\_messages',
  ),
})
  .describe('Describes actions that a non-administrator user is allowed to take in a chat.')
  .configure({ ref: 'ChatPermissions' })

export type ChatPermissions = typeof ChatPermissionsSchema.infer

export const ChatPhotoSchema = type({
  big_file_id: type('string').describe(
    'File identifier of big (640x640) chat photo. This file\\_id can be used only for photo download and only for as long as the photo is not changed.',
  ),
  big_file_unique_id: type('string').describe(
    "Unique file identifier of big (640x640) chat photo, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  ),
  small_file_id: type('string').describe(
    'File identifier of small (160x160) chat photo. This file\\_id can be used only for photo download and only for as long as the photo is not changed.',
  ),
  small_file_unique_id: type('string').describe(
    "Unique file identifier of small (160x160) chat photo, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  ),
})
  .describe('This object represents a chat photo.')
  .configure({ ref: 'ChatPhoto' })

export type ChatPhoto = typeof ChatPhotoSchema.infer

export const ContactSchema = type({
  first_name: type('string').describe("Contact's first name"),
  'last_name?': type('string').describe("*Optional*. Contact's last name"),
  phone_number: type('string').describe("Contact's phone number"),
  'user_id?': type('number.integer').describe("*Optional*. Contact's user identifier in Telegram"),
  'vcard?': type('string').describe(
    '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard)',
  ),
})
  .describe('This object represents a phone contact.')
  .configure({ ref: 'Contact' })

export type Contact = typeof ContactSchema.infer

export const DiceSchema = type({
  emoji: type('string').describe('Emoji on which the dice throw animation is based'),
  value: type('number.integer').describe(
    'Value of the dice, 1-6 for “<img alt="🎲" src="//telegram.org/img/emoji/40/F09F8EB2.png" height="20" width="20" />” and “<img alt="🎯" src="//telegram.org/img/emoji/40/F09F8EAF.png" height="20" width="20" />” base emoji, 1-5 for “<img alt="🏀" src="//telegram.org/img/emoji/40/F09F8F80.png" height="20" width="20" />” and “<img alt="⚽" src="//telegram.org/img/emoji/40/E29ABD.png" height="20" width="20" />” base emoji, 1-64 for “<img alt="🎰" src="//telegram.org/img/emoji/40/F09F8EB0.png" height="20" width="20" />” base emoji',
  ),
})
  .describe('This object represents an animated emoji that displays a random value.')
  .configure({ ref: 'Dice' })

export type Dice = typeof DiceSchema.infer

export const DocumentSchema = type({
  file_id: type('string').describe(
    'Identifier for this file, which can be used to download or reuse the file',
  ),
  'file_name?': type('string').describe('*Optional*. Original filename as defined by sender'),
  'file_size?': type('number.integer').describe('*Optional*. File size'),
  file_unique_id: type('string').describe(
    "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  ),
  'mime_type?': type('string').describe('*Optional*. MIME type of the file as defined by sender'),
  'thumb?': PhotoSizeSchema,
})
  .describe(
    'This object represents a general file (as opposed to [photos](https://core.telegram.org/bots/api/#photosize), [voice messages](https://core.telegram.org/bots/api/#voice) and [audio files](https://core.telegram.org/bots/api/#audio)).',
  )
  .configure({ ref: 'Document' })

export type Document = typeof DocumentSchema.infer

export const GameSchema = type({
  'animation?': AnimationSchema,
  description: type('string').describe('Description of the game'),
  photo: type(PhotoSizeSchema)
    .array()
    .describe('Photo that will be displayed in the game message in chats.'),
  'text?': type('string').describe(
    '*Optional*. Brief description of the game or high scores included in the game message. Can be automatically edited to include current high scores for the game when the bot calls [setGameScore](https://core.telegram.org/bots/api/#setgamescore), or manually edited using [editMessageText](https://core.telegram.org/bots/api/#editmessagetext). 0-4096 characters.',
  ),
  'text_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. Special entities that appear in *text*, such as usernames, URLs, bot commands, etc.',
    ),
  title: type('string').describe('Title of the game'),
})
  .describe(
    'This object represents a game. Use BotFather to create and edit games, their short names will act as unique identifiers.',
  )
  .configure({ ref: 'Game' })

export type Game = typeof GameSchema.infer

export const InvoiceSchema = type({
  currency: type('string').describe(
    'Three-letter ISO 4217 [currency](/bots/payments#supported-currencies) code',
  ),
  description: type('string').describe('Product description'),
  start_parameter: type('string').describe(
    'Unique bot deep-linking parameter that can be used to generate this invoice',
  ),
  title: type('string').describe('Product name'),
  total_amount: type('number.integer').describe(
    'Total price in the *smallest units* of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
  ),
})
  .describe('This object contains basic information about an invoice.')
  .configure({ ref: 'Invoice' })

export type Invoice = typeof InvoiceSchema.infer

export const EncryptedCredentialsSchema = type({
  data: type('string').describe(
    "Base64-encoded encrypted JSON-serialized data with unique user's payload, data hashes and secrets required for [EncryptedPassportElement](https://core.telegram.org/bots/api/#encryptedpassportelement) decryption and authentication",
  ),
  hash: type('string').describe('Base64-encoded data hash for data authentication'),
  secret: type('string').describe(
    "Base64-encoded secret, encrypted with the bot's public RSA key, required for data decryption",
  ),
})
  .describe(
    'Contains data required for decrypting and authenticating [EncryptedPassportElement](https://core.telegram.org/bots/api/#encryptedpassportelement). See the [Telegram Passport Documentation](https://core.telegram.org/passport#receiving-information) for a complete description of the data decryption and authentication processes.',
  )
  .configure({ ref: 'EncryptedCredentials' })

export type EncryptedCredentials = typeof EncryptedCredentialsSchema.infer

export const PassportFileSchema = type({
  file_date: type('number.integer').describe('Unix time when the file was uploaded'),
  file_id: type('string').describe(
    'Identifier for this file, which can be used to download or reuse the file',
  ),
  file_size: type('number.integer').describe('File size'),
  file_unique_id: type('string').describe(
    "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  ),
})
  .describe(
    "This object represents a file uploaded to Telegram Passport. Currently all Telegram Passport files are in JPEG format when decrypted and don't exceed 10MB.",
  )
  .configure({ ref: 'PassportFile' })

export type PassportFile = typeof PassportFileSchema.infer

export const EncryptedPassportElementSchema = type({
  'data?': type('string').describe(
    '*Optional*. Base64-encoded encrypted Telegram Passport element data provided by the user, available for “personal\\_details”, “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport” and “address” types. Can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api/#encryptedcredentials).',
  ),
  'email?': type('string').describe(
    "*Optional*. User's verified email address, available only for “email” type",
  ),
  'files?': type(PassportFileSchema)
    .array()
    .describe(
      '*Optional*. Array of encrypted files with documents provided by the user, available for “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration” and “temporary\\_registration” types. Files can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api/#encryptedcredentials).',
    ),
  'front_side?': PassportFileSchema,
  hash: type('string').describe(
    'Base64-encoded element hash for using in [PassportElementErrorUnspecified](https://core.telegram.org/bots/api/#passportelementerrorunspecified)',
  ),
  'phone_number?': type('string').describe(
    "*Optional*. User's verified phone number, available only for “phone\\_number” type",
  ),
  'reverse_side?': PassportFileSchema,
  'selfie?': PassportFileSchema,
  'translation?': type(PassportFileSchema)
    .array()
    .describe(
      '*Optional*. Array of encrypted files with translated versions of documents provided by the user. Available if requested for “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration” and “temporary\\_registration” types. Files can be decrypted and verified using the accompanying [EncryptedCredentials](https://core.telegram.org/bots/api/#encryptedcredentials).',
    ),
  type: type(
    "'personal_details' | 'passport' | 'driver_license' | 'identity_card' | 'internal_passport' | 'address' | 'utility_bill' | 'bank_statement' | 'rental_agreement' | 'passport_registration' | 'temporary_registration' | 'phone_number' | 'email'",
  ).describe(
    'Element type. One of “personal\\_details”, “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “address”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”, “phone\\_number”, “email”.',
  ),
})
  .describe(
    'Contains information about documents or other Telegram Passport elements shared with the bot by the user.',
  )
  .configure({ ref: 'EncryptedPassportElement' })

export type EncryptedPassportElement = typeof EncryptedPassportElementSchema.infer

export const PassportDataSchema = type({
  credentials: EncryptedCredentialsSchema,
  data: type(EncryptedPassportElementSchema)
    .array()
    .describe(
      'Array with information about documents and other Telegram Passport elements that was shared with the bot',
    ),
})
  .describe('Contains information about Telegram Passport data shared with the bot by the user.')
  .configure({ ref: 'PassportData' })

export type PassportData = typeof PassportDataSchema.infer

export const PollOptionSchema = type({
  text: type('string').describe('Option text, 1-100 characters'),
  voter_count: type('number.integer').describe('Number of users that voted for this option'),
})
  .describe('This object contains information about one answer option in a poll.')
  .configure({ ref: 'PollOption' })

export type PollOption = typeof PollOptionSchema.infer

export const PollSchema = type({
  allows_multiple_answers: type('boolean').describe('True, if the poll allows multiple answers'),
  'close_date?': type('number.integer').describe(
    '*Optional*. Point in time (Unix timestamp) when the poll will be automatically closed',
  ),
  'correct_option_id?': type('number.integer').describe(
    '*Optional*. 0-based identifier of the correct answer option. Available only for polls in the quiz mode, which are closed, or was sent (not forwarded) by the bot or to the private chat with the bot.',
  ),
  'explanation?': type('string').describe(
    '*Optional*. Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters',
  ),
  'explanation_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. Special entities like usernames, URLs, bot commands, etc. that appear in the *explanation*',
    ),
  id: type('string').describe('Unique poll identifier'),
  is_anonymous: type('boolean').describe('True, if the poll is anonymous'),
  is_closed: type('boolean').describe('True, if the poll is closed'),
  'open_period?': type('number.integer').describe(
    '*Optional*. Amount of time in seconds the poll will be active after creation',
  ),
  options: type(PollOptionSchema).array().describe('List of poll options'),
  question: type('string').describe('Poll question, 1-255 characters'),
  total_voter_count: type('number.integer').describe(
    'Total number of users that voted in the poll',
  ),
  type: type('string').describe('Poll type, currently can be “regular” or “quiz”'),
})
  .describe('This object contains information about a poll.')
  .configure({ ref: 'Poll' })

export type Poll = typeof PollSchema.infer

export const ProximityAlertTriggeredSchema = type({
  distance: type('number.integer').describe('The distance between the users'),
  traveler: UserSchema,
  watcher: UserSchema,
})
  .describe(
    'This object represents the content of a service message, sent whenever a user in the chat triggers a proximity alert set by another user.',
  )
  .configure({ ref: 'ProximityAlertTriggered' })

export type ProximityAlertTriggered = typeof ProximityAlertTriggeredSchema.infer

export const LoginUrlSchema = type({
  'bot_username?': type('string').describe(
    "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
  ),
  'forward_text?': type('string').describe(
    '*Optional*. New text of the button in forwarded messages.',
  ),
  'request_write_access?': type('boolean').describe(
    '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
  ),
  url: type('string').describe(
    'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
  ),
})
  .describe(
    'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
  )
  .configure({ ref: 'LoginUrl' })

export type LoginUrl = typeof LoginUrlSchema.infer

export const InlineKeyboardButtonSchema = type({
  'callback_data?': type('string').describe(
    '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
  ),
  'callback_game?': CallbackGameSchema,
  'login_url?': LoginUrlSchema,
  'pay?': type('boolean').describe(
    '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
  ),
  'switch_inline_query?': type('string').describe(
    "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
  ),
  'switch_inline_query_current_chat?': type('string').describe(
    "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
  ),
  text: type('string').describe('Label text on the button'),
  'url?': type('string').describe(
    '*Optional*. HTTP or tg:// url to be opened when button is pressed',
  ),
})
  .describe(
    'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
  )
  .configure({ ref: 'InlineKeyboardButton' })

export type InlineKeyboardButton = typeof InlineKeyboardButtonSchema.infer

export const InlineKeyboardMarkupSchema = type({
  inline_keyboard: type(type(InlineKeyboardButtonSchema).array())
    .array()
    .describe(
      'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
    ),
})
  .describe(
    'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
  )
  .configure({ ref: 'InlineKeyboardMarkup' })

export type InlineKeyboardMarkup = typeof InlineKeyboardMarkupSchema.infer

export const MaskPositionSchema = type({
  point: type("'forehead' | 'eyes' | 'mouth' | 'chin'").describe(
    'The part of the face relative to which the mask should be placed. One of “forehead”, “eyes”, “mouth”, or “chin”.',
  ),
  scale: type('number').describe('Mask scaling coefficient. For example, 2.0 means double size.'),
  x_shift: type('number').describe(
    'Shift by X-axis measured in widths of the mask scaled to the face size, from left to right. For example, choosing -1.0 will place mask just to the left of the default mask position.',
  ),
  y_shift: type('number').describe(
    'Shift by Y-axis measured in heights of the mask scaled to the face size, from top to bottom. For example, 1.0 will place the mask just below the default mask position.',
  ),
})
  .describe('This object describes the position on faces where a mask should be placed by default.')
  .configure({ ref: 'MaskPosition' })

export type MaskPosition = typeof MaskPositionSchema.infer

export const StickerSchema = type({
  'emoji?': type('string').describe('*Optional*. Emoji associated with the sticker'),
  file_id: type('string').describe(
    'Identifier for this file, which can be used to download or reuse the file',
  ),
  'file_size?': type('number.integer').describe('*Optional*. File size'),
  file_unique_id: type('string').describe(
    "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  ),
  height: type('number.integer').describe('Sticker height'),
  is_animated: type('boolean').describe(
    '*True*, if the sticker is [animated](https://telegram.org/blog/animated-stickers)',
  ),
  'mask_position?': MaskPositionSchema,
  'set_name?': type('string').describe(
    '*Optional*. Name of the sticker set to which the sticker belongs',
  ),
  'thumb?': PhotoSizeSchema,
  width: type('number.integer').describe('Sticker width'),
})
  .describe('This object represents a sticker.')
  .configure({ ref: 'Sticker' })

export type Sticker = typeof StickerSchema.infer

export const ShippingAddressSchema = type({
  city: type('string').describe('City'),
  country_code: type('string').describe('ISO 3166-1 alpha-2 country code'),
  post_code: type('string').describe('Address post code'),
  state: type('string').describe('State, if applicable'),
  street_line1: type('string').describe('First line for the address'),
  street_line2: type('string').describe('Second line for the address'),
})
  .describe('This object represents a shipping address.')
  .configure({ ref: 'ShippingAddress' })

export type ShippingAddress = typeof ShippingAddressSchema.infer

export const OrderInfoSchema = type({
  'email?': type('string').describe('*Optional*. User email'),
  'name?': type('string').describe('*Optional*. User name'),
  'phone_number?': type('string').describe("*Optional*. User's phone number"),
  'shipping_address?': ShippingAddressSchema,
})
  .describe('This object represents information about an order.')
  .configure({ ref: 'OrderInfo' })

export type OrderInfo = typeof OrderInfoSchema.infer

export const SuccessfulPaymentSchema = type({
  currency: type('string').describe(
    'Three-letter ISO 4217 [currency](/bots/payments#supported-currencies) code',
  ),
  invoice_payload: type('string').describe('Bot specified invoice payload'),
  'order_info?': OrderInfoSchema,
  provider_payment_charge_id: type('string').describe('Provider payment identifier'),
  'shipping_option_id?': type('string').describe(
    '*Optional*. Identifier of the shipping option chosen by the user',
  ),
  telegram_payment_charge_id: type('string').describe('Telegram payment identifier'),
  total_amount: type('number.integer').describe(
    'Total price in the *smallest units* of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
  ),
})
  .describe('This object contains basic information about a successful payment.')
  .configure({ ref: 'SuccessfulPayment' })

export type SuccessfulPayment = typeof SuccessfulPaymentSchema.infer

export const VenueSchema = type({
  address: type('string').describe('Address of the venue'),
  'foursquare_id?': type('string').describe('*Optional*. Foursquare identifier of the venue'),
  'foursquare_type?': type('string').describe(
    '*Optional*. Foursquare type of the venue. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
  ),
  'google_place_id?': type('string').describe('*Optional*. Google Places identifier of the venue'),
  'google_place_type?': type('string').describe(
    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
  ),
  location: LocationSchema,
  title: type('string').describe('Name of the venue'),
})
  .describe('This object represents a venue.')
  .configure({ ref: 'Venue' })

export type Venue = typeof VenueSchema.infer

export const VideoSchema = type({
  duration: type('number.integer').describe(
    'Duration of the video in seconds as defined by sender',
  ),
  file_id: type('string').describe(
    'Identifier for this file, which can be used to download or reuse the file',
  ),
  'file_name?': type('string').describe('*Optional*. Original filename as defined by sender'),
  'file_size?': type('number.integer').describe('*Optional*. File size'),
  file_unique_id: type('string').describe(
    "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  ),
  height: type('number.integer').describe('Video height as defined by sender'),
  'mime_type?': type('string').describe('*Optional*. Mime type of a file as defined by sender'),
  'thumb?': PhotoSizeSchema,
  width: type('number.integer').describe('Video width as defined by sender'),
})
  .describe('This object represents a video file.')
  .configure({ ref: 'Video' })

export type Video = typeof VideoSchema.infer

export const VideoNoteSchema = type({
  duration: type('number.integer').describe(
    'Duration of the video in seconds as defined by sender',
  ),
  file_id: type('string').describe(
    'Identifier for this file, which can be used to download or reuse the file',
  ),
  'file_size?': type('number.integer').describe('*Optional*. File size'),
  file_unique_id: type('string').describe(
    "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  ),
  length: type('number.integer').describe(
    'Video width and height (diameter of the video message) as defined by sender',
  ),
  'thumb?': PhotoSizeSchema,
})
  .describe(
    'This object represents a [video message](https://telegram.org/blog/video-messages-and-telescope) (available in Telegram apps as of [v.4.0](https://telegram.org/blog/video-messages-and-telescope)).',
  )
  .configure({ ref: 'VideoNote' })

export type VideoNote = typeof VideoNoteSchema.infer

export const VoiceSchema = type({
  duration: type('number.integer').describe(
    'Duration of the audio in seconds as defined by sender',
  ),
  file_id: type('string').describe(
    'Identifier for this file, which can be used to download or reuse the file',
  ),
  'file_size?': type('number.integer').describe('*Optional*. File size'),
  file_unique_id: type('string').describe(
    "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  ),
  'mime_type?': type('string').describe('*Optional*. MIME type of the file as defined by sender'),
})
  .describe('This object represents a voice note.')
  .configure({ ref: 'Voice' })

export type Voice = typeof VoiceSchema.infer

export const MessageSchema = scope({
  AnimationSchema: AnimationSchema,
  AudioSchema: AudioSchema,
  MessageEntitySchema: MessageEntitySchema,
  ContactSchema: ContactSchema,
  DiceSchema: DiceSchema,
  DocumentSchema: DocumentSchema,
  UserSchema: UserSchema,
  GameSchema: GameSchema,
  InvoiceSchema: InvoiceSchema,
  LocationSchema: LocationSchema,
  PhotoSizeSchema: PhotoSizeSchema,
  PassportDataSchema: PassportDataSchema,
  PollSchema: PollSchema,
  ProximityAlertTriggeredSchema: ProximityAlertTriggeredSchema,
  InlineKeyboardMarkupSchema: InlineKeyboardMarkupSchema,
  StickerSchema: StickerSchema,
  SuccessfulPaymentSchema: SuccessfulPaymentSchema,
  VenueSchema: VenueSchema,
  VideoSchema: VideoSchema,
  VideoNoteSchema: VideoNoteSchema,
  VoiceSchema: VoiceSchema,
  ChatLocationSchema: ChatLocationSchema,
  ChatPermissionsSchema: ChatPermissionsSchema,
  ChatPhotoSchema: ChatPhotoSchema,
  MessageSchema: [
    {
      'animation?': 'AnimationSchema',
      'audio?': 'AudioSchema',
      'author_signature?': [
        'string',
        '@',
        '*Optional*. Signature of the post author for messages in channels, or the custom title of an anonymous group administrator',
      ],
      'caption?': [
        'string',
        '@',
        '*Optional*. Caption for the animation, audio, document, photo, video or voice, 0-1024 characters',
      ],
      'caption_entities?': [
        'MessageEntitySchema[]',
        '@',
        '*Optional*. For messages with a caption, special entities like usernames, URLs, bot commands, etc. that appear in the caption',
      ],
      'channel_chat_created?': [
        'boolean',
        '@',
        "*Optional*. Service message: the channel has been created. This field can't be received in a message coming through updates, because bot can't be a member of a channel when it is created. It can only be found in reply\\_to\\_message if someone replies to a very first message in a channel.",
      ],
      chat: 'ChatSchema',
      'connected_website?': [
        'string',
        '@',
        '*Optional*. The domain name of the website on which the user has logged in. [More about Telegram Login »](/widgets/login)',
      ],
      'contact?': 'ContactSchema',
      date: ['number.integer', '@', 'Date the message was sent in Unix time'],
      'delete_chat_photo?': [
        'boolean',
        '@',
        '*Optional*. Service message: the chat photo was deleted',
      ],
      'dice?': 'DiceSchema',
      'document?': 'DocumentSchema',
      'edit_date?': [
        'number.integer',
        '@',
        '*Optional*. Date the message was last edited in Unix time',
      ],
      'entities?': [
        'MessageEntitySchema[]',
        '@',
        '*Optional*. For text messages, special entities like usernames, URLs, bot commands, etc. that appear in the text',
      ],
      'forward_date?': [
        'number.integer',
        '@',
        '*Optional*. For forwarded messages, date the original message was sent in Unix time',
      ],
      'forward_from?': 'UserSchema',
      'forward_from_chat?': 'ChatSchema',
      'forward_from_message_id?': [
        'number.integer',
        '@',
        '*Optional*. For messages forwarded from channels, identifier of the original message in the channel',
      ],
      'forward_sender_name?': [
        'string',
        '@',
        "*Optional*. Sender's name for messages forwarded from users who disallow adding a link to their account in forwarded messages",
      ],
      'forward_signature?': [
        'string',
        '@',
        '*Optional*. For messages forwarded from channels, signature of the post author if present',
      ],
      'from?': 'UserSchema',
      'game?': 'GameSchema',
      'group_chat_created?': [
        'boolean',
        '@',
        '*Optional*. Service message: the group has been created',
      ],
      'invoice?': 'InvoiceSchema',
      'left_chat_member?': 'UserSchema',
      'location?': 'LocationSchema',
      'media_group_id?': [
        'string',
        '@',
        '*Optional*. The unique identifier of a media message group this message belongs to',
      ],
      message_id: ['number.integer', '@', 'Unique message identifier inside this chat'],
      'migrate_from_chat_id?': [
        'number.integer',
        '@',
        '*Optional*. The supergroup has been migrated from a group with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
      ],
      'migrate_to_chat_id?': [
        'number.integer',
        '@',
        '*Optional*. The group has been migrated to a supergroup with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
      ],
      'new_chat_members?': [
        'UserSchema[]',
        '@',
        '*Optional*. New members that were added to the group or supergroup and information about them (the bot itself may be one of these members)',
      ],
      'new_chat_photo?': [
        'PhotoSizeSchema[]',
        '@',
        '*Optional*. A chat photo was change to this value',
      ],
      'new_chat_title?': ['string', '@', '*Optional*. A chat title was changed to this value'],
      'passport_data?': 'PassportDataSchema',
      'photo?': [
        'PhotoSizeSchema[]',
        '@',
        '*Optional*. Message is a photo, available sizes of the photo',
      ],
      'pinned_message?': 'MessageSchema',
      'poll?': 'PollSchema',
      'proximity_alert_triggered?': 'ProximityAlertTriggeredSchema',
      'reply_markup?': 'InlineKeyboardMarkupSchema',
      'reply_to_message?': 'MessageSchema',
      'sender_chat?': 'ChatSchema',
      'sticker?': 'StickerSchema',
      'successful_payment?': 'SuccessfulPaymentSchema',
      'supergroup_chat_created?': [
        'boolean',
        '@',
        "*Optional*. Service message: the supergroup has been created. This field can't be received in a message coming through updates, because bot can't be a member of a supergroup when it is created. It can only be found in reply\\_to\\_message if someone replies to a very first message in a directly created supergroup.",
      ],
      'text?': [
        'string',
        '@',
        '*Optional*. For text messages, the actual UTF-8 text of the message, 0-4096 characters',
      ],
      'venue?': 'VenueSchema',
      'via_bot?': 'UserSchema',
      'video?': 'VideoSchema',
      'video_note?': 'VideoNoteSchema',
      'voice?': 'VoiceSchema',
    },
    '@',
    'This object represents a message.',
  ],
  ChatSchema: [
    {
      'bio?': [
        'string',
        '@',
        '*Optional*. Bio of the other party in a private chat. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      ],
      'can_set_sticker_set?': [
        'boolean',
        '@',
        '*Optional*. True, if the bot can change the group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      ],
      'description?': [
        'string',
        '@',
        '*Optional*. Description, for groups, supergroups and channel chats. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      ],
      'first_name?': ['string', '@', '*Optional*. First name of the other party in a private chat'],
      id: [
        'number.integer',
        '@',
        'Unique identifier for this chat. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
      ],
      'invite_link?': [
        'string',
        '@',
        '*Optional*. Chat invite link, for groups, supergroups and channel chats. Each administrator in a chat generates their own invite links, so the bot must first generate the link using [exportChatInviteLink](https://core.telegram.org/bots/api/#exportchatinvitelink). Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      ],
      'last_name?': ['string', '@', '*Optional*. Last name of the other party in a private chat'],
      'linked_chat_id?': [
        'number.integer',
        '@',
        '*Optional*. Unique identifier for the linked chat, i.e. the discussion group identifier for a channel and vice versa; for supergroups and channel chats. This identifier may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      ],
      'location?': 'ChatLocationSchema',
      'permissions?': 'ChatPermissionsSchema',
      'photo?': 'ChatPhotoSchema',
      'pinned_message?': 'MessageSchema',
      'slow_mode_delay?': [
        'number.integer',
        '@',
        '*Optional*. For supergroups, the minimum allowed delay between consecutive messages sent by each unpriviledged user. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      ],
      'sticker_set_name?': [
        'string',
        '@',
        '*Optional*. For supergroups, name of group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      ],
      'title?': ['string', '@', '*Optional*. Title, for supergroups, channels and group chats'],
      type: [
        "'private' | 'group' | 'supergroup' | 'channel'",
        '@',
        'Type of chat, can be either “private”, “group”, “supergroup” or “channel”',
      ],
      'username?': [
        'string',
        '@',
        '*Optional*. Username, for private chats, supergroups and channels if available',
      ],
    },
    '@',
    'This object represents a chat.',
  ],
})
  .export()
  .MessageSchema.configure({ ref: 'Message' })

export type Message = typeof MessageSchema.infer

export const ChatSchema = scope({
  AnimationSchema: AnimationSchema,
  AudioSchema: AudioSchema,
  MessageEntitySchema: MessageEntitySchema,
  ContactSchema: ContactSchema,
  DiceSchema: DiceSchema,
  DocumentSchema: DocumentSchema,
  UserSchema: UserSchema,
  GameSchema: GameSchema,
  InvoiceSchema: InvoiceSchema,
  LocationSchema: LocationSchema,
  PhotoSizeSchema: PhotoSizeSchema,
  PassportDataSchema: PassportDataSchema,
  PollSchema: PollSchema,
  ProximityAlertTriggeredSchema: ProximityAlertTriggeredSchema,
  InlineKeyboardMarkupSchema: InlineKeyboardMarkupSchema,
  StickerSchema: StickerSchema,
  SuccessfulPaymentSchema: SuccessfulPaymentSchema,
  VenueSchema: VenueSchema,
  VideoSchema: VideoSchema,
  VideoNoteSchema: VideoNoteSchema,
  VoiceSchema: VoiceSchema,
  ChatLocationSchema: ChatLocationSchema,
  ChatPermissionsSchema: ChatPermissionsSchema,
  ChatPhotoSchema: ChatPhotoSchema,
  MessageSchema: [
    {
      'animation?': 'AnimationSchema',
      'audio?': 'AudioSchema',
      'author_signature?': [
        'string',
        '@',
        '*Optional*. Signature of the post author for messages in channels, or the custom title of an anonymous group administrator',
      ],
      'caption?': [
        'string',
        '@',
        '*Optional*. Caption for the animation, audio, document, photo, video or voice, 0-1024 characters',
      ],
      'caption_entities?': [
        'MessageEntitySchema[]',
        '@',
        '*Optional*. For messages with a caption, special entities like usernames, URLs, bot commands, etc. that appear in the caption',
      ],
      'channel_chat_created?': [
        'boolean',
        '@',
        "*Optional*. Service message: the channel has been created. This field can't be received in a message coming through updates, because bot can't be a member of a channel when it is created. It can only be found in reply\\_to\\_message if someone replies to a very first message in a channel.",
      ],
      chat: 'ChatSchema',
      'connected_website?': [
        'string',
        '@',
        '*Optional*. The domain name of the website on which the user has logged in. [More about Telegram Login »](/widgets/login)',
      ],
      'contact?': 'ContactSchema',
      date: ['number.integer', '@', 'Date the message was sent in Unix time'],
      'delete_chat_photo?': [
        'boolean',
        '@',
        '*Optional*. Service message: the chat photo was deleted',
      ],
      'dice?': 'DiceSchema',
      'document?': 'DocumentSchema',
      'edit_date?': [
        'number.integer',
        '@',
        '*Optional*. Date the message was last edited in Unix time',
      ],
      'entities?': [
        'MessageEntitySchema[]',
        '@',
        '*Optional*. For text messages, special entities like usernames, URLs, bot commands, etc. that appear in the text',
      ],
      'forward_date?': [
        'number.integer',
        '@',
        '*Optional*. For forwarded messages, date the original message was sent in Unix time',
      ],
      'forward_from?': 'UserSchema',
      'forward_from_chat?': 'ChatSchema',
      'forward_from_message_id?': [
        'number.integer',
        '@',
        '*Optional*. For messages forwarded from channels, identifier of the original message in the channel',
      ],
      'forward_sender_name?': [
        'string',
        '@',
        "*Optional*. Sender's name for messages forwarded from users who disallow adding a link to their account in forwarded messages",
      ],
      'forward_signature?': [
        'string',
        '@',
        '*Optional*. For messages forwarded from channels, signature of the post author if present',
      ],
      'from?': 'UserSchema',
      'game?': 'GameSchema',
      'group_chat_created?': [
        'boolean',
        '@',
        '*Optional*. Service message: the group has been created',
      ],
      'invoice?': 'InvoiceSchema',
      'left_chat_member?': 'UserSchema',
      'location?': 'LocationSchema',
      'media_group_id?': [
        'string',
        '@',
        '*Optional*. The unique identifier of a media message group this message belongs to',
      ],
      message_id: ['number.integer', '@', 'Unique message identifier inside this chat'],
      'migrate_from_chat_id?': [
        'number.integer',
        '@',
        '*Optional*. The supergroup has been migrated from a group with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
      ],
      'migrate_to_chat_id?': [
        'number.integer',
        '@',
        '*Optional*. The group has been migrated to a supergroup with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
      ],
      'new_chat_members?': [
        'UserSchema[]',
        '@',
        '*Optional*. New members that were added to the group or supergroup and information about them (the bot itself may be one of these members)',
      ],
      'new_chat_photo?': [
        'PhotoSizeSchema[]',
        '@',
        '*Optional*. A chat photo was change to this value',
      ],
      'new_chat_title?': ['string', '@', '*Optional*. A chat title was changed to this value'],
      'passport_data?': 'PassportDataSchema',
      'photo?': [
        'PhotoSizeSchema[]',
        '@',
        '*Optional*. Message is a photo, available sizes of the photo',
      ],
      'pinned_message?': 'MessageSchema',
      'poll?': 'PollSchema',
      'proximity_alert_triggered?': 'ProximityAlertTriggeredSchema',
      'reply_markup?': 'InlineKeyboardMarkupSchema',
      'reply_to_message?': 'MessageSchema',
      'sender_chat?': 'ChatSchema',
      'sticker?': 'StickerSchema',
      'successful_payment?': 'SuccessfulPaymentSchema',
      'supergroup_chat_created?': [
        'boolean',
        '@',
        "*Optional*. Service message: the supergroup has been created. This field can't be received in a message coming through updates, because bot can't be a member of a supergroup when it is created. It can only be found in reply\\_to\\_message if someone replies to a very first message in a directly created supergroup.",
      ],
      'text?': [
        'string',
        '@',
        '*Optional*. For text messages, the actual UTF-8 text of the message, 0-4096 characters',
      ],
      'venue?': 'VenueSchema',
      'via_bot?': 'UserSchema',
      'video?': 'VideoSchema',
      'video_note?': 'VideoNoteSchema',
      'voice?': 'VoiceSchema',
    },
    '@',
    'This object represents a message.',
  ],
  ChatSchema: [
    {
      'bio?': [
        'string',
        '@',
        '*Optional*. Bio of the other party in a private chat. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      ],
      'can_set_sticker_set?': [
        'boolean',
        '@',
        '*Optional*. True, if the bot can change the group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      ],
      'description?': [
        'string',
        '@',
        '*Optional*. Description, for groups, supergroups and channel chats. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      ],
      'first_name?': ['string', '@', '*Optional*. First name of the other party in a private chat'],
      id: [
        'number.integer',
        '@',
        'Unique identifier for this chat. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
      ],
      'invite_link?': [
        'string',
        '@',
        '*Optional*. Chat invite link, for groups, supergroups and channel chats. Each administrator in a chat generates their own invite links, so the bot must first generate the link using [exportChatInviteLink](https://core.telegram.org/bots/api/#exportchatinvitelink). Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      ],
      'last_name?': ['string', '@', '*Optional*. Last name of the other party in a private chat'],
      'linked_chat_id?': [
        'number.integer',
        '@',
        '*Optional*. Unique identifier for the linked chat, i.e. the discussion group identifier for a channel and vice versa; for supergroups and channel chats. This identifier may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      ],
      'location?': 'ChatLocationSchema',
      'permissions?': 'ChatPermissionsSchema',
      'photo?': 'ChatPhotoSchema',
      'pinned_message?': 'MessageSchema',
      'slow_mode_delay?': [
        'number.integer',
        '@',
        '*Optional*. For supergroups, the minimum allowed delay between consecutive messages sent by each unpriviledged user. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      ],
      'sticker_set_name?': [
        'string',
        '@',
        '*Optional*. For supergroups, name of group sticker set. Returned only in [getChat](https://core.telegram.org/bots/api/#getchat).',
      ],
      'title?': ['string', '@', '*Optional*. Title, for supergroups, channels and group chats'],
      type: [
        "'private' | 'group' | 'supergroup' | 'channel'",
        '@',
        'Type of chat, can be either “private”, “group”, “supergroup” or “channel”',
      ],
      'username?': [
        'string',
        '@',
        '*Optional*. Username, for private chats, supergroups and channels if available',
      ],
    },
    '@',
    'This object represents a chat.',
  ],
})
  .export()
  .ChatSchema.configure({ ref: 'Chat' })

export type Chat = typeof ChatSchema.infer

export const CallbackQuerySchema = type({
  chat_instance: type('string').describe(
    'Global identifier, uniquely corresponding to the chat to which the message with the callback button was sent. Useful for high scores in [games](https://core.telegram.org/bots/api/#games).',
  ),
  'data?': type('string').describe(
    '*Optional*. Data associated with the callback button. Be aware that a bad client can send arbitrary data in this field.',
  ),
  from: UserSchema,
  'game_short_name?': type('string').describe(
    '*Optional*. Short name of a [Game](https://core.telegram.org/bots/api/#games) to be returned, serves as the unique identifier for the game',
  ),
  id: type('string').describe('Unique identifier for this query'),
  'inline_message_id?': type('string').describe(
    '*Optional*. Identifier of the message sent via the bot in inline mode, that originated the query.',
  ),
  'message?': MessageSchema,
})
  .describe(
    'This object represents an incoming callback query from a callback button in an [inline keyboard](/bots#inline-keyboards-and-on-the-fly-updating). If the button that originated the query was attached to a message sent by the bot, the field *message* will be present. If the button was attached to a message sent via the bot (in [inline mode](https://core.telegram.org/bots/api/#inline-mode)), the field *inline\\_message\\_id* will be present. Exactly one of the fields *data* or *game\\_short\\_name* will be present.',
  )
  .configure({ ref: 'CallbackQuery' })

export type CallbackQuery = typeof CallbackQuerySchema.infer

export const ChatMemberSchema = type({
  'can_add_web_page_previews?': type('boolean').describe(
    '*Optional*. Restricted only. True, if the user is allowed to add web page previews to their messages',
  ),
  'can_be_edited?': type('boolean').describe(
    '*Optional*. Administrators only. True, if the bot is allowed to edit administrator privileges of that user',
  ),
  'can_change_info?': type('boolean').describe(
    '*Optional*. Administrators and restricted only. True, if the user is allowed to change the chat title, photo and other settings',
  ),
  'can_delete_messages?': type('boolean').describe(
    '*Optional*. Administrators only. True, if the administrator can delete messages of other users',
  ),
  'can_edit_messages?': type('boolean').describe(
    '*Optional*. Administrators only. True, if the administrator can edit messages of other users and can pin messages; channels only',
  ),
  'can_invite_users?': type('boolean').describe(
    '*Optional*. Administrators and restricted only. True, if the user is allowed to invite new users to the chat',
  ),
  'can_pin_messages?': type('boolean').describe(
    '*Optional*. Administrators and restricted only. True, if the user is allowed to pin messages; groups and supergroups only',
  ),
  'can_post_messages?': type('boolean').describe(
    '*Optional*. Administrators only. True, if the administrator can post in the channel; channels only',
  ),
  'can_promote_members?': type('boolean').describe(
    '*Optional*. Administrators only. True, if the administrator can add new administrators with a subset of their own privileges or demote administrators that he has promoted, directly or indirectly (promoted by administrators that were appointed by the user)',
  ),
  'can_restrict_members?': type('boolean').describe(
    '*Optional*. Administrators only. True, if the administrator can restrict, ban or unban chat members',
  ),
  'can_send_media_messages?': type('boolean').describe(
    '*Optional*. Restricted only. True, if the user is allowed to send audios, documents, photos, videos, video notes and voice notes',
  ),
  'can_send_messages?': type('boolean').describe(
    '*Optional*. Restricted only. True, if the user is allowed to send text messages, contacts, locations and venues',
  ),
  'can_send_other_messages?': type('boolean').describe(
    '*Optional*. Restricted only. True, if the user is allowed to send animations, games, stickers and use inline bots',
  ),
  'can_send_polls?': type('boolean').describe(
    '*Optional*. Restricted only. True, if the user is allowed to send polls',
  ),
  'custom_title?': type('string').describe(
    '*Optional*. Owner and administrators only. Custom title for this user',
  ),
  'is_anonymous?': type('boolean').describe(
    "*Optional*. Owner and administrators only. True, if the user's presence in the chat is hidden",
  ),
  'is_member?': type('boolean').describe(
    '*Optional*. Restricted only. True, if the user is a member of the chat at the moment of the request',
  ),
  status: type(
    "'creator' | 'administrator' | 'member' | 'restricted' | 'left' | 'kicked'",
  ).describe(
    "The member's status in the chat. Can be “creator”, “administrator”, “member”, “restricted”, “left” or “kicked”",
  ),
  'until_date?': type('number.integer').describe(
    '*Optional*. Restricted and kicked only. Date when restrictions will be lifted for this user; unix time',
  ),
  user: UserSchema,
})
  .describe('This object contains information about one member of a chat.')
  .configure({ ref: 'ChatMember' })

export type ChatMember = typeof ChatMemberSchema.infer

export const ChosenInlineResultSchema = type({
  from: UserSchema,
  'inline_message_id?': type('string').describe(
    '*Optional*. Identifier of the sent inline message. Available only if there is an [inline keyboard](https://core.telegram.org/bots/api/#inlinekeyboardmarkup) attached to the message. Will be also received in [callback queries](https://core.telegram.org/bots/api/#callbackquery) and can be used to [edit](https://core.telegram.org/bots/api/#updating-messages) the message.',
  ),
  'location?': LocationSchema,
  query: type('string').describe('The query that was used to obtain the result'),
  result_id: type('string').describe('The unique identifier for the result that was chosen'),
})
  .describe(
    'Represents a [result](https://core.telegram.org/bots/api/#inlinequeryresult) of an inline query that was chosen by the user and sent to their chat partner.',
  )
  .configure({ ref: 'ChosenInlineResult' })

export type ChosenInlineResult = typeof ChosenInlineResultSchema.infer

export const ResponseParametersSchema = type({
  'migrate_to_chat_id?': type('number.integer').describe(
    '*Optional*. The group has been migrated to a supergroup with the specified identifier. This number may be greater than 32 bits and some programming languages may have difficulty/silent defects in interpreting it. But it is smaller than 52 bits, so a signed 64 bit integer or double-precision float type are safe for storing this identifier.',
  ),
  'retry_after?': type('number.integer').describe(
    '*Optional*. In case of exceeding flood control, the number of seconds left to wait before the request can be repeated',
  ),
})
  .describe('Contains information about why a request was unsuccessful.')
  .configure({ ref: 'ResponseParameters' })

export type ResponseParameters = typeof ResponseParametersSchema.infer

export const ErrorSchema = type({
  description: 'string',
  error_code: 'number.integer',
  ok: 'boolean',
  'parameters?': ResponseParametersSchema,
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const FileSchema = type({
  file_id: type('string').describe(
    'Identifier for this file, which can be used to download or reuse the file',
  ),
  'file_path?': type('string').describe(
    '*Optional*. File path. Use `https://api.telegram.org/file/bot<token>/<file_path>` to get the file.',
  ),
  'file_size?': type('number.integer').describe('*Optional*. File size, if known'),
  file_unique_id: type('string').describe(
    "Unique identifier for this file, which is supposed to be the same over time and for different bots. Can't be used to download or reuse the file.",
  ),
})
  .describe(
    'This object represents a file ready to be downloaded. The file can be downloaded via the link `https://api.telegram.org/file/bot<token>/<file_path>`. It is guaranteed that the link will be valid for at least 1 hour. When the link expires, a new one can be requested by calling [getFile](https://core.telegram.org/bots/api/#getfile).\n\nMaximum file size to download is 20 MB',
  )
  .configure({ ref: 'File' })

export type File = typeof FileSchema.infer

export const ForceReplySchema = type({
  force_reply: type('boolean').describe(
    "Shows reply interface to the user, as if they manually selected the bot's message and tapped 'Reply'",
  ),
  'selective?': type('boolean').describe(
    "*Optional*. Use this parameter if you want to force reply from specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.",
  ),
})
  .describe(
    "Upon receiving a message with this object, Telegram clients will display a reply interface to the user (act as if the user has selected the bot's message and tapped 'Reply'). This can be extremely useful if you want to create user-friendly step-by-step interfaces without having to sacrifice [privacy mode](/bots#privacy-mode).",
  )
  .configure({ ref: 'ForceReply' })

export type ForceReply = typeof ForceReplySchema.infer

export const GameHighScoreSchema = type({
  position: type('number.integer').describe('Position in high score table for the game'),
  score: type('number.integer').describe('Score'),
  user: UserSchema,
})
  .describe('This object represents one row of the high scores table for a game.')
  .configure({ ref: 'GameHighScore' })

export type GameHighScore = typeof GameHighScoreSchema.infer

export const InlineQuerySchema = type({
  from: UserSchema,
  id: type('string').describe('Unique identifier for this query'),
  'location?': LocationSchema,
  offset: type('string').describe(
    'Offset of the results to be returned, can be controlled by the bot',
  ),
  query: type('string').describe('Text of the query (up to 256 characters)'),
})
  .describe(
    'This object represents an incoming inline query. When the user sends an empty query, your bot could return some default or trending results.',
  )
  .configure({ ref: 'InlineQuery' })

export type InlineQuery = typeof InlineQuerySchema.infer

export const InputTextMessageContentSchema = type({
  'disable_web_page_preview?': type('boolean').describe(
    '*Optional*. Disables link previews for links in the sent message',
  ),
  'entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
    ),
  message_text: type('string').describe('Text of the message to be sent, 1-4096 characters'),
  'parse_mode?': type('string').describe(
    '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
  ),
})
  .describe(
    'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
  )
  .configure({ ref: 'InputTextMessageContent' })

export type InputTextMessageContent = typeof InputTextMessageContentSchema.infer

export const InputLocationMessageContentSchema = type({
  'heading?': type('number.integer').describe(
    '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
  ),
  'horizontal_accuracy?': type('number').describe(
    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
  ),
  latitude: type('number').describe('Latitude of the location in degrees'),
  'live_period?': type('number.integer').describe(
    '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
  ),
  longitude: type('number').describe('Longitude of the location in degrees'),
  'proximity_alert_radius?': type('number.integer').describe(
    '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
  ),
})
  .describe(
    'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
  )
  .configure({ ref: 'InputLocationMessageContent' })

export type InputLocationMessageContent = typeof InputLocationMessageContentSchema.infer

export const InputVenueMessageContentSchema = type({
  address: type('string').describe('Address of the venue'),
  'foursquare_id?': type('string').describe(
    '*Optional*. Foursquare identifier of the venue, if known',
  ),
  'foursquare_type?': type('string').describe(
    '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
  ),
  'google_place_id?': type('string').describe('*Optional*. Google Places identifier of the venue'),
  'google_place_type?': type('string').describe(
    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
  ),
  latitude: type('number').describe('Latitude of the venue in degrees'),
  longitude: type('number').describe('Longitude of the venue in degrees'),
  title: type('string').describe('Name of the venue'),
})
  .describe(
    'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
  )
  .configure({ ref: 'InputVenueMessageContent' })

export type InputVenueMessageContent = typeof InputVenueMessageContentSchema.infer

export const InputContactMessageContentSchema = type({
  first_name: type('string').describe("Contact's first name"),
  'last_name?': type('string').describe("*Optional*. Contact's last name"),
  phone_number: type('string').describe("Contact's phone number"),
  'vcard?': type('string').describe(
    '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
  ),
})
  .describe(
    'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a contact message to be sent as the result of an inline query.',
  )
  .configure({ ref: 'InputContactMessageContent' })

export type InputContactMessageContent = typeof InputContactMessageContentSchema.infer

export const InputMessageContentSchema = type(
  type(type(InputTextMessageContentSchema).or(InputLocationMessageContentSchema)).or(
    InputVenueMessageContentSchema,
  ),
)
  .or(InputContactMessageContentSchema)
  .describe(
    'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
  )
  .configure({ ref: 'InputMessageContent' })

export type InputMessageContent = typeof InputMessageContentSchema.infer

export const InlineQueryResultCachedAudioSchema = type({
  audio_file_id: type('string').describe('A valid file identifier for the audio file'),
  'caption?': type('string').describe(
    '*Optional*. Caption, 0-1024 characters after entities parsing',
  ),
  'caption_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    ),
  id: type('string').describe('Unique identifier for this result, 1-64 bytes'),
  'input_message_content?': InputMessageContentSchema,
  'parse_mode?': type('string').describe(
    '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
  ),
  'reply_markup?': InlineKeyboardMarkupSchema,
  type: type('string').describe('Type of the result, must be *audio*'),
})
  .describe(
    'Represents a link to an MP3 audio file stored on the Telegram servers. By default, this audio file will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the audio.',
  )
  .configure({ ref: 'InlineQueryResultCachedAudio' })

export type InlineQueryResultCachedAudio = typeof InlineQueryResultCachedAudioSchema.infer

export const InlineQueryResultCachedDocumentSchema = type({
  'caption?': type('string').describe(
    '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
  ),
  'caption_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    ),
  'description?': type('string').describe('*Optional*. Short description of the result'),
  document_file_id: type('string').describe('A valid file identifier for the file'),
  id: type('string').describe('Unique identifier for this result, 1-64 bytes'),
  'input_message_content?': InputMessageContentSchema,
  'parse_mode?': type('string').describe(
    '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
  ),
  'reply_markup?': InlineKeyboardMarkupSchema,
  title: type('string').describe('Title for the result'),
  type: type('string').describe('Type of the result, must be *document*'),
})
  .describe(
    'Represents a link to a file stored on the Telegram servers. By default, this file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the file.',
  )
  .configure({ ref: 'InlineQueryResultCachedDocument' })

export type InlineQueryResultCachedDocument = typeof InlineQueryResultCachedDocumentSchema.infer

export const InlineQueryResultCachedGifSchema = type({
  'caption?': type('string').describe(
    '*Optional*. Caption of the GIF file to be sent, 0-1024 characters after entities parsing',
  ),
  'caption_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    ),
  gif_file_id: type('string').describe('A valid file identifier for the GIF file'),
  id: type('string').describe('Unique identifier for this result, 1-64 bytes'),
  'input_message_content?': InputMessageContentSchema,
  'parse_mode?': type('string').describe(
    '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
  ),
  'reply_markup?': InlineKeyboardMarkupSchema,
  'title?': type('string').describe('*Optional*. Title for the result'),
  type: type('string').describe('Type of the result, must be *gif*'),
})
  .describe(
    'Represents a link to an animated GIF file stored on the Telegram servers. By default, this animated GIF file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with specified content instead of the animation.',
  )
  .configure({ ref: 'InlineQueryResultCachedGif' })

export type InlineQueryResultCachedGif = typeof InlineQueryResultCachedGifSchema.infer

export const InlineQueryResultCachedMpeg4GifSchema = type({
  'caption?': type('string').describe(
    '*Optional*. Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing',
  ),
  'caption_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    ),
  id: type('string').describe('Unique identifier for this result, 1-64 bytes'),
  'input_message_content?': InputMessageContentSchema,
  mpeg4_file_id: type('string').describe('A valid file identifier for the MP4 file'),
  'parse_mode?': type('string').describe(
    '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
  ),
  'reply_markup?': InlineKeyboardMarkupSchema,
  'title?': type('string').describe('*Optional*. Title for the result'),
  type: type('string').describe('Type of the result, must be *mpeg4\\_gif*'),
})
  .describe(
    'Represents a link to a video animation (H.264/MPEG-4 AVC video without sound) stored on the Telegram servers. By default, this animated MPEG-4 file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
  )
  .configure({ ref: 'InlineQueryResultCachedMpeg4Gif' })

export type InlineQueryResultCachedMpeg4Gif = typeof InlineQueryResultCachedMpeg4GifSchema.infer

export const InlineQueryResultCachedPhotoSchema = type({
  'caption?': type('string').describe(
    '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
  ),
  'caption_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    ),
  'description?': type('string').describe('*Optional*. Short description of the result'),
  id: type('string').describe('Unique identifier for this result, 1-64 bytes'),
  'input_message_content?': InputMessageContentSchema,
  'parse_mode?': type('string').describe(
    '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
  ),
  photo_file_id: type('string').describe('A valid file identifier of the photo'),
  'reply_markup?': InlineKeyboardMarkupSchema,
  'title?': type('string').describe('*Optional*. Title for the result'),
  type: type('string').describe('Type of the result, must be *photo*'),
})
  .describe(
    'Represents a link to a photo stored on the Telegram servers. By default, this photo will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the photo.',
  )
  .configure({ ref: 'InlineQueryResultCachedPhoto' })

export type InlineQueryResultCachedPhoto = typeof InlineQueryResultCachedPhotoSchema.infer

export const InlineQueryResultCachedStickerSchema = type({
  id: type('string').describe('Unique identifier for this result, 1-64 bytes'),
  'input_message_content?': InputMessageContentSchema,
  'reply_markup?': InlineKeyboardMarkupSchema,
  sticker_file_id: type('string').describe('A valid file identifier of the sticker'),
  type: type('string').describe('Type of the result, must be *sticker*'),
})
  .describe(
    'Represents a link to a sticker stored on the Telegram servers. By default, this sticker will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the sticker.',
  )
  .configure({ ref: 'InlineQueryResultCachedSticker' })

export type InlineQueryResultCachedSticker = typeof InlineQueryResultCachedStickerSchema.infer

export const InlineQueryResultCachedVideoSchema = type({
  'caption?': type('string').describe(
    '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
  ),
  'caption_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    ),
  'description?': type('string').describe('*Optional*. Short description of the result'),
  id: type('string').describe('Unique identifier for this result, 1-64 bytes'),
  'input_message_content?': InputMessageContentSchema,
  'parse_mode?': type('string').describe(
    '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
  ),
  'reply_markup?': InlineKeyboardMarkupSchema,
  title: type('string').describe('Title for the result'),
  type: type('string').describe('Type of the result, must be *video*'),
  video_file_id: type('string').describe('A valid file identifier for the video file'),
})
  .describe(
    'Represents a link to a video file stored on the Telegram servers. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the video.',
  )
  .configure({ ref: 'InlineQueryResultCachedVideo' })

export type InlineQueryResultCachedVideo = typeof InlineQueryResultCachedVideoSchema.infer

export const InlineQueryResultCachedVoiceSchema = type({
  'caption?': type('string').describe(
    '*Optional*. Caption, 0-1024 characters after entities parsing',
  ),
  'caption_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    ),
  id: type('string').describe('Unique identifier for this result, 1-64 bytes'),
  'input_message_content?': InputMessageContentSchema,
  'parse_mode?': type('string').describe(
    '*Optional*. Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
  ),
  'reply_markup?': InlineKeyboardMarkupSchema,
  title: type('string').describe('Voice message title'),
  type: type('string').describe('Type of the result, must be *voice*'),
  voice_file_id: type('string').describe('A valid file identifier for the voice message'),
})
  .describe(
    'Represents a link to a voice message stored on the Telegram servers. By default, this voice message will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the voice message.',
  )
  .configure({ ref: 'InlineQueryResultCachedVoice' })

export type InlineQueryResultCachedVoice = typeof InlineQueryResultCachedVoiceSchema.infer

export const InlineQueryResultArticleSchema = type({
  'description?': type('string').describe('*Optional*. Short description of the result'),
  'hide_url?': type('boolean').describe(
    "*Optional*. Pass *True*, if you don't want the URL to be shown in the message",
  ),
  id: type('string').describe('Unique identifier for this result, 1-64 Bytes'),
  input_message_content: InputMessageContentSchema,
  'reply_markup?': InlineKeyboardMarkupSchema,
  'thumb_height?': type('number.integer').describe('*Optional*. Thumbnail height'),
  'thumb_url?': type('string').describe('*Optional*. Url of the thumbnail for the result'),
  'thumb_width?': type('number.integer').describe('*Optional*. Thumbnail width'),
  title: type('string').describe('Title of the result'),
  type: type('string').describe('Type of the result, must be *article*'),
  'url?': type('string').describe('*Optional*. URL of the result'),
})
  .describe('Represents a link to an article or web page.')
  .configure({ ref: 'InlineQueryResultArticle' })

export type InlineQueryResultArticle = typeof InlineQueryResultArticleSchema.infer

export const InlineQueryResultAudioSchema = type({
  'audio_duration?': type('number.integer').describe('*Optional*. Audio duration in seconds'),
  audio_url: type('string').describe('A valid URL for the audio file'),
  'caption?': type('string').describe(
    '*Optional*. Caption, 0-1024 characters after entities parsing',
  ),
  'caption_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    ),
  id: type('string').describe('Unique identifier for this result, 1-64 bytes'),
  'input_message_content?': InputMessageContentSchema,
  'parse_mode?': type('string').describe(
    '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
  ),
  'performer?': type('string').describe('*Optional*. Performer'),
  'reply_markup?': InlineKeyboardMarkupSchema,
  title: type('string').describe('Title'),
  type: type('string').describe('Type of the result, must be *audio*'),
})
  .describe(
    'Represents a link to an MP3 audio file. By default, this audio file will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the audio.',
  )
  .configure({ ref: 'InlineQueryResultAudio' })

export type InlineQueryResultAudio = typeof InlineQueryResultAudioSchema.infer

export const InlineQueryResultContactSchema = type({
  first_name: type('string').describe("Contact's first name"),
  id: type('string').describe('Unique identifier for this result, 1-64 Bytes'),
  'input_message_content?': InputMessageContentSchema,
  'last_name?': type('string').describe("*Optional*. Contact's last name"),
  phone_number: type('string').describe("Contact's phone number"),
  'reply_markup?': InlineKeyboardMarkupSchema,
  'thumb_height?': type('number.integer').describe('*Optional*. Thumbnail height'),
  'thumb_url?': type('string').describe('*Optional*. Url of the thumbnail for the result'),
  'thumb_width?': type('number.integer').describe('*Optional*. Thumbnail width'),
  type: type('string').describe('Type of the result, must be *contact*'),
  'vcard?': type('string').describe(
    '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
  ),
})
  .describe(
    'Represents a contact with a phone number. By default, this contact will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the contact.',
  )
  .configure({ ref: 'InlineQueryResultContact' })

export type InlineQueryResultContact = typeof InlineQueryResultContactSchema.infer

export const InlineQueryResultGameSchema = type({
  game_short_name: type('string').describe('Short name of the game'),
  id: type('string').describe('Unique identifier for this result, 1-64 bytes'),
  'reply_markup?': InlineKeyboardMarkupSchema,
  type: type('string').describe('Type of the result, must be *game*'),
})
  .describe('Represents a [Game](https://core.telegram.org/bots/api/#games).')
  .configure({ ref: 'InlineQueryResultGame' })

export type InlineQueryResultGame = typeof InlineQueryResultGameSchema.infer

export const InlineQueryResultDocumentSchema = type({
  'caption?': type('string').describe(
    '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
  ),
  'caption_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    ),
  'description?': type('string').describe('*Optional*. Short description of the result'),
  document_url: type('string').describe('A valid URL for the file'),
  id: type('string').describe('Unique identifier for this result, 1-64 bytes'),
  'input_message_content?': InputMessageContentSchema,
  mime_type: type("'application/pdf' | 'application/zip'").describe(
    'Mime type of the content of the file, either “application/pdf” or “application/zip”',
  ),
  'parse_mode?': type('string').describe(
    '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
  ),
  'reply_markup?': InlineKeyboardMarkupSchema,
  'thumb_height?': type('number.integer').describe('*Optional*. Thumbnail height'),
  'thumb_url?': type('string').describe(
    '*Optional*. URL of the thumbnail (jpeg only) for the file',
  ),
  'thumb_width?': type('number.integer').describe('*Optional*. Thumbnail width'),
  title: type('string').describe('Title for the result'),
  type: type('string').describe('Type of the result, must be *document*'),
})
  .describe(
    'Represents a link to a file. By default, this file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the file. Currently, only **.PDF** and **.ZIP** files can be sent using this method.',
  )
  .configure({ ref: 'InlineQueryResultDocument' })

export type InlineQueryResultDocument = typeof InlineQueryResultDocumentSchema.infer

export const InlineQueryResultGifSchema = type({
  'caption?': type('string').describe(
    '*Optional*. Caption of the GIF file to be sent, 0-1024 characters after entities parsing',
  ),
  'caption_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    ),
  'gif_duration?': type('number.integer').describe('*Optional*. Duration of the GIF'),
  'gif_height?': type('number.integer').describe('*Optional*. Height of the GIF'),
  gif_url: type('string').describe('A valid URL for the GIF file. File size must not exceed 1MB'),
  'gif_width?': type('number.integer').describe('*Optional*. Width of the GIF'),
  id: type('string').describe('Unique identifier for this result, 1-64 bytes'),
  'input_message_content?': InputMessageContentSchema,
  'parse_mode?': type('string').describe(
    '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
  ),
  'reply_markup?': InlineKeyboardMarkupSchema,
  'thumb_mime_type?': type("'image/jpeg' | 'image/gif' | 'video/mp4'").describe(
    '*Optional*. MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”',
  ),
  thumb_url: type('string').describe(
    'URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result',
  ),
  'title?': type('string').describe('*Optional*. Title for the result'),
  type: type('string').describe('Type of the result, must be *gif*'),
})
  .describe(
    'Represents a link to an animated GIF file. By default, this animated GIF file will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
  )
  .configure({ ref: 'InlineQueryResultGif' })

export type InlineQueryResultGif = typeof InlineQueryResultGifSchema.infer

export const InlineQueryResultLocationSchema = type({
  'heading?': type('number.integer').describe(
    '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
  ),
  'horizontal_accuracy?': type('number').describe(
    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
  ),
  id: type('string').describe('Unique identifier for this result, 1-64 Bytes'),
  'input_message_content?': InputMessageContentSchema,
  latitude: type('number').describe('Location latitude in degrees'),
  'live_period?': type('number.integer').describe(
    '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
  ),
  longitude: type('number').describe('Location longitude in degrees'),
  'proximity_alert_radius?': type('number.integer').describe(
    '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
  ),
  'reply_markup?': InlineKeyboardMarkupSchema,
  'thumb_height?': type('number.integer').describe('*Optional*. Thumbnail height'),
  'thumb_url?': type('string').describe('*Optional*. Url of the thumbnail for the result'),
  'thumb_width?': type('number.integer').describe('*Optional*. Thumbnail width'),
  title: type('string').describe('Location title'),
  type: type('string').describe('Type of the result, must be *location*'),
})
  .describe(
    'Represents a location on a map. By default, the location will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the location.',
  )
  .configure({ ref: 'InlineQueryResultLocation' })

export type InlineQueryResultLocation = typeof InlineQueryResultLocationSchema.infer

export const InlineQueryResultMpeg4GifSchema = type({
  'caption?': type('string').describe(
    '*Optional*. Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing',
  ),
  'caption_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    ),
  id: type('string').describe('Unique identifier for this result, 1-64 bytes'),
  'input_message_content?': InputMessageContentSchema,
  'mpeg4_duration?': type('number.integer').describe('*Optional*. Video duration'),
  'mpeg4_height?': type('number.integer').describe('*Optional*. Video height'),
  mpeg4_url: type('string').describe('A valid URL for the MP4 file. File size must not exceed 1MB'),
  'mpeg4_width?': type('number.integer').describe('*Optional*. Video width'),
  'parse_mode?': type('string').describe(
    '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
  ),
  'reply_markup?': InlineKeyboardMarkupSchema,
  'thumb_mime_type?': type("'image/jpeg' | 'image/gif' | 'video/mp4'").describe(
    '*Optional*. MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”',
  ),
  thumb_url: type('string').describe(
    'URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result',
  ),
  'title?': type('string').describe('*Optional*. Title for the result'),
  type: type('string').describe('Type of the result, must be *mpeg4\\_gif*'),
})
  .describe(
    'Represents a link to a video animation (H.264/MPEG-4 AVC video without sound). By default, this animated MPEG-4 file will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
  )
  .configure({ ref: 'InlineQueryResultMpeg4Gif' })

export type InlineQueryResultMpeg4Gif = typeof InlineQueryResultMpeg4GifSchema.infer

export const InlineQueryResultPhotoSchema = type({
  'caption?': type('string').describe(
    '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
  ),
  'caption_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    ),
  'description?': type('string').describe('*Optional*. Short description of the result'),
  id: type('string').describe('Unique identifier for this result, 1-64 bytes'),
  'input_message_content?': InputMessageContentSchema,
  'parse_mode?': type('string').describe(
    '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
  ),
  'photo_height?': type('number.integer').describe('*Optional*. Height of the photo'),
  photo_url: type('string').describe(
    'A valid URL of the photo. Photo must be in **jpeg** format. Photo size must not exceed 5MB',
  ),
  'photo_width?': type('number.integer').describe('*Optional*. Width of the photo'),
  'reply_markup?': InlineKeyboardMarkupSchema,
  thumb_url: type('string').describe('URL of the thumbnail for the photo'),
  'title?': type('string').describe('*Optional*. Title for the result'),
  type: type('string').describe('Type of the result, must be *photo*'),
})
  .describe(
    'Represents a link to a photo. By default, this photo will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the photo.',
  )
  .configure({ ref: 'InlineQueryResultPhoto' })

export type InlineQueryResultPhoto = typeof InlineQueryResultPhotoSchema.infer

export const InlineQueryResultVenueSchema = type({
  address: type('string').describe('Address of the venue'),
  'foursquare_id?': type('string').describe(
    '*Optional*. Foursquare identifier of the venue if known',
  ),
  'foursquare_type?': type('string').describe(
    '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
  ),
  'google_place_id?': type('string').describe('*Optional*. Google Places identifier of the venue'),
  'google_place_type?': type('string').describe(
    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
  ),
  id: type('string').describe('Unique identifier for this result, 1-64 Bytes'),
  'input_message_content?': InputMessageContentSchema,
  latitude: type('number').describe('Latitude of the venue location in degrees'),
  longitude: type('number').describe('Longitude of the venue location in degrees'),
  'reply_markup?': InlineKeyboardMarkupSchema,
  'thumb_height?': type('number.integer').describe('*Optional*. Thumbnail height'),
  'thumb_url?': type('string').describe('*Optional*. Url of the thumbnail for the result'),
  'thumb_width?': type('number.integer').describe('*Optional*. Thumbnail width'),
  title: type('string').describe('Title of the venue'),
  type: type('string').describe('Type of the result, must be *venue*'),
})
  .describe(
    'Represents a venue. By default, the venue will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the venue.',
  )
  .configure({ ref: 'InlineQueryResultVenue' })

export type InlineQueryResultVenue = typeof InlineQueryResultVenueSchema.infer

export const InlineQueryResultVideoSchema = type({
  'caption?': type('string').describe(
    '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
  ),
  'caption_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    ),
  'description?': type('string').describe('*Optional*. Short description of the result'),
  id: type('string').describe('Unique identifier for this result, 1-64 bytes'),
  'input_message_content?': InputMessageContentSchema,
  mime_type: type('string').describe(
    'Mime type of the content of video url, “text/html” or “video/mp4”',
  ),
  'parse_mode?': type('string').describe(
    '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
  ),
  'reply_markup?': InlineKeyboardMarkupSchema,
  thumb_url: type('string').describe('URL of the thumbnail (jpeg only) for the video'),
  title: type('string').describe('Title for the result'),
  type: type('string').describe('Type of the result, must be *video*'),
  'video_duration?': type('number.integer').describe('*Optional*. Video duration in seconds'),
  'video_height?': type('number.integer').describe('*Optional*. Video height'),
  video_url: type('string').describe('A valid URL for the embedded video player or video file'),
  'video_width?': type('number.integer').describe('*Optional*. Video width'),
})
  .describe(
    'Represents a link to a page containing an embedded video player or a video file. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the video.\n\nIf an InlineQueryResultVideo message contains an embedded video (e.g., YouTube), you **must** replace its content using *input\\_message\\_content*.',
  )
  .configure({ ref: 'InlineQueryResultVideo' })

export type InlineQueryResultVideo = typeof InlineQueryResultVideoSchema.infer

export const InlineQueryResultVoiceSchema = type({
  'caption?': type('string').describe(
    '*Optional*. Caption, 0-1024 characters after entities parsing',
  ),
  'caption_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    ),
  id: type('string').describe('Unique identifier for this result, 1-64 bytes'),
  'input_message_content?': InputMessageContentSchema,
  'parse_mode?': type('string').describe(
    '*Optional*. Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
  ),
  'reply_markup?': InlineKeyboardMarkupSchema,
  title: type('string').describe('Recording title'),
  type: type('string').describe('Type of the result, must be *voice*'),
  'voice_duration?': type('number.integer').describe('*Optional*. Recording duration in seconds'),
  voice_url: type('string').describe('A valid URL for the voice recording'),
})
  .describe(
    'Represents a link to a voice recording in an .OGG container encoded with OPUS. By default, this voice recording will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the the voice message.',
  )
  .configure({ ref: 'InlineQueryResultVoice' })

export type InlineQueryResultVoice = typeof InlineQueryResultVoiceSchema.infer

export const InlineQueryResultSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(InlineQueryResultCachedAudioSchema).or(
                                      InlineQueryResultCachedDocumentSchema,
                                    ),
                                  ).or(InlineQueryResultCachedGifSchema),
                                ).or(InlineQueryResultCachedMpeg4GifSchema),
                              ).or(InlineQueryResultCachedPhotoSchema),
                            ).or(InlineQueryResultCachedStickerSchema),
                          ).or(InlineQueryResultCachedVideoSchema),
                        ).or(InlineQueryResultCachedVoiceSchema),
                      ).or(InlineQueryResultArticleSchema),
                    ).or(InlineQueryResultAudioSchema),
                  ).or(InlineQueryResultContactSchema),
                ).or(InlineQueryResultGameSchema),
              ).or(InlineQueryResultDocumentSchema),
            ).or(InlineQueryResultGifSchema),
          ).or(InlineQueryResultLocationSchema),
        ).or(InlineQueryResultMpeg4GifSchema),
      ).or(InlineQueryResultPhotoSchema),
    ).or(InlineQueryResultVenueSchema),
  ).or(InlineQueryResultVideoSchema),
)
  .or(InlineQueryResultVoiceSchema)
  .describe(
    'This object represents one result of an inline query. Telegram clients currently support results of the following 20 types:',
  )
  .configure({ ref: 'InlineQueryResult' })

export type InlineQueryResult = typeof InlineQueryResultSchema.infer

export const InputFileSchema = type('unknown')
  .describe(
    'This object represents the contents of a file to be uploaded. Must be posted using multipart/form-data in the usual way that files are uploaded via the browser.',
  )
  .configure({ ref: 'InputFile' })

export type InputFile = typeof InputFileSchema.infer

export const InputMediaAnimationSchema = type({
  'caption?': type('string').describe(
    '*Optional*. Caption of the animation to be sent, 0-1024 characters after entities parsing',
  ),
  'caption_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    ),
  'duration?': type('number.integer').describe('*Optional*. Animation duration'),
  'height?': type('number.integer').describe('*Optional*. Animation height'),
  media: type('string').describe(
    'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
  ),
  'parse_mode?': type('string').describe(
    '*Optional*. Mode for parsing entities in the animation caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
  ),
  'thumb?': type(InputFileSchema)
    .or('string')
    .describe(
      "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
    ),
  type: type('string').describe('Type of the result, must be *animation*'),
  'width?': type('number.integer').describe('*Optional*. Animation width'),
})
  .describe(
    'Represents an animation file (GIF or H.264/MPEG-4 AVC video without sound) to be sent.',
  )
  .configure({ ref: 'InputMediaAnimation' })

export type InputMediaAnimation = typeof InputMediaAnimationSchema.infer

export const InputMediaDocumentSchema = type({
  'caption?': type('string').describe(
    '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
  ),
  'caption_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    ),
  'disable_content_type_detection?': type('boolean').describe(
    '*Optional*. Disables automatic server-side content type detection for files uploaded using multipart/form-data. Always true, if the document is sent as part of an album.',
  ),
  media: type('string').describe(
    'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
  ),
  'parse_mode?': type('string').describe(
    '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
  ),
  'thumb?': type(InputFileSchema)
    .or('string')
    .describe(
      "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
    ),
  type: type('string').describe('Type of the result, must be *document*'),
})
  .describe('Represents a general file to be sent.')
  .configure({ ref: 'InputMediaDocument' })

export type InputMediaDocument = typeof InputMediaDocumentSchema.infer

export const InputMediaAudioSchema = type({
  'caption?': type('string').describe(
    '*Optional*. Caption of the audio to be sent, 0-1024 characters after entities parsing',
  ),
  'caption_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    ),
  'duration?': type('number.integer').describe('*Optional*. Duration of the audio in seconds'),
  media: type('string').describe(
    'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
  ),
  'parse_mode?': type('string').describe(
    '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
  ),
  'performer?': type('string').describe('*Optional*. Performer of the audio'),
  'thumb?': type(InputFileSchema)
    .or('string')
    .describe(
      "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
    ),
  'title?': type('string').describe('*Optional*. Title of the audio'),
  type: type('string').describe('Type of the result, must be *audio*'),
})
  .describe('Represents an audio file to be treated as music to be sent.')
  .configure({ ref: 'InputMediaAudio' })

export type InputMediaAudio = typeof InputMediaAudioSchema.infer

export const InputMediaPhotoSchema = type({
  'caption?': type('string').describe(
    '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
  ),
  'caption_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    ),
  media: type('string').describe(
    'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
  ),
  'parse_mode?': type('string').describe(
    '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
  ),
  type: type('string').describe('Type of the result, must be *photo*'),
})
  .describe('Represents a photo to be sent.')
  .configure({ ref: 'InputMediaPhoto' })

export type InputMediaPhoto = typeof InputMediaPhotoSchema.infer

export const InputMediaVideoSchema = type({
  'caption?': type('string').describe(
    '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
  ),
  'caption_entities?': type(MessageEntitySchema)
    .array()
    .describe(
      '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
    ),
  'duration?': type('number.integer').describe('*Optional*. Video duration'),
  'height?': type('number.integer').describe('*Optional*. Video height'),
  media: type('string').describe(
    'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
  ),
  'parse_mode?': type('string').describe(
    '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
  ),
  'supports_streaming?': type('boolean').describe(
    '*Optional*. Pass *True*, if the uploaded video is suitable for streaming',
  ),
  'thumb?': type(InputFileSchema)
    .or('string')
    .describe(
      "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
    ),
  type: type('string').describe('Type of the result, must be *video*'),
  'width?': type('number.integer').describe('*Optional*. Video width'),
})
  .describe('Represents a video to be sent.')
  .configure({ ref: 'InputMediaVideo' })

export type InputMediaVideo = typeof InputMediaVideoSchema.infer

export const InputMediaSchema = type(
  type(
    type(type(InputMediaAnimationSchema).or(InputMediaDocumentSchema)).or(InputMediaAudioSchema),
  ).or(InputMediaPhotoSchema),
)
  .or(InputMediaVideoSchema)
  .describe('This object represents the content of a media message to be sent. It should be one of')
  .configure({ ref: 'InputMedia' })

export type InputMedia = typeof InputMediaSchema.infer

export const KeyboardButtonPollTypeSchema = type({
  'type?': type('string').describe(
    '*Optional*. If *quiz* is passed, the user will be allowed to create only polls in the quiz mode. If *regular* is passed, only regular polls will be allowed. Otherwise, the user will be allowed to create a poll of any type.',
  ),
})
  .describe(
    'This object represents type of a poll, which is allowed to be created and sent when the corresponding button is pressed.',
  )
  .configure({ ref: 'KeyboardButtonPollType' })

export type KeyboardButtonPollType = typeof KeyboardButtonPollTypeSchema.infer

export const KeyboardButtonSchema = type({
  'request_contact?': type('boolean').describe(
    "*Optional*. If *True*, the user's phone number will be sent as a contact when the button is pressed. Available in private chats only",
  ),
  'request_location?': type('boolean').describe(
    "*Optional*. If *True*, the user's current location will be sent when the button is pressed. Available in private chats only",
  ),
  'request_poll?': KeyboardButtonPollTypeSchema,
  text: type('string').describe(
    'Text of the button. If none of the optional fields are used, it will be sent as a message when the button is pressed',
  ),
})
  .describe(
    'This object represents one button of the reply keyboard. For simple text buttons *String* can be used instead of this object to specify text of the button. Optional fields *request\\_contact*, *request\\_location*, and *request\\_poll* are mutually exclusive.',
  )
  .configure({ ref: 'KeyboardButton' })

export type KeyboardButton = typeof KeyboardButtonSchema.infer

export const LabeledPriceSchema = type({
  amount: type('number.integer').describe(
    'Price of the product in the *smallest units* of the [currency](/bots/payments#supported-currencies) (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
  ),
  label: type('string').describe('Portion label'),
})
  .describe('This object represents a portion of the price for goods or services.')
  .configure({ ref: 'LabeledPrice' })

export type LabeledPrice = typeof LabeledPriceSchema.infer

export const MessageIdSchema = type({
  message_id: type('number.integer').describe('Unique message identifier'),
})
  .describe('This object represents a unique message identifier.')
  .configure({ ref: 'MessageId' })

export type MessageId = typeof MessageIdSchema.infer

export const PassportElementErrorDataFieldSchema = type({
  data_hash: type('string').describe('Base64-encoded data hash'),
  field_name: type('string').describe('Name of the data field which has the error'),
  message: type('string').describe('Error message'),
  source: type('string').describe('Error source, must be *data*'),
  type: type(
    "'personal_details' | 'passport' | 'driver_license' | 'identity_card' | 'internal_passport' | 'address'",
  ).describe(
    "The section of the user's Telegram Passport which has the error, one of “personal\\_details”, “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “address”",
  ),
})
  .describe(
    "Represents an issue in one of the data fields that was provided by the user. The error is considered resolved when the field's value changes.",
  )
  .configure({ ref: 'PassportElementErrorDataField' })

export type PassportElementErrorDataField = typeof PassportElementErrorDataFieldSchema.infer

export const PassportElementErrorFrontSideSchema = type({
  file_hash: type('string').describe(
    'Base64-encoded hash of the file with the front side of the document',
  ),
  message: type('string').describe('Error message'),
  source: type('string').describe('Error source, must be *front\\_side*'),
  type: type("'passport' | 'driver_license' | 'identity_card' | 'internal_passport'").describe(
    "The section of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”",
  ),
})
  .describe(
    'Represents an issue with the front side of a document. The error is considered resolved when the file with the front side of the document changes.',
  )
  .configure({ ref: 'PassportElementErrorFrontSide' })

export type PassportElementErrorFrontSide = typeof PassportElementErrorFrontSideSchema.infer

export const PassportElementErrorReverseSideSchema = type({
  file_hash: type('string').describe(
    'Base64-encoded hash of the file with the reverse side of the document',
  ),
  message: type('string').describe('Error message'),
  source: type('string').describe('Error source, must be *reverse\\_side*'),
  type: type("'driver_license' | 'identity_card'").describe(
    "The section of the user's Telegram Passport which has the issue, one of “driver\\_license”, “identity\\_card”",
  ),
})
  .describe(
    'Represents an issue with the reverse side of a document. The error is considered resolved when the file with reverse side of the document changes.',
  )
  .configure({ ref: 'PassportElementErrorReverseSide' })

export type PassportElementErrorReverseSide = typeof PassportElementErrorReverseSideSchema.infer

export const PassportElementErrorSelfieSchema = type({
  file_hash: type('string').describe('Base64-encoded hash of the file with the selfie'),
  message: type('string').describe('Error message'),
  source: type('string').describe('Error source, must be *selfie*'),
  type: type("'passport' | 'driver_license' | 'identity_card' | 'internal_passport'").describe(
    "The section of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”",
  ),
})
  .describe(
    'Represents an issue with the selfie with a document. The error is considered resolved when the file with the selfie changes.',
  )
  .configure({ ref: 'PassportElementErrorSelfie' })

export type PassportElementErrorSelfie = typeof PassportElementErrorSelfieSchema.infer

export const PassportElementErrorFileSchema = type({
  file_hash: type('string').describe('Base64-encoded file hash'),
  message: type('string').describe('Error message'),
  source: type('string').describe('Error source, must be *file*'),
  type: type(
    "'utility_bill' | 'bank_statement' | 'rental_agreement' | 'passport_registration' | 'temporary_registration'",
  ).describe(
    "The section of the user's Telegram Passport which has the issue, one of “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
  ),
})
  .describe(
    'Represents an issue with a document scan. The error is considered resolved when the file with the document scan changes.',
  )
  .configure({ ref: 'PassportElementErrorFile' })

export type PassportElementErrorFile = typeof PassportElementErrorFileSchema.infer

export const PassportElementErrorFilesSchema = type({
  file_hashes: type('string[]').describe('List of base64-encoded file hashes'),
  message: type('string').describe('Error message'),
  source: type('string').describe('Error source, must be *files*'),
  type: type(
    "'utility_bill' | 'bank_statement' | 'rental_agreement' | 'passport_registration' | 'temporary_registration'",
  ).describe(
    "The section of the user's Telegram Passport which has the issue, one of “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
  ),
})
  .describe(
    'Represents an issue with a list of scans. The error is considered resolved when the list of files containing the scans changes.',
  )
  .configure({ ref: 'PassportElementErrorFiles' })

export type PassportElementErrorFiles = typeof PassportElementErrorFilesSchema.infer

export const PassportElementErrorTranslationFileSchema = type({
  file_hash: type('string').describe('Base64-encoded file hash'),
  message: type('string').describe('Error message'),
  source: type('string').describe('Error source, must be *translation\\_file*'),
  type: type(
    "'passport' | 'driver_license' | 'identity_card' | 'internal_passport' | 'utility_bill' | 'bank_statement' | 'rental_agreement' | 'passport_registration' | 'temporary_registration'",
  ).describe(
    "Type of element of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
  ),
})
  .describe(
    'Represents an issue with one of the files that constitute the translation of a document. The error is considered resolved when the file changes.',
  )
  .configure({ ref: 'PassportElementErrorTranslationFile' })

export type PassportElementErrorTranslationFile =
  typeof PassportElementErrorTranslationFileSchema.infer

export const PassportElementErrorTranslationFilesSchema = type({
  file_hashes: type('string[]').describe('List of base64-encoded file hashes'),
  message: type('string').describe('Error message'),
  source: type('string').describe('Error source, must be *translation\\_files*'),
  type: type(
    "'passport' | 'driver_license' | 'identity_card' | 'internal_passport' | 'utility_bill' | 'bank_statement' | 'rental_agreement' | 'passport_registration' | 'temporary_registration'",
  ).describe(
    "Type of element of the user's Telegram Passport which has the issue, one of “passport”, “driver\\_license”, “identity\\_card”, “internal\\_passport”, “utility\\_bill”, “bank\\_statement”, “rental\\_agreement”, “passport\\_registration”, “temporary\\_registration”",
  ),
})
  .describe(
    'Represents an issue with the translated version of a document. The error is considered resolved when a file with the document translation change.',
  )
  .configure({ ref: 'PassportElementErrorTranslationFiles' })

export type PassportElementErrorTranslationFiles =
  typeof PassportElementErrorTranslationFilesSchema.infer

export const PassportElementErrorUnspecifiedSchema = type({
  element_hash: type('string').describe('Base64-encoded element hash'),
  message: type('string').describe('Error message'),
  source: type('string').describe('Error source, must be *unspecified*'),
  type: type('string').describe(
    "Type of element of the user's Telegram Passport which has the issue",
  ),
})
  .describe(
    'Represents an issue in an unspecified place. The error is considered resolved when new data is added.',
  )
  .configure({ ref: 'PassportElementErrorUnspecified' })

export type PassportElementErrorUnspecified = typeof PassportElementErrorUnspecifiedSchema.infer

export const PassportElementErrorSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(PassportElementErrorDataFieldSchema).or(PassportElementErrorFrontSideSchema),
            ).or(PassportElementErrorReverseSideSchema),
          ).or(PassportElementErrorSelfieSchema),
        ).or(PassportElementErrorFileSchema),
      ).or(PassportElementErrorFilesSchema),
    ).or(PassportElementErrorTranslationFileSchema),
  ).or(PassportElementErrorTranslationFilesSchema),
)
  .or(PassportElementErrorUnspecifiedSchema)
  .describe(
    'This object represents an error in the Telegram Passport element which was submitted that should be resolved by the user. It should be one of:',
  )
  .configure({ ref: 'PassportElementError' })

export type PassportElementError = typeof PassportElementErrorSchema.infer

export const PollAnswerSchema = type({
  option_ids: type('number.integer[]').describe(
    '0-based identifiers of answer options, chosen by the user. May be empty if the user retracted their vote.',
  ),
  poll_id: type('string').describe('Unique poll identifier'),
  user: UserSchema,
})
  .describe('This object represents an answer of a user in a non-anonymous poll.')
  .configure({ ref: 'PollAnswer' })

export type PollAnswer = typeof PollAnswerSchema.infer

export const PreCheckoutQuerySchema = type({
  currency: type('string').describe(
    'Three-letter ISO 4217 [currency](/bots/payments#supported-currencies) code',
  ),
  from: UserSchema,
  id: type('string').describe('Unique query identifier'),
  invoice_payload: type('string').describe('Bot specified invoice payload'),
  'order_info?': OrderInfoSchema,
  'shipping_option_id?': type('string').describe(
    '*Optional*. Identifier of the shipping option chosen by the user',
  ),
  total_amount: type('number.integer').describe(
    'Total price in the *smallest units* of the currency (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
  ),
})
  .describe('This object contains information about an incoming pre-checkout query.')
  .configure({ ref: 'PreCheckoutQuery' })

export type PreCheckoutQuery = typeof PreCheckoutQuerySchema.infer

export const ReplyKeyboardMarkupSchema = type({
  keyboard: type(type(KeyboardButtonSchema).array())
    .array()
    .describe(
      'Array of button rows, each represented by an Array of [KeyboardButton](https://core.telegram.org/bots/api/#keyboardbutton) objects',
    ),
  'one_time_keyboard?': type('boolean').describe(
    "*Optional*. Requests clients to hide the keyboard as soon as it's been used. The keyboard will still be available, but clients will automatically display the usual letter-keyboard in the chat – the user can press a special button in the input field to see the custom keyboard again. Defaults to *false*.",
  ),
  'resize_keyboard?': type('boolean').describe(
    "*Optional*. Requests clients to resize the keyboard vertically for optimal fit (e.g., make the keyboard smaller if there are just two rows of buttons). Defaults to *false*, in which case the custom keyboard is always of the same height as the app's standard keyboard.",
  ),
  'selective?': type('boolean').describe(
    "*Optional*. Use this parameter if you want to show the keyboard to specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.  \n\n*Example:* A user requests to change the bot's language, bot replies to the request with a keyboard to select the new language. Other users in the group don't see the keyboard.",
  ),
})
  .describe(
    'This object represents a [custom keyboard](https://core.telegram.org/bots#keyboards) with reply options (see [Introduction to bots](https://core.telegram.org/bots#keyboards) for details and examples).',
  )
  .configure({ ref: 'ReplyKeyboardMarkup' })

export type ReplyKeyboardMarkup = typeof ReplyKeyboardMarkupSchema.infer

export const ReplyKeyboardRemoveSchema = type({
  remove_keyboard: type('boolean').describe(
    'Requests clients to remove the custom keyboard (user will not be able to summon this keyboard; if you want to hide the keyboard from sight but keep it accessible, use *one\\_time\\_keyboard* in [ReplyKeyboardMarkup](https://core.telegram.org/bots/api/#replykeyboardmarkup))',
  ),
  'selective?': type('boolean').describe(
    "*Optional*. Use this parameter if you want to remove the keyboard for specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.  \n\n*Example:* A user votes in a poll, bot returns confirmation message in reply to the vote and removes the keyboard for that user, while still showing the keyboard with poll options to users who haven't voted yet.",
  ),
})
  .describe(
    'Upon receiving a message with this object, Telegram clients will remove the current custom keyboard and display the default letter-keyboard. By default, custom keyboards are displayed until a new keyboard is sent by a bot. An exception is made for one-time keyboards that are hidden immediately after the user presses a button (see [ReplyKeyboardMarkup](https://core.telegram.org/bots/api/#replykeyboardmarkup)).',
  )
  .configure({ ref: 'ReplyKeyboardRemove' })

export type ReplyKeyboardRemove = typeof ReplyKeyboardRemoveSchema.infer

export const ShippingOptionSchema = type({
  id: type('string').describe('Shipping option identifier'),
  prices: type(LabeledPriceSchema).array().describe('List of price portions'),
  title: type('string').describe('Option title'),
})
  .describe('This object represents one shipping option.')
  .configure({ ref: 'ShippingOption' })

export type ShippingOption = typeof ShippingOptionSchema.infer

export const ShippingQuerySchema = type({
  from: UserSchema,
  id: type('string').describe('Unique query identifier'),
  invoice_payload: type('string').describe('Bot specified invoice payload'),
  shipping_address: ShippingAddressSchema,
})
  .describe('This object contains information about an incoming shipping query.')
  .configure({ ref: 'ShippingQuery' })

export type ShippingQuery = typeof ShippingQuerySchema.infer

export const StickerSetSchema = type({
  contains_masks: type('boolean').describe('*True*, if the sticker set contains masks'),
  is_animated: type('boolean').describe(
    '*True*, if the sticker set contains [animated stickers](https://telegram.org/blog/animated-stickers)',
  ),
  name: type('string').describe('Sticker set name'),
  stickers: type(StickerSchema).array().describe('List of all set stickers'),
  'thumb?': PhotoSizeSchema,
  title: type('string').describe('Sticker set title'),
})
  .describe('This object represents a sticker set.')
  .configure({ ref: 'StickerSet' })

export type StickerSet = typeof StickerSetSchema.infer

export const UpdateSchema = type({
  'callback_query?': CallbackQuerySchema,
  'channel_post?': MessageSchema,
  'chosen_inline_result?': ChosenInlineResultSchema,
  'edited_channel_post?': MessageSchema,
  'edited_message?': MessageSchema,
  'inline_query?': InlineQuerySchema,
  'message?': MessageSchema,
  'poll?': PollSchema,
  'poll_answer?': PollAnswerSchema,
  'pre_checkout_query?': PreCheckoutQuerySchema,
  'shipping_query?': ShippingQuerySchema,
  update_id: type('number.integer').describe(
    "The update's unique identifier. Update identifiers start from a certain positive number and increase sequentially. This ID becomes especially handy if you're using [Webhooks](https://core.telegram.org/bots/api/#setwebhook), since it allows you to ignore repeated updates or to restore the correct update sequence, should they get out of order. If there are no new updates for at least a week, then identifier of the next update will be chosen randomly instead of sequentially.",
  ),
})
  .describe(
    'This [object](https://core.telegram.org/bots/api/#available-types) represents an incoming update.  \nAt most **one** of the optional parameters can be present in any given update.',
  )
  .configure({ ref: 'Update' })

export type Update = typeof UpdateSchema.infer

export const UserProfilePhotosSchema = type({
  photos: type(type(PhotoSizeSchema).array())
    .array()
    .describe('Requested profile pictures (in up to 4 sizes each)'),
  total_count: type('number.integer').describe(
    'Total number of profile pictures the target user has',
  ),
})
  .describe("This object represent a user's profile pictures.")
  .configure({ ref: 'UserProfilePhotos' })

export type UserProfilePhotos = typeof UserProfilePhotosSchema.infer

export const WebhookInfoSchema = type({
  'allowed_updates?': type('string[]').describe(
    '*Optional*. A list of update types the bot is subscribed to. Defaults to all update types',
  ),
  has_custom_certificate: type('boolean').describe(
    'True, if a custom certificate was provided for webhook certificate checks',
  ),
  'ip_address?': type('string').describe('*Optional*. Currently used webhook IP address'),
  'last_error_date?': type('number.integer').describe(
    '*Optional*. Unix time for the most recent error that happened when trying to deliver an update via webhook',
  ),
  'last_error_message?': type('string').describe(
    '*Optional*. Error message in human-readable format for the most recent error that happened when trying to deliver an update via webhook',
  ),
  'max_connections?': type('number.integer').describe(
    '*Optional*. Maximum allowed number of simultaneous HTTPS connections to the webhook for update delivery',
  ),
  pending_update_count: type('number.integer').describe('Number of updates awaiting delivery'),
  url: type('string').describe('Webhook URL, may be empty if webhook is not set up'),
})
  .describe('Contains information about the current status of a webhook.')
  .configure({ ref: 'WebhookInfo' })

export type WebhookInfo = typeof WebhookInfoSchema.infer
