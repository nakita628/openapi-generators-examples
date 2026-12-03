import { t } from 'elysia'

export const TextDataSchema = t.String({
  example: 'https://linqr.app',
  title: 'TextData',
  description: 'Text to be encoded in the QR Code.',
})

export const WiFiSecuritySchema = t.UnionEnum(['WEP', 'WPA', 'nopass'], {
  title: 'WiFiSecurity',
  description: 'An enumeration.',
  default: undefined,
})

export const WiFiDataSchema = t.Object(
  {
    hidden: t.Optional(
      t.Boolean({
        title: 'Hidden',
        description:
          'Hidden network. Set to `true` if the SSID broadcasting is disabled (network is hidden).',
        default: false,
      }),
    ),
    password: t.Optional(
      t.String({
        example: 'Pass!&#^@#*@',
        title: 'Password',
        description: 'Network password. The value is not required for the public network.',
      }),
    ),
    security: t.Optional(WiFiSecuritySchema),
    ssid: t.String({
      example: 'My WiFi network name',
      title: 'Ssid',
      description: 'Network SSID (name).',
    }),
  },
  { additionalProperties: false, title: 'WiFiData' },
)

export const RecipientSchema = t.String({
  format: 'email',
  title: 'Recipient',
  description: 'Email address.',
})

export const EmailDataSchema = t.Object(
  {
    bcc: t.Optional(
      t.Union([RecipientSchema, t.Array(RecipientSchema)], {
        title: 'Bcc',
        description: 'The blind carbon copy recipient.',
      }),
    ),
    body: t.Optional(
      t.String({
        example: 'Example message body for Email QRCode.\n\nRegards,\nLinQR',
        title: 'Body',
        description: 'The message body.',
      }),
    ),
    cc: t.Optional(
      t.Union([RecipientSchema, t.Array(RecipientSchema)], {
        title: 'Cc',
        description: 'The carbon copy recipient.',
      }),
    ),
    subject: t.Optional(
      t.String({
        example: 'Example subject',
        title: 'Subject',
        description: 'The message subject.',
      }),
    ),
    to: t.Union([RecipientSchema, t.Array(RecipientSchema)], {
      title: 'To',
      description: 'The recipient.',
    }),
  },
  { additionalProperties: false, title: 'EmailData' },
)

