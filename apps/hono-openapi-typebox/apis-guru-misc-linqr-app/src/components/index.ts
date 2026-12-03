import { Type, type Static } from 'typebox'

export const TextDataSchema = Type.String({
  ref: 'TextData',
  description: 'Text to be encoded in the QR Code.',
  examples: ['https://linqr.app'],
})

export type TextData = Static<typeof TextDataSchema>

export const WiFiSecuritySchema = Type.Union(
  [Type.Literal('WEP'), Type.Literal('WPA'), Type.Literal('nopass')],
  { ref: 'WiFiSecurity', description: 'An enumeration.' },
)

export type WiFiSecurity = Static<typeof WiFiSecuritySchema>

export const WiFiDataSchema = Type.Object(
  {
    hidden: Type.Optional(
      Type.Boolean({
        description:
          'Hidden network. Set to `true` if the SSID broadcasting is disabled (network is hidden).',
        default: false,
      }),
    ),
    password: Type.Optional(
      Type.String({
        description: 'Network password. The value is not required for the public network.',
        examples: ['Pass!&#^@#*@'],
      }),
    ),
    security: Type.Optional(WiFiSecuritySchema),
    ssid: Type.String({ description: 'Network SSID (name).', examples: ['My WiFi network name'] }),
  },
  { ref: 'WiFiData', additionalProperties: false },
)

export type WiFiData = Static<typeof WiFiDataSchema>

export const RecipientSchema = Type.String({
  ref: 'Recipient',
  format: 'email',
  description: 'Email address.',
})

export type Recipient = Static<typeof RecipientSchema>

export const EmailDataSchema = Type.Object(
  {
    bcc: Type.Optional(
      Type.Union([RecipientSchema, Type.Array(RecipientSchema)], {
        description: 'The blind carbon copy recipient.',
      }),
    ),
    body: Type.Optional(
      Type.String({
        description: 'The message body.',
        examples: ['Example message body for Email QRCode.\n\nRegards,\nLinQR'],
      }),
    ),
    cc: Type.Optional(
      Type.Union([RecipientSchema, Type.Array(RecipientSchema)], {
        description: 'The carbon copy recipient.',
      }),
    ),
    subject: Type.Optional(
      Type.String({ description: 'The message subject.', examples: ['Example subject'] }),
    ),
    to: Type.Union([RecipientSchema, Type.Array(RecipientSchema)], {
      description: 'The recipient.',
    }),
  },
  { ref: 'EmailData', additionalProperties: false },
)

export type EmailData = Static<typeof EmailDataSchema>

export const VCardDataSchema = Type.Object(
  {
    birthday: Type.Optional(Type.String({ format: 'date', description: 'Birthday.' })),
    cell_phone: Type.Optional(
      Type.Union(
        [
          Type.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' }),
          Type.Array(Type.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' })),
        ],
        {
          description: 'Cell phone number. Multiple values are allowed.',
          examples: ['+1-453-5825-364'],
        },
      ),
    ),
    city: Type.Optional(
      Type.String({ description: 'Address information: City.', examples: ['Philadelphia'] }),
    ),
    country: Type.Optional(
      Type.String({ description: 'Address information: Country.', examples: ['Japan'] }),
    ),
    display_name: Type.Optional(
      Type.String({
        description:
          'Common name. By default, equals to concatenated `first_name` and `last_name`.',
        examples: ['John Doe'],
      }),
    ),
    email: Type.Optional(
      Type.Union([Type.String({ format: 'email' }), Type.Array(Type.String({ format: 'email' }))], {
        description: 'E-mail address. Multiple values are allowed.',
      }),
    ),
    encoding: Type.Optional(
      Type.Literal('vcard', {
        description:
          '`vcard` encoding. Universal standard for electronic business cards, typically stored as `*.vcf` file. It allows you to encode more types of data compared to its `mecard` equivalent, but it results in a larger QR code.\n\nFor more information please refer to: <a href="https://en.wikipedia.org/wiki/VCard" rel="noopener noreferrer" target="_blank" >en.wikipedia.org</a>.',
        default: 'vcard',
      }),
    ),
    fax: Type.Optional(
      Type.Union(
        [
          Type.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' }),
          Type.Array(Type.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' })),
        ],
        { description: 'Fax number. Multiple values are allowed.', examples: ['+1-601-5559-098'] },
      ),
    ),
    first_name: Type.Optional(Type.String({ description: 'First name.', examples: ['John'] })),
    home_phone: Type.Optional(
      Type.Union(
        [
          Type.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' }),
          Type.Array(Type.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' })),
        ],
        {
          description: 'Home phone number. Multiple values are allowed.',
          examples: ['+1-342-5647-234'],
        },
      ),
    ),
    last_name: Type.String({ description: 'Last name.', examples: ['Doe'] }),
    latitude: Type.Optional(
      Type.Number({
        minimum: -90,
        maximum: 90,
        description: 'Location latitude.',
        examples: [39.97121],
      }),
    ),
    longitude: Type.Optional(
      Type.Number({
        minimum: -180,
        maximum: 180,
        description: 'Location longitude.',
        examples: [-75.1605564],
      }),
    ),
    memo: Type.Optional(Type.String({ description: 'Short notice.', examples: ['Some note'] })),
    nickname: Type.Optional(Type.String({ description: 'Nickname.', examples: ['JohnD'] })),
    organization: Type.Optional(
      Type.String({ description: 'Organization/company name', examples: ['My Organization'] }),
    ),
    phone: Type.Optional(
      Type.Union(
        [
          Type.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' }),
          Type.Array(Type.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' })),
        ],
        {
          description: 'Phone number. Multiple values are allowed.',
          examples: ['+1-555-3863-999'],
        },
      ),
    ),
    photo: Type.Optional(
      Type.Union([Type.String(), Type.Array(Type.String())], {
        description:
          'Photo URI. Multiple values are allowed. **Note:** Encoding a photo can lead to a vast QR Code.',
        examples: ['Base64String...'],
      }),
    ),
    po_box: Type.Optional(
      Type.String({ description: 'Address information: Post Office Box.', examples: ['12'] }),
    ),
    region: Type.Optional(
      Type.String({ description: 'Address information: Region.', examples: ['Philadelphia'] }),
    ),
    revision: Type.Optional(
      Type.String({ format: 'date', description: 'vCard revision/last modification date.' }),
    ),
    source: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'URL pointing to vCard file itself.',
      }),
    ),
    street: Type.Optional(
      Type.String({ description: 'Address information: Street.', examples: ['Cambridge St'] }),
    ),
    title: Type.Optional(
      Type.Union([Type.String(), Type.Array(Type.String())], {
        description: 'Job title. Multiple values are allowed.',
        examples: ['Assistant'],
      }),
    ),
    url: Type.Optional(
      Type.Union(
        [
          Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
          Type.Array(Type.String({ format: 'uri', minLength: 1, maxLength: 2083 })),
        ],
        { description: 'Website. Multiple values are allowed.' },
      ),
    ),
    videophone: Type.Optional(
      Type.Union(
        [
          Type.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' }),
          Type.Array(Type.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' })),
        ],
        {
          description: 'Phone number for video calls. Multiple values are allowed.',
          examples: ['+617-403-5552-419'],
        },
      ),
    ),
    work_phone: Type.Optional(
      Type.Union(
        [
          Type.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' }),
          Type.Array(Type.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' })),
        ],
        {
          description: 'Work phone number. Multiple values are allowed.',
          examples: ['+1-234-7745-789'],
        },
      ),
    ),
    zip_code: Type.Optional(
      Type.String({ description: 'Address information: ZIP code.', examples: ['22313'] }),
    ),
  },
  { ref: 'VCardData', additionalProperties: false },
)

export type VCardData = Static<typeof VCardDataSchema>

export const MeCardDataSchema = Type.Object(
  {
    birthday: Type.Optional(Type.String({ format: 'date', description: 'Birthday.' })),
    city: Type.Optional(
      Type.String({ description: 'Address information: City.', examples: ['Philadelphia'] }),
    ),
    country: Type.Optional(
      Type.String({ description: 'Address information: Country.', examples: ['Japan'] }),
    ),
    email: Type.Optional(
      Type.Union([Type.String({ format: 'email' }), Type.Array(Type.String({ format: 'email' }))], {
        description: 'E-mail address. Multiple values are allowed.',
      }),
    ),
    encoding: Type.Optional(
      Type.Literal('mecard', {
        description:
          '`mecard` encoding. Data format created especially for saving contact details in the QR Code by Japanese company NTT DoCoMo. The resultant QR code is more compact than its `vcard` equivalent, but it can contain only limited number of data fields.\n\nFor more information please refer to: <a href="https://en.wikipedia.org/wiki/MeCard_(QR_code)" rel="noopener noreferrer" target="_blank" >en.wikipedia.org</a>.',
        default: 'mecard',
      }),
    ),
    first_name: Type.Optional(Type.String({ description: 'First name.', examples: ['John'] })),
    house_number: Type.Optional(
      Type.String({ description: 'Address information: House number.', examples: ['123123'] }),
    ),
    last_name: Type.String({ description: 'Last name.', examples: ['Doe'] }),
    memo: Type.Optional(Type.String({ description: 'Short notice.', examples: ['Some note'] })),
    nickname: Type.Optional(Type.String({ description: 'Nickname.', examples: ['JohnD'] })),
    phone: Type.Optional(
      Type.Union(
        [
          Type.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' }),
          Type.Array(Type.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' })),
        ],
        {
          description: 'Phone number. Multiple values are allowed.',
          examples: ['+1-555-3863-999'],
        },
      ),
    ),
    po_box: Type.Optional(
      Type.String({ description: 'Address information: Post Office Box.', examples: ['12'] }),
    ),
    prefecture: Type.Optional(Type.String({ description: 'Address information: Prefecture.' })),
    reading: Type.Optional(Type.String({ description: 'Kana name.', examples: ['John Doe'] })),
    room_number: Type.Optional(
      Type.String({ description: 'Address information: Room number.', examples: ['213'] }),
    ),
    url: Type.Optional(
      Type.Union(
        [
          Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
          Type.Array(Type.String({ format: 'uri', minLength: 1, maxLength: 2083 })),
        ],
        { description: 'Website. Multiple values are allowed.' },
      ),
    ),
    videophone: Type.Optional(
      Type.Union(
        [
          Type.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' }),
          Type.Array(Type.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' })),
        ],
        {
          description: 'Phone number for video calls. Multiple values are allowed.',
          examples: ['+617-403-5552-419'],
        },
      ),
    ),
    zip_code: Type.Optional(
      Type.String({ description: 'Address information: ZIP code.', examples: ['22313'] }),
    ),
  },
  { ref: 'MeCardData', additionalProperties: false },
)

export type MeCardData = Static<typeof MeCardDataSchema>

export const ContactDataSchema = Type.Union([VCardDataSchema, MeCardDataSchema], {
  ref: 'ContactData',
})

export type ContactData = Static<typeof ContactDataSchema>

export const CryptocurrencySchema = Type.Union(
  [
    Type.Literal('bitcoin'),
    Type.Literal('bitcoincash'),
    Type.Literal('ethereum'),
    Type.Literal('litecoin'),
    Type.Literal('dash'),
  ],
  { ref: 'Cryptocurrency', description: 'An enumeration.' },
)

export type Cryptocurrency = Static<typeof CryptocurrencySchema>

export const CryptoPaymentDataSchema = Type.Object(
  {
    address: Type.String({ description: 'Wallet address.', examples: ['1KXi...'] }),
    amount: Type.Optional(
      Type.Number({
        exclusiveMinimum: 0,
        description: 'Decimal value of payment amount.',
        examples: [0.001],
      }),
    ),
    currency: CryptocurrencySchema,
    label: Type.Optional(
      Type.String({
        description: 'Label for the wallet address (e.g. name of receiver).',
        examples: ['John Doe'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'Message that describes the transfer.',
        examples: ['Some message'],
      }),
    ),
  },
  { ref: 'CryptoPaymentData', additionalProperties: false },
)

export type CryptoPaymentData = Static<typeof CryptoPaymentDataSchema>

export const PhoneDataSchema = Type.Object(
  {
    phone: Type.String({
      pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
      description: 'Telephone number.',
      examples: ['+1-701-5554-303'],
    }),
  },
  { ref: 'PhoneData', additionalProperties: false },
)

export type PhoneData = Static<typeof PhoneDataSchema>

export const SMSDataSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'Message template.', examples: ['Hey! Sent by LinQR'] }),
    ),
    to: Type.Union(
      [
        Type.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' }),
        Type.Array(Type.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' })),
      ],
      {
        description: 'Recipient telephone number. Multiple values allowed.',
        examples: ['+1-602-5552-149'],
      },
    ),
  },
  { ref: 'SMSData', additionalProperties: false },
)

export type SMSData = Static<typeof SMSDataSchema>

export const GeolocationUriFormatSchema = Type.Union(
  [Type.Literal('google'), Type.Literal('rfc5870')],
  { ref: 'GeolocationUriFormat', description: 'An enumeration.' },
)

export type GeolocationUriFormat = Static<typeof GeolocationUriFormatSchema>

export const GeolocationDataSchema = Type.Object(
  {
    format: Type.Optional(
      Type.Intersect([GeolocationUriFormatSchema], {
        default: 'rfc5870',
        description:
          'URI format.\n - `rfc5870` data encoded according to <a href="https://datatracker.ietf.org/doc/html/rfc5870" rel="noopener noreferrer" target="_blank" >RFC5870 standard</a>\n - `google` data encoded according to <a href="https://developers.google.com/maps/documentation/urls/android-intents" rel="noopener noreferrer" target="_blank" >Google Maps standard</a>',
      }),
    ),
    latitude: Type.Number({
      minimum: -90,
      maximum: 90,
      description: 'Location latitude.',
      examples: [40.689274],
    }),
    longitude: Type.Number({
      minimum: -180,
      maximum: 180,
      description: 'Location longitude.',
      examples: [-74.044586],
    }),
  },
  { ref: 'GeolocationData', additionalProperties: false },
)

export type GeolocationData = Static<typeof GeolocationDataSchema>

export const IconsSchema = Type.Union(
  [
    Type.Literal('icon://appstore'),
    Type.Literal('icon://bitcoin'),
    Type.Literal('icon://calendar'),
    Type.Literal('icon://ethereum'),
    Type.Literal('icon://facebook'),
    Type.Literal('icon://github'),
    Type.Literal('icon://gitlab'),
    Type.Literal('icon://globe'),
    Type.Literal('icon://googleplay'),
    Type.Literal('icon://gps'),
    Type.Literal('icon://heart'),
    Type.Literal('icon://instagram'),
    Type.Literal('icon://link'),
    Type.Literal('icon://linkedin'),
    Type.Literal('icon://mail'),
    Type.Literal('icon://phone'),
    Type.Literal('icon://photo'),
    Type.Literal('icon://pinterest'),
    Type.Literal('icon://snapchat'),
    Type.Literal('icon://tiktok'),
    Type.Literal('icon://tumblr'),
    Type.Literal('icon://twitter'),
    Type.Literal('icon://vimeo'),
    Type.Literal('icon://vkontakte'),
    Type.Literal('icon://wallet'),
    Type.Literal('icon://whatsapp'),
    Type.Literal('icon://wifi'),
    Type.Literal('icon://youtube'),
  ],
  { ref: 'Icons', description: 'An enumeration.' },
)

export type Icons = Static<typeof IconsSchema>

export const IconSchema = IconsSchema

export type Icon = Static<typeof IconSchema>

export const StorageSchema = Type.String({
  ref: 'Storage',
  pattern: 'storage://(\\S+)',
  description:
    'Resource locator for the image pre-uploaded to the API i.e. image identifier prefixed with `storage://`. To upload or determine image identifier refer to the `images` endpoints documentation.\n\n**Note:** The pre-uploaded variant is the most effective image usage method thanks to the caching mechanisms and is preferred to be used in the case of a high-volume repetitive requests.',
})

export type Storage = Static<typeof StorageSchema>

export const URLSchema = Type.String({
  ref: 'URL',
  format: 'uri',
  minLength: 1,
  maxLength: 65536,
  description:
    'URL of the image to be placed on the QR Code. The image must be publicly available. The maximum file size is 1MiB (1,048,576 bytes). The allowed file formats are:\n* `image/svg+xml` (`Content-Type: image/svg+xml`)\n* `image/jpeg` (`Content-Type: image/jpeg`)\n* `image/png` (`Content-Type: image/png`)\n* `image/gif` (`Content-Type: image/gif`)\n\n**Note:** The external URL image variant may significantly downgrade API performance. The external image must be transferred via network and processed before it can be used as part of the QR Code, what introduces significant delays. Consider using another method if you expect low response times.',
})

export type URL = Static<typeof URLSchema>

export const EmbeddedImageSchema = Type.Object(
  {
    modules: Type.Optional(
      Type.Boolean({
        description:
          'This property determines whether the QR Code modules located under the image area are visible or not. It can be useful for cleaning the background of a partially transparent or non-square image.',
        default: true,
      }),
    ),
    uri: Type.Union([IconSchema, StorageSchema, URLSchema], {
      description:
        'Resource locator for requested image. It is possible to choose from:\n* the name of the icon from the predefined set of icons\n* the ID of the file stored at the LinQR storage\n* the external URL from which the image will be downloaded',
    }),
  },
  { ref: 'EmbeddedImage', additionalProperties: false },
)

export type EmbeddedImage = Static<typeof EmbeddedImageSchema>

export const FormatSchema = Type.Union(
  [
    Type.Literal('svg'),
    Type.Literal('png'),
    Type.Literal('pdf'),
    Type.Literal('ps'),
    Type.Literal('jpeg'),
    Type.Literal('webp'),
  ],
  { ref: 'Format', description: 'An enumeration.' },
)

export type Format = Static<typeof FormatSchema>

export const OutputFileSchema = Type.Object(
  {
    filename: Type.Optional(
      Type.String({
        pattern: '^[\\w.@() -]{1,255}$',
        description: 'Output filename.',
        default: 'qrcode',
      }),
    ),
    format: Type.Optional(
      Type.Intersect([FormatSchema], { default: 'svg', description: 'Output file format.' }),
    ),
  },
  { ref: 'OutputFile', additionalProperties: false },
)

export type OutputFile = Static<typeof OutputFileSchema>

export const ECLevelSchema = Type.Union(
  [Type.Literal('L'), Type.Literal('M'), Type.Literal('Q'), Type.Literal('H')],
  { ref: 'ECLevel', description: 'An enumeration.' },
)

export type ECLevel = Static<typeof ECLevelSchema>

export const SizeSchema = Type.Object(
  {
    error_correction: Type.Optional(
      Type.Intersect([ECLevelSchema], {
        default: 'M',
        description:
          'Error correction level for generated QR Code. Correction mechanism allows to restore some encoded data if it is partially unreadable (e.g. physically damaged). Literals correspond to amount of data (QR Code area) which can be restored:\n* `L`: approx. 7%\n* `M`: approx. 15%\n* `Q`: approx. 25%\n* `H`: approx. 30%\n\nHigher correction level causes in bigger (more data modules) resulting QR Code. **Note:** If image is embedded in the QR Code, `H` correction level is chosen automatically and overrides user input.\n\nFor more information please refer to: <a href="https://www.qrcode.com/en/about/error_correction.html" rel="noopener noreferrer" target="_blank" >QRCode.com</a>',
      }),
    ),
    quiet_zone: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Default size of margin with background color around the generated QR Code. This length is expressed as number of modules of the Code. Recommended value is 4, but most readers allow you to read the code with smaller or zero margin.\n\nFor more information please refer to: <a href="https://www.qrcode.com/en/howto/code.html" rel="noopener noreferrer" target="_blank" >QRCode.com</a>.',
        default: 4,
      }),
    ),
    width: Type.Optional(
      Type.Integer({
        minimum: 100,
        maximum: 2500,
        description:
          'Width (and height, as the QR Codes are squares) in pixels of the generated image. If the requested value is `float` it will be casted to nearest `int`.',
        default: 200,
      }),
    ),
  },
  { ref: 'Size', additionalProperties: false },
)

export type Size = Static<typeof SizeSchema>

export const BackgroundStyleSchema = Type.Object(
  {
    color: Type.Optional(
      Type.String({
        description:
          'Background color for QR Code. If value is not specified, background area is removed resulting in transparent or white (for output formats not supporting transparency) background depending on chosen file format.',
        examples: ['#c2fce6'],
      }),
    ),
  },
  { ref: 'BackgroundStyle', additionalProperties: false },
)

export type BackgroundStyle = Static<typeof BackgroundStyleSchema>

export const InnerEyeShapesSchema = Type.Union(
  [
    Type.Literal('circle'),
    Type.Literal('cushion'),
    Type.Literal('default'),
    Type.Literal('diamond'),
    Type.Literal('dots'),
    Type.Literal('heavyround'),
    Type.Literal('horizontal_lines'),
    Type.Literal('leaf'),
    Type.Literal('left_eye'),
    Type.Literal('lightround'),
    Type.Literal('right_eye'),
    Type.Literal('shield'),
    Type.Literal('sieve'),
    Type.Literal('star'),
    Type.Literal('vertical_lines'),
  ],
  { ref: 'InnerEyeShapes', description: 'An enumeration.' },
)

export type InnerEyeShapes = Static<typeof InnerEyeShapesSchema>