export const VCardDataSchema = t.Object(
  {
    birthday: t.Optional(t.Date({ title: 'Birthday', description: 'Birthday.' })),
    cell_phone: t.Optional(
      t.Union(
        [
          t.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' }),
          t.Array(t.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' })),
        ],
        {
          example: '+1-453-5825-364',
          title: 'Cell Phone',
          description: 'Cell phone number. Multiple values are allowed.',
        },
      ),
    ),
    city: t.Optional(
      t.String({
        example: 'Philadelphia',
        title: 'City',
        description: 'Address information: City.',
      }),
    ),
    country: t.Optional(
      t.String({
        example: 'Japan',
        title: 'Country',
        description: 'Address information: Country.',
      }),
    ),
    display_name: t.Optional(
      t.String({
        example: 'John Doe',
        title: 'Display Name',
        description:
          'Common name. By default, equals to concatenated `first_name` and `last_name`.',
      }),
    ),
    email: t.Optional(
      t.Union([t.String({ format: 'email' }), t.Array(t.String({ format: 'email' }))], {
        title: 'Email',
        description: 'E-mail address. Multiple values are allowed.',
      }),
    ),
    encoding: t.Optional(
      t.Literal('vcard', {
        title: 'Encoding',
        description:
          '`vcard` encoding. Universal standard for electronic business cards, typically stored as `*.vcf` file. It allows you to encode more types of data compared to its `mecard` equivalent, but it results in a larger QR code.\n\nFor more information please refer to: <a href="https://en.wikipedia.org/wiki/VCard" rel="noopener noreferrer" target="_blank" >en.wikipedia.org</a>.',
        default: 'vcard',
      }),
    ),
    fax: t.Optional(
      t.Union(
        [
          t.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' }),
          t.Array(t.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' })),
        ],
        {
          example: '+1-601-5559-098',
          title: 'Fax',
          description: 'Fax number. Multiple values are allowed.',
        },
      ),
    ),
    first_name: t.Optional(
      t.String({ example: 'John', title: 'First Name', description: 'First name.' }),
    ),
    home_phone: t.Optional(
      t.Union(
        [
          t.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' }),
          t.Array(t.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' })),
        ],
        {
          example: '+1-342-5647-234',
          title: 'Home Phone',
          description: 'Home phone number. Multiple values are allowed.',
        },
      ),
    ),
    last_name: t.String({ example: 'Doe', title: 'Last Name', description: 'Last name.' }),
    latitude: t.Optional(
      t.Number({
        minimum: -90,
        maximum: 90,
        example: 39.97121,
        title: 'Latitude',
        description: 'Location latitude.',
      }),
    ),
    longitude: t.Optional(
      t.Number({
        minimum: -180,
        maximum: 180,
        example: -75.1605564,
        title: 'Longitude',
        description: 'Location longitude.',
      }),
    ),
    memo: t.Optional(
      t.String({ example: 'Some note', title: 'Memo', description: 'Short notice.' }),
    ),
    nickname: t.Optional(
      t.String({ example: 'JohnD', title: 'Nickname', description: 'Nickname.' }),
    ),
    organization: t.Optional(
      t.String({
        example: 'My Organization',
        title: 'Organization',
        description: 'Organization/company name',
      }),
    ),
    phone: t.Optional(
      t.Union(
        [
          t.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' }),
          t.Array(t.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' })),
        ],
        {
          example: '+1-555-3863-999',
          title: 'Phone',
          description: 'Phone number. Multiple values are allowed.',
        },
      ),
    ),
    photo: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        example: 'Base64String...',
        title: 'Photo',
        description:
          'Photo URI. Multiple values are allowed. **Note:** Encoding a photo can lead to a vast QR Code.',
      }),
    ),
    po_box: t.Optional(
      t.String({
        example: '12',
        title: 'Po Box',
        description: 'Address information: Post Office Box.',
      }),
    ),
    region: t.Optional(
      t.String({
        example: 'Philadelphia',
        title: 'Region',
        description: 'Address information: Region.',
      }),
    ),
    revision: t.Optional(
      t.Date({ title: 'Revision', description: 'vCard revision/last modification date.' }),
    ),
    source: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        title: 'Source',
        description: 'URL pointing to vCard file itself.',
      }),
    ),
    street: t.Optional(
      t.String({
        example: 'Cambridge St',
        title: 'Street',
        description: 'Address information: Street.',
      }),
    ),
    title: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        example: 'Assistant',
        title: 'Title',
        description: 'Job title. Multiple values are allowed.',
      }),
    ),
    url: t.Optional(
      t.Union(
        [
          t.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
          t.Array(t.String({ format: 'uri', minLength: 1, maxLength: 2083 })),
        ],
        { title: 'Url', description: 'Website. Multiple values are allowed.' },
      ),
    ),
    videophone: t.Optional(
      t.Union(
        [
          t.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' }),
          t.Array(t.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' })),
        ],
        {
          example: '+617-403-5552-419',
          title: 'Videophone',
          description: 'Phone number for video calls. Multiple values are allowed.',
        },
      ),
    ),
    work_phone: t.Optional(
      t.Union(
        [
          t.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' }),
          t.Array(t.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' })),
        ],
        {
          example: '+1-234-7745-789',
          title: 'Work Phone',
          description: 'Work phone number. Multiple values are allowed.',
        },
      ),
    ),
    zip_code: t.Optional(
      t.String({
        example: '22313',
        title: 'Zip Code',
        description: 'Address information: ZIP code.',
      }),
    ),
  },
  { additionalProperties: false, title: 'VCardData' },
)