export const InnerEyeStyleSchema = Type.Object(
  {
    color: Type.Optional(
      Type.String({
        description:
          'Base color for inner QR Code eyes. If this value is not specified, the inner eyes are styled according to the modules color configuration.',
        examples: ['black'],
      }),
    ),
    shape: Type.Optional(
      Type.Intersect([InnerEyeShapesSchema], {
        default: 'default',
        description:
          'You can choose from following inner eye shapes:\n\n|Value | Preview|\n|---:|:---|\n|`circle`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAACdElEQVR4nO3bSW4TQRTG8T+wY5AgLIIIWYWYHbBFiXICRgkhseEkyGE4ABGXiJhWzGcAhWFFbkAWmCCGVWJYdCzFlo3jTtf3quPvJ72NN6/eq3Z1u1wNZmZmZmZmZmZmZmZmZmZmZmZmZmaV2Rc9gBFNAOeBBjAJHNz6/A+wBqwCn4BWyOj2qAZwH/gAbAJ/h8QmsALcA2YDxrtnLABvGN7wYfEamBePvdamgafsvvG98RiYEtZRS1co1u+qm9+JH8ANWTU1c5d0jd8ebWBRVFNtPETT/O2xJKmsBlRXfr9oCurL2iWKJSFqAtrAteRVZmoa+E5c8zvRYkyfjp4R3/xOPEpca3YWiG96b8wlrTgzb4lveG+8SlpxRmaJvfH+LxoJ6+5rvzohcIt8d2FvRg9A4SPxV/qgeJew7iwcZ2dbylGxARxLVn0f6iXoXEDOURwAzioTqpshv8mVcEaZTD0BJ8T5yphUJlNPwCFxvjKOKJPlvB6PBfUE/BbnK+OnMpl6Ar6K85WxpkymnoBVcb4yvkQPIKUJ/EOsi/ob0AI+i3OOYoXiTyKZiKeg5wE5d+pF9AAUTpPndnQbmElYd1aqOHJYdYzF1d8xT3zDe+NC0ooz9IT4pndiOXGtWTpF2nOgO41vwMnEtWbrIvEHs64mrzJzi8RNwG1BfbWwhL75DySV1UgTzXLUxlf+QJcpboqpmr8OXJdVU1NTFGc1q27+MmP8tFPGHMVxwd0sS23gJWP4I6tKM8Ad4D3FdvGwpm9QHLBqUoO9nVyPCA5ylO4XtQ9vff6L7he110NGZ2ZmZmZmZmZmZmZmZmZmZmZmZmYW6x9vJn78f9r/5gAAAABJRU5ErkJggg==" alt="circle inner eyes shape" title="circle inner eyes shape preview"> |\n|`cushion`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAACSElEQVR4nO3bPW4TURSG4RdDCQEhUcACCCnBXQqQ0rAI1gSrYAf0SFCTBBr+GjroACnpkALFeLBjYaPJxOe7Ut5HGimKFZ+T+2XuiRNfkCRJkiRJkiRJkiRJkiRJOjeXi+vtAbvAL+A78Lu4/ioTYBt4DNwCvlQVvlJVaOY28Hz28THwDthfuD4AJwV93AGmC9cucHP22JOC+n9dqiwG3KNb5FU2Ecq6xV7V46cR9QapDmAC/AC2BnzNkFCGLvayI+DGiufeiOoAAF4BD0c+xxFwSBcGdIt9H7g28nlfA49GPkfzntEN3xavpxv8vv9pUl2Q+U9ti8p7M4DTyntLzICzDOIK5QMYMnfACfA2UPd/DihefMgEAG1uQ5GeDGDOAMIiPSWGMLQ3iCMDGHJ3QGuD+JDA4kMuAGhrG3qTKmwAnVgvBtCJ9ZIawtDOII4NYMjeAa0M4sgr4F4yAGhjG4r2kA4guQX2oj2kA5iG60O4h/QQ/sn4fyOOdQxc5wIO4W3yiw9wFbibKp4MoIXtpxfrxQA6FzKAB8Hay2IBJP8c3cIA7sUGceoOaGUA92KDOBVAS/t/L9KTAcwZQFikp9Qbs1oawL3IIE7cAa0N4F5kECcCaHH76ZX3ZgCnlfdWfUYMzucV8KYOaJQHkDiiNHQAVx5RKh/E1QHsAO/XPN7CIb0d4OOIeoNUb0GLt3jVMdWvs+vFwufWhTKlMIDqO2CP7qzwPvCZ4LsRlkzofgWdAt+Al9l2JEmSJEmSJEmSJEmSJEmSzuQPiB+iRrGkHEcAAAAASUVORK5CYII=" alt="cushion inner eyes shape" title="cushion inner eyes shape preview"> |\n|`default`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAuUlEQVR4nO3bsQlCARAFwVPs6xdhHZZmEXZmYmiiyC3CTAPvYOObAQAAAAAAAAAAAPiZ0/LedWaO5c1PPWbmvjV22Rp6OWbmtrz5jbUA560h3hMgJkBMgJgAMQFiAsQEiAkQEyAmQEyAmAAxAWICxASICRATICZATICYADEBYgLEBIgJEBMgJkBMgJgAMQFiAsQEiAkQEyAmQEyAmAAxAWICxLb/hB/Le9/4hxsBAAAAAAAAAAAA3nkCLnsFM1ox7dEAAAAASUVORK5CYII=" alt="default inner eyes shape" title="default inner eyes shape preview"> |\n|`diamond`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAABeklEQVR4nO3aO0ptMRhA4eWjE1sdg+AcLogjsHEaDkVnY6Fg5RQuVnaCcxC02IqWgiH5H+uD0ybZLJJ92AQkSZIkSZIkSZIkSZIkSZKG2Zk83yVwNnjMa+D/4DHLugHeB/9egdOZDzHS7uoFDHAE3JM0QoUAkDhClQCQNEKlAJAwQrUAkCxCxQCQKELVAJAkQuUAkCBC9QAQPEKHABA4QpcAEDRCpwAQMEK3ALBFuANOVi8EegYAOAYeCLATugaAIMdR5wAQIEL3ALA4ggE2yyIY4NuSCHszJwOegQvgcPK8v3UAvAG3syacvQOe2G5FvEyeN6wVR5ARflj1DjDCp5UvYSOw/l9Q+wirA8AW4Zzthls7EQLAdrfzHw13QpQA0PQ4ihQAGkaIFgCaRYgYABpFiBoAmkSIHAAaRIgeAIpHyBAACkfIEgCKRsgUAApGyBYAikXIGAAKRdhfvYA/+PqKejV43MfB40mSJEmSJEmSJEmSJEmSJM3yATM2Vjf/WCn/AAAAAElFTkSuQmCC" alt="diamond inner eyes shape" title="diamond inner eyes shape preview"> |\n|`dots`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAFIUlEQVR4nO2b228VRRjAf0oV2hMtxQYbNN4tgUKtJAKKGgPxwTv4YOKdYJqghieJfwHqs2lqfAcFbUIwxivXqAkmhMbEVNSIxcSeVEzaHkSUtnF9+LZhz7Jnd+fjnD2375fMQ5P+zuzMnDPzzTezYBiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGYRiGUTYuq3L9bcCDwB1ADsgDh4DvE7wu4BHgZv/vX4FPgfEEbyWwHlgC/A18B+wH/lE8e92zFfgT8CLKAaA7wskBg8B0hDMNDPj/E2YpcLBEXaeB/jK1qW4YJLozgmUSWBNwFgLDKbzjQHvAW+t/VpI3UPZW1ihbSe6MuZIHOnxvn4O313cWIdNSWq/hfwltyE8+bYd4wBvA/Y6OB9wLvOXo/AG0Vqz1NcATuHfkKPCuwnsH+E3hPVax1kdweZaVAX0K5ybgAYW3HrhB4WmeUU3WAxAVoaShKyMH4CqlpyLrAcgrnFkk+nFl2Hdd+V3hqMl6AA4qnK+AzxTeJ8A3Ck/zjHXFftwWxUeBTmDKwZkErgE2Otb1RQXbXTN0k25j5AHvB7wXUzoe8HzA25PSmQBuL3Nba5Y1yHqQ1PkLQt6rwEyMMw28HHIWALsT6hoD7ipj++qCDmSTNcqFjphB5uC4WHw5sIviKWkK2Aksi/Ee9z87OICjwA4kzVEV5lWrYuBfJEpp88t84Fvgc+Bj4FwJbwr5Vl+BDOJZ4DCy6H4N/FfCm0BCzPlIiuIkMiD7gJ8vuTV1xkLgI0pPCQVkzg/TB/wU4/0I9EZ4m/3PLOXtpTiB19DkSJfV9JA5f44+4K8UzhmKB2FbyrqOo98o1hVpUtHBNWE5Mt3EffPD5QTQAqwgftEOl4ZPSXcRfZgSV3YBzzk6HvAMEkm5ONPAtRVrfQRZL8JPAZscnRuBK5Ffggse8BCy6KZlHjCCHFVmQtapiFsVTjtwt8K7B7ha4d2mcNRkPQBavIycS/FUZD0AvyicArI/cOUoEhG5onnGukGzCO8EnnV0POBp4D1H5zywuGKtrxEGcItKliFh6AkHbwQJQ3twC0PfrmC7a4YcsulJ0yHBxFovMqUkOQUk/p/jlZR1HUNSIk1BO7L9L9UZk0jsH6aX+F/CCHL7LcwLxJ8nDKGLmOqedcjthR+Qb+4h4DXkMKUULcgmawhJaeeBD5E5vyXG6wS2+3UU/DoHkXC1KVmE3NsJXh2ZRTKbG2O8FcgON5hcKyALbk+Mt8n/7NmAdwp403+WpmItyTfW9nDxgcw24hfVGWTOD9IKfJBQVx5YXcb21TRLSX8kuTvgbU7peMicD3L7O6nz58oE0ReCG44DpO9IDznJ6iQ+nx8uZ5B4/knHug5XsN01wUrcOsRDFs3XFd524IjCi1tHyk5c1FAJNiic+9C9SPIwEmW5sgEJZzMh61zQEoXTAtyp8Fah+4Jdr3DUZD0AZ5XeWEYO6BJ4arIeAM1BxynkeqIrR5A9hiuZHcZUg1bcX9DYgawDrovpOmST5eKMc/Heo+HoJ32HjHHh0lRc7ihchnyng+QbeMGypSItrkHSpKQnKL4u2E66LOoxihNrq/3PSvKaIhUdpB95JyuqM74k+qJsDhm8qEOd80gnRqWUuyl9K3sceKlMbXKm2i9qtyJx9yqk4/LIdcGkOHwx8qL2Lf7fJ5EXtU8neD1+fdchL2oP+/U15YvahmEYhmEYhmEYhmEYhmEYhmEYhmEYhmEYhmEYhmE0HP8DPs5w2PDzewAAAAAASUVORK5CYII=" alt="dots inner eyes shape" title="dots inner eyes shape preview"> |\n|`heavyround`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAACBklEQVR4nO3bTU4UURSG4bedMGljnChMWIcQ1DUorMGBRqeuQsIKcBGgJg4cmICwDUj8m2iihg5N1EGlGHTSgS7rnnOx3yc50z733K9TqequC5IkSZIkSZIkSZIkSZIkSb0ZZC9giuvAPWAZWARuAddm/IzfwFfgM3AEvAd+9LjG/84A2ABeAyPgT881Al4B69T7xUuzBhzS/6ZPqwNgNWSyK+ARcErc5rd1BjwPmK9qW8Rv/GRtFp+yUs/I3/y2nhSetTprwJj8jW9rDKwUnbgiA+AD+Zs+WYfMyd3RBvmbPa0eFpy7Gm/I3+hptVtw7ioMKfOQ1VeNaJ7Cw8z6eP+v7gMLwT1nsUBzgxAmOoDl4H5dhK4xOoCl4H5dhK4xOoAbwf26uBnZLDoATTCAZAaQzACSGUAyA0hmAMkMIJkBJDOAZAaQzACSGUCy6AC+B/fr4ltks+gAPgX36+JjZLPoAI6D+3VxFdbY2RA4If/P97n9U/4n8C645yzeEnyGIOMuaDuh52W9zF5AlD3yLzeTdcCcvJoIzeGIml7OPQXuFJ24Qk/J3/i2HheetVqb5G/+i+JTVi7riNIYjyidWyH2zMA+c3jNv8iA5v38Xco8rJ0AO8CDqIEuo9bbriFwl+ZF2SXgNt0Oan+h+f2pPaj9q8c1SpIkSZIkSZIkSZIkSZIk1eYvBAZ02jBVOVEAAAAASUVORK5CYII=" alt="heavyround inner eyes shape" title="heavyround inner eyes shape preview"> |\n|`horizontal_lines`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAACqElEQVR4nO3bz2pTQRTH8W80caMVRU1QXFhc6LJWNz6AFPEBShE3/nkaEZHSF7D1CcRFfQE34p+VttVdKrQ0EbQuTFLrYlIpFy8lwTnnmPw+cBZZnTln7p3MneSCiIiIiIiIiIiIiIiIiIiIiIiIiMg/U/EeAFADLgJHjfP+AD4DXeO8YTSABeArsOsUbWAeqGeuNZwrwBf8Gl+MdWAqa8WBNIjV/P2TMBZ3wgL+zS6L+Yx1h1DDd80/KNr9MZo5ZJmMtNs5YZxzECeBScuE1hNgvdUcxoRlMusJWDfON4ym9wBye4f/Wl8WbzLWHcYc/o0ui9mMdYdRARbxb3YxnuYsOpoq8Ajo4d/4LvCwPyZz3odxl4E7pKMJ66fQTdKavwisGOf+w2XW91kDlknNaGC3K/sFbJAm4JNRznBuAqv4L0ErwEzmWsN5AOzg3/y92AHuZ604kGukLz7vphejA0xnrDuMF/g3uyyeZ6w7hOOkK8270WXxkxE/C5rE+Lh3QEeAC5YJrSdg1zjfMEzHaP0gNgG0iHsXdIBTwLZVQus74Dvw0jjnIJYxbL6XaWJ+EXcYo39G3CPWg1gPuJu14oBmSMcA3s3/CNzIXGsp79PQw8B14Co+h3GvgVf9zy68T0MvAbdIx9GnjXNvkSa9DXwwzu2uCjwmxg8yPdKPQ94Xo5kK8Az/xhdjCf8l2cRt/JtdFnMZ6w7jPf6NLou3GesO4Sz+TT4oGtmq/wvro4hzxvmGcd4ymfUE/A/nLN+8B5BTjbTv9l5myqKF8XbU+g7okragUS2RngtGWp30L2nvq70YTeBMxrpDmSLWJDQZo6PoPXXSO1me3wkt4AmOV36ER+8q6dWlY8Z5t0kvao/8mi8iIiIiIiIiIiIiIiIiIiIiIiIiY+M3pp7y7rq742gAAAAASUVORK5CYII=" alt="horizontal_lines inner eyes shape" title="horizontal_lines inner eyes shape preview"> |\n|`leaf`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAB1UlEQVR4nO3bMU4UYRjG8T8TKJylADwCF7Ai3gGuQGej0Zgt5RaewFhqQ7yANYSC0MsFMJFGKCRRi8EQ1y1gw77Ph/v/JV/9fDvPzM7MZl+QJEmSJEmSJEmSJEmSJEm6N0vpDUyxCmwBm8D69VoDuqL8z8CHoqxmjICXwBFwBfwKrrdz/qx/Wa4Mm6IDxsAesBHeS0SygJ7hUt8J7iEuVUAHfAS2Q/nNqLqxTRrjwQcyBfTAm0BukxIFPAMeB3KblChgN5DZrOoCRsCT4symVRfwlPy7R1OqC9gszmtedQHrxXnNs4Cw6gIeFec1L/UmrGsWEGYBYRYQZgFhFhBmAWEWEGYBYRYQZgFhFhBmAWHVBVwW583ie2VYdQHnxXmzKN2jBfzrvy7gtDhvFqV7rJ4PGDGcYSvFubd1xTCLUHavqr4CLoCT4sy7OKb4QSHxGPo+kHlb79IbqNADX8lOwUxbZyzQnwbG5A/45Ho110/cmA74RP6g/1n7tDmwOFc9bZSwzwJ99UzqgNdk7glnDF87C3fmT9MDL4BD5jum+gM4AJ7TyFnfYvs9N4PaG9wMa9/1kfknw0vfOfAN+MIwh/wQfhCUJEmSJEmSJEmSJEmSJEmaxW+/AwgA5EQ11gAAAABJRU5ErkJggg==" alt="leaf inner eyes shape" title="leaf inner eyes shape preview"> |\n|`left_eye`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAABjElEQVR4nO3bOy5EcRiG8cdE4Va4LMEGVGIPVEqJTikSJa0VSPQoqaxAqSBhA6xAQiMUk6A4RMYo+d5/4vklU79nzpO5nMkckCRJkiRJkiRJkiRJkiRJ+jUj6QP4wRSwCMwDMx+PaaBXtH8OnBRtNWMS2ASugD7wFnzs//FzHTBaOfaDHrAN7AKz4WOJSAaYoHuprwSPIS4VoAecAsuh/WZUfbB9t40nH8gEmAB2ArtNSgTYAOYCu01KBFgPbDarOsAksFC82bTqAEvkrz2aUh1gvnivedUBZor3mmeAsOoA48V7zUtdCeuDAcIMEGaAMAOEGSDMAGEGCDNAmAHCDBBmgDADhBlg2FPlmAGGPVaOGWCYAcLuKscMMKgPXFYOGmDQDfBcOWiAQYfVgwb4cg8cV48a4Mse8FI9aoDOGXCQGDZAd/LX6G7QK/efA9wDW8AqgbeeT//tn8p94Jruw/aI4In/VB3gAhgr2nql+1nhEXgAbunuQy79ni9JkiRJkiRJkiRJkiRJklToHRIyRdubyX/yAAAAAElFTkSuQmCC" alt="left_eye inner eyes shape" title="left_eye inner eyes shape preview"> |\n|`lightround`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAABZ0lEQVR4nO3bMUpDQRRG4aNYmHQi6jIUt6BuRAlkOxJcjbgFyTKSKLY2QizSBR/ow3f/MZ4Ppr4zc3iEFAOSJEmSJEmSJEmSJEmSJEm/Zi88fwzcAOfAGXBQNPcDWAJz4BF4L5rblCnwAqzDawVMBj5rcx7IX/z2mg164oZMyV9219r5L2HM5pNPX3TXWgKjwU7/hf3KYWx+cE+KZ/7EKXBdObA6wEXxvD5K91gd4Kh4Xh/HlcOqA6T/d3xH6R6rA2iLAcIMEGaAMAOEGSDMAGEGCDNAmAHCDBBmgDADhBkgzABhBggzQJgBwgwQZoAwA4QZIMwAYQYIM0BYdYB18bw+SvdYHeCteF4fr5XDqgPMi+f18Rf22NuIth9oLIDDwU7fiAn5i+5atwOeuykz8pe9ve4HPXGDJmzeZKUvfgHcDXzWTukHEyPgCrgk81D7GXjinz7UliRJkiRJkiRJkiRJkiRJO+cTqys8yEZ91fkAAAAASUVORK5CYII=" alt="lightround inner eyes shape" title="lightround inner eyes shape preview"> |\n|`right_eye`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAABiUlEQVR4nO3bPy5EYRxG4UNUaLAAhR1IWIAFSFSisgCRsAGlUjIbkKhEJbEAPZ2eHUhGM9OQobgEmYJi/N4vcZ7k1u+dOZP5l3tBkiRJkiRJkiRJkiRJkiRpYqaK97aBjaKtEfAE9N+Pe+AWGBTtN6kHvAaPZ7oIe8DcHz/WJqUDfD0egUNg+k8f8Q+i42FLwAlwCcymTuI/B/iwCZwTei4M0NkE9hPDBvh0ROCD2QCfFoHd6lEDfGeAsFVgvnLQAN/NAGuVgwYYt1I5ZoBxC5VjBhhngLDS3wIGCDNAmAHCDBBmgDADhBkgzABhBggzQJgBwgwQZoCw6gDD4r3mVQfoF+81zwBh1QEeiveaVx3ghu4Scb2rDjAA7oo3m5b4GnoW2GxWIsAp3c0RIhNgCBwHdpuU+iXcA65C201JBRgBOxgh+l/QENgCDvjHnwnpP+NGdG9Hy3S3jt4CL9EzKlZ9o/ZvzALrdFcpL9Jdq7lA3YvlGrgo2pIkSZIkSZIkSZIkSZIkSZqkN+iuaKbXQi61AAAAAElFTkSuQmCC" alt="right_eye inner eyes shape" title="right_eye inner eyes shape preview"> |\n|`shield`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAACxklEQVR4nO3bS2sTURjG8b8piJUmbVWIdiG1uhEFRcGNgmsRbP0ablzrpxDEL+FGXLlQRFE3LSiCeMMLCPWCaK22NUgaXZwzVIekaWzmPEN5fvCSXnnOzHvOJJmZgJmZmZmZmZmZmZmZmZmZmZmZmZmZRbtjmcAW4B5wN35tCY0DM8DvWNPxZ1awCeAy0GBl52fViL/bIxvdBjQEnAQu8u+M71bTwIX4v0PJR92DTYnzBoE6UInfV2ONAtuA7YQZPAHsBfYBA+vMXAZexXob6wvwFZgDfsQCaAGfgJ/rzCytKdY+i1U1WdjWl0CFMBPVO7lTvWH9K64nle5/0lct4ErizF5cIhyyNrQqMI9+tufrO1ArcLvbSr0CIDzhXRPkdnOV0ISkFA0AuC7KXU0Zx1SYrcAi+sNOVotxTMmpVsAScFOU3c4NwpiSUzUA4JYwO++2KljZgEfC7LyHquDUpyL+NkR4OaqcBBDemwwDC4pw5cYvAK+F+ZmXiHY+6GffC3E+hAbIqBswJ84H8RjUDfgmzgfxGNyA8EJARt2AMlz4aCjD1Q1IfvaxjaoyXN2AEXE+hPcAMm6AeAzqBuwQ50M5xiDzAf2p6NnCt7KkdqHf+VnVC97WjpSHoMPC7LxDqmBlA44Is/OOqoKVDTgtzM47pR5AanXC/TfqY39Wy8DOQre4A9UKmBJmt1NBtCKVDSibs+oBpDIONNEfdvLVJNyVnZRiBZwn8Q2wazQAnFMPomhVwjUA9WzvVPMkPkObegVMIj772EUNOJMyUHFbSg04BpwAjsdH1accm8Bj4AFwH7gDfE45AOV9QZnNwP5YB+PjAcLnfwf7lLEEvAOexnoCPAOeA7/6lPFfytCA1QwDY4QTd2OEG2hHCeMeYeUQ2mLluWWOsMNngY/Ae8TXfc3MzMzMzMzMzMzMzMzMzMzMzMzMEvkDAy2wiipG/dkAAAAASUVORK5CYII=" alt="shield inner eyes shape" title="shield inner eyes shape preview"> |\n|`sieve`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAEL0lEQVR4nO3bS4gcRRgA4G+TqFnzMiZGD2p8IQEVDxHUgyIiogdRD3rJQVDxIIgKIioqgidvQiC+UHyBCIISDKIhJgp6SHxgRFEMBpMYTUjIa7N57G7GQ83q4saZ7ma7a+L8H/Rp/5q/q6q3p+vvGkIIIYQQQgghhBBCCCGEEEIIIYQQQgghhBCmzECmvKfgelyFhZiBYfyJTViPrZnOrVEzMuV9Ak93ifkVn2EVVmIEF+BynIE57eNo+2/7sBPfYfOEz5mOq3EpLsGFWCRN/FyM4Xs8387TF9ajVeLYhndwrGD8G5iGs7GlYJtjuLHOTveKAQwpNwFVjnvwTMk2L9bX7ePLcQtaiFkN5FmGk0q2Oa2OE+kkxwQ0MfhwmXRbKWNfHSfSSY4JKHtVVrWgQpvN3UOmVo4JaOoqq/KI/e2Un0UXOdYBM3BIvkfgTs7CjiYTTmsyWduoZq60svf/PzQ8+OSZAFjbQI6yg9n47Seni3BEveuAL3GwYOyYPlmETXS/4ivbVsnYFj7AFwXiduOOmvvas27G59IV2GmQPsWaLjHjV/IGPCjVeR7tEPsTnsKZtfeyg+kZc8/E+1hq8tNYS7onv40VeBzXYrFUxtiDQf+c/6g0oKulwtpO/I5vpAGe0445Kn03rJLqUQfbfzuA/VPfxd72mO5X9Ne4Sypfz8fDWCdVP7u13YVfCsS1cBh31trbHjMoXYlF7+eb1F/A24t5dXa6lyxT72BWPRr/Ms61DliWKW83S5pOmGMCTsZ1GfIWcXrTCXNMwFLpO6AXNf5UmGMCzsmQs6ihphPmmIC5GXIWtavphDkmYEuFNnun/CyOb3dDef6WYwLWSQukokZxb4U8VV78ND4BuZwrlRj26P5svqLd5r0CsePHCB4oEd/CdhkeQ3MblNYEaxy/ILdSKkPAbLwmXdmdBvIH3ISLu8S1pArrRjwrbfbqK7fidamAtkH69584OMN4Abe14xfgZWmA9/wr7mc8J+1+GzcPL7WP1brXj8ba59MXFilWUBs/HsFDBeKO4SvcLf3nLFHsncD4MYpTa+x3z7hdufvzED4s2WaztEWxbD1ocY39niTXzoSynZwl3dfLOE+1ly2zK7SpLFcxrsruuCplgiolj76YgJxv4roZazJZTMBkw00miwmYrC8m4HCFNgcqtBkpGd/SB1sTqVZc+7hCm09Kxm+T9q025kSagBXSNpKiduDVkjneLRl/wrpF8YXRQbwiPbo+WaLdW9J+o7UF47fro3rQNf67HvObVJxbLq2YJ24VGcB9+EjnSup+6deQpJ8dLZfK4BulDVuHJsRuxZs4v4Z+dpXrd8LzcYP0JTkkDdgB6aepRwp+xoBU67kSV0ivOme2P2M5fuzSflDD9/sQQgghhBBCCCGEEEIIIYQQQgghhBBCCCGE8P/2FwwqTO2jDZLdAAAAAElFTkSuQmCC" alt="sieve inner eyes shape" title="sieve inner eyes shape preview"> |\n|`star`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAACrUlEQVR4nO3bzU4UQRiF4RcwEUjAvwWCUVfGwKiJC12gC3bu8RL0urwD78HEoHuMorhBQDBuUIxR48+4qJo0mrGn7YHvdNLnSUh3gOFUzVdV09NMgZmZmZmZmZmZmZmZmZmZmZmZmZnZoRkLzlsCrgN7wOfg7EFmgDv5uBEVeiwqKDsNPMznr4EV4AmwCqwB+0HtmAYWgGvAYv66lH92N6gNAIxEhpFG17uSn2+SCvE8n+8CO/kxb4EvFXMmgTngLHAuHy8AHWA+n/fTzb/7vmLO0KILALBOMdr+Vxf4APwCPgI/8/fHgBPAKHCS+v1aBy7XfGwt0UsQpGWnbgFGgFP5/MzhNOcPj4/gb5YajQ4krflN9TQ6UFGAZ4LMqlajAxWvAdOkdVyRXaZLeh35FBmqmAH7wLYgd5BNgp980BQA0mVm00japCrAC1FumTVFqKoAW6LcMm8UoaoC7Ihyy+wqQlUFkHR2AMmg8AwolN2jOjKqa/FJmnc7egL4Gh2qfDP0Hc29qH6+AeOKYNUSBNVvLUcIH/k9ygLIOt1HKwvQpBkga4sLkLRyBhjaAkwIs/8muQICF6BH1hYXIGnlDJB1uo/WFWCS5rwLBjiOaEaqCjAnyi0zqwh1AQqtKoCkswNIBoVnQKFVBTgvyi0jaZOqAAui3DKSNqkK0BHllpEUwB9NLLTmo4kdmvfkQ2rTfHSoogBXBJlVXY0OVBTgliCzqsXoQMX9mGE6+YO0RveOB7coTefjFPX7dXuIttXStE16GxSb9LYoNunt5POq/zocJ72xms3HOdJ1fm+T3sV/PC58k160ZVInu8BL4AFwD7hBGrlRpoCbwP3chlcH2rUc2I7wGbBE2mS3QvNG2QxpedwDHmmbYmZmZmZmZmZmZmZmZmZmZmZmZmZWy28+jGSBQsfw7QAAAABJRU5ErkJggg==" alt="star inner eyes shape" title="star inner eyes shape preview"> |\n|`vertical_lines`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAACgklEQVR4nO3bTUtUURzH8a81boKwB3OiRRFBYSvTltEupFcQ0S7spUSLkAjxDUS9gR7eRU/uMqgIMghzIorIUZsW5w6M15y596T3jPr9wAE3vzn3nt/MdXP/IEmSJEmSJEmSJEmSJEmStGX2p74AYBA4C5wEWsDPgrmhLFcHfgPLBXPHs9wQ8B34U+Zid5M6MAt8Ixx8e70GrnfJXQSeAc2OTBN4CoxvkhkAbgBzub0awAww8n+3svNcAD6z/jDy6yFQy+VuAStdMk1gKpepAY967LUAjG3h/fW1Or0Pv72mO3JXgbUCmTVgsiN3r+BeC+yRX8IsxQ6kBawCo4T/VW9L5OazzPnsM4rmZrbxvvvCIBuf+b3WbeByyUwLuATcKZlpZNdYmX1VbgacAQ6VzIwDExF7TUTkDgOnI/aKVnUBRyIyw4SDKetoZG44IhOt6gIGIjNV5ypTdQHKsYDELCAxC0jMAhKzgMQsIDELSMwCErOAxCwgMQtIzAISs4DELCAxC0jMAhKzgMQsIDELSMwCErOAxCwgMQtIzAISq7qAVmSm6lxlqi5gKSKzSHhruayvkbnFiEy0qgt4T3g9vYwX2SrreUSuAXyI2GtHmaH4+/orwDnCsMV8idwbwpdrlHIDGve38b77xghhHKjIgdztyE1SbERpFbjSkZsuuNcn4NgW32vfGqN3CQ/YOKQ3xfrpyPxqAjdzmRph4K/X4e+ZIb22EcLjqMH6w3gJXOuSGweeEOaC25ll4DFh+vJfBgijr69yey0RHjvJvvmVDiNsokYYXTpAmJ78UjB3EDiV/f0R+FEwVwdOAL+Ad4RHliRJkiRJkiRJkiRJkiRJ0m7wF0L1IwbtR2XgAAAAAElFTkSuQmCC" alt="vertical_lines inner eyes shape" title="vertical_lines inner eyes shape preview"> |',
        examples: ['dots'],
      }),
    ),
  },
  { ref: 'InnerEyeStyle', additionalProperties: false },
)