export const MeCardDataSchema = t.Object(
  {
    birthday: t.Optional(t.Date({ title: 'Birthday', description: 'Birthday.' })),
    city: t.Optional(
      t.String({
        example: 'Philadelphia',
        title: 'City',
        description: 'Address information: City.',
      }),
    ),
    country: t.Optional(
      t.String({
        example: 'Japan',
        title: 'Country',
        description: 'Address information: Country.',
      }),
    ),
    email: t.Optional(
      t.Union([t.String({ format: 'email' }), t.Array(t.String({ format: 'email' }))], {
        title: 'Email',
        description: 'E-mail address. Multiple values are allowed.',
      }),
    ),
    encoding: t.Optional(
      t.Literal('mecard', {
        title: 'Encoding',
        description:
          '`mecard` encoding. Data format created especially for saving contact details in the QR Code by Japanese company NTT DoCoMo. The resultant QR code is more compact than its `vcard` equivalent, but it can contain only limited number of data fields.\n\nFor more information please refer to: <a href="https://en.wikipedia.org/wiki/MeCard_(QR_code)" rel="noopener noreferrer" target="_blank" >en.wikipedia.org</a>.',
        default: 'mecard',
      }),
    ),
    first_name: t.Optional(
      t.String({ example: 'John', title: 'First Name', description: 'First name.' }),
    ),
    house_number: t.Optional(
      t.String({
        example: '123123',
        title: 'House Number',
        description: 'Address information: House number.',
      }),
    ),
    last_name: t.String({ example: 'Doe', title: 'Last Name', description: 'Last name.' }),
    memo: t.Optional(
      t.String({ example: 'Some note', title: 'Memo', description: 'Short notice.' }),
    ),
    nickname: t.Optional(
      t.String({ example: 'JohnD', title: 'Nickname', description: 'Nickname.' }),
    ),
    phone: t.Optional(
      t.Union(
        [
          t.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' }),
          t.Array(t.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' })),
        ],
        {
          example: '+1-555-3863-999',
          title: 'Phone',
          description: 'Phone number. Multiple values are allowed.',
        },
      ),
    ),
    po_box: t.Optional(
      t.String({
        example: '12',
        title: 'Po Box',
        description: 'Address information: Post Office Box.',
      }),
    ),
    prefecture: t.Optional(
      t.String({ title: 'Prefecture', description: 'Address information: Prefecture.' }),
    ),
    reading: t.Optional(
      t.String({ example: 'John Doe', title: 'Reading', description: 'Kana name.' }),
    ),
    room_number: t.Optional(
      t.String({
        example: '213',
        title: 'Room Number',
        description: 'Address information: Room number.',
      }),
    ),
    url: t.Optional(
      t.Union(
        [
          t.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
          t.Array(t.String({ format: 'uri', minLength: 1, maxLength: 2083 })),
        ],
        { title: 'Url', description: 'Website. Multiple values are allowed.' },
      ),
    ),
    videophone: t.Optional(
      t.Union(
        [
          t.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' }),
          t.Array(t.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' })),
        ],
        {
          example: '+617-403-5552-419',
          title: 'Videophone',
          description: 'Phone number for video calls. Multiple values are allowed.',
        },
      ),
    ),
    zip_code: t.Optional(
      t.String({
        example: '22313',
        title: 'Zip Code',
        description: 'Address information: ZIP code.',
      }),
    ),
  },
  { additionalProperties: false, title: 'MeCardData' },
)

export const ContactDataSchema = t.Union([VCardDataSchema, MeCardDataSchema], {
  title: 'ContactData',
})

export const CryptocurrencySchema = t.UnionEnum(
  ['bitcoin', 'bitcoincash', 'ethereum', 'litecoin', 'dash'],
  { title: 'Cryptocurrency', description: 'An enumeration.', default: undefined },
)

export const CryptoPaymentDataSchema = t.Object(
  {
    address: t.String({ example: '1KXi...', title: 'Address', description: 'Wallet address.' }),
    amount: t.Optional(
      t.Number({
        exclusiveMinimum: 0,
        example: 0.001,
        title: 'Amount',
        description: 'Decimal value of payment amount.',
      }),
    ),
    currency: CryptocurrencySchema,
    label: t.Optional(
      t.String({
        example: 'John Doe',
        title: 'Label',
        description: 'Label for the wallet address (e.g. name of receiver).',
      }),
    ),
    message: t.Optional(
      t.String({
        example: 'Some message',
        title: 'Message',
        description: 'Message that describes the transfer.',
      }),
    ),
  },
  { additionalProperties: false, title: 'CryptoPaymentData' },
)

export const PhoneDataSchema = t.Object(
  {
    phone: t.String({
      pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
      example: '+1-701-5554-303',
      title: 'Phone',
      description: 'Telephone number.',
    }),
  },
  { additionalProperties: false, title: 'PhoneData' },
)

export const SMSDataSchema = t.Object(
  {
    message: t.Optional(
      t.String({
        example: 'Hey! Sent by LinQR',
        title: 'Message',
        description: 'Message template.',
      }),
    ),
    to: t.Union(
      [
        t.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' }),
        t.Array(t.String({ pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$' })),
      ],
      {
        example: '+1-602-5552-149',
        title: 'To',
        description: 'Recipient telephone number. Multiple values allowed.',
      },
    ),
  },
  { additionalProperties: false, title: 'SMSData' },
)

export const GeolocationUriFormatSchema = t.UnionEnum(['google', 'rfc5870'], {
  title: 'GeolocationUriFormat',
  description: 'An enumeration.',
  default: undefined,
})

export const GeolocationDataSchema = t.Object(
  {
    format: t.Optional(GeolocationUriFormatSchema),
    latitude: t.Number({
      minimum: -90,
      maximum: 90,
      example: 40.689274,
      title: 'Latitude',
      description: 'Location latitude.',
    }),
    longitude: t.Number({
      minimum: -180,
      maximum: 180,
      example: -74.044586,
      title: 'Longitude',
      description: 'Location longitude.',
    }),
  },
  { additionalProperties: false, title: 'GeolocationData' },
)

export const IconsSchema = t.UnionEnum(
  [
    'icon://appstore',
    'icon://bitcoin',
    'icon://calendar',
    'icon://ethereum',
    'icon://facebook',
    'icon://github',
    'icon://gitlab',
    'icon://globe',
    'icon://googleplay',
    'icon://gps',
    'icon://heart',
    'icon://instagram',
    'icon://link',
    'icon://linkedin',
    'icon://mail',
    'icon://phone',
    'icon://photo',
    'icon://pinterest',
    'icon://snapchat',
    'icon://tiktok',
    'icon://tumblr',
    'icon://twitter',
    'icon://vimeo',
    'icon://vkontakte',
    'icon://wallet',
    'icon://whatsapp',
    'icon://wifi',
    'icon://youtube',
  ],
  { title: 'Icons', description: 'An enumeration.', default: undefined },
)

export const IconSchema = IconsSchema

export const StorageSchema = t.String({
  pattern: 'storage://(\\S+)',
  title: 'Storage',
  description:
    'Resource locator for the image pre-uploaded to the API i.e. image identifier prefixed with `storage://`. To upload or determine image identifier refer to the `images` endpoints documentation.\n\n**Note:** The pre-uploaded variant is the most effective image usage method thanks to the caching mechanisms and is preferred to be used in the case of a high-volume repetitive requests.',
})

export const URLSchema = t.String({
  format: 'uri',
  minLength: 1,
  maxLength: 65536,
  title: 'URL',
  description:
    'URL of the image to be placed on the QR Code. The image must be publicly available. The maximum file size is 1MiB (1,048,576 bytes). The allowed file formats are:\n* `image/svg+xml` (`Content-Type: image/svg+xml`)\n* `image/jpeg` (`Content-Type: image/jpeg`)\n* `image/png` (`Content-Type: image/png`)\n* `image/gif` (`Content-Type: image/gif`)\n\n**Note:** The external URL image variant may significantly downgrade API performance. The external image must be transferred via network and processed before it can be used as part of the QR Code, what introduces significant delays. Consider using another method if you expect low response times.',
})

export const EmbeddedImageSchema = t.Object(
  {
    modules: t.Optional(
      t.Boolean({
        title: 'Modules',
        description:
          'This property determines whether the QR Code modules located under the image area are visible or not. It can be useful for cleaning the background of a partially transparent or non-square image.',
        default: true,
      }),
    ),
    uri: t.Union([IconSchema, StorageSchema, URLSchema], {
      title: 'URI',
      description:
        'Resource locator for requested image. It is possible to choose from:\n* the name of the icon from the predefined set of icons\n* the ID of the file stored at the LinQR storage\n* the external URL from which the image will be downloaded',
    }),
  },
  { additionalProperties: false, title: 'EmbeddedImage' },
)

export const FormatSchema = t.UnionEnum(['svg', 'png', 'pdf', 'ps', 'jpeg', 'webp'], {
  title: 'Format',
  description: 'An enumeration.',
  default: undefined,
})

export const OutputFileSchema = t.Object(
  {
    filename: t.Optional(
      t.String({
        pattern: '^[\\w.@() -]{1,255}$',
        title: 'Filename',
        description: 'Output filename.',
        default: 'qrcode',
      }),
    ),
    format: t.Optional(FormatSchema),
  },
  { additionalProperties: false, title: 'OutputFile' },
)

export const ECLevelSchema = t.UnionEnum(['L', 'M', 'Q', 'H'], {
  title: 'ECLevel',
  description: 'An enumeration.',
  default: undefined,
})

export const SizeSchema = t.Object(
  {
    error_correction: t.Optional(ECLevelSchema),
    quiet_zone: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        title: 'Quiet Zone',
        description:
          'Default size of margin with background color around the generated QR Code. This length is expressed as number of modules of the Code. Recommended value is 4, but most readers allow you to read the code with smaller or zero margin.\n\nFor more information please refer to: <a href="https://www.qrcode.com/en/howto/code.html" rel="noopener noreferrer" target="_blank" >QRCode.com</a>.',
        default: 4,
      }),
    ),
    width: t.Optional(
      t.Integer({
        minimum: 100,
        maximum: 2500,
        title: 'Width',
        description:
          'Width (and height, as the QR Codes are squares) in pixels of the generated image. If the requested value is `float` it will be casted to nearest `int`.',
        default: 200,
      }),
    ),
  },
  { additionalProperties: false, title: 'Size' },
)

export const BackgroundStyleSchema = t.Object(
  {
    color: t.Optional(
      t.String({
        example: '#c2fce6',
        title: 'Color',
        description:
          'Background color for QR Code. If value is not specified, background area is removed resulting in transparent or white (for output formats not supporting transparency) background depending on chosen file format.',
      }),
    ),
  },
  { additionalProperties: false, title: 'BackgroundStyle' },
)

export const InnerEyeShapesSchema = t.UnionEnum(
  [
    'circle',
    'cushion',
    'default',
    'diamond',
    'dots',
    'heavyround',
    'horizontal_lines',
    'leaf',
    'left_eye',
    'lightround',
    'right_eye',
    'shield',
    'sieve',
    'star',
    'vertical_lines',
  ],
  { title: 'InnerEyeShapes', description: 'An enumeration.', default: undefined },
)

export const InnerEyeStyleSchema = t.Object(
  {
    color: t.Optional(
      t.String({
        example: 'black',
        title: 'Color',
        description:
          'Base color for inner QR Code eyes. If this value is not specified, the inner eyes are styled according to the modules color configuration.',
      }),
    ),
    shape: t.Optional(InnerEyeShapesSchema),
  },
  { additionalProperties: false, title: 'InnerEyeStyle' },
)

export const GradientStopSchema = t.Object(
  {
    color: t.String({ title: 'Color', description: "Stop's color." }),
    offset: t.Integer({ minimum: 0, maximum: 100, title: 'Offset', description: "Stop's offset." }),
  },
  { additionalProperties: false, title: 'GradientStop' },
)

export const LinearGradientSchema = t.Object(
  {
    angle: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 360,
        title: 'Angle',
        description:
          'Gradient angle (direction) in degrees. By default, horizontal gradient is applied. To reverse color direction use value of 180. Vertical gradients are indicated by values of 90 and 270. You can choose any angle value within the given range.',
        default: 0,
      }),
    ),
    stops: t.Optional(
      t.Array(GradientStopSchema, {
        minItems: 2,
        title: 'Stops',
        description:
          'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
        default: [
          { color: 'black', offset: 0 },
          { color: 'black', offset: 100 },
        ],
      }),
    ),
    type: t.Optional(t.Literal('linear', { title: 'Type', default: 'linear' })),
  },
  { additionalProperties: false, title: 'LinearGradient' },
)

export const RadialGradientSchema = t.Object(
  {
    stops: t.Optional(
      t.Array(GradientStopSchema, {
        minItems: 2,
        title: 'Stops',
        description:
          'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
        default: [
          { color: 'black', offset: 0 },
          { color: 'black', offset: 100 },
        ],
      }),
    ),
    type: t.Optional(t.Literal('radial', { title: 'Type', default: 'radial' })),
  },
  { additionalProperties: false, title: 'RadialGradient' },
)

export const GradientSchema = t.Union([LinearGradientSchema, RadialGradientSchema], {
  title: 'Gradient',
})

export const ModuleShapesSchema = t.UnionEnum(
  [
    'arrow',
    'circle',
    'classic',
    'default',
    'heart',
    'heavyround',
    'horizontal_lines',
    'lightround',
    'sharp',
    'sieve',
    'vertical_lines',
  ],
  { title: 'ModuleShapes', description: 'An enumeration.', default: undefined },
)

export const ModuleStyleSchema = t.Object(
  {
    color: t.Optional(
      t.Union([t.String(), GradientSchema], {
        example: '#000',
        title: 'Color',
        description: 'Base color for QR Code modules.',
        default: 'black',
      }),
    ),
    shape: t.Optional(ModuleShapesSchema),
  },
  { additionalProperties: false, title: 'ModuleStyle' },
)