export type InnerEyeStyle = Static<typeof InnerEyeStyleSchema>

export const GradientStopSchema = Type.Object(
  {
    color: Type.String({ description: "Stop's color." }),
    offset: Type.Integer({ minimum: 0, maximum: 100, description: "Stop's offset." }),
  },
  { ref: 'GradientStop', additionalProperties: false },
)

export type GradientStop = Static<typeof GradientStopSchema>

export const LinearGradientSchema = Type.Object(
  {
    angle: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 360,
        description:
          'Gradient angle (direction) in degrees. By default, horizontal gradient is applied. To reverse color direction use value of 180. Vertical gradients are indicated by values of 90 and 270. You can choose any angle value within the given range.',
        default: 0,
      }),
    ),
    stops: Type.Optional(
      Type.Array(GradientStopSchema, {
        minItems: 2,
        description:
          'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
        default: [
          { color: 'black', offset: 0 },
          { color: 'black', offset: 100 },
        ],
      }),
    ),
    type: Type.Optional(Type.Literal('linear', { default: 'linear' })),
  },
  { ref: 'LinearGradient', additionalProperties: false },
)

export type LinearGradient = Static<typeof LinearGradientSchema>

export const RadialGradientSchema = Type.Object(
  {
    stops: Type.Optional(
      Type.Array(GradientStopSchema, {
        minItems: 2,
        description:
          'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
        default: [
          { color: 'black', offset: 0 },
          { color: 'black', offset: 100 },
        ],
      }),
    ),
    type: Type.Optional(Type.Literal('radial', { default: 'radial' })),
  },
  { ref: 'RadialGradient', additionalProperties: false },
)

export type RadialGradient = Static<typeof RadialGradientSchema>

export const GradientSchema = Type.Union([LinearGradientSchema, RadialGradientSchema], {
  ref: 'Gradient',
})

export type Gradient = Static<typeof GradientSchema>

export const ModuleShapesSchema = Type.Union(
  [
    Type.Literal('arrow'),
    Type.Literal('circle'),
    Type.Literal('classic'),
    Type.Literal('default'),
    Type.Literal('heart'),
    Type.Literal('heavyround'),
    Type.Literal('horizontal_lines'),
    Type.Literal('lightround'),
    Type.Literal('sharp'),
    Type.Literal('sieve'),
    Type.Literal('vertical_lines'),
  ],
  { ref: 'ModuleShapes', description: 'An enumeration.' },
)

export type ModuleShapes = Static<typeof ModuleShapesSchema>