export const OuterEyeShapesSchema = t.UnionEnum(
  [
    'circle',
    'cushion',
    'default',
    'diamond',
    'dots',
    'heavyround',
    'horizontal_lines',
    'leaf',
    'left_eye',
    'lightround',
    'right_eye',
    'shield',
    'sieve',
    'star',
    'vertical_lines',
  ],
  { title: 'OuterEyeShapes', description: 'An enumeration.', default: undefined },
)

export const OuterEyeStyleSchema = t.Object(
  {
    color: t.Optional(
      t.String({
        example: 'rgb(0, 0, 255)',
        title: 'Color',
        description:
          'Base color for outer QR Code eyes. If this value is not specified, the outer eyes are styled according to the modules color configuration.',
      }),
    ),
    shape: t.Optional(OuterEyeShapesSchema),
  },
  { additionalProperties: false, title: 'OuterEyeStyle' },
)

export const StyleSchema = t.Object(
  {
    background: t.Optional(BackgroundStyleSchema),
    inner_eye: t.Optional(InnerEyeStyleSchema),
    module: t.Optional(ModuleStyleSchema),
    outer_eye: t.Optional(OuterEyeStyleSchema),
  },
  { additionalProperties: false, title: 'Style' },
)

export const AutoQRCodeSchema = t.Object(
  {
    data: t.Union(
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
      {
        title: 'AutoData',
        description: '`data` property allows you to specify the data stored in the QR Code.',
      },
    ),
    image: t.Optional(EmbeddedImageSchema),
    output: t.Optional(OutputFileSchema),
    size: t.Optional(SizeSchema),
    style: t.Optional(StyleSchema),
  },
  { additionalProperties: false, title: 'AutoQRCode' },
)