export const ModuleStyleSchema = Type.Object(
  {
    color: Type.Optional(
      Type.Union([Type.String(), GradientSchema], {
        description: 'Base color for QR Code modules.',
        examples: ['#000'],
        default: 'black',
      }),
    ),
    shape: Type.Optional(
      Type.Intersect([ModuleShapesSchema], {
        default: 'default',
        description:
          'You can choose from following module shapes:\n\n|Value | Preview|\n|---:|:---|\n|`arrow`| <img src="data:image/png;base64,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" alt="arrow modules shape" title="arrow modules shape preview"> |\n|`circle`| <img src="data:image/png;base64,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" alt="circle modules shape" title="circle modules shape preview"> |\n|`classic`| <img src="data:image/png;base64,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" alt="classic modules shape" title="classic modules shape preview"> |\n|`default`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAB9klEQVR4nO3doW4UURhA4QPZmtUUUQMC3gCNLwIeAoPqE4DiDep5A3zRaASqFcVAAgYEWAyIFej5S+ew5HzJyD93dk9yxc3MLqzrFPjV9ee6ebXvM1dVAFkBZAWQFUBWAFkBZAWQFUBWAFkBZAWQbYDjwdxX4N1g7hx4M5ib2AIPB3MfgYvB3APg1mBudIp3NlloZfeZfbbT4Xpnk/XagmQFkBVAVgBZAWQFkBVAVgBZAWQFkBVAVgDZDeBkMLcFjgZzr4G3g7nnwO2FMz+BT4O13jO7x8fA3cHcyDGzk8ZJbIDLwVqXw7VW1RYkK4CsALICyAogK4CsALICyAogK4CsALICyDbMDq22f/tGrsEd9uBAbgPcs2/imhywB5+tLUhWAFkBZAWQFUBWAFkBZAWQFUBWAFkBZBvgw2Bu+mjiIbv3d5f6PJg5YHcgt9QPdi+i/9OmjyZOr0m0tV/UHmkLkhVAVgBZAWQFkBVAVgBZAWQFkBVAVgBZAWRrv6g99ZLlJ5SHwIvBWt+Bb4O5sf/1ZyunTljxpLctSFYAWQFkBZAVQFYAWQFkBZAVQFYAWQFkBZBtgEeDuemzk8+AJ4O5p8CXhTNHwKvBWpPnSffG9C/N13w2dNWrLUhWAFkBZAWQFUBWAFkBZAWQFUBWAFkBZAWQ/QZaWC0Ut4SHpwAAAABJRU5ErkJggg==" alt="default modules shape" title="default modules shape preview"> |\n|`heart`| <img src="data:image/png;base64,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" alt="heart modules shape" title="heart modules shape preview"> |\n|`heavyround`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAFWklEQVR4nO2dS2gdVRjHf3dMNFZjU5uaVKjvIDFUDKJWMaBSHxWx7gRduVBciSAqxZ0rwYW404UgIogriS+KosQHvqiPVoNYFWt91NZX0zYxTZrExZeLl3trZs43c79zZu75wWyS+e7/m/M/987MN+ecAXtqwL3Ax8BhYKnDN3OezpFs5bZazsZ0ZSOwy1gzaBJjvRuM9YLH2oD1xnrBY21At7Fe8FgbEGkiGuCZaIBnrA34x1gveKwN+M5YL3isb8TOAH4AVhnrBssJxnrTiAG3AF3G2kFSAzZn2O8Y8C3wS0G65wN3AiPA6QV9ZjOrgKsUcT8B3yjiRoG1ijin4tG7wIUaEQ8MoSuQPanUe12j53oSHgPeBE5TJhlpQnMVtAH5+YgUgPYydFOhWXQwWgNUJ5tIK1oDYgmjIGJDeiYa4BmtAV6e5juizdEyzvk+oM5BZZwlU8ZxhxQxB7UGfKaMs+R34GdFnPbYPtdqud4+/4VUNcvAQ7gd2270z60HkV8GF71bcQzYA1ytTNAHCfAEMEf6sX1B/jrXGPBjBq0jwP0g1dB7MnzwAlIN/RCYb/h7AlwPXAmsAXoa/jeP9IhPgdeQRsjLuUgpewOwuul/U0gl8xWkozQyiHSc41Ve54BJYAfFXFx0I+0xxPHL/b8C71PAeXSA/5JO274HhnPqbUPK4mlax4CHc2qVgnHcfr52on8Ct9lRaxG4RqlVCvqRg3Q9gV+m1HteofWcUssU7WXoMLrePKLUu8hQyxStAaco43qVcacaapmiNUD7W249CiN4YjHOM9EAz0QDPBMN8Ew0wDPRAM9EAzxTHyDbi0yevhGZSNfzvxFCGUY3n4MUAUNiFtgHbAeeQsrSrEHKsa61Fs12nzLx3Ub5WW5fAX0J8Ai6WkskHyPAtoTlx2IRL2xNgLN8Z9HBnJ0AJ/nOooPpiZehnokGeCYa4JkEOOo7iQyUIUcNswkykCh0ypCjhj0J8LLvLDJQhhw1jAP0AV8SdimiG3jDKEerbRewugsZIrcJKcbdBJxJtmLcYNbWa2AtcF6G/Q6wXKhaZh64GbgL2IrcPKaNzOhGhjC6MgX8qYjLwiwy2X07snjhtPaDttDe3rGIDHvcok0Q+4naKkK9DK0BlwKvIt/KyhKqAXUS4FHfSbST0A0A+SZoRsaVgjIYkADrfCfRLspgAFR4baGyGFBZogGeKctEbY2edY4qtAao7+CUHEnfpQVtjoeVcSq0BnyNXQ/7A9iviPsNXUlhUhHjhZewKVo9liPHxx219lOie44B5DUk7Wz8cdILgytxMjJvOGvjj+XQUpF1ovYSMjrtA1onal+HTEzuJ19j1ZlBGuNt4JMCPg/gCuBapNM0DqtcQJZemESMaj7XbETuxE8sKA+QY3tvWRdw65F78dBLPDAIvEP7vtnTwAN1Mdfgv5GeVGUmsDm/3YYy8MF2HXkAXIxN4y8Bb2kvQ0eVcWXgEkOtUa0BzSuVVAnLY+uznqhdBiyPrRaLcZ6JBnhGa8BioVl0MFoD2jVupuPQGvBRoVl0MBoD9iIrWEUKwNWACWT9NtOHFlWmC1l2Mo05ZNnKfQXpDiFv4RimdSnJo8jY0AngRfLPDegBbkcW8VtH+pw4zXjSUnEH0qhZaiU7yfeyiH5kFLJVbUezmTKA1PtdEnwmh96zjlqVN+BuRYKH0L1wrgs5V/lu4BU36zvhCxQxveieP6ynBM93rQ3QPrLULJNZxOPRthNrQZ6JBngmGuCZKhswn76Lf6pswAHkXQJBU2UDZpABUEFTZQNAXuIz4zuJlai6ATuAy4EXkAnSC37TaeVfbhXk0jAueGoAAAAASUVORK5CYII=" alt="heavyround modules shape" title="heavyround modules shape preview"> |\n|`horizontal_lines`| <img src="data:image/png;base64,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" alt="horizontal_lines modules shape" title="horizontal_lines modules shape preview"> |\n|`lightround`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAADfklEQVR4nO2dPWgUYRCGn5wXEwIiEhFNUDSgQqxUjD9gExURRBsLC638AQttrGwUaytbxUYtLGxsUmlsRWwsLAwaokYMwSAJCokaz2JXiyuS/ebuvnd3bx7Ybudm9h7Yn+GbXYhLH/AC+AXUfKNWbez/DOYcsDdyzlxTiZxvbeR8uSe2AKcOFyDGBYhxAWJcgBgXIMYFiHEBYmIL+BM5X+6JLWAscr7cUwUOB8aMp5uFe8A6YAhYafyNrPQABwxxn4C3hridQK8hLriDtwictiSKzFZsHcrbxnwjlnyWU1AFOGUs0qnDeg3oaWoVbYzfhopxAWJcgBgXIMYFiHEBYlyAGBcgxipgoalVtAZrjTHjFqwCRo1xMflMePe1Bjw35rPEjXYAFwODxoGnJJ3GE8CaDDHfgWckDSsLq4ELwACwYpl9F9Ma76b7Hge6M+SoAa+Bl8YaIeksD2Tcdw54Yk3UB8wT3v0bMuZ7aMj1wJgrKtZT0A6gyxC325hvV8RcUbEKsC7q7YyYL/bCYxN+GyrGBYhxAWJcgBgXIMYFiHEBYlyAGBcgxgWIqQJHgevA+oC4IizM2gy8VxexBFPATYAPxJsMv2IsdixijTG3iQqw0finOI2zqQJ0qKtoYzr8IizGBYhxAWJcgBgXIMYFiHEBYiokT2R5pwg1WqhVSOZi886kuoAW8bEKnAduABsCAnsIa979o5fsS/cgWdI4DVwFbgFbyP7k3omtzTILzBjiQvlC2oyzcIx4Dav7xhpjD2qbKMJF+CzJ6w1KSREEQLI6upQURUBpcQFiXIAYFyDGBYhxAWJcgBgXIMYq4HdTq2hNPmuNUY/NKuANyZhqDKawdUMn09hQXhlizDQyqL0fOEm2QW0r0yQzwpbXSAJsB86QrZc0T/J9m0fAILCP5YfCG+H/oLalY3i5hYWpGQR+EqfTO2I9BQ0b44rAQezzzKEMWwVYpuSLQsxj6/LbUDEuQIwLEOMCxLgAMS5AjAsQ4wLEWAX8aGoVbYxFwCLwuNmFtCtV4EhgzDtgwpivC7gG7CHbR3xmgDvY31N6iOR1lyEf1yn12O4lwjuGc2R772c93Wmsehh7yS32RXibIWYV0G+I609jc01sAdZ81q895Z5CFFlmXIAYFyDGBYhxAWJcgBgXIMYFiCmzgK8kj/u5pswCvpEMQs+qC1mKv1AQtDZPcHmAAAAAAElFTkSuQmCC" alt="lightround modules shape" title="lightround modules shape preview"> |\n|`sharp`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAE7klEQVR4nO2dTYgcRRSAv92MibuKJuQHNQj+EEESiZqD4sm/REQPRghKLvE3QQ+5efXiRbzllqigBw+exIMsYpC9eUkOgQTFiHhYYhSjUTDigpvxUNva29uz0/Wm6tWbqfqgLztb8972V92vq7qrF3Q5BPTL9v82Ndr+9GYGuABsUo5rlnXK8f4BtgMPKMc1i/YRAHA38HWCuCaZThDzG+CrBHFNon0KqlgCnkkU2xQpTkFQivF/pDoCSjFeJtURAKUYA2mKcEUpxqQ7BVVkX4xTnoKgFOPkR0D2xbgHPD7kd84AlyLmcBxXkEMzCzwkaLcAfCtodx+wWdBu6IzdO5IvNcAOZDOUx4Tx5iTxulwFvQhsECZVGEIXAVvI/EolJl3HAYejZpExXQU8AtwVM5Fc6SpgCnglZiK54jMVUYpxBHwEbAH2x0rEEH3tWD7XrV8qJjcqvuOA07iLjeuE8XzGAb8BJ4CdeCZ5lfEpxl0E/I7bEbsDxOsioJI8U2/oO3obl5HxWgJG7e1tDBJwGSd516CGvgJ+YTyKcVNAyN7eRlNAa29vQzJf8lzw9MNTCYjR29uYo0Nvb9IDjgiC/Sxoswd31XVK0NaXjbjB4z3AOYV4AG8CZ4FFpXidmAEOACdxvfFo5Hh7cD3wT+B85Fim2Qm8jbvcqp+6Ygi4EXeKOdOIlZ2AZm9v20IKqPf2tljZCBjU22MIGNTbsxMwi9sRp/G7epIKeBD4EPjLI9ZEC3gS2eWrVMB5QayxEJDywawCRUByioDEFAGJKQISUwQkpghITA/4HDd168NshFxCcxvwfeokanwBvNb2wRvIBlXWB2LWtkVgW/MPmwY+wNgc9oSyHveqhhVM4x49/1Q9nTw5QmNRTFWE39XPJUvuBB6u/6ASMA98p51Npqy4BVwJ6APv6eeSJfupFeP6OKAUYx1WFOO6gFKM9XiV5WLcHAmXYqzDDpaLcVPAPGNyJ2kCOAyrBfSB9/VzyZJngW1tk3GlGOuwHjjUa/ngEk7CvjUazwI3CYJuBu5Y4/MrtD/2uID/qv5rgFs92wD8AfwqaCfhMWlD6VMRw7YfcTsuBNoLtUVYux9wM/BU6iQ0sSYAMluTbFHAE7ibKVlgUcA08HLqJLSwKADgJdzt0onHqoBbgKdTJ6GBVQGQWTH2JdY4oL4tMVox9h0HXADeQjZ4U0dDQB+3Q6R0EbCEW9FzgHADQBW0BFxEvmPWEnARt6rnduF3J0dLQB/527qaAsa2t7ehKWBOmGMlwHRv7zH8auMk8EPjZwvo3T27ClwL/O3Z7jLuBvhnuPeTdmUXstddihnWA09oJmOAo+gd3Z1eW3kQuCHIn1ZYRRcB1wPPx04kV7qOhF+PmkXGdBWwG/dqgEJgfOaCytxMBHwElGIcAR8BpRhHwHc6unWNU0GOr4B7KcU4KJIbMqUYB0QioBTjgEgElGIckB6wV9Dup9CJDGAr8ALwEW5a2YcNwCe4h2B9GItbkrGpXshXvaLMdyV/xccozmwKNzNsxBX4s6xOUirg0ZbvsrYlp9nb2zapgCnc/wRLvZPNCdiE6+3nOiQ4igDQfReGeQH3487Li55JjiJgqyDexAo4JkxyFAFguBhbfjQxJGaX3+YiYB6jy29zEdDH6PLbXASA0eW3OQkw+S6MnASAwWKcmwBzxfhf9zARle6Ajc0AAAAASUVORK5CYII=" alt="sharp modules shape" title="sharp modules shape preview"> |\n|`sieve`| <img src="data:image/png;base64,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" alt="sieve modules shape" title="sieve modules shape preview"> |\n|`vertical_lines`| <img src="data:image/png;base64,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" alt="vertical_lines modules shape" title="vertical_lines modules shape preview"> |',
        examples: ['horizontal_lines'],
      }),
    ),
  },
  { ref: 'ModuleStyle', additionalProperties: false },
)

export type ModuleStyle = Static<typeof ModuleStyleSchema>

export const OuterEyeShapesSchema = Type.Union(
  [
    Type.Literal('circle'),
    Type.Literal('cushion'),
    Type.Literal('default'),
    Type.Literal('diamond'),
    Type.Literal('dots'),
    Type.Literal('heavyround'),
    Type.Literal('horizontal_lines'),
    Type.Literal('leaf'),
    Type.Literal('left_eye'),
    Type.Literal('lightround'),
    Type.Literal('right_eye'),
    Type.Literal('shield'),
    Type.Literal('sieve'),
    Type.Literal('star'),
    Type.Literal('vertical_lines'),
  ],
  { ref: 'OuterEyeShapes', description: 'An enumeration.' },
)

export type OuterEyeShapes = Static<typeof OuterEyeShapesSchema>