export const BatchFormatSchema = t.UnionEnum(['zip', 'tgz'], {
  title: 'BatchFormat',
  description: 'An enumeration.',
  default: undefined,
})

export const BatchOutputFileSchema = t.Object(
  {
    filename: t.Optional(
      t.String({
        pattern: '^[\\w.@() -]{1,255}$',
        title: 'Filename',
        description: 'Output filename.',
        default: 'qrcodes',
      }),
    ),
    format: t.Optional(BatchFormatSchema),
  },
  { additionalProperties: false, title: 'BatchOutputFile' },
)

export const AutoQRCodeBatchSchema = t.Object(
  {
    items: t.Array(AutoQRCodeSchema, {
      title: 'Items',
      description:
        '`items` property allows you to specify an array of QR Codes to generate. The elements of the array must be valid objects analogous to those required for single code generation.',
    }),
    output: t.Optional(BatchOutputFileSchema),
  },
  { additionalProperties: false, title: 'AutoQRCodeBatch' },
)

export const EmbeddedImageMultipartSchema = t.Object(
  {
    modules: t.Optional(
      t.Boolean({
        title: 'Modules',
        description:
          'This property determines whether the QR Code modules located under the image area are visible or not. It can be useful for cleaning the background of a partially transparent or non-square image.',
        default: true,
      }),
    ),
  },
  { additionalProperties: false, title: 'EmbeddedImageMultipart' },
)

export const SizeMultipartSchema = t.Object(
  {
    quiet_zone: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        title: 'Quiet Zone',
        description:
          'Default size of margin with background color around the generated QR Code. This length is expressed as number of modules of the Code. Recommended value is 4, but most readers allow you to read the code with smaller or zero margin.\n\nFor more information please refer to: <a href="https://www.qrcode.com/en/howto/code.html" rel="noopener noreferrer" target="_blank" >QRCode.com</a>.',
        default: 4,
      }),
    ),
    width: t.Optional(
      t.Integer({
        minimum: 100,
        maximum: 2500,
        title: 'Width',
        description:
          'Width (and height, as the QR Codes are squares) in pixels of the generated image. If the requested value is `float` it will be casted to nearest `int`.',
        default: 200,
      }),
    ),
  },
  { additionalProperties: false, title: 'SizeMultipart' },
)

export const AutoQRCodeMetadataSchema = t.Object(
  {
    data: t.Union(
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
      {
        title: 'AutoData',
        description: '`data` property allows you to specify the data stored in the QR Code.',
      },
    ),
    image: t.Optional(EmbeddedImageMultipartSchema),
    output: t.Optional(OutputFileSchema),
    size: t.Optional(SizeMultipartSchema),
    style: t.Optional(StyleSchema),
  },
  { additionalProperties: false, title: 'AutoQRCodeMetadata' },
)

export const AutoQRCodeMultipartBodySchema = t.Object(
  { image: t.File({ title: 'Image' }), metadata: AutoQRCodeMetadataSchema },
  { title: 'AutoQRCodeMultipartBody' },
)

export const ContactQRCodeSchema = t.Object(
  {
    data: ContactDataSchema,
    image: t.Optional(EmbeddedImageSchema),
    output: t.Optional(OutputFileSchema),
    size: t.Optional(SizeSchema),
    style: t.Optional(StyleSchema),
  },
  { additionalProperties: false, title: 'ContactQRCode' },
)

export const ContactQRCodeMetadataSchema = t.Object(
  {
    data: ContactDataSchema,
    image: t.Optional(EmbeddedImageMultipartSchema),
    output: t.Optional(OutputFileSchema),
    size: t.Optional(SizeMultipartSchema),
    style: t.Optional(StyleSchema),
  },
  { additionalProperties: false, title: 'ContactQRCodeMetadata' },
)

export const ContactQRCodeMultipartBodySchema = t.Object(
  { image: t.File({ title: 'Image' }), metadata: ContactQRCodeMetadataSchema },
  { title: 'ContactQRCodeMultipartBody' },
)

export const CryptoPaymentQRCodeSchema = t.Object(
  {
    data: CryptoPaymentDataSchema,
    image: t.Optional(EmbeddedImageSchema),
    output: t.Optional(OutputFileSchema),
    size: t.Optional(SizeSchema),
    style: t.Optional(StyleSchema),
  },
  { additionalProperties: false, title: 'CryptoPaymentQRCode' },
)

export const CryptoPaymentQRCodeMetadataSchema = t.Object(
  {
    data: CryptoPaymentDataSchema,
    image: t.Optional(EmbeddedImageMultipartSchema),
    output: t.Optional(OutputFileSchema),
    size: t.Optional(SizeMultipartSchema),
    style: t.Optional(StyleSchema),
  },
  { additionalProperties: false, title: 'CryptoPaymentQRCodeMetadata' },
)

export const CryptoPaymentQRCodeMultipartBodySchema = t.Object(
  { image: t.File({ title: 'Image' }), metadata: CryptoPaymentQRCodeMetadataSchema },
  { title: 'CryptoPaymentQRCodeMultipartBody' },
)

export const EmailQRCodeSchema = t.Object(
  {
    data: EmailDataSchema,
    image: t.Optional(EmbeddedImageSchema),
    output: t.Optional(OutputFileSchema),
    size: t.Optional(SizeSchema),
    style: t.Optional(StyleSchema),
  },
  { additionalProperties: false, title: 'EmailQRCode' },
)

export const EmailQRCodeMetadataSchema = t.Object(
  {
    data: EmailDataSchema,
    image: t.Optional(EmbeddedImageMultipartSchema),
    output: t.Optional(OutputFileSchema),
    size: t.Optional(SizeMultipartSchema),
    style: t.Optional(StyleSchema),
  },
  { additionalProperties: false, title: 'EmailQRCodeMetadata' },
)

export const EmailQRCodeMultipartBodySchema = t.Object(
  { image: t.File({ title: 'Image' }), metadata: EmailQRCodeMetadataSchema },
  { title: 'EmailQRCodeMultipartBody' },
)

export const GenericErrorSchema = t.Object(
  { detail: t.String({ title: 'Detail' }) },
  { title: 'GenericError' },
)

export const GeolocationQRCodeSchema = t.Object(
  {
    data: GeolocationDataSchema,
    image: t.Optional(EmbeddedImageSchema),
    output: t.Optional(OutputFileSchema),
    size: t.Optional(SizeSchema),
    style: t.Optional(StyleSchema),
  },
  { additionalProperties: false, title: 'GeolocationQRCode' },
)

export const GeolocationQRCodeMetadataSchema = t.Object(
  {
    data: GeolocationDataSchema,
    image: t.Optional(EmbeddedImageMultipartSchema),
    output: t.Optional(OutputFileSchema),
    size: t.Optional(SizeMultipartSchema),
    style: t.Optional(StyleSchema),
  },
  { additionalProperties: false, title: 'GeolocationQRCodeMetadata' },
)

export const GeolocationQRCodeMultipartBodySchema = t.Object(
  { image: t.File({ title: 'Image' }), metadata: GeolocationQRCodeMetadataSchema },
  { title: 'GeolocationQRCodeMultipartBody' },
)

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
      title: 'Location',
    }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
  },
  { title: 'ValidationError' },
)

export const HTTPValidationErrorSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'HTTPValidationError' },
)

export const ImageMetadataSchema = t.Object(
  {
    created: t.Date({ title: 'Created', description: 'The creation time of the image.' }),
    id: t.String({
      example: 'b550f00b-c9b2-4352-8769-679bc504cf42',
      title: 'Id',
      description: 'Image identifier.',
    }),
    size: t.Integer({
      maximum: 9007199254740991,
      example: 13212,
      title: 'Size',
      description: 'Size of the source file in bytes',
    }),
    source: t.String({ example: 'example.png', title: 'Source', description: 'Source file name.' }),
  },
  { additionalProperties: false, title: 'ImageMetadata' },
)