export const OuterEyeStyleSchema = Type.Object(
  {
    color: Type.Optional(
      Type.String({
        description:
          'Base color for outer QR Code eyes. If this value is not specified, the outer eyes are styled according to the modules color configuration.',
        examples: ['rgb(0, 0, 255)'],
      }),
    ),
    shape: Type.Optional(
      Type.Intersect([OuterEyeShapesSchema], {
        default: 'default',
        description:
          'You can choose from following outer eye shapes:\n\n|Value | Preview|\n|---:|:---|\n|`circle`| <img src="data:image/png;base64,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" alt="circle outer eyes shape" title="circle outer eyes shape preview"> |\n|`cushion`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAADAElEQVR4nO2dzW7TQBRGTygVrWiRCgJBQanEgg2seAt4eVjQHQISRLtLhfgXgrKwrYS0iOR+o1wn8x3JchN5JjP39I5jd+oZAOeYNK5kN6B2LCAZC0jGApKxgGQsIBkLSMYCkrGAZCwgGQtIxgKSiQqYAC/bfe1Isbga/NAR8LT9eQc4BB622yFwb+b1UPicPnAGvGm3U+Bk5vVr4GN73Avg5rKVD4jdjp4AtxY8dhu4zd9SZkU9AvYDbSjBD+ADFwPbBfst8HXBuibAwbINiAoAuAF8Cpad54DLs6d77y5NW5flO5cHtnvvHfBbazoAewRjoQh4AhwHyy7LHnDUbsO5PTRD4nhuPwI+r6h9j4FX0cLnwe2Z1OTN4jnBOCpfQ4/+f0g1hGOhCBgKZTeNcCycAWVIyQALmOIhKJlwLJSvob+AXeBn9MM3hG3gG7AVKaxkwBZwXyi/KTwgGHzQ74b6PCDGwAJ0pHOhKsAnYmdAOqkCnAHJQ5AzQIyBch0Azfff62Id68wA+EJzPRRCzYBdmr921codhOBDmVkRNQ9Dct9LCKj5RCz33Rmg4QxIxhmQTC8ywAIELEBD7rt6Idaxz+rm4PSF8GSsWUrNjq7xRFwk80sJqHEYsoBkeiWgxiGoSJ+dAXF6lQE1CuhVBpggpQSMCtWzToxLVGIBcYr0uZSAIr8Na4YzIJleZYAFBPHNuDi9uRk3ob7gQ9PnM7WSEgJqHH465L5bgIYFJNMLATVeA3TIfXcGaDgDknEGJCP33dPTNdKnp4+pN/jQ9P29UoEqoObhp0OKQYkMqB0pBs4AHWdAMqkCnAEegtKRYuDH1eikPa7mBAcfmhicRgsrAnwCnhKOhSLA4/+UcCwsoAwpAjwETfEQlEw4Fspz/VeZAX1/eHdYgB9fv6aPr/cCDhcJLeCgLGHSsc5LmFxj2s5/segSJiNWuILGhGasHRJYN2XDkGJRanKuCeL/EUvGApKxgGQsIBkLSMYCkrGAZCwgGQtIxgKSsYBkLCCZP0zz1k/jrAleAAAAAElFTkSuQmCC" alt="cushion outer eyes shape" title="cushion outer eyes shape preview"> |\n|`default`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAABHElEQVR4nO3dwQkCMRBA0VmxBEux923CUuxhLcBbXPiwvgc5BoZ8yHW2mTmGzK0e4N8JEBMgJkBMgJgAMQFiAsQEiAkQEyAmQOy+eO89M68zB7mA58w8Vi4eC2f/fd7L2WfhLX1BMQFiAsQEiAkQEyAmQEyAmAAxAWICxASICRATICZATICYADEBYgLEBIgJEBMgJkBMgJgAMQFiAsQEiAkQEyAmQEyAmAAxAWICxASICRATICZATICYADEBYgLEBIgJEBMgJkBMgJgAMQFiAsQEiAkQEyAmQEyAmAAxAWICxASICRATICZATICYADEBYgLEtlnbqG2Jz7elJT6rATiJLygmQEyAmAAxAWICxASICRATICZATICYALEPTyEjD8+c2woAAAAASUVORK5CYII=" alt="default outer eyes shape" title="default outer eyes shape preview"> |\n|`diamond`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAACGUlEQVR4nO3cPYoUYRhF4VONyWCmbkTBHRgZuAhxS2Ig6h4MJnESTQXdiJqJmWOiIDI/Ve/3Vt1p6zzQSUF91NzTDc0EPTHuBHgLPGo4a3emwfsdf9BIAMdvUA3g+E0qARy/0dIAjt9sSQDHX8HcAI6/kjkBHH9F1wVw/JVdFcDxN3BZAMffyEUBHH9D/wboHv8T8K3prJvuPnB35IAT4B1w3vR6DRxGHujInFLbCXD8DuUAjt+jHKBz/Ffsc3wYCOA7v0cpQNdgb4BnwM+m83ajI4DjDxgN4PiDRgI4foNqgI84fotqgC84fos9f228EQwQZoAwA4QZIMwAYQYIM0CYAcIMEGaAMAOEGSDMAGEGCDNAmAHCDBBmgDADhBkgzABhBggzQJgBwgwQZoAwA4QZIMwAYQYIM0CYAcIMEGaAMAOEGSDMAGEGCDNAmAHCDBBmgDADhBkgzABhBggzQI8DcK96o8ZMwHPgYfWAym+Eng498v9jAl4w9nurBijqGN8ARV3jG6Cgc/zzWxs//LE7AC+Bp03nnYGfgLla3/nAe+A2xZv3FmC18SkesKcAq44//b641Ffgc+WvOUJ3gAdNZ50BT4Affy5UA2i5D8Bj4PvfF/1XxDYuHB8MsIVLxwcDrO3K8cEAa7p2fDDAWmaNDwZYw+zxwQDdFo0PBui0eHwwQJfS+GCADuXxwQCjhsYHA4wYHh/gFyPfwSvWO6+sAAAAAElFTkSuQmCC" alt="diamond outer eyes shape" title="diamond outer eyes shape preview"> |\n|`dots`| <img src="data:image/png;base64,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" alt="dots outer eyes shape" title="dots outer eyes shape preview"> |\n|`heavyround`| <img src="data:image/png;base64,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" alt="heavyround outer eyes shape" title="heavyround outer eyes shape preview"> |\n|`horizontal_lines`| <img src="data:image/png;base64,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" alt="horizontal_lines outer eyes shape" title="horizontal_lines outer eyes shape preview"> |\n|`leaf`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAADQ0lEQVR4nO2dzUtUURiHn3sdzD4oTIOoEKN2YRAloi1q06LatYmgoLYhQVD9Fe3b9QVFVLsgyoTatSmI2liUO4lidKESZpgtTgMqTY5nrvMb7/09cEDGee99532YO/ecC+dNWDnrgAHgENAD7AZ2AO3AeqAt4piFJanxfSXgBHABOAZsXLWMzCJS4BwwCsx7rMqoSjfwqgkSzPWodgnqA54A26r832TEvwT0A8PAhgbnUkiWCugG3gAdjU+lmKRL/r6Fi99QFgo4CxwV5VFYKpegEvCJMKkyDaTyDTiJiy+hIuC8MokikxDWdsrAJnEuhaQEHCab4peBL8BUBsdaixwg8g7yCvVNp+/9PXmtC3t55SkR9SsB++s46UXgRh3xhSclzH5juI+LXzcpsDMy9nqWiRSVFNgaEVcG3mWcSyFJCY8RV8pnlnmYYGojBVoj4iazTqSopMTdPs5lnUhRSZd/i1lNLECMBYixADEWIMYCxFiAGAsQYwFiLECMBYixADEWIMYCxFiAGAsQYwFiLECMBYixADEWIMYCxFiAGAsQYwFiLECMBYixADEWIMYCxFiAGAsQYwFiLECMBYixADEWIMYCxFiAGAsQYwFiLECMBYixADEWIMYCxFiAGAsQYwFiLECMBYixADEWICYlbv/PlqwTyQExNZlPgZ8RgVsiYvJOe0TMTArMRATuxdvVLyQB9kTEzaTARERgB6FngAkcJG4P7vEUGIs86dXIuDxyLTJuDOAu8d0zBuvJOidcIr5+t6H+FiYPCF/BIv0mJISG1g+pr3aXE0L3vJcZJDVB2NY+7zurbybchMRc85dyJCFsXz+O21g1mimgMwVmgSFxMkXkOTBbWYq4o8ykoNyExc08R4ibTJiV8xHYB8xV1i9+E34HTslSKhaDwIelLybAM5qg0X3Oxwv+c8veBXxvgiTzOr4Bu6oVv0IfMN0EyeZtTAO9yxW/Qi/BljrpvIwyMFBr8St0AcNNkPxaH0PUcNmpRgKcIfSbV3+QtTZGgNNktEbWQug7/5gwhVZ/uGYdk8Aj4Dg1Pm+PsdMK9BNWQHsIk7ftQCfQRlxvyrXED8Jj3DLwFRgF3gNvgdfAr5Uc7A/Qbot3JiFddgAAAABJRU5ErkJggg==" alt="leaf outer eyes shape" title="leaf outer eyes shape preview"> |\n|`left_eye`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAACu0lEQVR4nO3dO4sTUQCG4XfGwTvCemm0WdFOFEVB1EIbLdRWbBS0tbASW/+AjZXdWmlhKwiLW1hpoeKlUtHFQhEkaQyKF9a1mATWYEzmzMl87p7vgWGXTc7kcF4ym0kgk1HdCuAgsA/YCWwFNgMTwCpgZcA+k5WNeL8COA6cB44Ca8Y2I/tDDpwFZoF5b2PZBpoE7v8HE1zS26BD0H7gDrBpwO0Wyd8CHABmgNUNzyVJ/QEmgcfAhuankqa87/cbePEbtTDAGeCIaB7J6h2CCuA15UmVNaj3DDiBF1+iF+CcchIpyyjf22kBa8VzSVIBHCLO4reAt0Anwr4Woz0EvoK8RL3T6ZvdBx/1jb2l6i4B61cAu2o86AXgeo3xycspz35D3MKLX1sObAkcezXmRFKVA+sDxrWAZ5HnkqSc8mPEqt4w5MMEG00OLA8Y9zn2RFKVE/bycS72RFKVD7+LjZMDiDmAmAOIOYCYA4g5gJgDiDmAmAOIOYCYA4g5gJgDiDmAmAOIOYCYA4g5gJgDiDmAmAOIOYCYA4g5gJgDiDmAmAOIOYCYA4g5gJgDiDmAmAOIOYCYA4g5gJgDiDmAmAOIOYCYA4g5gJgDiDmAmAOIOYCYA4g5gJgDiDmAmAOIOYCYA8SzLGDMvAPEMxEw5psDxJEB2wLGOUAkewn7Du62A8RxOXDcBweo7yJwKnDsOwcIk1Fe0Po2cK3Gfp5nhH0NfRt4WuOBF7N1wHbCjvn9DocGsPo6wEYfgnSmgR8OoDMF5T8TH4Ka9wrYAcz5GaBxhe5VSPwMaN4McIzuujtAsz5Rvm3xvvcHH4Ka8wU4yYLFBwdoSpvysPOo/wYHGL97wG7gwaA71LmUrbfB20vgNEOu01b860arrEN5hjvV/flr2AAHqO4r8J3ygqYfgVngBfAEeAj8rLKz3wLiZ6g+K7yLAAAAAElFTkSuQmCC" alt="left_eye outer eyes shape" title="left_eye outer eyes shape preview"> |\n|`lightround`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAADG0lEQVR4nO2du05UURSGvzNyTYg6VCoVRhMKUFvt9REMRhutJFYa1BAfwQfQh1CJrdbGUkfACNEKBivx0gjirdhMIFxn9hn4z+X/kpVpZs9Ze33nzJy9JzkroXXOAReB88AQcAw4AlQiPivP/AW+A5+BD8Br4CVQ24+D9QK3gGngn2PXmALGgJ6oSm8iAa4CixmYWN5iAbjSesnX6QeeZ2AieY9JoNpi7TkJfMxA8kWJOWCwleLXM5B00aLejIR+fObvZ8yxy9dRgr/zDyImdxJwLQPJlSVGG0VP1l57gU/A8Z3smLZSB04By43V6w1c/INkALgO61fAO2BElk45mQGGE8LezhtxMmVlpIOwsZaGJcL+x2r6fHJFJ3CGiFXuBi4BPCPul/w3cA/oSpFA3ukC7hNqEVPDJwDvIwff3f/55YYJ4mo4DfA1YuAXyn3mb6abuDouVYC+iAPWgF+p0y4OK8DbiHF9FaAjYuByxJii8zNiTGfZ/kbMHBYgxgLEWIAYCxBjAWIsQIwFiLEAMRYgxgLEWIAYCxBjAWIsQIwFiLEAMRYgxgLEWIAYCxBjAWIsQIwFiLEAMRYgxgLEWIAYCxBjAWIsQIwFiLEAMRYgxgLEWIAYCxBjAWIsQIwFiLEAMRYgxgLEWIAYCxBjAWIsQIwFiLEAMRYgxgLEWIAYCxBjAWIsQIwFiLEAMRYgxgLEVAjPvm+V3nYnUgBiarIKkY9dx4+v30iqx9cvRhywCtxOnXZxGAeORoyrQ7oWJhOU+0roBh6QooVJQrD3MEUS3whtsMrW0KGL0MQn5sxvcCcBzhLX/cGkZ7hCaEcypc6khNSAmcY64JEyk5LyGNZbGfYQ+ggPyNIpF/PAaWClcQUs475gB8k4ofPSFiaJu51yNB9Pt3cSqBLabquTLGrM0sRt6yBhhaZOtmixsFbbphjEV0I7Y7aV4jeo4t+EdsRT0q2WGSVcPuqJ5C3mgcsR9d6WHmCMsOejnljWowbcJGzU7Umy91u2MEzoBH0BGAJOAIeBQxGflWf+AD8INyyzwCvgBaFXfNP8B5XIpZvJELpPAAAAAElFTkSuQmCC" alt="lightround outer eyes shape" title="lightround outer eyes shape preview"> |\n|`right_eye`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAACzUlEQVR4nO3dPWsUQQDG8f+uckZQLE4hIATBWFgYiC+gnS+NjRZWASt7bQQ/haViq2KjX0BRCFYRYkIETaEoIgERFA8VDl8wnsWwcBzG3M1N9uGY5wdX5MJshvyT3btZuCmADjaIH8B3oAV8AN4CL4BF4Anwa5CDFThASm3gIXALeAD87mdQx48NebwBzhP+yB1A+JgFJtb65fsUVI8WcBaY6/2GA9SnDZwC5rufdIB6fQIOAyvVE6VuLlnaBdyk68LsAPU7CcxUX/gUpPEa2A+s+j9AYx9wGnwKUroAPgUptYFmbIDPwLO08xkZ24FJoJngWMch7u31/QQ/fJQVwEHgLsMtU1z2NSBOB1givJy8NMRxphxgeNeBe5Fj9zhAGlcjx+12gDSWCCueg2o6QBrVDZhBjTlAOl8ixjhAQqsRYwoHEHMAMQcQcwAxBxBzADEHEHMAMQcQcwAxBxBzADEHEHMAMQcQcwAxBxBzADEHEHMAMQcQcwAxBxBzADEHEHMAMQcQcwAxBxBzADEHEHMAMQcQcwAxBxBzADEHEHMAMQcQcwAxBxBzADEHEHMAMQcQcwAxBxBzADEHEHMAMQcQcwAxBxArifv09E2pJ5KrEvgZMW5H6onkqiRsTjmoSfrYos/WVxL5mcfAdOK5ZKkE3keOvZJyIrkqgXeRY2eAi+mmkqcSeD7E+GuEbTwO4WtClIKwkczjBMdqET7C/VuCY42iaSI29imABmFXpG2pZ2TrKwl7oD9STyRX1VLEbeksMlZdODcDL4G9wrlkqVrT+UO4DpwTziVL3Ytqy8BRwjKD1aT3tfsEsEjY+dlq0Hs/YAU4Q9jp02rwrxsy88AJ4GPNc8nSWnfEFoAjwGyNc8nS/+5sfQXuAK+AKdLsn2s9+rm1uAzcAJ4CWwgX6sZGTionMSuYDeAYYQX0AOHN2ziwExgDtiabXQb+AiDyHBLM60ATAAAAAElFTkSuQmCC" alt="right_eye outer eyes shape" title="right_eye outer eyes shape preview"> |\n|`shield`| <img src="data:image/png;base64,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" alt="shield outer eyes shape" title="shield outer eyes shape preview"> |\n|`sieve`| <img src="data:image/png;base64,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" alt="sieve outer eyes shape" title="sieve outer eyes shape preview"> |\n|`star`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAEzUlEQVR4nO2dXW8VRRjHf22Rt8YXKKikjda2Ri5AiN6Al0a9hoDei4l+AVED+gn0WqPfgURvhQveIUZoFY3y1tYYMRpL1LagFM7x4tmm0LSV3flP59lz5pdM0p50/zsz/5nd2WfOPu0AmmSS0Zm6Au1ONiAx2YDEZAMSkw1ITDYgMdmAxGQDEpMNSEw2IDHZgMRkAxJT1YBJYFpZkZozjfVJaaoa0AkMAK8BR2jfiOo54C3gaaCjqkizYtl3l8YgcBA4H6BXl3IOOIANwFneCNCrfOAxFmYA2A+cBGYcdFhomQFOAG8DTy3S5hMpDGhgI38pHgZ2A58Alx105v2WS8DHwC7gof9p41DRF8tuQBO77JThccyQj4BTwFTg+RVlCputH2Id/ljJNn0Qcv6O4oeqDAPPBRzfiU3rrcAWYDPQX3y2iYAb2zyawDVgHBgDfgS+By4UvzcCtEeAbVUPDjUA7DI0GqixEKuAPmAj0FOU9cXn3cBK5lZxDeAWthz8F5goynXgd+CX4nM1Q9ilNYjQKbw/tAI15j3C+y9Y4GTsVjrmNA4MmMFWO+3GOuA2gf2niAWtAF4U6NSNl4CuUBFVMO5lkU6deEUlFHoJagJXVJWpEWNo+k4i0sQestqFPkT9ptwPeEGo5R1ZW5UG7BRqeUfW1jwDqrFDJaQIRcwyjUUOQ+IqdaAL+BtYqxBTzoBuFo+XtxKDiDof9JvyW8R6HtmqFFMbIK2cU1wbsFms55FnlGJqA/rFeh7pV4plA8rTrxRTLkMptNYC/wg1PbEGW26rtkrlM6AD6BVreqIPYedDnO+Gboig6YWNasFsQDl61IIxDFgfQdMLtTBAXklHyAdXDAPWRND0giwGNEsMA1ZF0PTCSrVgNqAc2YDEyNsWwwDlk7U35G2LYcCtCJpekLcthgExvoXshWxAYmphwM0Iml64oRaMYcAfETS9MKEWjGHA9QiaXqiFAXkGlCCGAfJKOkI+uNRbkg0sYNWqK6HV2I3Y7ZbkNVq388H2un9TCqoNGBfreWRcKaY24CexnkfGlGJqA34Q63nkolJMbcB3Yj2PXFCKqQ2QVs4p0kGWX9Aoj9sXNEZo/c4HuAN8oxJTGnBKqOWdMyohpQGyStUAaVtVL2qXzTRVZ3rR9ZtE5FLU5vpkFEdvyh8W6dSJIwqRbEB1vlQJhU6jdk3Y9AiCvKiKGXAW+EugUzf+BL4KFVEY8LlAo658ESqgCEUMIA7RFqwGnsDeuJlNWdkDPIBd8jqxsEATewK/g4UIZphLWzmBbSP+TJwXBwcJTFYVasB54PmA47swA5/l3sStT2KJW5X8im2mjDOXuPVb4CphIZRhYHvVg1cEnBjgUMm/78XS2uwsyjaW74WOTUWZn+vnBhbbOYuloTyNba3eL4cIMACq38Eb3JvCfSHWAXuBz7CRp3p6jF1GgU+BPdhqZykGSZS8++gSFXoXG0nBeTUdlNtYoPEdFs8WfzyFAa/fVYEhLIv4iIMOi12GgffnmbFvuQ2YAh4FXsWegkOmYJ3L18Cb2L1lsopG1VXQJLYM7K5wbCsyjQ3CB8seqP5mXKYk+f+IJSYbkJhsQGKyAYnJBiQmG5CYbEBisgGJyQYkJhuQmGxAYrIBifkP0ugoiAfUwBcAAAAASUVORK5CYII=" alt="star outer eyes shape" title="star outer eyes shape preview"> |\n|`vertical_lines`| <img src="data:image/png;base64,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" alt="vertical_lines outer eyes shape" title="vertical_lines outer eyes shape preview"> |',
        examples: ['lightround'],
      }),
    ),
  },
  { ref: 'OuterEyeStyle', additionalProperties: false },
)

export type OuterEyeStyle = Static<typeof OuterEyeStyleSchema>

export const StyleSchema = Type.Object(
  {
    background: Type.Optional(
      Type.Intersect([BackgroundStyleSchema], {
        default: {},
        description:
          '`background` property allows you to select color of the background of the generated QR Code.',
      }),
    ),
    inner_eye: Type.Optional(
      Type.Intersect([InnerEyeStyleSchema], {
        default: { shape: 'default' },
        description:
          '`inner_eye` property allows you to select shape and color of the inner eyes of the generated QR Code.',
      }),
    ),
    module: Type.Optional(
      Type.Intersect([ModuleStyleSchema], {
        default: { color: 'black', shape: 'default' },
        description:
          '`module` property allows you to select shape and color of the modules of the generated QR Code.',
      }),
    ),
    outer_eye: Type.Optional(
      Type.Intersect([OuterEyeStyleSchema], {
        default: { shape: 'default' },
        description:
          '`outer_eye` property allows you to select shape and color of the outer eyes of the generated QR Code.',
      }),
    ),
  },
  { ref: 'Style', additionalProperties: false },
)

export type Style = Static<typeof StyleSchema>