export const ImageMultipartBodySchema = t.Object(
  {
    image: t.File({
      title: 'Image',
      description:
        'Binary file to be uploaded into LinQR storage. Maximum single file size is 1MiB (1,048,576 bytes).',
    }),
  },
  { title: 'ImageMultipartBody' },
)

export const PhoneQRCodeSchema = t.Object(
  {
    data: PhoneDataSchema,
    image: t.Optional(EmbeddedImageSchema),
    output: t.Optional(OutputFileSchema),
    size: t.Optional(SizeSchema),
    style: t.Optional(StyleSchema),
  },
  { additionalProperties: false, title: 'PhoneQRCode' },
)

export const PhoneQRCodeMetadataSchema = t.Object(
  {
    data: PhoneDataSchema,
    image: t.Optional(EmbeddedImageMultipartSchema),
    output: t.Optional(OutputFileSchema),
    size: t.Optional(SizeMultipartSchema),
    style: t.Optional(StyleSchema),
  },
  { additionalProperties: false, title: 'PhoneQRCodeMetadata' },
)

export const PhoneQRCodeMultipartBodySchema = t.Object(
  { image: t.File({ title: 'Image' }), metadata: PhoneQRCodeMetadataSchema },
  { title: 'PhoneQRCodeMultipartBody' },
)

export const SMSQRCodeSchema = t.Object(
  {
    data: SMSDataSchema,
    image: t.Optional(EmbeddedImageSchema),
    output: t.Optional(OutputFileSchema),
    size: t.Optional(SizeSchema),
    style: t.Optional(StyleSchema),
  },
  { additionalProperties: false, title: 'SMSQRCode' },
)

export const SMSQRCodeMetadataSchema = t.Object(
  {
    data: SMSDataSchema,
    image: t.Optional(EmbeddedImageMultipartSchema),
    output: t.Optional(OutputFileSchema),
    size: t.Optional(SizeMultipartSchema),
    style: t.Optional(StyleSchema),
  },
  { additionalProperties: false, title: 'SMSQRCodeMetadata' },
)

export const SMSQRCodeMultipartBodySchema = t.Object(
  { image: t.File({ title: 'Image' }), metadata: SMSQRCodeMetadataSchema },
  { title: 'SMSQRCodeMultipartBody' },
)

export const TextQRCodeSchema = t.Object(
  {
    data: TextDataSchema,
    image: t.Optional(EmbeddedImageSchema),
    output: t.Optional(OutputFileSchema),
    size: t.Optional(SizeSchema),
    style: t.Optional(StyleSchema),
  },
  { additionalProperties: false, title: 'TextQRCode' },
)

export const TextQRCodeMetadataSchema = t.Object(
  {
    data: TextDataSchema,
    image: t.Optional(EmbeddedImageMultipartSchema),
    output: t.Optional(OutputFileSchema),
    size: t.Optional(SizeMultipartSchema),
    style: t.Optional(StyleSchema),
  },
  { additionalProperties: false, title: 'TextQRCodeMetadata' },
)

export const TextQRCodeMultipartBodySchema = t.Object(
  { image: t.File({ title: 'Image' }), metadata: TextQRCodeMetadataSchema },
  { title: 'TextQRCodeMultipartBody' },
)

export const WiFiQRCodeSchema = t.Object(
  {
    data: WiFiDataSchema,
    image: t.Optional(EmbeddedImageSchema),
    output: t.Optional(OutputFileSchema),
    size: t.Optional(SizeSchema),
    style: t.Optional(StyleSchema),
  },
  { additionalProperties: false, title: 'WiFiQRCode' },
)

export const WiFiQRCodeMetadataSchema = t.Object(
  {
    data: WiFiDataSchema,
    image: t.Optional(EmbeddedImageMultipartSchema),
    output: t.Optional(OutputFileSchema),
    size: t.Optional(SizeMultipartSchema),
    style: t.Optional(StyleSchema),
  },
  { additionalProperties: false, title: 'WiFiQRCodeMetadata' },
)

export const WiFiQRCodeMultipartBodySchema = t.Object(
  { image: t.File({ title: 'Image' }), metadata: WiFiQRCodeMetadataSchema },
  { title: 'WiFiQRCodeMultipartBody' },
)