export const AutoQRCodeSchema = Type.Object(
  {
    data: Type.Union(
      [
        TextDataSchema,
        WiFiDataSchema,
        EmailDataSchema,
        ContactDataSchema,
        CryptoPaymentDataSchema,
        PhoneDataSchema,
        SMSDataSchema,
        GeolocationDataSchema,
      ],
      { description: '`data` property allows you to specify the data stored in the QR Code.' },
    ),
    image: Type.Optional(EmbeddedImageSchema),
    output: Type.Optional(
      Type.Intersect([OutputFileSchema], {
        default: { filename: 'qrcode', format: 'svg' },
        description:
          '`output` property allows you to specify the name and extension (type) of the file returned by the API',
      }),
    ),
    size: Type.Optional(
      Type.Intersect([SizeSchema], {
        default: { error_correction: 'M', quiet_zone: 4, width: 200 },
        description:
          '`size` property allows you to set the values that define the sizes of the generated QR Code.',
      }),
    ),
    style: Type.Optional(
      Type.Intersect([StyleSchema], {
        default: {
          background: {},
          inner_eye: { shape: 'default' },
          module: { color: 'black', shape: 'default' },
          outer_eye: { shape: 'default' },
        },
        description:
          '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
      }),
    ),
  },
  { ref: 'AutoQRCode', additionalProperties: false },
)

export type AutoQRCode = Static<typeof AutoQRCodeSchema>

export const BatchFormatSchema = Type.Union([Type.Literal('zip'), Type.Literal('tgz')], {
  ref: 'BatchFormat',
  description: 'An enumeration.',
})

export type BatchFormat = Static<typeof BatchFormatSchema>

export const BatchOutputFileSchema = Type.Object(
  {
    filename: Type.Optional(
      Type.String({
        pattern: '^[\\w.@() -]{1,255}$',
        description: 'Output filename.',
        default: 'qrcodes',
      }),
    ),
    format: Type.Optional(
      Type.Intersect([BatchFormatSchema], { default: 'zip', description: 'Output file format.' }),
    ),
  },
  { ref: 'BatchOutputFile', additionalProperties: false },
)

export type BatchOutputFile = Static<typeof BatchOutputFileSchema>

export const AutoQRCodeBatchSchema = Type.Object(
  {
    items: Type.Array(AutoQRCodeSchema, {
      description:
        '`items` property allows you to specify an array of QR Codes to generate. The elements of the array must be valid objects analogous to those required for single code generation.',
    }),
    output: Type.Optional(
      Type.Intersect([BatchOutputFileSchema], {
        default: { filename: 'qrcodes', format: 'zip' },
        description:
          '`output` property allows you to specify the name and extension (type) of the file returned by the API',
      }),
    ),
  },
  { ref: 'AutoQRCodeBatch', additionalProperties: false },
)

export type AutoQRCodeBatch = Static<typeof AutoQRCodeBatchSchema>

export const EmbeddedImageMultipartSchema = Type.Object(
  {
    modules: Type.Optional(
      Type.Boolean({
        description:
          'This property determines whether the QR Code modules located under the image area are visible or not. It can be useful for cleaning the background of a partially transparent or non-square image.',
        default: true,
      }),
    ),
  },
  { ref: 'EmbeddedImageMultipart', additionalProperties: false },
)

export type EmbeddedImageMultipart = Static<typeof EmbeddedImageMultipartSchema>

export const SizeMultipartSchema = Type.Object(
  {
    quiet_zone: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Default size of margin with background color around the generated QR Code. This length is expressed as number of modules of the Code. Recommended value is 4, but most readers allow you to read the code with smaller or zero margin.\n\nFor more information please refer to: <a href="https://www.qrcode.com/en/howto/code.html" rel="noopener noreferrer" target="_blank" >QRCode.com</a>.',
        default: 4,
      }),
    ),
    width: Type.Optional(
      Type.Integer({
        minimum: 100,
        maximum: 2500,
        description:
          'Width (and height, as the QR Codes are squares) in pixels of the generated image. If the requested value is `float` it will be casted to nearest `int`.',
        default: 200,
      }),
    ),
  },
  { ref: 'SizeMultipart', additionalProperties: false },
)

export type SizeMultipart = Static<typeof SizeMultipartSchema>

export const AutoQRCodeMetadataSchema = Type.Object(
  {
    data: Type.Union(
      [
        TextDataSchema,
        WiFiDataSchema,
        EmailDataSchema,
        ContactDataSchema,
        CryptoPaymentDataSchema,
        PhoneDataSchema,
        SMSDataSchema,
        GeolocationDataSchema,
      ],
      { description: '`data` property allows you to specify the data stored in the QR Code.' },
    ),
    image: Type.Optional(
      Type.Intersect([EmbeddedImageMultipartSchema], {
        default: { modules: true },
        description:
          '`image` property allows you to set parameters of a custom image (e.g. your company logo, icon etc.) placed in the center of the generated QR Code.',
      }),
    ),
    output: Type.Optional(
      Type.Intersect([OutputFileSchema], {
        default: { filename: 'qrcode', format: 'svg' },
        description:
          '`output` property allows you to specify the name and extension (type) of the file returned by the API',
      }),
    ),
    size: Type.Optional(
      Type.Intersect([SizeMultipartSchema], {
        default: { quiet_zone: 4, width: 200 },
        description:
          '`size` property allows you to set the values that define the sizes of the generated QR Code.',
      }),
    ),
    style: Type.Optional(
      Type.Intersect([StyleSchema], {
        default: {
          background: {},
          inner_eye: { shape: 'default' },
          module: { color: 'black', shape: 'default' },
          outer_eye: { shape: 'default' },
        },
        description:
          '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
      }),
    ),
  },
  { ref: 'AutoQRCodeMetadata', additionalProperties: false },
)

export type AutoQRCodeMetadata = Static<typeof AutoQRCodeMetadataSchema>

export const AutoQRCodeMultipartBodySchema = Type.Object(
  { image: Type.String(), metadata: AutoQRCodeMetadataSchema },
  { ref: 'AutoQRCodeMultipartBody' },
)

export type AutoQRCodeMultipartBody = Static<typeof AutoQRCodeMultipartBodySchema>

export const ContactQRCodeSchema = Type.Object(
  {
    data: ContactDataSchema,
    image: Type.Optional(EmbeddedImageSchema),
    output: Type.Optional(
      Type.Intersect([OutputFileSchema], {
        default: { filename: 'qrcode', format: 'svg' },
        description:
          '`output` property allows you to specify the name and extension (type) of the file returned by the API',
      }),
    ),
    size: Type.Optional(
      Type.Intersect([SizeSchema], {
        default: { error_correction: 'M', quiet_zone: 4, width: 200 },
        description:
          '`size` property allows you to set the values that define the sizes of the generated QR Code.',
      }),
    ),
    style: Type.Optional(
      Type.Intersect([StyleSchema], {
        default: {
          background: {},
          inner_eye: { shape: 'default' },
          module: { color: 'black', shape: 'default' },
          outer_eye: { shape: 'default' },
        },
        description:
          '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
      }),
    ),
  },
  { ref: 'ContactQRCode', additionalProperties: false },
)

export type ContactQRCode = Static<typeof ContactQRCodeSchema>

export const ContactQRCodeMetadataSchema = Type.Object(
  {
    data: ContactDataSchema,
    image: Type.Optional(
      Type.Intersect([EmbeddedImageMultipartSchema], {
        default: { modules: true },
        description:
          '`image` property allows you to set parameters of a custom image (e.g. your company logo, icon etc.) placed in the center of the generated QR Code.',
      }),
    ),
    output: Type.Optional(
      Type.Intersect([OutputFileSchema], {
        default: { filename: 'qrcode', format: 'svg' },
        description:
          '`output` property allows you to specify the name and extension (type) of the file returned by the API',
      }),
    ),
    size: Type.Optional(
      Type.Intersect([SizeMultipartSchema], {
        default: { quiet_zone: 4, width: 200 },
        description:
          '`size` property allows you to set the values that define the sizes of the generated QR Code.',
      }),
    ),
    style: Type.Optional(
      Type.Intersect([StyleSchema], {
        default: {
          background: {},
          inner_eye: { shape: 'default' },
          module: { color: 'black', shape: 'default' },
          outer_eye: { shape: 'default' },
        },
        description:
          '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
      }),
    ),
  },
  { ref: 'ContactQRCodeMetadata', additionalProperties: false },
)

export type ContactQRCodeMetadata = Static<typeof ContactQRCodeMetadataSchema>

export const ContactQRCodeMultipartBodySchema = Type.Object(
  { image: Type.String(), metadata: ContactQRCodeMetadataSchema },
  { ref: 'ContactQRCodeMultipartBody' },
)

export type ContactQRCodeMultipartBody = Static<typeof ContactQRCodeMultipartBodySchema>

export const CryptoPaymentQRCodeSchema = Type.Object(
  {
    data: CryptoPaymentDataSchema,
    image: Type.Optional(EmbeddedImageSchema),
    output: Type.Optional(
      Type.Intersect([OutputFileSchema], {
        default: { filename: 'qrcode', format: 'svg' },
        description:
          '`output` property allows you to specify the name and extension (type) of the file returned by the API',
      }),
    ),
    size: Type.Optional(
      Type.Intersect([SizeSchema], {
        default: { error_correction: 'M', quiet_zone: 4, width: 200 },
        description:
          '`size` property allows you to set the values that define the sizes of the generated QR Code.',
      }),
    ),
    style: Type.Optional(
      Type.Intersect([StyleSchema], {
        default: {
          background: {},
          inner_eye: { shape: 'default' },
          module: { color: 'black', shape: 'default' },
          outer_eye: { shape: 'default' },
        },
        description:
          '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
      }),
    ),
  },
  { ref: 'CryptoPaymentQRCode', additionalProperties: false },
)

export type CryptoPaymentQRCode = Static<typeof CryptoPaymentQRCodeSchema>

export const CryptoPaymentQRCodeMetadataSchema = Type.Object(
  {
    data: CryptoPaymentDataSchema,
    image: Type.Optional(
      Type.Intersect([EmbeddedImageMultipartSchema], {
        default: { modules: true },
        description:
          '`image` property allows you to set parameters of a custom image (e.g. your company logo, icon etc.) placed in the center of the generated QR Code.',
      }),
    ),
    output: Type.Optional(
      Type.Intersect([OutputFileSchema], {
        default: { filename: 'qrcode', format: 'svg' },
        description:
          '`output` property allows you to specify the name and extension (type) of the file returned by the API',
      }),
    ),
    size: Type.Optional(
      Type.Intersect([SizeMultipartSchema], {
        default: { quiet_zone: 4, width: 200 },
        description:
          '`size` property allows you to set the values that define the sizes of the generated QR Code.',
      }),
    ),
    style: Type.Optional(
      Type.Intersect([StyleSchema], {
        default: {
          background: {},
          inner_eye: { shape: 'default' },
          module: { color: 'black', shape: 'default' },
          outer_eye: { shape: 'default' },
        },
        description:
          '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
      }),
    ),
  },
  { ref: 'CryptoPaymentQRCodeMetadata', additionalProperties: false },
)

export type CryptoPaymentQRCodeMetadata = Static<typeof CryptoPaymentQRCodeMetadataSchema>

export const CryptoPaymentQRCodeMultipartBodySchema = Type.Object(
  { image: Type.String(), metadata: CryptoPaymentQRCodeMetadataSchema },
  { ref: 'CryptoPaymentQRCodeMultipartBody' },
)

export type CryptoPaymentQRCodeMultipartBody = Static<typeof CryptoPaymentQRCodeMultipartBodySchema>

export const EmailQRCodeSchema = Type.Object(
  {
    data: EmailDataSchema,
    image: Type.Optional(EmbeddedImageSchema),
    output: Type.Optional(
      Type.Intersect([OutputFileSchema], {
        default: { filename: 'qrcode', format: 'svg' },
        description:
          '`output` property allows you to specify the name and extension (type) of the file returned by the API',
      }),
    ),
    size: Type.Optional(
      Type.Intersect([SizeSchema], {
        default: { error_correction: 'M', quiet_zone: 4, width: 200 },
        description:
          '`size` property allows you to set the values that define the sizes of the generated QR Code.',
      }),
    ),
    style: Type.Optional(
      Type.Intersect([StyleSchema], {
        default: {
          background: {},
          inner_eye: { shape: 'default' },
          module: { color: 'black', shape: 'default' },
          outer_eye: { shape: 'default' },
        },
        description:
          '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
      }),
    ),
  },
  { ref: 'EmailQRCode', additionalProperties: false },
)

export type EmailQRCode = Static<typeof EmailQRCodeSchema>

export const EmailQRCodeMetadataSchema = Type.Object(
  {
    data: EmailDataSchema,
    image: Type.Optional(
      Type.Intersect([EmbeddedImageMultipartSchema], {
        default: { modules: true },
        description:
          '`image` property allows you to set parameters of a custom image (e.g. your company logo, icon etc.) placed in the center of the generated QR Code.',
      }),
    ),
    output: Type.Optional(
      Type.Intersect([OutputFileSchema], {
        default: { filename: 'qrcode', format: 'svg' },
        description:
          '`output` property allows you to specify the name and extension (type) of the file returned by the API',
      }),
    ),
    size: Type.Optional(
      Type.Intersect([SizeMultipartSchema], {
        default: { quiet_zone: 4, width: 200 },
        description:
          '`size` property allows you to set the values that define the sizes of the generated QR Code.',
      }),
    ),
    style: Type.Optional(
      Type.Intersect([StyleSchema], {
        default: {
          background: {},
          inner_eye: { shape: 'default' },
          module: { color: 'black', shape: 'default' },
          outer_eye: { shape: 'default' },
        },
        description:
          '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
      }),
    ),
  },
  { ref: 'EmailQRCodeMetadata', additionalProperties: false },
)

export type EmailQRCodeMetadata = Static<typeof EmailQRCodeMetadataSchema>

export const EmailQRCodeMultipartBodySchema = Type.Object(
  { image: Type.String(), metadata: EmailQRCodeMetadataSchema },
  { ref: 'EmailQRCodeMultipartBody' },
)

export type EmailQRCodeMultipartBody = Static<typeof EmailQRCodeMultipartBodySchema>

export const GenericErrorSchema = Type.Object({ detail: Type.String() }, { ref: 'GenericError' })

export type GenericError = Static<typeof GenericErrorSchema>

export const GeolocationQRCodeSchema = Type.Object(
  {
    data: GeolocationDataSchema,
    image: Type.Optional(EmbeddedImageSchema),
    output: Type.Optional(
      Type.Intersect([OutputFileSchema], {
        default: { filename: 'qrcode', format: 'svg' },
        description:
          '`output` property allows you to specify the name and extension (type) of the file returned by the API',
      }),
    ),
    size: Type.Optional(
      Type.Intersect([SizeSchema], {
        default: { error_correction: 'M', quiet_zone: 4, width: 200 },
        description:
          '`size` property allows you to set the values that define the sizes of the generated QR Code.',
      }),
    ),
    style: Type.Optional(
      Type.Intersect([StyleSchema], {
        default: {
          background: {},
          inner_eye: { shape: 'default' },
          module: { color: 'black', shape: 'default' },
          outer_eye: { shape: 'default' },
        },
        description:
          '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
      }),
    ),
  },
  { ref: 'GeolocationQRCode', additionalProperties: false },
)

export type GeolocationQRCode = Static<typeof GeolocationQRCodeSchema>

export const GeolocationQRCodeMetadataSchema = Type.Object(
  {
    data: GeolocationDataSchema,
    image: Type.Optional(
      Type.Intersect([EmbeddedImageMultipartSchema], {
        default: { modules: true },
        description:
          '`image` property allows you to set parameters of a custom image (e.g. your company logo, icon etc.) placed in the center of the generated QR Code.',
      }),
    ),
    output: Type.Optional(
      Type.Intersect([OutputFileSchema], {
        default: { filename: 'qrcode', format: 'svg' },
        description:
          '`output` property allows you to specify the name and extension (type) of the file returned by the API',
      }),
    ),
    size: Type.Optional(
      Type.Intersect([SizeMultipartSchema], {
        default: { quiet_zone: 4, width: 200 },
        description:
          '`size` property allows you to set the values that define the sizes of the generated QR Code.',
      }),
    ),
    style: Type.Optional(
      Type.Intersect([StyleSchema], {
        default: {
          background: {},
          inner_eye: { shape: 'default' },
          module: { color: 'black', shape: 'default' },
          outer_eye: { shape: 'default' },
        },
        description:
          '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
      }),
    ),
  },
  { ref: 'GeolocationQRCodeMetadata', additionalProperties: false },
)

export type GeolocationQRCodeMetadata = Static<typeof GeolocationQRCodeMetadataSchema>

export const GeolocationQRCodeMultipartBodySchema = Type.Object(
  { image: Type.String(), metadata: GeolocationQRCodeMetadataSchema },
  { ref: 'GeolocationQRCodeMultipartBody' },
)

export type GeolocationQRCodeMultipartBody = Static<typeof GeolocationQRCodeMultipartBodySchema>

export const ValidationErrorSchema = Type.Object(
  {
    loc: Type.Array(Type.Union([Type.String(), Type.Integer()])),
    msg: Type.String(),
    type: Type.String(),
  },
  { ref: 'ValidationError' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Type.Object(
  { detail: Type.Optional(Type.Array(ValidationErrorSchema)) },
  { ref: 'HTTPValidationError' },
)

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const ImageMetadataSchema = Type.Object(
  {
    created: Type.String({ format: 'date-time', description: 'The creation time of the image.' }),
    id: Type.String({
      description: 'Image identifier.',
      examples: ['b550f00b-c9b2-4352-8769-679bc504cf42'],
    }),
    size: Type.Integer({ description: 'Size of the source file in bytes', examples: [13212] }),
    source: Type.String({ description: 'Source file name.', examples: ['example.png'] }),
  },
  { ref: 'ImageMetadata', additionalProperties: false },
)

export type ImageMetadata = Static<typeof ImageMetadataSchema>

export const ImageMultipartBodySchema = Type.Object(
  {
    image: Type.String({
      description:
        'Binary file to be uploaded into LinQR storage. Maximum single file size is 1MiB (1,048,576 bytes).',
    }),
  },
  { ref: 'ImageMultipartBody' },
)

export type ImageMultipartBody = Static<typeof ImageMultipartBodySchema>

export const PhoneQRCodeSchema = Type.Object(
  {
    data: PhoneDataSchema,
    image: Type.Optional(EmbeddedImageSchema),
    output: Type.Optional(
      Type.Intersect([OutputFileSchema], {
        default: { filename: 'qrcode', format: 'svg' },
        description:
          '`output` property allows you to specify the name and extension (type) of the file returned by the API',
      }),
    ),
    size: Type.Optional(
      Type.Intersect([SizeSchema], {
        default: { error_correction: 'M', quiet_zone: 4, width: 200 },
        description:
          '`size` property allows you to set the values that define the sizes of the generated QR Code.',
      }),
    ),
    style: Type.Optional(
      Type.Intersect([StyleSchema], {
        default: {
          background: {},
          inner_eye: { shape: 'default' },
          module: { color: 'black', shape: 'default' },
          outer_eye: { shape: 'default' },
        },
        description:
          '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
      }),
    ),
  },
  { ref: 'PhoneQRCode', additionalProperties: false },
)

export type PhoneQRCode = Static<typeof PhoneQRCodeSchema>

export const PhoneQRCodeMetadataSchema = Type.Object(
  {
    data: PhoneDataSchema,
    image: Type.Optional(
      Type.Intersect([EmbeddedImageMultipartSchema], {
        default: { modules: true },
        description:
          '`image` property allows you to set parameters of a custom image (e.g. your company logo, icon etc.) placed in the center of the generated QR Code.',
      }),
    ),
    output: Type.Optional(
      Type.Intersect([OutputFileSchema], {
        default: { filename: 'qrcode', format: 'svg' },
        description:
          '`output` property allows you to specify the name and extension (type) of the file returned by the API',
      }),
    ),
    size: Type.Optional(
      Type.Intersect([SizeMultipartSchema], {
        default: { quiet_zone: 4, width: 200 },
        description:
          '`size` property allows you to set the values that define the sizes of the generated QR Code.',
      }),
    ),
    style: Type.Optional(
      Type.Intersect([StyleSchema], {
        default: {
          background: {},
          inner_eye: { shape: 'default' },
          module: { color: 'black', shape: 'default' },
          outer_eye: { shape: 'default' },
        },
        description:
          '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
      }),
    ),
  },
  { ref: 'PhoneQRCodeMetadata', additionalProperties: false },
)

export type PhoneQRCodeMetadata = Static<typeof PhoneQRCodeMetadataSchema>

export const PhoneQRCodeMultipartBodySchema = Type.Object(
  { image: Type.String(), metadata: PhoneQRCodeMetadataSchema },
  { ref: 'PhoneQRCodeMultipartBody' },
)

export type PhoneQRCodeMultipartBody = Static<typeof PhoneQRCodeMultipartBodySchema>

export const SMSQRCodeSchema = Type.Object(
  {
    data: SMSDataSchema,
    image: Type.Optional(EmbeddedImageSchema),
    output: Type.Optional(
      Type.Intersect([OutputFileSchema], {
        default: { filename: 'qrcode', format: 'svg' },
        description:
          '`output` property allows you to specify the name and extension (type) of the file returned by the API',
      }),
    ),
    size: Type.Optional(
      Type.Intersect([SizeSchema], {
        default: { error_correction: 'M', quiet_zone: 4, width: 200 },
        description:
          '`size` property allows you to set the values that define the sizes of the generated QR Code.',
      }),
    ),
    style: Type.Optional(
      Type.Intersect([StyleSchema], {
        default: {
          background: {},
          inner_eye: { shape: 'default' },
          module: { color: 'black', shape: 'default' },
          outer_eye: { shape: 'default' },
        },
        description:
          '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
      }),
    ),
  },
  { ref: 'SMSQRCode', additionalProperties: false },
)

export type SMSQRCode = Static<typeof SMSQRCodeSchema>

export const SMSQRCodeMetadataSchema = Type.Object(
  {
    data: SMSDataSchema,
    image: Type.Optional(
      Type.Intersect([EmbeddedImageMultipartSchema], {
        default: { modules: true },
        description:
          '`image` property allows you to set parameters of a custom image (e.g. your company logo, icon etc.) placed in the center of the generated QR Code.',
      }),
    ),
    output: Type.Optional(
      Type.Intersect([OutputFileSchema], {
        default: { filename: 'qrcode', format: 'svg' },
        description:
          '`output` property allows you to specify the name and extension (type) of the file returned by the API',
      }),
    ),
    size: Type.Optional(
      Type.Intersect([SizeMultipartSchema], {
        default: { quiet_zone: 4, width: 200 },
        description:
          '`size` property allows you to set the values that define the sizes of the generated QR Code.',
      }),
    ),
    style: Type.Optional(
      Type.Intersect([StyleSchema], {
        default: {
          background: {},
          inner_eye: { shape: 'default' },
          module: { color: 'black', shape: 'default' },
          outer_eye: { shape: 'default' },
        },
        description:
          '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
      }),
    ),
  },
  { ref: 'SMSQRCodeMetadata', additionalProperties: false },
)

export type SMSQRCodeMetadata = Static<typeof SMSQRCodeMetadataSchema>

export const SMSQRCodeMultipartBodySchema = Type.Object(
  { image: Type.String(), metadata: SMSQRCodeMetadataSchema },
  { ref: 'SMSQRCodeMultipartBody' },
)

export type SMSQRCodeMultipartBody = Static<typeof SMSQRCodeMultipartBodySchema>

export const TextQRCodeSchema = Type.Object(
  {
    data: TextDataSchema,
    image: Type.Optional(EmbeddedImageSchema),
    output: Type.Optional(
      Type.Intersect([OutputFileSchema], {
        default: { filename: 'qrcode', format: 'svg' },
        description:
          '`output` property allows you to specify the name and extension (type) of the file returned by the API',
      }),
    ),
    size: Type.Optional(
      Type.Intersect([SizeSchema], {
        default: { error_correction: 'M', quiet_zone: 4, width: 200 },
        description:
          '`size` property allows you to set the values that define the sizes of the generated QR Code.',
      }),
    ),
    style: Type.Optional(
      Type.Intersect([StyleSchema], {
        default: {
          background: {},
          inner_eye: { shape: 'default' },
          module: { color: 'black', shape: 'default' },
          outer_eye: { shape: 'default' },
        },
        description:
          '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
      }),
    ),
  },
  { ref: 'TextQRCode', additionalProperties: false },
)

export type TextQRCode = Static<typeof TextQRCodeSchema>

export const TextQRCodeMetadataSchema = Type.Object(
  {
    data: TextDataSchema,
    image: Type.Optional(
      Type.Intersect([EmbeddedImageMultipartSchema], {
        default: { modules: true },
        description:
          '`image` property allows you to set parameters of a custom image (e.g. your company logo, icon etc.) placed in the center of the generated QR Code.',
      }),
    ),
    output: Type.Optional(
      Type.Intersect([OutputFileSchema], {
        default: { filename: 'qrcode', format: 'svg' },
        description:
          '`output` property allows you to specify the name and extension (type) of the file returned by the API',
      }),
    ),
    size: Type.Optional(
      Type.Intersect([SizeMultipartSchema], {
        default: { quiet_zone: 4, width: 200 },
        description:
          '`size` property allows you to set the values that define the sizes of the generated QR Code.',
      }),
    ),
    style: Type.Optional(
      Type.Intersect([StyleSchema], {
        default: {
          background: {},
          inner_eye: { shape: 'default' },
          module: { color: 'black', shape: 'default' },
          outer_eye: { shape: 'default' },
        },
        description:
          '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
      }),
    ),
  },
  { ref: 'TextQRCodeMetadata', additionalProperties: false },
)

export type TextQRCodeMetadata = Static<typeof TextQRCodeMetadataSchema>

export const TextQRCodeMultipartBodySchema = Type.Object(
  { image: Type.String(), metadata: TextQRCodeMetadataSchema },
  { ref: 'TextQRCodeMultipartBody' },
)

export type TextQRCodeMultipartBody = Static<typeof TextQRCodeMultipartBodySchema>

export const WiFiQRCodeSchema = Type.Object(
  {
    data: WiFiDataSchema,
    image: Type.Optional(EmbeddedImageSchema),
    output: Type.Optional(
      Type.Intersect([OutputFileSchema], {
        default: { filename: 'qrcode', format: 'svg' },
        description:
          '`output` property allows you to specify the name and extension (type) of the file returned by the API',
      }),
    ),
    size: Type.Optional(
      Type.Intersect([SizeSchema], {
        default: { error_correction: 'M', quiet_zone: 4, width: 200 },
        description:
          '`size` property allows you to set the values that define the sizes of the generated QR Code.',
      }),
    ),
    style: Type.Optional(
      Type.Intersect([StyleSchema], {
        default: {
          background: {},
          inner_eye: { shape: 'default' },
          module: { color: 'black', shape: 'default' },
          outer_eye: { shape: 'default' },
        },
        description:
          '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
      }),
    ),
  },
  { ref: 'WiFiQRCode', additionalProperties: false },
)

export type WiFiQRCode = Static<typeof WiFiQRCodeSchema>

export const WiFiQRCodeMetadataSchema = Type.Object(
  {
    data: WiFiDataSchema,
    image: Type.Optional(
      Type.Intersect([EmbeddedImageMultipartSchema], {
        default: { modules: true },
        description:
          '`image` property allows you to set parameters of a custom image (e.g. your company logo, icon etc.) placed in the center of the generated QR Code.',
      }),
    ),
    output: Type.Optional(
      Type.Intersect([OutputFileSchema], {
        default: { filename: 'qrcode', format: 'svg' },
        description:
          '`output` property allows you to specify the name and extension (type) of the file returned by the API',
      }),
    ),
    size: Type.Optional(
      Type.Intersect([SizeMultipartSchema], {
        default: { quiet_zone: 4, width: 200 },
        description:
          '`size` property allows you to set the values that define the sizes of the generated QR Code.',
      }),
    ),
    style: Type.Optional(
      Type.Intersect([StyleSchema], {
        default: {
          background: {},
          inner_eye: { shape: 'default' },
          module: { color: 'black', shape: 'default' },
          outer_eye: { shape: 'default' },
        },
        description:
          '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
      }),
    ),
  },
  { ref: 'WiFiQRCodeMetadata', additionalProperties: false },
)

export type WiFiQRCodeMetadata = Static<typeof WiFiQRCodeMetadataSchema>

export const WiFiQRCodeMultipartBodySchema = Type.Object(
  { image: Type.String(), metadata: WiFiQRCodeMetadataSchema },
  { ref: 'WiFiQRCodeMultipartBody' },
)

export type WiFiQRCodeMultipartBody = Static<typeof WiFiQRCodeMultipartBodySchema>

export const ByvalueSecurityScheme = {
  description:
    'Connection to LinQR can be made through the <a href="https://www.app.byvalue.org/service/9051" rel="noopener noreferrer" target="_blank" >Byvalue proxy</a>. The use of LinQR API is billed based on actual consumption and price per 1,000 requests. Using Byvalue gives you access to all API functionalities without the need to purchase any subscription. After registering in the Byvalue, an access key is generated that is used to connect to the API. More information about this connection method or pricing can be found directly in the <a href="https://www.app.byvalue.org/service/9051" rel="noopener noreferrer" target="_blank" >LinQR listing in Byvalue</a>.\n\n<a href="https://www.app.byvalue.org/service/9051" rel="noopener noreferrer" target="_blank" ><img width="215" alt="Checkout with Byvalue" src="https://byvalue-static-resources.s3.eu-central-1.amazonaws.com/byvalue-badges/bvlu_btn_dark.png"></a>',
  in: 'header',
  name: 'Byvalue-Token',
  type: 'apiKey',
}
export const RapidAPISecurityScheme = {
  description:
    'The connection to LinQR can be made through a <a href="https://rapidapi.com/linqr-linqr-default/api/qrcode3/" rel="noopener noreferrer" target="_blank" >RapidAPI proxy</a>. RapidAPI is a service that manages the use of API and keys while being an API load balancer. Access is granted on a subscription basis. LinQR subscriptions have different plans: `BASIC`, `PRO`, `ULTRA` and `MEGA`. They differ in the number of available functionalities and can be adjusted to the expected level of service usage. After registering at the RapidAPI, you can generate a key that will be used to authorize the client in the LinQR. More details on usage limits or pricing can be found directly on the <a href="https://rapidapi.com/linqr-linqr-default/api/qrcode3/" rel="noopener noreferrer" target="_blank" >LinQR listing at the RapidAPI Hub</a>.\n\nIf you do not find a plan tailored to your needs in RapidAPI, contact us directly: we can prepare a custom subscription plan according to your needs.\n\n<a href="https://rapidapi.com/linqr-linqr-default/api/qrcode3/" rel="noopener noreferrer" target="_blank" ><img width="215" alt="Connect on RapidAPI" src="https://files.readme.io/7002e7f-c563a12-rapidapi-badge-dark.png"></a>',
  in: 'header',
  name: 'X-RapidAPI-Key',
  type: 'apiKey',
}
