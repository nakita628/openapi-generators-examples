import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AutoQRCodeSchema,
  BackgroundStyleSchema,
  ContactQRCodeSchema,
  CryptoPaymentQRCodeSchema,
  CryptocurrencySchema,
  EmailDataSchema,
  EmailQRCodeSchema,
  GenericErrorSchema,
  GeolocationQRCodeSchema,
  GeolocationUriFormatSchema,
  HTTPValidationErrorSchema,
  InnerEyeStyleSchema,
  MeCardDataSchema,
  ModuleShapesSchema,
  OuterEyeStyleSchema,
  OutputFileSchema,
  PhoneDataSchema,
  PhoneQRCodeSchema,
  SMSDataSchema,
  SMSQRCodeSchema,
  TextDataSchema,
  TextQRCodeSchema,
  WiFiQRCodeSchema,
  WiFiSecuritySchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const qrcodeHandler = new Hono()
  .post(
    '/qrcode',
    describeRoute({
      description:
        'This endpoint aggregates the functionality of all other endpoints in the group. The data type in the `data` field is recognized automatically and the data is encoded in an appropriate way.',
      operationId: 'dispatcher_qrcode_post',
      responses: {
        '200': {
          content: {
            'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/postscript': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/jpeg': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/svg+xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/webp': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Return a QR Code image',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Invalid request',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Request Content-Type not supported or not specified',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Embedded image download error',
        },
        '500': {
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Literal('Internal Server Error'))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Byvalue: [] }, { RapidAPI: [] }],
      summary: 'Arbitrary data type QR Code',
      tags: ['Single QR Code'],
    }),
    validator('json', toStandardSchemaV1(AutoQRCodeSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          image: Type.String(),
          metadata: Type.Object(
            {
              data: Type.Union(
                [
                  TextDataSchema,
                  Type.Object(
                    {
                      hidden: Type.Optional(
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            default: 'false',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      ),
                      password: Type.Optional(
                        Type.String({
                          description:
                            'Network password. The value is not required for the public network.',
                          examples: ['Pass!&#^@#*@'],
                        }),
                      ),
                      security: Type.Optional(WiFiSecuritySchema),
                      ssid: Type.String({
                        description: 'Network SSID (name).',
                        examples: ['My WiFi network name'],
                      }),
                    },
                    { additionalProperties: false },
                  ),
                  EmailDataSchema,
                  Type.Union([
                    Type.Object(
                      {
                        birthday: Type.Optional(
                          Type.String({ format: 'date', description: 'Birthday.' }),
                        ),
                        cell_phone: Type.Optional(
                          Type.Union(
                            [
                              Type.String({
                                pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                              }),
                              Type.Array(
                                Type.String({
                                  pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                                }),
                              ),
                            ],
                            {
                              description: 'Cell phone number. Multiple values are allowed.',
                              examples: ['+1-453-5825-364'],
                            },
                          ),
                        ),
                        city: Type.Optional(
                          Type.String({
                            description: 'Address information: City.',
                            examples: ['Philadelphia'],
                          }),
                        ),
                        country: Type.Optional(
                          Type.String({
                            description: 'Address information: Country.',
                            examples: ['Japan'],
                          }),
                        ),
                        display_name: Type.Optional(
                          Type.String({
                            description:
                              'Common name. By default, equals to concatenated `first_name` and `last_name`.',
                            examples: ['John Doe'],
                          }),
                        ),
                        email: Type.Optional(
                          Type.Union(
                            [
                              Type.String({ format: 'email' }),
                              Type.Array(Type.String({ format: 'email' })),
                            ],
                            { description: 'E-mail address. Multiple values are allowed.' },
                          ),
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
                              Type.String({
                                pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                              }),
                              Type.Array(
                                Type.String({
                                  pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                                }),
                              ),
                            ],
                            {
                              description: 'Fax number. Multiple values are allowed.',
                              examples: ['+1-601-5559-098'],
                            },
                          ),
                        ),
                        first_name: Type.Optional(
                          Type.String({ description: 'First name.', examples: ['John'] }),
                        ),
                        home_phone: Type.Optional(
                          Type.Union(
                            [
                              Type.String({
                                pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                              }),
                              Type.Array(
                                Type.String({
                                  pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                                }),
                              ),
                            ],
                            {
                              description: 'Home phone number. Multiple values are allowed.',
                              examples: ['+1-342-5647-234'],
                            },
                          ),
                        ),
                        last_name: Type.String({ description: 'Last name.', examples: ['Doe'] }),
                        latitude: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                                (value) => Number(value) >= -90,
                                () => 'must be >= -90',
                              ),
                              (value) => Number(value) <= 90,
                              () => 'must be <= 90',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        longitude: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                                (value) => Number(value) >= -180,
                                () => 'must be >= -180',
                              ),
                              (value) => Number(value) <= 180,
                              () => 'must be <= 180',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        memo: Type.Optional(
                          Type.String({ description: 'Short notice.', examples: ['Some note'] }),
                        ),
                        nickname: Type.Optional(
                          Type.String({ description: 'Nickname.', examples: ['JohnD'] }),
                        ),
                        organization: Type.Optional(
                          Type.String({
                            description: 'Organization/company name',
                            examples: ['My Organization'],
                          }),
                        ),
                        phone: Type.Optional(
                          Type.Union(
                            [
                              Type.String({
                                pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                              }),
                              Type.Array(
                                Type.String({
                                  pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                                }),
                              ),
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
                          Type.String({
                            description: 'Address information: Post Office Box.',
                            examples: ['12'],
                          }),
                        ),
                        region: Type.Optional(
                          Type.String({
                            description: 'Address information: Region.',
                            examples: ['Philadelphia'],
                          }),
                        ),
                        revision: Type.Optional(
                          Type.String({
                            format: 'date',
                            description: 'vCard revision/last modification date.',
                          }),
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
                          Type.String({
                            description: 'Address information: Street.',
                            examples: ['Cambridge St'],
                          }),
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
                              Type.Array(
                                Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
                              ),
                            ],
                            { description: 'Website. Multiple values are allowed.' },
                          ),
                        ),
                        videophone: Type.Optional(
                          Type.Union(
                            [
                              Type.String({
                                pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                              }),
                              Type.Array(
                                Type.String({
                                  pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                                }),
                              ),
                            ],
                            {
                              description:
                                'Phone number for video calls. Multiple values are allowed.',
                              examples: ['+617-403-5552-419'],
                            },
                          ),
                        ),
                        work_phone: Type.Optional(
                          Type.Union(
                            [
                              Type.String({
                                pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                              }),
                              Type.Array(
                                Type.String({
                                  pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                                }),
                              ),
                            ],
                            {
                              description: 'Work phone number. Multiple values are allowed.',
                              examples: ['+1-234-7745-789'],
                            },
                          ),
                        ),
                        zip_code: Type.Optional(
                          Type.String({
                            description: 'Address information: ZIP code.',
                            examples: ['22313'],
                          }),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    MeCardDataSchema,
                  ]),
                  Type.Object(
                    {
                      address: Type.String({
                        description: 'Wallet address.',
                        examples: ['1KXi...'],
                      }),
                      amount: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                            (value) => Number(value) > 0,
                            () => 'must be > 0',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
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
                    { additionalProperties: false },
                  ),
                  PhoneDataSchema,
                  SMSDataSchema,
                  Type.Object(
                    {
                      format: Type.Optional(
                        Type.Intersect([GeolocationUriFormatSchema], {
                          default: 'rfc5870',
                          description:
                            'URI format.\n - `rfc5870` data encoded according to <a href="https://datatracker.ietf.org/doc/html/rfc5870" rel="noopener noreferrer" target="_blank" >RFC5870 standard</a>\n - `google` data encoded according to <a href="https://developers.google.com/maps/documentation/urls/android-intents" rel="noopener noreferrer" target="_blank" >Google Maps standard</a>',
                        }),
                      ),
                      latitude: Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                            (value) => Number(value) >= -90,
                            () => 'must be >= -90',
                          ),
                          (value) => Number(value) <= 90,
                          () => 'must be <= 90',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      longitude: Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                            (value) => Number(value) >= -180,
                            () => 'must be >= -180',
                          ),
                          (value) => Number(value) <= 180,
                          () => 'must be <= 180',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    },
                    { additionalProperties: false },
                  ),
                ],
                {
                  description:
                    '`data` property allows you to specify the data stored in the QR Code.',
                },
              ),
              image: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
                      {
                        modules: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              default: 'true',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: { modules: true },
                    description:
                      '`image` property allows you to set parameters of a custom image (e.g. your company logo, icon etc.) placed in the center of the generated QR Code.',
                  },
                ),
              ),
              output: Type.Optional(
                Type.Intersect([OutputFileSchema], {
                  default: { filename: 'qrcode', format: 'svg' },
                  description:
                    '`output` property allows you to specify the name and extension (type) of the file returned by the API',
                }),
              ),
              size: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
                      {
                        quiet_zone: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        width: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                                (value) => Number(value) >= 100,
                                () => 'must be >= 100',
                              ),
                              (value) => Number(value) <= 2500,
                              () => 'must be <= 2500',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: { quiet_zone: 4, width: 200 },
                    description:
                      '`size` property allows you to set the values that define the sizes of the generated QR Code.',
                  },
                ),
              ),
              style: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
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
                          Type.Intersect(
                            [
                              Type.Object(
                                {
                                  color: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.String(),
                                        Type.Union([
                                          Type.Object(
                                            {
                                              angle: Type.Optional(
                                                Codec(
                                                  Type.Refine(
                                                    Type.Refine(
                                                      Type.Refine(
                                                        Type.String({
                                                          pattern: '^-?(?:0|[1-9]\\d*)$',
                                                          default: '0',
                                                        }),
                                                        (value) =>
                                                          Number.isSafeInteger(Number(value)),
                                                        () => 'must be a safe integer',
                                                      ),
                                                      (value) => Number(value) >= 0,
                                                      () => 'must be >= 0',
                                                    ),
                                                    (value) => Number(value) <= 360,
                                                    () => 'must be <= 360',
                                                  ),
                                                )
                                                  .Decode((value) => Number(value))
                                                  .Encode((value) => String(value)),
                                              ),
                                              stops: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      color: Type.String({
                                                        description: "Stop's color.",
                                                      }),
                                                      offset: Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.Refine(
                                                              Type.String({
                                                                pattern: '^-?(?:0|[1-9]\\d*)$',
                                                              }),
                                                              (value) =>
                                                                Number.isSafeInteger(Number(value)),
                                                              () => 'must be a safe integer',
                                                            ),
                                                            (value) => Number(value) >= 0,
                                                            () => 'must be >= 0',
                                                          ),
                                                          (value) => Number(value) <= 100,
                                                          () => 'must be <= 100',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                    },
                                                    { additionalProperties: false },
                                                  ),
                                                  {
                                                    minItems: 2,
                                                    description:
                                                      'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
                                                    default: [
                                                      { color: 'black', offset: 0 },
                                                      { color: 'black', offset: 100 },
                                                    ],
                                                  },
                                                ),
                                              ),
                                              type: Type.Optional(
                                                Type.Literal('linear', { default: 'linear' }),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          Type.Object(
                                            {
                                              stops: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      color: Type.String({
                                                        description: "Stop's color.",
                                                      }),
                                                      offset: Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.Refine(
                                                              Type.String({
                                                                pattern: '^-?(?:0|[1-9]\\d*)$',
                                                              }),
                                                              (value) =>
                                                                Number.isSafeInteger(Number(value)),
                                                              () => 'must be a safe integer',
                                                            ),
                                                            (value) => Number(value) >= 0,
                                                            () => 'must be >= 0',
                                                          ),
                                                          (value) => Number(value) <= 100,
                                                          () => 'must be <= 100',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                    },
                                                    { additionalProperties: false },
                                                  ),
                                                  {
                                                    minItems: 2,
                                                    description:
                                                      'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
                                                    default: [
                                                      { color: 'black', offset: 0 },
                                                      { color: 'black', offset: 100 },
                                                    ],
                                                  },
                                                ),
                                              ),
                                              type: Type.Optional(
                                                Type.Literal('radial', { default: 'radial' }),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                        ]),
                                      ],
                                      {
                                        description: 'Base color for QR Code modules.',
                                        examples: ['#000'],
                                        default: 'black',
                                      },
                                    ),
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
                                { additionalProperties: false },
                              ),
                            ],
                            {
                              default: { color: 'black', shape: 'default' },
                              description:
                                '`module` property allows you to select shape and color of the modules of the generated QR Code.',
                            },
                          ),
                        ),
                        outer_eye: Type.Optional(
                          Type.Intersect([OuterEyeStyleSchema], {
                            default: { shape: 'default' },
                            description:
                              '`outer_eye` property allows you to select shape and color of the outer eyes of the generated QR Code.',
                          }),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: {
                      background: {},
                      inner_eye: { shape: 'default' },
                      module: { color: 'black', shape: 'default' },
                      outer_eye: { shape: 'default' },
                    },
                    description:
                      '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/qrcode/contact',
    describeRoute({
      description:
        'This endpoint allows you to create a QR Code that allows user to quickly add contact information to the phone book. The code contains an appropriately encoded electronic business card. After scanning, the device prompts to save the contact in the phone book.',
      operationId: 'dispatcher_qrcode_contact_post',
      responses: {
        '200': {
          content: {
            'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/postscript': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/jpeg': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/svg+xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/webp': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Return a QR Code image',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Invalid request',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Request Content-Type not supported or not specified',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Embedded image download error',
        },
        '500': {
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Literal('Internal Server Error'))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Byvalue: [] }, { RapidAPI: [] }],
      summary: 'Contact QR Code',
      tags: ['Single QR Code'],
    }),
    validator('json', toStandardSchemaV1(ContactQRCodeSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          image: Type.String(),
          metadata: Type.Object(
            {
              data: Type.Union([
                Type.Object(
                  {
                    birthday: Type.Optional(
                      Type.String({ format: 'date', description: 'Birthday.' }),
                    ),
                    cell_phone: Type.Optional(
                      Type.Union(
                        [
                          Type.String({
                            pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                          }),
                          Type.Array(
                            Type.String({
                              pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                            }),
                          ),
                        ],
                        {
                          description: 'Cell phone number. Multiple values are allowed.',
                          examples: ['+1-453-5825-364'],
                        },
                      ),
                    ),
                    city: Type.Optional(
                      Type.String({
                        description: 'Address information: City.',
                        examples: ['Philadelphia'],
                      }),
                    ),
                    country: Type.Optional(
                      Type.String({
                        description: 'Address information: Country.',
                        examples: ['Japan'],
                      }),
                    ),
                    display_name: Type.Optional(
                      Type.String({
                        description:
                          'Common name. By default, equals to concatenated `first_name` and `last_name`.',
                        examples: ['John Doe'],
                      }),
                    ),
                    email: Type.Optional(
                      Type.Union(
                        [
                          Type.String({ format: 'email' }),
                          Type.Array(Type.String({ format: 'email' })),
                        ],
                        { description: 'E-mail address. Multiple values are allowed.' },
                      ),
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
                          Type.String({
                            pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                          }),
                          Type.Array(
                            Type.String({
                              pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                            }),
                          ),
                        ],
                        {
                          description: 'Fax number. Multiple values are allowed.',
                          examples: ['+1-601-5559-098'],
                        },
                      ),
                    ),
                    first_name: Type.Optional(
                      Type.String({ description: 'First name.', examples: ['John'] }),
                    ),
                    home_phone: Type.Optional(
                      Type.Union(
                        [
                          Type.String({
                            pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                          }),
                          Type.Array(
                            Type.String({
                              pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                            }),
                          ),
                        ],
                        {
                          description: 'Home phone number. Multiple values are allowed.',
                          examples: ['+1-342-5647-234'],
                        },
                      ),
                    ),
                    last_name: Type.String({ description: 'Last name.', examples: ['Doe'] }),
                    latitude: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                            (value) => Number(value) >= -90,
                            () => 'must be >= -90',
                          ),
                          (value) => Number(value) <= 90,
                          () => 'must be <= 90',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    longitude: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                            (value) => Number(value) >= -180,
                            () => 'must be >= -180',
                          ),
                          (value) => Number(value) <= 180,
                          () => 'must be <= 180',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    memo: Type.Optional(
                      Type.String({ description: 'Short notice.', examples: ['Some note'] }),
                    ),
                    nickname: Type.Optional(
                      Type.String({ description: 'Nickname.', examples: ['JohnD'] }),
                    ),
                    organization: Type.Optional(
                      Type.String({
                        description: 'Organization/company name',
                        examples: ['My Organization'],
                      }),
                    ),
                    phone: Type.Optional(
                      Type.Union(
                        [
                          Type.String({
                            pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                          }),
                          Type.Array(
                            Type.String({
                              pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                            }),
                          ),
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
                      Type.String({
                        description: 'Address information: Post Office Box.',
                        examples: ['12'],
                      }),
                    ),
                    region: Type.Optional(
                      Type.String({
                        description: 'Address information: Region.',
                        examples: ['Philadelphia'],
                      }),
                    ),
                    revision: Type.Optional(
                      Type.String({
                        format: 'date',
                        description: 'vCard revision/last modification date.',
                      }),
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
                      Type.String({
                        description: 'Address information: Street.',
                        examples: ['Cambridge St'],
                      }),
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
                          Type.String({
                            pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                          }),
                          Type.Array(
                            Type.String({
                              pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                            }),
                          ),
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
                          Type.String({
                            pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                          }),
                          Type.Array(
                            Type.String({
                              pattern: '^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$',
                            }),
                          ),
                        ],
                        {
                          description: 'Work phone number. Multiple values are allowed.',
                          examples: ['+1-234-7745-789'],
                        },
                      ),
                    ),
                    zip_code: Type.Optional(
                      Type.String({
                        description: 'Address information: ZIP code.',
                        examples: ['22313'],
                      }),
                    ),
                  },
                  { additionalProperties: false },
                ),
                MeCardDataSchema,
              ]),
              image: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
                      {
                        modules: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              default: 'true',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: { modules: true },
                    description:
                      '`image` property allows you to set parameters of a custom image (e.g. your company logo, icon etc.) placed in the center of the generated QR Code.',
                  },
                ),
              ),
              output: Type.Optional(
                Type.Intersect([OutputFileSchema], {
                  default: { filename: 'qrcode', format: 'svg' },
                  description:
                    '`output` property allows you to specify the name and extension (type) of the file returned by the API',
                }),
              ),
              size: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
                      {
                        quiet_zone: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        width: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                                (value) => Number(value) >= 100,
                                () => 'must be >= 100',
                              ),
                              (value) => Number(value) <= 2500,
                              () => 'must be <= 2500',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: { quiet_zone: 4, width: 200 },
                    description:
                      '`size` property allows you to set the values that define the sizes of the generated QR Code.',
                  },
                ),
              ),
              style: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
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
                          Type.Intersect(
                            [
                              Type.Object(
                                {
                                  color: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.String(),
                                        Type.Union([
                                          Type.Object(
                                            {
                                              angle: Type.Optional(
                                                Codec(
                                                  Type.Refine(
                                                    Type.Refine(
                                                      Type.Refine(
                                                        Type.String({
                                                          pattern: '^-?(?:0|[1-9]\\d*)$',
                                                          default: '0',
                                                        }),
                                                        (value) =>
                                                          Number.isSafeInteger(Number(value)),
                                                        () => 'must be a safe integer',
                                                      ),
                                                      (value) => Number(value) >= 0,
                                                      () => 'must be >= 0',
                                                    ),
                                                    (value) => Number(value) <= 360,
                                                    () => 'must be <= 360',
                                                  ),
                                                )
                                                  .Decode((value) => Number(value))
                                                  .Encode((value) => String(value)),
                                              ),
                                              stops: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      color: Type.String({
                                                        description: "Stop's color.",
                                                      }),
                                                      offset: Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.Refine(
                                                              Type.String({
                                                                pattern: '^-?(?:0|[1-9]\\d*)$',
                                                              }),
                                                              (value) =>
                                                                Number.isSafeInteger(Number(value)),
                                                              () => 'must be a safe integer',
                                                            ),
                                                            (value) => Number(value) >= 0,
                                                            () => 'must be >= 0',
                                                          ),
                                                          (value) => Number(value) <= 100,
                                                          () => 'must be <= 100',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                    },
                                                    { additionalProperties: false },
                                                  ),
                                                  {
                                                    minItems: 2,
                                                    description:
                                                      'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
                                                    default: [
                                                      { color: 'black', offset: 0 },
                                                      { color: 'black', offset: 100 },
                                                    ],
                                                  },
                                                ),
                                              ),
                                              type: Type.Optional(
                                                Type.Literal('linear', { default: 'linear' }),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          Type.Object(
                                            {
                                              stops: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      color: Type.String({
                                                        description: "Stop's color.",
                                                      }),
                                                      offset: Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.Refine(
                                                              Type.String({
                                                                pattern: '^-?(?:0|[1-9]\\d*)$',
                                                              }),
                                                              (value) =>
                                                                Number.isSafeInteger(Number(value)),
                                                              () => 'must be a safe integer',
                                                            ),
                                                            (value) => Number(value) >= 0,
                                                            () => 'must be >= 0',
                                                          ),
                                                          (value) => Number(value) <= 100,
                                                          () => 'must be <= 100',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                    },
                                                    { additionalProperties: false },
                                                  ),
                                                  {
                                                    minItems: 2,
                                                    description:
                                                      'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
                                                    default: [
                                                      { color: 'black', offset: 0 },
                                                      { color: 'black', offset: 100 },
                                                    ],
                                                  },
                                                ),
                                              ),
                                              type: Type.Optional(
                                                Type.Literal('radial', { default: 'radial' }),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                        ]),
                                      ],
                                      {
                                        description: 'Base color for QR Code modules.',
                                        examples: ['#000'],
                                        default: 'black',
                                      },
                                    ),
                                  ),
                                  shape: Type.Optional(
                                    Type.Intersect([ModuleShapesSchema], {
                                      default: 'default',
                                      description:
                                        'You can choose from following module shapes:\n\n|Value | Preview|\n|---:|:---|\n|`arrow`| <img src="data:image/png;base64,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" alt="arrow modules shape" title="arrow modules shape preview"> |\n|`circle`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAANYElEQVR4nOWdd5RcVR3HPzPZlE1cSMKGEtOwEEIgcqKBKIJiDkqTKk0QEI2dYkHPURGR5kGQA0jRg6AIgiR00AAJLcEQYLHAkghLDBDShEB2Sd3y/OP7JvP2zSv33jf7JhO+59w/ds985/e797255dcu1A4NwFeA2cAqYCOwGPgdsEcCrxk4D3gOeNdvLcDPge0SeJP8717sy1rly/6yr0sUCsCRwD3Acp/3OvBnYL8EWYOB7wF/B94G1gEvAr8GxiTwcsPOwL8AL6Z1A+cDxRDvUNShON5q4OAQpwhc6H9nHO8fwLgQbzjwcALHA24EBoV4HwNeS+CsB76WODp9jB1IVjDYLgnwDgA6DThdwEEB3mWGsl71dQNoBBYY8u6k/KJMAN4x5H3dbtiqhxmGCpbaJ4H3oSnAlLMMGALsaynrNl/Hiy15p6DpqsWCsx4Ym2UgXfABoMdCSQ/Nv9+y5HjAN4D7LDk96C3usOS1Ap910PGyftnG0xrHo3ncBmOAAcCHLXlFYBrxC2wUCsBOwEcsZY1Av7gJlrxtLT+fGb/E/i3xgDdz4uTNWxveZfQ1Njry3smJkzdvQ94PYKEDZyXaT9tiHtrr2+IuB04XcK8Dz2U8MmEo9gvcb4DPW3I84BDgGktOu6/jYkveLGA37DcYZ2UbTjecY6FgO/B+tDg+acGb63NGY/fAf+LreIIFpwuY4vNusuD9F503ckc/4H4DBTcBhwV4o5EZII33GjAqwDvc/6403r2+biVcacDpAU4PcJqQiSSNtwaYbDpgfYEGdMrdSLSCLxFtaxkJ/C2G4wEPADtG8D4FvBzD2YgOXlHb1bPQrzCKtxw4JoLTBPyReNPH0wS2q4WILwDZakajo/9/kI2lLzAG+ALad28DLAXmoIHsTODthd7sD/l/twF3A88kcPqjM8g3ff5y4FZkz3k9gdcMHAVMBYahhf0JX97aBN4EYLqv57bA42hNegQ9iAoUkWVwIZVz3EO+AvWKgcDZVNqgNgC3A+OrLO/jyJDXFZK3EDiViBd/ENp+pS02Z1ZZ0TzQDMwnuW9rkdm5GjiLyoEPtzvQS7EZpqt3D3BclRTNAw1oR2TStw1k/5WfgPlW9MYS6dOGhFJbgayT9YCvYte3FuLXxTQ0oUOjjbx9QQuRDckDTnRUMm88i33f9nKUdbKDrJuLyN5uiyR33JaCwbjttV375jSORWB7B+IO6R+pOZpxm05c++YyjtsXcdvjv+XAyRtvO/Jczzwu8lYX0cnMFk85cPJGB27WxvmO8hY4cJ4C7X9tFo416OddDzgbu761YedBC2IE8WaLuHYYaJ580IJUT4exRhSPY9KvHmTCzoLvGsrykE1rM4ajqSiNdEVGBWuBDwKvkNyvbqr3YplYURcgu1IvNAIXEP0zaqO+TsBhbAdci0674b61APtXWd7xRD/0duAXBIK5orZpg9CedgyySLaiyDEvQWARHWD2Q51tRwvMEyRbNV2xI5oudvb/Xgz8FZ3Sk7AN6ttIFC74HLCoD/QDje1k5CnrjwyB89BLUFV8gvIDCrfF9HaqZMUQ4GqiHSybgKv8z7xncDTxTpXg4lYN3+dQzLxNLdQg3qYW2BX9jE1W/G4UJJUFdxvK8lC85lYP2xjP5zLI2s9SloebbaZu0ET0jiKt2YbulXCdg6xrHGXlCtfArAmEPDqG2NNRngvPNr6zJnB9AK47jaYc5bnKyhWuD2CZI2+pI++NnDi5w/UBvERyKEcUNqKDiAvmOHBmO8qqG/wAu0Xx6gyymjFP/fGQbT4pYW+rwEDM4zXbkMEvC04xlOUBX8ooq27QjCK+kgbjBZSaVA18m+REvU0o8u09hX7AacjEGoyJeQH4PpVpnFmxG3Azvaekd4A/4X7OqBnC3p8h6Kd+IMqbXY+shTMpRzSH0Q08ijL+eoDdUSDsIyg8r9rWv5dRPP5AYB//f/P8/7Ul8Eag0MtpKOR9DfBvlHQ9N4E3CYWc7E05NnQuCqxaEsMpoDjUY1DYYyMKR5+FguAiY0o/R3Iq6JMoYDcs6BziDXLdaPEdkNBBG+yJgoXjdFyEBiyMU9GAx/HupNKANwD5EOKinDcAP6bSpD+a5FDIZSjnuRcOJT2e0UNbz5EB3hUGHA+lmmZNh9oTs2SLdno/hNMNdWyhfODrh3mK6+UBWSPRWSeN00kgo7+Z5PT/cCv5Mm3ThrK4/PqT/OaH20I0ve6OWXZ9qV3ly7Px7XqUB/MhC85q/J3heZbCPOT9MvEhB9tK3CMOTnLQ8YtofrfhbELrwypL3lMosNdWx3Mh3puV1G7APiHNw91EfLuDrBkkz/tx7fcOnB5/TGx5LWAfy+IhO4stx0OLoQtMPGHV0jFPXnsRt/hJz4GThZenrDx5XpHkvXMcSoFctnCR5cqbj37dtnjQgeOhBdgWbaBKU7Y/nSmY19MptRX0TgO1wYkOOp4A3GLJ2Yi2kraL8Hx0ULPV8Wcgq+FqC9ID/qAcYiksmE9ri/5UJg8mtVa045qI3Ta0FPl3pmXfDvR5syw4bxGIjjvYUNHX6J2He7mhsLvIfhCbhNmGYQ3a/5dgWmvoGZTUga/rPYa8SwOydsKsGlgn5Ye2GQegY3IcaS7aIwdRQMfxOAd9N4qV7F8xnG6YRPIvoZXogn8nk+xPmIGi5oIYgOpUxJki1gM/onITMwrZpuJkLQU+U/pwmDwEHXoOQibkdX6HZ6LQPy9mYMaiLeaBlI1xs5Hh6YUYThDDUOJfqXpiEhqAY1HEXamI08vojZ2BTCpRaPZ1PBj4KNo2PorWiaRqLHsg/0I4UfsPqM5cFAq+nGNQ/NRgFCs6C1lt1yV10BYNKBvxGXofzl5E8flxBSmGoxIBrwY4XWhQjqimgj6O9L87aPNaAlxEdmdRzdBMeh7uiyhEPIipaFeUxLuN6vgSGoG/pMhahnt2ZM0wkPQM9FJ7hbKPdjzmxr9bM+pYIH3wS201sEtGebnih5h1rNSu9XmzLXlZoquPspT1aAZZuaKAWe2eYNuAPFg2HA951lzxmIO8iRnk5Ybx2HfMw85eXmqduHnUBmJ3CCu1MxxkOcP1cDQy/SORcFnoGnBLnt4eN//DqPSPVA+uD+BdR55ruKCLUc1VRxdZznB9AItwqwF6kwNnCTIv2OJt4g9KSfinA6cmsPVStaA9ua2l8YIMOl5kKWsF1Y9j6jOMR/EtJh3rppwKOt2Q46Epa2gGHYeRbN8Kt9MyyKoJjiQ9U6aHyp3FVSkcDx2MppAde2Fmbq/HJHRAZoW4uvltxKf/Tye+wtRD2FdLT8IuxN+GsQJdpVITRPmDG1EprVFoH72IcuWppO+ZgpLpRiDT7wJkNYyzTpZkTUMJzYPRdDEHmZX7AhMphyauRc7+Oci0nIRxyOO1LaqSblKXuoCuM9kVmeOXIrtZrKzBaNGKij5bjFx87zVMRuaJqDVtJuVM/TBORLGgYV4Hus+mwkI8HJmT0+bJK6vSrfrA0ehtTRqPN+ldabGAnDhp4/g0ARN4gfTbgoKtJhW/c8Zk0ge/1FYiVyQoHN90HDdHX9gWbGqnfgo2uSJq2klq16G1z7Y0/+GgquE2JI8aXsGUA8ZhPx4d2Af0eviXRaR5pqLaDX3U+S0Bx2I/Hh5uMbbLikRUbjJA3fpQDeAyHlDpdjXB8CJu96ysdODUC/7nyHvegbOyiA5LtnjcgVMvmIf2+TZYhS4KtcXjYF8KZjlbf1WqmdiNyYUorsl2Pd2cL3GjIaEH3XixtWMc5hezLaJcGOQ4zBNXrg8KHIQuFUgidAHfqXpXt1xMJb0c/SIqk9DPID3hcQYR5X4KKEe4lcqBn0V1TMP1hp3QISuc6rQKOYriSuLsjU664QfRisIcNxtB47JjxvqtE8WGul7vl4axKH5yEurMGygM5X6UMFdNDEDpuNNQUEEHStS+HUU0x2EESvg7FW01n0cL7h0k+50nIjP3ESjw9zHgt5TjomqK/uii5bj7vdrQ1VPVwv7EV8/diK7UCkdQFJBtJ868sILoYrZNqJRC3FrwLCq3UDM0oCSPtEUqfJGbK47A7CK3++idwWNi1Qx7+5owOxGvQRHaNcG5BgqWWgfZ4nTGoGnCVN5PfZ5NSlQXmvNBb74pbwk1uMpwKHYD4pGt0NO1lrI6cLvM80E052/xl3naXJJZaitwS6UtYB8C4wG/cuB0Yp6uFWyuJdyc8QsHJT3cyo+NcJRl+/Zn4a3O+0Jn17I1LsFSrrJcy1268Abm/QBcQgXX42Z9XYVbsShXQ6MLb4mjLGfsjP1CdU8GeaY1f0qtB4WR2LoWW1GWqe0UFExxzQ23WSq5T/TXGGEqdg/8Fp93gaWOJ6FF3+bmvvVom5w7mkm/06XULq6CvEsMZS2hfBnbIFQDyIR3B+Vd2q6Y1zedXoW+OWMcySfGLlRIyvVizSAKwPkkWyhbkF0qiGGk3y51PZVWzcnoYcZx1lHDUMggGpCB62G0yG5ANqDr6Js8rd2RMazNl7USxaCeQnIRkcNR9MIyZDd6FZ14k4pPNaJD1jwUGLwOrROXEip8+H+QgYY4wAPvBQAAAABJRU5ErkJggg==" alt="circle modules shape" title="circle modules shape preview"> |\n|`classic`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAG6ElEQVR4nO2dXYhVVRTHfzPqpKXlmM3YRAp+hFCaZR86+UFQD1LRJ1YUKpEVERKZqT0aRQ9RWFpIGPSQZURCH1Dgg1pqhaUYpZmapun4OYrM2Jh6elj32nS9c+856+yzzj73zh/2y8xd+7/3/p99zt5rr3VODf6gFhgH3JIrw4B6oD9wUYrtqnj0Bp4EtgJBFZZUcR3VO/CpCzARONFFo6qm1MQeRh2GABuRe3xVozYl3kV0Dz4AacyAa4DNKXF7hzRmwLN0D/45pDEQe4ErUuD1EtYzYCjdg/8/WAtwgzGf97AWoNGYz3tYC9C99CxAT+A2hd1hYJPCrgVYqbDToA/i1IuKPcBvCrsxwECFnWoLvVxDZIxB6Pq2UMm3XMOnvQUdVdpZojULfFoBrDunQQfQbshnKsAvSjtrbPGdSyvAWqWdNSzbqeLSCLAX2KUhSwFrDLl2APuiGmkEWKKwSQtfAPsN+d7VGEVZNrWhXOumiBexWYYCXIY8+BNbhr6MbMKyhLeAP4y4DgGvRjUKq9bnQA9XLTXGWMKfP8eZASDehS9DcgWE/NHHyNY+yxgPHCR5AUDG6pMQXGUF2AHMcNAgX9AIvIds0pIUAOSw6zFgZwmuogK0AJ8CU8nuLaccmoCXgPXAKZIRII8ewIPACuBAAVdQA8xEfDutwG7kqi+HkcCjwLGc3RZgA9KZJDAHqMtx7UcGrsVR3X2AUcjqrh55YK9zVHcxDAcG57gGaCuZwvkz5ySwCngE6BW3lQXYVoRvO/Aa0pmqQzEBOpc/gYcd8hUTIF9OAUupssOecgLkyyLcnLqVEiBfdgJXOeDKBMIKEABvOOALI0B+5jU54PMeUQQIgDtj8oUVIAC+ismVCUQVYBPxgsCiCBAAk2JwmcIqKuJa4HYjLpBlayZgGZYy3ZDrDjLitbUUYIIhVw3QbMinhqUAg4ErDfk0MUHmsI6MG1ahXGpUcmii2s9iiUoWIBOuiZ5l/l+LpBRNAG5Czjzr0e82tQnXGi/r1YTz7KaJU10JcDHwBDALtw9O7WZME3XWC0kI8RktxQR4CFiMX/fQY2k3ICG0Fj4D5gMf4tfggyLgKSPY11mAGcArKTWkHL5LuwEJYX1egCbgzTRbUgZZiUWNinV5AWYB/dJsSRn8TnYissPiKLC6FuiLrHh8RgC8nnYjHONtoL0WmEw2Ni0fkJ2o7HI4jhzXUktGnFZIMNV04J+0GxITAfA0EiN07jVhWcEaYBrJxR8ljQCYByzr/EfLN1bNctSRiZQP+fOtHATuLdaZMAGrvgkAEik3DfjZsP2asguYC1xSrBM1SFhhXcTO9wEuj2gDsAB4X2G3h9L3/uHIs6wZyQ8eADSgixM6DhxR2HUgPqtW5KL+Htm//AqcVdRXEpOwvYo03tcmJZfr4NySyEqesCYxPAu5zJkQ4CTwt9Kuw3FbnEMrQAuSsGeB7SnZmkArwGnkIWOBOI447514cc6ErTpX0QLEwVBkJiS5+jlKPC9tP+R5VXGrIJCd6GeuGtIFliDppVqcQJm9nhWMpnTGYZxyEInCiItGJLm84mYAyBtwn3PRkAKcRtwMhxzUdSBX12kHdXmL54EzuLny24EHEmjjVGRv4NUMcIlbie8YW4UEVCWFUYhLuyIFAHHuTUHeK3Gc8Pf6ZcDNhu0ch4TfFPMEmwpQg+48eDfwdZnf9EDCGscgR571iBe1DVleHgF+RPeKSJcYCVzPf4naGwm3umvM2ea/c1OHrLpakWfXZkKe3mluFcuK1lT5GIfkJIfJWWsHViNnASXP3DUCLHbaLf/RDHyL/tl2Aonq6Fusck2FC5x30V/Mxt2OfxswopBAU1ESy0QfMRs3A9+5/EVBxLmmEs1xZNbQTHK+rm/otAmOarw1qR57hjj3/DDl/jxRVMNnkuqxR7iRZAc/AH7Ik0UxOkx1fNdxKckLEACjojrj5mB3FJkmJhrxTILwar1j1Ki00YDN1R8gAcdlf3QGyZyplm9/TcZOgI2U+cFK7KajL7gHOwF2FWZJdiBvP1wLfEROoSpDf0Ou+p6IH78V8VAeINnQ75nIFD+GeEM3IK+gTOt91AORDddY4FJk8Ecb8punhS3k/Gl4FnFLTyd6kLAGdUhG6E85bqvbTVfFFMUE6Fz2EP/9cqVwN/IBirQH3VsB8jNibgLc8/HjivdegHx53CHvUxF4uwXIlTbcvHRpBOGiIVIpaX3SPAwuBF5wUM88oLeDeioCUWZAgOQFDIrB14DHVz+ezwCAC4C7Ytjfh+dXv+8CQLxEcu+T0LMgQJz3f4531oqEkAUBhsSw9f7jDlkQoA7dKVxf3H/JwzmyIADo3uZi6dVU41+tyW8OmdSsqwAAAABJRU5ErkJggg==" alt="classic modules shape" title="classic modules shape preview"> |\n|`default`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAB9klEQVR4nO3doW4UURhA4QPZmtUUUQMC3gCNLwIeAoPqE4DiDep5A3zRaASqFcVAAgYEWAyIFej5S+ew5HzJyD93dk9yxc3MLqzrFPjV9ee6ebXvM1dVAFkBZAWQFUBWAFkBZAWQFUBWAFkBZAWQbYDjwdxX4N1g7hx4M5ib2AIPB3MfgYvB3APg1mBudIp3NlloZfeZfbbT4Xpnk/XagmQFkBVAVgBZAWQFkBVAVgBZAWQFkBVAVgDZDeBkMLcFjgZzr4G3g7nnwO2FMz+BT4O13jO7x8fA3cHcyDGzk8ZJbIDLwVqXw7VW1RYkK4CsALICyAogK4CsALICyAogK4CsALICyDbMDq22f/tGrsEd9uBAbgPcs2/imhywB5+tLUhWAFkBZAWQFUBWAFkBZAWQFUBWAFkBZBvgw2Bu+mjiIbv3d5f6PJg5YHcgt9QPdi+i/9OmjyZOr0m0tV/UHmkLkhVAVgBZAWQFkBVAVgBZAWQFkBVAVgBZAWRrv6g99ZLlJ5SHwIvBWt+Bb4O5sf/1ZyunTljxpLctSFYAWQFkBZAVQFYAWQFkBZAVQFYAWQFkBZBtgEeDuemzk8+AJ4O5p8CXhTNHwKvBWpPnSffG9C/N13w2dNWrLUhWAFkBZAWQFUBWAFkBZAWQFUBWAFkBZAWQ/QZaWC0Ut4SHpwAAAABJRU5ErkJggg==" alt="default modules shape" title="default modules shape preview"> |\n|`heart`| <img src="data:image/png;base64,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" alt="heart modules shape" title="heart modules shape preview"> |\n|`heavyround`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAFWklEQVR4nO2dS2gdVRjHf3dMNFZjU5uaVKjvIDFUDKJWMaBSHxWx7gRduVBciSAqxZ0rwYW404UgIogriS+KosQHvqiPVoNYFWt91NZX0zYxTZrExZeLl3trZs43c79zZu75wWyS+e7/m/M/987MN+ecAXtqwL3Ax8BhYKnDN3OezpFs5bZazsZ0ZSOwy1gzaBJjvRuM9YLH2oD1xnrBY21At7Fe8FgbEGkiGuCZaIBnrA34x1gveKwN+M5YL3isb8TOAH4AVhnrBssJxnrTiAG3AF3G2kFSAzZn2O8Y8C3wS0G65wN3AiPA6QV9ZjOrgKsUcT8B3yjiRoG1ijin4tG7wIUaEQ8MoSuQPanUe12j53oSHgPeBE5TJhlpQnMVtAH5+YgUgPYydFOhWXQwWgNUJ5tIK1oDYgmjIGJDeiYa4BmtAV6e5juizdEyzvk+oM5BZZwlU8ZxhxQxB7UGfKaMs+R34GdFnPbYPtdqud4+/4VUNcvAQ7gd2270z60HkV8GF71bcQzYA1ytTNAHCfAEMEf6sX1B/jrXGPBjBq0jwP0g1dB7MnzwAlIN/RCYb/h7AlwPXAmsAXoa/jeP9IhPgdeQRsjLuUgpewOwuul/U0gl8xWkozQyiHSc41Ve54BJYAfFXFx0I+0xxPHL/b8C71PAeXSA/5JO274HhnPqbUPK4mlax4CHc2qVgnHcfr52on8Ct9lRaxG4RqlVCvqRg3Q9gV+m1HteofWcUssU7WXoMLrePKLUu8hQyxStAaco43qVcacaapmiNUD7W249CiN4YjHOM9EAz0QDPBMN8Ew0wDPRAM9EAzxTHyDbi0yevhGZSNfzvxFCGUY3n4MUAUNiFtgHbAeeQsrSrEHKsa61Fs12nzLx3Ub5WW5fAX0J8Ai6WkskHyPAtoTlx2IRL2xNgLN8Z9HBnJ0AJ/nOooPpiZehnokGeCYa4JkEOOo7iQyUIUcNswkykCh0ypCjhj0J8LLvLDJQhhw1jAP0AV8SdimiG3jDKEerbRewugsZIrcJKcbdBJxJtmLcYNbWa2AtcF6G/Q6wXKhaZh64GbgL2IrcPKaNzOhGhjC6MgX8qYjLwiwy2X07snjhtPaDttDe3rGIDHvcok0Q+4naKkK9DK0BlwKvIt/KyhKqAXUS4FHfSbST0A0A+SZoRsaVgjIYkADrfCfRLspgAFR4baGyGFBZogGeKctEbY2edY4qtAao7+CUHEnfpQVtjoeVcSq0BnyNXQ/7A9iviPsNXUlhUhHjhZewKVo9liPHxx219lOie44B5DUk7Wz8cdILgytxMjJvOGvjj+XQUpF1ovYSMjrtA1onal+HTEzuJ19j1ZlBGuNt4JMCPg/gCuBapNM0DqtcQJZemESMaj7XbETuxE8sKA+QY3tvWRdw65F78dBLPDAIvEP7vtnTwAN1Mdfgv5GeVGUmsDm/3YYy8MF2HXkAXIxN4y8Bb2kvQ0eVcWXgEkOtUa0BzSuVVAnLY+uznqhdBiyPrRaLcZ6JBnhGa8BioVl0MFoD2jVupuPQGvBRoVl0MBoD9iIrWEUKwNWACWT9NtOHFlWmC1l2Mo05ZNnKfQXpDiFv4RimdSnJo8jY0AngRfLPDegBbkcW8VtH+pw4zXjSUnEH0qhZaiU7yfeyiH5kFLJVbUezmTKA1PtdEnwmh96zjlqVN+BuRYKH0L1wrgs5V/lu4BU36zvhCxQxveieP6ynBM93rQ3QPrLULJNZxOPRthNrQZ6JBngmGuCZKhswn76Lf6pswAHkXQJBU2UDZpABUEFTZQNAXuIz4zuJlai6ATuAy4EXkAnSC37TaeVfbhXk0jAueGoAAAAASUVORK5CYII=" alt="heavyround modules shape" title="heavyround modules shape preview"> |\n|`horizontal_lines`| <img src="data:image/png;base64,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" alt="horizontal_lines modules shape" title="horizontal_lines modules shape preview"> |\n|`lightround`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAADfklEQVR4nO2dPWgUYRCGn5wXEwIiEhFNUDSgQqxUjD9gExURRBsLC638AQttrGwUaytbxUYtLGxsUmlsRWwsLAwaokYMwSAJCokaz2JXiyuS/ebuvnd3bx7Ybudm9h7Yn+GbXYhLH/AC+AXUfKNWbez/DOYcsDdyzlxTiZxvbeR8uSe2AKcOFyDGBYhxAWJcgBgXIMYFiHEBYmIL+BM5X+6JLWAscr7cUwUOB8aMp5uFe8A6YAhYafyNrPQABwxxn4C3hridQK8hLriDtwictiSKzFZsHcrbxnwjlnyWU1AFOGUs0qnDeg3oaWoVbYzfhopxAWJcgBgXIMYFiHEBYlyAGBcgxipgoalVtAZrjTHjFqwCRo1xMflMePe1Bjw35rPEjXYAFwODxoGnJJ3GE8CaDDHfgWckDSsLq4ELwACwYpl9F9Ma76b7Hge6M+SoAa+Bl8YaIeksD2Tcdw54Yk3UB8wT3v0bMuZ7aMj1wJgrKtZT0A6gyxC325hvV8RcUbEKsC7q7YyYL/bCYxN+GyrGBYhxAWJcgBgXIMYFiHEBYlyAGBcgxgWIqQJHgevA+oC4IizM2gy8VxexBFPATYAPxJsMv2IsdixijTG3iQqw0finOI2zqQJ0qKtoYzr8IizGBYhxAWJcgBgXIMYFiHEBYiokT2R5pwg1WqhVSOZi886kuoAW8bEKnAduABsCAnsIa979o5fsS/cgWdI4DVwFbgFbyP7k3omtzTILzBjiQvlC2oyzcIx4Dav7xhpjD2qbKMJF+CzJ6w1KSREEQLI6upQURUBpcQFiXIAYFyDGBYhxAWJcgBgXIMYq4HdTq2hNPmuNUY/NKuANyZhqDKawdUMn09hQXhlizDQyqL0fOEm2QW0r0yQzwpbXSAJsB86QrZc0T/J9m0fAILCP5YfCG+H/oLalY3i5hYWpGQR+EqfTO2I9BQ0b44rAQezzzKEMWwVYpuSLQsxj6/LbUDEuQIwLEOMCxLgAMS5AjAsQ4wLEWAX8aGoVbYxFwCLwuNmFtCtV4EhgzDtgwpivC7gG7CHbR3xmgDvY31N6iOR1lyEf1yn12O4lwjuGc2R772c93Wmsehh7yS32RXibIWYV0G+I609jc01sAdZ81q895Z5CFFlmXIAYFyDGBYhxAWJcgBgXIMYFiCmzgK8kj/u5pswCvpEMQs+qC1mKv1AQtDZPcHmAAAAAAElFTkSuQmCC" alt="lightround modules shape" title="lightround modules shape preview"> |\n|`sharp`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAE7klEQVR4nO2dTYgcRRSAv92MibuKJuQHNQj+EEESiZqD4sm/REQPRghKLvE3QQ+5efXiRbzllqigBw+exIMsYpC9eUkOgQTFiHhYYhSjUTDigpvxUNva29uz0/Wm6tWbqfqgLztb8972V92vq7qrF3Q5BPTL9v82Ndr+9GYGuABsUo5rlnXK8f4BtgMPKMc1i/YRAHA38HWCuCaZThDzG+CrBHFNon0KqlgCnkkU2xQpTkFQivF/pDoCSjFeJtURAKUYA2mKcEUpxqQ7BVVkX4xTnoKgFOPkR0D2xbgHPD7kd84AlyLmcBxXkEMzCzwkaLcAfCtodx+wWdBu6IzdO5IvNcAOZDOUx4Tx5iTxulwFvQhsECZVGEIXAVvI/EolJl3HAYejZpExXQU8AtwVM5Fc6SpgCnglZiK54jMVUYpxBHwEbAH2x0rEEH3tWD7XrV8qJjcqvuOA07iLjeuE8XzGAb8BJ4CdeCZ5lfEpxl0E/I7bEbsDxOsioJI8U2/oO3obl5HxWgJG7e1tDBJwGSd516CGvgJ+YTyKcVNAyN7eRlNAa29vQzJf8lzw9MNTCYjR29uYo0Nvb9IDjgiC/Sxoswd31XVK0NaXjbjB4z3AOYV4AG8CZ4FFpXidmAEOACdxvfFo5Hh7cD3wT+B85Fim2Qm8jbvcqp+6Ygi4EXeKOdOIlZ2AZm9v20IKqPf2tljZCBjU22MIGNTbsxMwi9sRp/G7epIKeBD4EPjLI9ZEC3gS2eWrVMB5QayxEJDywawCRUByioDEFAGJKQISUwQkpghITA/4HDd168NshFxCcxvwfeokanwBvNb2wRvIBlXWB2LWtkVgW/MPmwY+wNgc9oSyHveqhhVM4x49/1Q9nTw5QmNRTFWE39XPJUvuBB6u/6ASMA98p51Npqy4BVwJ6APv6eeSJfupFeP6OKAUYx1WFOO6gFKM9XiV5WLcHAmXYqzDDpaLcVPAPGNyJ2kCOAyrBfSB9/VzyZJngW1tk3GlGOuwHjjUa/ngEk7CvjUazwI3CYJuBu5Y4/MrtD/2uID/qv5rgFs92wD8AfwqaCfhMWlD6VMRw7YfcTsuBNoLtUVYux9wM/BU6iQ0sSYAMluTbFHAE7ibKVlgUcA08HLqJLSwKADgJdzt0onHqoBbgKdTJ6GBVQGQWTH2JdY4oL4tMVox9h0HXADeQjZ4U0dDQB+3Q6R0EbCEW9FzgHADQBW0BFxEvmPWEnARt6rnduF3J0dLQB/527qaAsa2t7ehKWBOmGMlwHRv7zH8auMk8EPjZwvo3T27ClwL/O3Z7jLuBvhnuPeTdmUXstddihnWA09oJmOAo+gd3Z1eW3kQuCHIn1ZYRRcB1wPPx04kV7qOhF+PmkXGdBWwG/dqgEJgfOaCytxMBHwElGIcAR8BpRhHwHc6unWNU0GOr4B7KcU4KJIbMqUYB0QioBTjgEgElGIckB6wV9Dup9CJDGAr8ALwEW5a2YcNwCe4h2B9GItbkrGpXshXvaLMdyV/xccozmwKNzNsxBX4s6xOUirg0ZbvsrYlp9nb2zapgCnc/wRLvZPNCdiE6+3nOiQ4igDQfReGeQH3487Li55JjiJgqyDexAo4JkxyFAFguBhbfjQxJGaX3+YiYB6jy29zEdDH6PLbXASA0eW3OQkw+S6MnASAwWKcmwBzxfhf9zARle6Ajc0AAAAASUVORK5CYII=" alt="sharp modules shape" title="sharp modules shape preview"> |\n|`sieve`| <img src="data:image/png;base64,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" alt="sieve modules shape" title="sieve modules shape preview"> |\n|`vertical_lines`| <img src="data:image/png;base64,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" alt="vertical_lines modules shape" title="vertical_lines modules shape preview"> |',
                                      examples: ['horizontal_lines'],
                                    }),
                                  ),
                                },
                                { additionalProperties: false },
                              ),
                            ],
                            {
                              default: { color: 'black', shape: 'default' },
                              description:
                                '`module` property allows you to select shape and color of the modules of the generated QR Code.',
                            },
                          ),
                        ),
                        outer_eye: Type.Optional(
                          Type.Intersect([OuterEyeStyleSchema], {
                            default: { shape: 'default' },
                            description:
                              '`outer_eye` property allows you to select shape and color of the outer eyes of the generated QR Code.',
                          }),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: {
                      background: {},
                      inner_eye: { shape: 'default' },
                      module: { color: 'black', shape: 'default' },
                      outer_eye: { shape: 'default' },
                    },
                    description:
                      '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/qrcode/crypto',
    describeRoute({
      description:
        'This endpoint allows you to create a QR Code that allows user to make a quick cryptocurrency transfer. The code contains appropriately encoded data for the payment. After scanning the code, the cryptocurrency wallet application asks user to perform the transfer without rewriting all necessary data.',
      operationId: 'dispatcher_qrcode_crypto_post',
      responses: {
        '200': {
          content: {
            'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/postscript': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/jpeg': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/svg+xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/webp': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Return a QR Code image',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Invalid request',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Request Content-Type not supported or not specified',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Embedded image download error',
        },
        '500': {
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Literal('Internal Server Error'))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Byvalue: [] }, { RapidAPI: [] }],
      summary: 'Cryptocurrency payment QR Code',
      tags: ['Single QR Code'],
    }),
    validator('json', toStandardSchemaV1(CryptoPaymentQRCodeSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          image: Type.String(),
          metadata: Type.Object(
            {
              data: Type.Object(
                {
                  address: Type.String({ description: 'Wallet address.', examples: ['1KXi...'] }),
                  amount: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) > 0,
                        () => 'must be > 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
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
                { additionalProperties: false },
              ),
              image: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
                      {
                        modules: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              default: 'true',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: { modules: true },
                    description:
                      '`image` property allows you to set parameters of a custom image (e.g. your company logo, icon etc.) placed in the center of the generated QR Code.',
                  },
                ),
              ),
              output: Type.Optional(
                Type.Intersect([OutputFileSchema], {
                  default: { filename: 'qrcode', format: 'svg' },
                  description:
                    '`output` property allows you to specify the name and extension (type) of the file returned by the API',
                }),
              ),
              size: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
                      {
                        quiet_zone: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        width: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                                (value) => Number(value) >= 100,
                                () => 'must be >= 100',
                              ),
                              (value) => Number(value) <= 2500,
                              () => 'must be <= 2500',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: { quiet_zone: 4, width: 200 },
                    description:
                      '`size` property allows you to set the values that define the sizes of the generated QR Code.',
                  },
                ),
              ),
              style: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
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
                          Type.Intersect(
                            [
                              Type.Object(
                                {
                                  color: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.String(),
                                        Type.Union([
                                          Type.Object(
                                            {
                                              angle: Type.Optional(
                                                Codec(
                                                  Type.Refine(
                                                    Type.Refine(
                                                      Type.Refine(
                                                        Type.String({
                                                          pattern: '^-?(?:0|[1-9]\\d*)$',
                                                          default: '0',
                                                        }),
                                                        (value) =>
                                                          Number.isSafeInteger(Number(value)),
                                                        () => 'must be a safe integer',
                                                      ),
                                                      (value) => Number(value) >= 0,
                                                      () => 'must be >= 0',
                                                    ),
                                                    (value) => Number(value) <= 360,
                                                    () => 'must be <= 360',
                                                  ),
                                                )
                                                  .Decode((value) => Number(value))
                                                  .Encode((value) => String(value)),
                                              ),
                                              stops: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      color: Type.String({
                                                        description: "Stop's color.",
                                                      }),
                                                      offset: Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.Refine(
                                                              Type.String({
                                                                pattern: '^-?(?:0|[1-9]\\d*)$',
                                                              }),
                                                              (value) =>
                                                                Number.isSafeInteger(Number(value)),
                                                              () => 'must be a safe integer',
                                                            ),
                                                            (value) => Number(value) >= 0,
                                                            () => 'must be >= 0',
                                                          ),
                                                          (value) => Number(value) <= 100,
                                                          () => 'must be <= 100',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                    },
                                                    { additionalProperties: false },
                                                  ),
                                                  {
                                                    minItems: 2,
                                                    description:
                                                      'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
                                                    default: [
                                                      { color: 'black', offset: 0 },
                                                      { color: 'black', offset: 100 },
                                                    ],
                                                  },
                                                ),
                                              ),
                                              type: Type.Optional(
                                                Type.Literal('linear', { default: 'linear' }),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          Type.Object(
                                            {
                                              stops: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      color: Type.String({
                                                        description: "Stop's color.",
                                                      }),
                                                      offset: Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.Refine(
                                                              Type.String({
                                                                pattern: '^-?(?:0|[1-9]\\d*)$',
                                                              }),
                                                              (value) =>
                                                                Number.isSafeInteger(Number(value)),
                                                              () => 'must be a safe integer',
                                                            ),
                                                            (value) => Number(value) >= 0,
                                                            () => 'must be >= 0',
                                                          ),
                                                          (value) => Number(value) <= 100,
                                                          () => 'must be <= 100',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                    },
                                                    { additionalProperties: false },
                                                  ),
                                                  {
                                                    minItems: 2,
                                                    description:
                                                      'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
                                                    default: [
                                                      { color: 'black', offset: 0 },
                                                      { color: 'black', offset: 100 },
                                                    ],
                                                  },
                                                ),
                                              ),
                                              type: Type.Optional(
                                                Type.Literal('radial', { default: 'radial' }),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                        ]),
                                      ],
                                      {
                                        description: 'Base color for QR Code modules.',
                                        examples: ['#000'],
                                        default: 'black',
                                      },
                                    ),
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
                                { additionalProperties: false },
                              ),
                            ],
                            {
                              default: { color: 'black', shape: 'default' },
                              description:
                                '`module` property allows you to select shape and color of the modules of the generated QR Code.',
                            },
                          ),
                        ),
                        outer_eye: Type.Optional(
                          Type.Intersect([OuterEyeStyleSchema], {
                            default: { shape: 'default' },
                            description:
                              '`outer_eye` property allows you to select shape and color of the outer eyes of the generated QR Code.',
                          }),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: {
                      background: {},
                      inner_eye: { shape: 'default' },
                      module: { color: 'black', shape: 'default' },
                      outer_eye: { shape: 'default' },
                    },
                    description:
                      '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/qrcode/email',
    describeRoute({
      description:
        'This endpoint allows the creation of a QR Code allowing the user to quickly send an email. The code contains an appropriately encoded message template. After scanning, the device starts the e-mail client with pre-filled specified fields.',
      operationId: 'dispatcher_qrcode_email_post',
      responses: {
        '200': {
          content: {
            'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/postscript': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/jpeg': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/svg+xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/webp': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Return a QR Code image',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Invalid request',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Request Content-Type not supported or not specified',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Embedded image download error',
        },
        '500': {
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Literal('Internal Server Error'))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Byvalue: [] }, { RapidAPI: [] }],
      summary: 'Email QR Code',
      tags: ['Single QR Code'],
    }),
    validator('json', toStandardSchemaV1(EmailQRCodeSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          image: Type.String(),
          metadata: Type.Object(
            {
              data: EmailDataSchema,
              image: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
                      {
                        modules: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              default: 'true',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: { modules: true },
                    description:
                      '`image` property allows you to set parameters of a custom image (e.g. your company logo, icon etc.) placed in the center of the generated QR Code.',
                  },
                ),
              ),
              output: Type.Optional(
                Type.Intersect([OutputFileSchema], {
                  default: { filename: 'qrcode', format: 'svg' },
                  description:
                    '`output` property allows you to specify the name and extension (type) of the file returned by the API',
                }),
              ),
              size: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
                      {
                        quiet_zone: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        width: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                                (value) => Number(value) >= 100,
                                () => 'must be >= 100',
                              ),
                              (value) => Number(value) <= 2500,
                              () => 'must be <= 2500',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: { quiet_zone: 4, width: 200 },
                    description:
                      '`size` property allows you to set the values that define the sizes of the generated QR Code.',
                  },
                ),
              ),
              style: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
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
                          Type.Intersect(
                            [
                              Type.Object(
                                {
                                  color: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.String(),
                                        Type.Union([
                                          Type.Object(
                                            {
                                              angle: Type.Optional(
                                                Codec(
                                                  Type.Refine(
                                                    Type.Refine(
                                                      Type.Refine(
                                                        Type.String({
                                                          pattern: '^-?(?:0|[1-9]\\d*)$',
                                                          default: '0',
                                                        }),
                                                        (value) =>
                                                          Number.isSafeInteger(Number(value)),
                                                        () => 'must be a safe integer',
                                                      ),
                                                      (value) => Number(value) >= 0,
                                                      () => 'must be >= 0',
                                                    ),
                                                    (value) => Number(value) <= 360,
                                                    () => 'must be <= 360',
                                                  ),
                                                )
                                                  .Decode((value) => Number(value))
                                                  .Encode((value) => String(value)),
                                              ),
                                              stops: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      color: Type.String({
                                                        description: "Stop's color.",
                                                      }),
                                                      offset: Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.Refine(
                                                              Type.String({
                                                                pattern: '^-?(?:0|[1-9]\\d*)$',
                                                              }),
                                                              (value) =>
                                                                Number.isSafeInteger(Number(value)),
                                                              () => 'must be a safe integer',
                                                            ),
                                                            (value) => Number(value) >= 0,
                                                            () => 'must be >= 0',
                                                          ),
                                                          (value) => Number(value) <= 100,
                                                          () => 'must be <= 100',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                    },
                                                    { additionalProperties: false },
                                                  ),
                                                  {
                                                    minItems: 2,
                                                    description:
                                                      'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
                                                    default: [
                                                      { color: 'black', offset: 0 },
                                                      { color: 'black', offset: 100 },
                                                    ],
                                                  },
                                                ),
                                              ),
                                              type: Type.Optional(
                                                Type.Literal('linear', { default: 'linear' }),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          Type.Object(
                                            {
                                              stops: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      color: Type.String({
                                                        description: "Stop's color.",
                                                      }),
                                                      offset: Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.Refine(
                                                              Type.String({
                                                                pattern: '^-?(?:0|[1-9]\\d*)$',
                                                              }),
                                                              (value) =>
                                                                Number.isSafeInteger(Number(value)),
                                                              () => 'must be a safe integer',
                                                            ),
                                                            (value) => Number(value) >= 0,
                                                            () => 'must be >= 0',
                                                          ),
                                                          (value) => Number(value) <= 100,
                                                          () => 'must be <= 100',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                    },
                                                    { additionalProperties: false },
                                                  ),
                                                  {
                                                    minItems: 2,
                                                    description:
                                                      'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
                                                    default: [
                                                      { color: 'black', offset: 0 },
                                                      { color: 'black', offset: 100 },
                                                    ],
                                                  },
                                                ),
                                              ),
                                              type: Type.Optional(
                                                Type.Literal('radial', { default: 'radial' }),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                        ]),
                                      ],
                                      {
                                        description: 'Base color for QR Code modules.',
                                        examples: ['#000'],
                                        default: 'black',
                                      },
                                    ),
                                  ),
                                  shape: Type.Optional(
                                    Type.Intersect([ModuleShapesSchema], {
                                      default: 'default',
                                      description:
                                        'You can choose from following module shapes:\n\n|Value | Preview|\n|---:|:---|\n|`arrow`| <img src="data:image/png;base64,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" alt="arrow modules shape" title="arrow modules shape preview"> |\n|`circle`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAANYElEQVR4nOWdd5RcVR3HPzPZlE1cSMKGEtOwEEIgcqKBKIJiDkqTKk0QEI2dYkHPURGR5kGQA0jRg6AIgiR00AAJLcEQYLHAkghLDBDShEB2Sd3y/OP7JvP2zSv33jf7JhO+59w/ds985/e797255dcu1A4NwFeA2cAqYCOwGPgdsEcCrxk4D3gOeNdvLcDPge0SeJP8717sy1rly/6yr0sUCsCRwD3Acp/3OvBnYL8EWYOB7wF/B94G1gEvAr8GxiTwcsPOwL8AL6Z1A+cDxRDvUNShON5q4OAQpwhc6H9nHO8fwLgQbzjwcALHA24EBoV4HwNeS+CsB76WODp9jB1IVjDYLgnwDgA6DThdwEEB3mWGsl71dQNoBBYY8u6k/KJMAN4x5H3dbtiqhxmGCpbaJ4H3oSnAlLMMGALsaynrNl/Hiy15p6DpqsWCsx4Ym2UgXfABoMdCSQ/Nv9+y5HjAN4D7LDk96C3usOS1Ap910PGyftnG0xrHo3ncBmOAAcCHLXlFYBrxC2wUCsBOwEcsZY1Av7gJlrxtLT+fGb/E/i3xgDdz4uTNWxveZfQ1Njry3smJkzdvQ94PYKEDZyXaT9tiHtrr2+IuB04XcK8Dz2U8MmEo9gvcb4DPW3I84BDgGktOu6/jYkveLGA37DcYZ2UbTjecY6FgO/B+tDg+acGb63NGY/fAf+LreIIFpwuY4vNusuD9F503ckc/4H4DBTcBhwV4o5EZII33GjAqwDvc/6403r2+biVcacDpAU4PcJqQiSSNtwaYbDpgfYEGdMrdSLSCLxFtaxkJ/C2G4wEPADtG8D4FvBzD2YgOXlHb1bPQrzCKtxw4JoLTBPyReNPH0wS2q4WILwDZakajo/9/kI2lLzAG+ALad28DLAXmoIHsTODthd7sD/l/twF3A88kcPqjM8g3ff5y4FZkz3k9gdcMHAVMBYahhf0JX97aBN4EYLqv57bA42hNegQ9iAoUkWVwIZVz3EO+AvWKgcDZVNqgNgC3A+OrLO/jyJDXFZK3EDiViBd/ENp+pS02Z1ZZ0TzQDMwnuW9rkdm5GjiLyoEPtzvQS7EZpqt3D3BclRTNAw1oR2TStw1k/5WfgPlW9MYS6dOGhFJbgayT9YCvYte3FuLXxTQ0oUOjjbx9QQuRDckDTnRUMm88i33f9nKUdbKDrJuLyN5uiyR33JaCwbjttV375jSORWB7B+IO6R+pOZpxm05c++YyjtsXcdvjv+XAyRtvO/Jczzwu8lYX0cnMFk85cPJGB27WxvmO8hY4cJ4C7X9tFo416OddDzgbu761YedBC2IE8WaLuHYYaJ580IJUT4exRhSPY9KvHmTCzoLvGsrykE1rM4ajqSiNdEVGBWuBDwKvkNyvbqr3YplYURcgu1IvNAIXEP0zaqO+TsBhbAdci0674b61APtXWd7xRD/0duAXBIK5orZpg9CedgyySLaiyDEvQWARHWD2Q51tRwvMEyRbNV2xI5oudvb/Xgz8FZ3Sk7AN6ttIFC74HLCoD/QDje1k5CnrjwyB89BLUFV8gvIDCrfF9HaqZMUQ4GqiHSybgKv8z7xncDTxTpXg4lYN3+dQzLxNLdQg3qYW2BX9jE1W/G4UJJUFdxvK8lC85lYP2xjP5zLI2s9SloebbaZu0ET0jiKt2YbulXCdg6xrHGXlCtfArAmEPDqG2NNRngvPNr6zJnB9AK47jaYc5bnKyhWuD2CZI2+pI++NnDi5w/UBvERyKEcUNqKDiAvmOHBmO8qqG/wAu0Xx6gyymjFP/fGQbT4pYW+rwEDM4zXbkMEvC04xlOUBX8ooq27QjCK+kgbjBZSaVA18m+REvU0o8u09hX7AacjEGoyJeQH4PpVpnFmxG3Azvaekd4A/4X7OqBnC3p8h6Kd+IMqbXY+shTMpRzSH0Q08ijL+eoDdUSDsIyg8r9rWv5dRPP5AYB//f/P8/7Ul8Eag0MtpKOR9DfBvlHQ9N4E3CYWc7E05NnQuCqxaEsMpoDjUY1DYYyMKR5+FguAiY0o/R3Iq6JMoYDcs6BziDXLdaPEdkNBBG+yJgoXjdFyEBiyMU9GAx/HupNKANwD5EOKinDcAP6bSpD+a5FDIZSjnuRcOJT2e0UNbz5EB3hUGHA+lmmZNh9oTs2SLdno/hNMNdWyhfODrh3mK6+UBWSPRWSeN00kgo7+Z5PT/cCv5Mm3ThrK4/PqT/OaH20I0ve6OWXZ9qV3ly7Px7XqUB/MhC85q/J3heZbCPOT9MvEhB9tK3CMOTnLQ8YtofrfhbELrwypL3lMosNdWx3Mh3puV1G7APiHNw91EfLuDrBkkz/tx7fcOnB5/TGx5LWAfy+IhO4stx0OLoQtMPGHV0jFPXnsRt/hJz4GThZenrDx5XpHkvXMcSoFctnCR5cqbj37dtnjQgeOhBdgWbaBKU7Y/nSmY19MptRX0TgO1wYkOOp4A3GLJ2Yi2kraL8Hx0ULPV8Wcgq+FqC9ID/qAcYiksmE9ri/5UJg8mtVa045qI3Ta0FPl3pmXfDvR5syw4bxGIjjvYUNHX6J2He7mhsLvIfhCbhNmGYQ3a/5dgWmvoGZTUga/rPYa8SwOydsKsGlgn5Ye2GQegY3IcaS7aIwdRQMfxOAd9N4qV7F8xnG6YRPIvoZXogn8nk+xPmIGi5oIYgOpUxJki1gM/onITMwrZpuJkLQU+U/pwmDwEHXoOQibkdX6HZ6LQPy9mYMaiLeaBlI1xs5Hh6YUYThDDUOJfqXpiEhqAY1HEXamI08vojZ2BTCpRaPZ1PBj4KNo2PorWiaRqLHsg/0I4UfsPqM5cFAq+nGNQ/NRgFCs6C1lt1yV10BYNKBvxGXofzl5E8flxBSmGoxIBrwY4XWhQjqimgj6O9L87aPNaAlxEdmdRzdBMeh7uiyhEPIipaFeUxLuN6vgSGoG/pMhahnt2ZM0wkPQM9FJ7hbKPdjzmxr9bM+pYIH3wS201sEtGebnih5h1rNSu9XmzLXlZoquPspT1aAZZuaKAWe2eYNuAPFg2HA951lzxmIO8iRnk5Ybx2HfMw85eXmqduHnUBmJ3CCu1MxxkOcP1cDQy/SORcFnoGnBLnt4eN//DqPSPVA+uD+BdR55ruKCLUc1VRxdZznB9AItwqwF6kwNnCTIv2OJt4g9KSfinA6cmsPVStaA9ua2l8YIMOl5kKWsF1Y9j6jOMR/EtJh3rppwKOt2Q46Epa2gGHYeRbN8Kt9MyyKoJjiQ9U6aHyp3FVSkcDx2MppAde2Fmbq/HJHRAZoW4uvltxKf/Tye+wtRD2FdLT8IuxN+GsQJdpVITRPmDG1EprVFoH72IcuWppO+ZgpLpRiDT7wJkNYyzTpZkTUMJzYPRdDEHmZX7AhMphyauRc7+Oci0nIRxyOO1LaqSblKXuoCuM9kVmeOXIrtZrKzBaNGKij5bjFx87zVMRuaJqDVtJuVM/TBORLGgYV4Hus+mwkI8HJmT0+bJK6vSrfrA0ehtTRqPN+ldabGAnDhp4/g0ARN4gfTbgoKtJhW/c8Zk0ge/1FYiVyQoHN90HDdHX9gWbGqnfgo2uSJq2klq16G1z7Y0/+GgquE2JI8aXsGUA8ZhPx4d2Af0eviXRaR5pqLaDX3U+S0Bx2I/Hh5uMbbLikRUbjJA3fpQDeAyHlDpdjXB8CJu96ysdODUC/7nyHvegbOyiA5LtnjcgVMvmIf2+TZYhS4KtcXjYF8KZjlbf1WqmdiNyYUorsl2Pd2cL3GjIaEH3XixtWMc5hezLaJcGOQ4zBNXrg8KHIQuFUgidAHfqXpXt1xMJb0c/SIqk9DPID3hcQYR5X4KKEe4lcqBn0V1TMP1hp3QISuc6rQKOYriSuLsjU664QfRisIcNxtB47JjxvqtE8WGul7vl4axKH5yEurMGygM5X6UMFdNDEDpuNNQUEEHStS+HUU0x2EESvg7FW01n0cL7h0k+50nIjP3ESjw9zHgt5TjomqK/uii5bj7vdrQ1VPVwv7EV8/diK7UCkdQFJBtJ868sILoYrZNqJRC3FrwLCq3UDM0oCSPtEUqfJGbK47A7CK3++idwWNi1Qx7+5owOxGvQRHaNcG5BgqWWgfZ4nTGoGnCVN5PfZ5NSlQXmvNBb74pbwk1uMpwKHYD4pGt0NO1lrI6cLvM80E052/xl3naXJJZaitwS6UtYB8C4wG/cuB0Yp6uFWyuJdyc8QsHJT3cyo+NcJRl+/Zn4a3O+0Jn17I1LsFSrrJcy1268Abm/QBcQgXX42Z9XYVbsShXQ6MLb4mjLGfsjP1CdU8GeaY1f0qtB4WR2LoWW1GWqe0UFExxzQ23WSq5T/TXGGEqdg/8Fp93gaWOJ6FF3+bmvvVom5w7mkm/06XULq6CvEsMZS2hfBnbIFQDyIR3B+Vd2q6Y1zedXoW+OWMcySfGLlRIyvVizSAKwPkkWyhbkF0qiGGk3y51PZVWzcnoYcZx1lHDUMggGpCB62G0yG5ANqDr6Js8rd2RMazNl7USxaCeQnIRkcNR9MIyZDd6FZ14k4pPNaJD1jwUGLwOrROXEip8+H+QgYY4wAPvBQAAAABJRU5ErkJggg==" alt="circle modules shape" title="circle modules shape preview"> |\n|`classic`| <img src="data:image/png;base64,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" alt="classic modules shape" title="classic modules shape preview"> |\n|`default`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAB9klEQVR4nO3doW4UURhA4QPZmtUUUQMC3gCNLwIeAoPqE4DiDep5A3zRaASqFcVAAgYEWAyIFej5S+ew5HzJyD93dk9yxc3MLqzrFPjV9ee6ebXvM1dVAFkBZAWQFUBWAFkBZAWQFUBWAFkBZAWQbYDjwdxX4N1g7hx4M5ib2AIPB3MfgYvB3APg1mBudIp3NlloZfeZfbbT4Xpnk/XagmQFkBVAVgBZAWQFkBVAVgBZAWQFkBVAVgDZDeBkMLcFjgZzr4G3g7nnwO2FMz+BT4O13jO7x8fA3cHcyDGzk8ZJbIDLwVqXw7VW1RYkK4CsALICyAogK4CsALICyAogK4CsALICyDbMDq22f/tGrsEd9uBAbgPcs2/imhywB5+tLUhWAFkBZAWQFUBWAFkBZAWQFUBWAFkBZBvgw2Bu+mjiIbv3d5f6PJg5YHcgt9QPdi+i/9OmjyZOr0m0tV/UHmkLkhVAVgBZAWQFkBVAVgBZAWQFkBVAVgBZAWRrv6g99ZLlJ5SHwIvBWt+Bb4O5sf/1ZyunTljxpLctSFYAWQFkBZAVQFYAWQFkBZAVQFYAWQFkBZBtgEeDuemzk8+AJ4O5p8CXhTNHwKvBWpPnSffG9C/N13w2dNWrLUhWAFkBZAWQFUBWAFkBZAWQFUBWAFkBZAWQ/QZaWC0Ut4SHpwAAAABJRU5ErkJggg==" alt="default modules shape" title="default modules shape preview"> |\n|`heart`| <img src="data:image/png;base64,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" alt="heart modules shape" title="heart modules shape preview"> |\n|`heavyround`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAFWklEQVR4nO2dS2gdVRjHf3dMNFZjU5uaVKjvIDFUDKJWMaBSHxWx7gRduVBciSAqxZ0rwYW404UgIogriS+KosQHvqiPVoNYFWt91NZX0zYxTZrExZeLl3trZs43c79zZu75wWyS+e7/m/M/987MN+ecAXtqwL3Ax8BhYKnDN3OezpFs5bZazsZ0ZSOwy1gzaBJjvRuM9YLH2oD1xnrBY21At7Fe8FgbEGkiGuCZaIBnrA34x1gveKwN+M5YL3isb8TOAH4AVhnrBssJxnrTiAG3AF3G2kFSAzZn2O8Y8C3wS0G65wN3AiPA6QV9ZjOrgKsUcT8B3yjiRoG1ijin4tG7wIUaEQ8MoSuQPanUe12j53oSHgPeBE5TJhlpQnMVtAH5+YgUgPYydFOhWXQwWgNUJ5tIK1oDYgmjIGJDeiYa4BmtAV6e5juizdEyzvk+oM5BZZwlU8ZxhxQxB7UGfKaMs+R34GdFnPbYPtdqud4+/4VUNcvAQ7gd2270z60HkV8GF71bcQzYA1ytTNAHCfAEMEf6sX1B/jrXGPBjBq0jwP0g1dB7MnzwAlIN/RCYb/h7AlwPXAmsAXoa/jeP9IhPgdeQRsjLuUgpewOwuul/U0gl8xWkozQyiHSc41Ve54BJYAfFXFx0I+0xxPHL/b8C71PAeXSA/5JO274HhnPqbUPK4mlax4CHc2qVgnHcfr52on8Ct9lRaxG4RqlVCvqRg3Q9gV+m1HteofWcUssU7WXoMLrePKLUu8hQyxStAaco43qVcacaapmiNUD7W249CiN4YjHOM9EAz0QDPBMN8Ew0wDPRAM9EAzxTHyDbi0yevhGZSNfzvxFCGUY3n4MUAUNiFtgHbAeeQsrSrEHKsa61Fs12nzLx3Ub5WW5fAX0J8Ai6WkskHyPAtoTlx2IRL2xNgLN8Z9HBnJ0AJ/nOooPpiZehnokGeCYa4JkEOOo7iQyUIUcNswkykCh0ypCjhj0J8LLvLDJQhhw1jAP0AV8SdimiG3jDKEerbRewugsZIrcJKcbdBJxJtmLcYNbWa2AtcF6G/Q6wXKhaZh64GbgL2IrcPKaNzOhGhjC6MgX8qYjLwiwy2X07snjhtPaDttDe3rGIDHvcok0Q+4naKkK9DK0BlwKvIt/KyhKqAXUS4FHfSbST0A0A+SZoRsaVgjIYkADrfCfRLspgAFR4baGyGFBZogGeKctEbY2edY4qtAao7+CUHEnfpQVtjoeVcSq0BnyNXQ/7A9iviPsNXUlhUhHjhZewKVo9liPHxx219lOie44B5DUk7Wz8cdILgytxMjJvOGvjj+XQUpF1ovYSMjrtA1onal+HTEzuJ19j1ZlBGuNt4JMCPg/gCuBapNM0DqtcQJZemESMaj7XbETuxE8sKA+QY3tvWRdw65F78dBLPDAIvEP7vtnTwAN1Mdfgv5GeVGUmsDm/3YYy8MF2HXkAXIxN4y8Bb2kvQ0eVcWXgEkOtUa0BzSuVVAnLY+uznqhdBiyPrRaLcZ6JBnhGa8BioVl0MFoD2jVupuPQGvBRoVl0MBoD9iIrWEUKwNWACWT9NtOHFlWmC1l2Mo05ZNnKfQXpDiFv4RimdSnJo8jY0AngRfLPDegBbkcW8VtH+pw4zXjSUnEH0qhZaiU7yfeyiH5kFLJVbUezmTKA1PtdEnwmh96zjlqVN+BuRYKH0L1wrgs5V/lu4BU36zvhCxQxveieP6ynBM93rQ3QPrLULJNZxOPRthNrQZ6JBngmGuCZKhswn76Lf6pswAHkXQJBU2UDZpABUEFTZQNAXuIz4zuJlai6ATuAy4EXkAnSC37TaeVfbhXk0jAueGoAAAAASUVORK5CYII=" alt="heavyround modules shape" title="heavyround modules shape preview"> |\n|`horizontal_lines`| <img src="data:image/png;base64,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" alt="horizontal_lines modules shape" title="horizontal_lines modules shape preview"> |\n|`lightround`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAADfklEQVR4nO2dPWgUYRCGn5wXEwIiEhFNUDSgQqxUjD9gExURRBsLC638AQttrGwUaytbxUYtLGxsUmlsRWwsLAwaokYMwSAJCokaz2JXiyuS/ebuvnd3bx7Ybudm9h7Yn+GbXYhLH/AC+AXUfKNWbez/DOYcsDdyzlxTiZxvbeR8uSe2AKcOFyDGBYhxAWJcgBgXIMYFiHEBYmIL+BM5X+6JLWAscr7cUwUOB8aMp5uFe8A6YAhYafyNrPQABwxxn4C3hridQK8hLriDtwictiSKzFZsHcrbxnwjlnyWU1AFOGUs0qnDeg3oaWoVbYzfhopxAWJcgBgXIMYFiHEBYlyAGBcgxipgoalVtAZrjTHjFqwCRo1xMflMePe1Bjw35rPEjXYAFwODxoGnJJ3GE8CaDDHfgWckDSsLq4ELwACwYpl9F9Ma76b7Hge6M+SoAa+Bl8YaIeksD2Tcdw54Yk3UB8wT3v0bMuZ7aMj1wJgrKtZT0A6gyxC325hvV8RcUbEKsC7q7YyYL/bCYxN+GyrGBYhxAWJcgBgXIMYFiHEBYlyAGBcgxgWIqQJHgevA+oC4IizM2gy8VxexBFPATYAPxJsMv2IsdixijTG3iQqw0finOI2zqQJ0qKtoYzr8IizGBYhxAWJcgBgXIMYFiHEBYiokT2R5pwg1WqhVSOZi886kuoAW8bEKnAduABsCAnsIa979o5fsS/cgWdI4DVwFbgFbyP7k3omtzTILzBjiQvlC2oyzcIx4Dav7xhpjD2qbKMJF+CzJ6w1KSREEQLI6upQURUBpcQFiXIAYFyDGBYhxAWJcgBgXIMYq4HdTq2hNPmuNUY/NKuANyZhqDKawdUMn09hQXhlizDQyqL0fOEm2QW0r0yQzwpbXSAJsB86QrZc0T/J9m0fAILCP5YfCG+H/oLalY3i5hYWpGQR+EqfTO2I9BQ0b44rAQezzzKEMWwVYpuSLQsxj6/LbUDEuQIwLEOMCxLgAMS5AjAsQ4wLEWAX8aGoVbYxFwCLwuNmFtCtV4EhgzDtgwpivC7gG7CHbR3xmgDvY31N6iOR1lyEf1yn12O4lwjuGc2R772c93Wmsehh7yS32RXibIWYV0G+I609jc01sAdZ81q895Z5CFFlmXIAYFyDGBYhxAWJcgBgXIMYFiCmzgK8kj/u5pswCvpEMQs+qC1mKv1AQtDZPcHmAAAAAAElFTkSuQmCC" alt="lightround modules shape" title="lightround modules shape preview"> |\n|`sharp`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAE7klEQVR4nO2dTYgcRRSAv92MibuKJuQHNQj+EEESiZqD4sm/REQPRghKLvE3QQ+5efXiRbzllqigBw+exIMsYpC9eUkOgQTFiHhYYhSjUTDigpvxUNva29uz0/Wm6tWbqfqgLztb8972V92vq7qrF3Q5BPTL9v82Ndr+9GYGuABsUo5rlnXK8f4BtgMPKMc1i/YRAHA38HWCuCaZThDzG+CrBHFNon0KqlgCnkkU2xQpTkFQivF/pDoCSjFeJtURAKUYA2mKcEUpxqQ7BVVkX4xTnoKgFOPkR0D2xbgHPD7kd84AlyLmcBxXkEMzCzwkaLcAfCtodx+wWdBu6IzdO5IvNcAOZDOUx4Tx5iTxulwFvQhsECZVGEIXAVvI/EolJl3HAYejZpExXQU8AtwVM5Fc6SpgCnglZiK54jMVUYpxBHwEbAH2x0rEEH3tWD7XrV8qJjcqvuOA07iLjeuE8XzGAb8BJ4CdeCZ5lfEpxl0E/I7bEbsDxOsioJI8U2/oO3obl5HxWgJG7e1tDBJwGSd516CGvgJ+YTyKcVNAyN7eRlNAa29vQzJf8lzw9MNTCYjR29uYo0Nvb9IDjgiC/Sxoswd31XVK0NaXjbjB4z3AOYV4AG8CZ4FFpXidmAEOACdxvfFo5Hh7cD3wT+B85Fim2Qm8jbvcqp+6Ygi4EXeKOdOIlZ2AZm9v20IKqPf2tljZCBjU22MIGNTbsxMwi9sRp/G7epIKeBD4EPjLI9ZEC3gS2eWrVMB5QayxEJDywawCRUByioDEFAGJKQISUwQkpghITA/4HDd168NshFxCcxvwfeokanwBvNb2wRvIBlXWB2LWtkVgW/MPmwY+wNgc9oSyHveqhhVM4x49/1Q9nTw5QmNRTFWE39XPJUvuBB6u/6ASMA98p51Npqy4BVwJ6APv6eeSJfupFeP6OKAUYx1WFOO6gFKM9XiV5WLcHAmXYqzDDpaLcVPAPGNyJ2kCOAyrBfSB9/VzyZJngW1tk3GlGOuwHjjUa/ngEk7CvjUazwI3CYJuBu5Y4/MrtD/2uID/qv5rgFs92wD8AfwqaCfhMWlD6VMRw7YfcTsuBNoLtUVYux9wM/BU6iQ0sSYAMluTbFHAE7ibKVlgUcA08HLqJLSwKADgJdzt0onHqoBbgKdTJ6GBVQGQWTH2JdY4oL4tMVox9h0HXADeQjZ4U0dDQB+3Q6R0EbCEW9FzgHADQBW0BFxEvmPWEnARt6rnduF3J0dLQB/527qaAsa2t7ehKWBOmGMlwHRv7zH8auMk8EPjZwvo3T27ClwL/O3Z7jLuBvhnuPeTdmUXstddihnWA09oJmOAo+gd3Z1eW3kQuCHIn1ZYRRcB1wPPx04kV7qOhF+PmkXGdBWwG/dqgEJgfOaCytxMBHwElGIcAR8BpRhHwHc6unWNU0GOr4B7KcU4KJIbMqUYB0QioBTjgEgElGIckB6wV9Dup9CJDGAr8ALwEW5a2YcNwCe4h2B9GItbkrGpXshXvaLMdyV/xccozmwKNzNsxBX4s6xOUirg0ZbvsrYlp9nb2zapgCnc/wRLvZPNCdiE6+3nOiQ4igDQfReGeQH3487Li55JjiJgqyDexAo4JkxyFAFguBhbfjQxJGaX3+YiYB6jy29zEdDH6PLbXASA0eW3OQkw+S6MnASAwWKcmwBzxfhf9zARle6Ajc0AAAAASUVORK5CYII=" alt="sharp modules shape" title="sharp modules shape preview"> |\n|`sieve`| <img src="data:image/png;base64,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" alt="sieve modules shape" title="sieve modules shape preview"> |\n|`vertical_lines`| <img src="data:image/png;base64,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" alt="vertical_lines modules shape" title="vertical_lines modules shape preview"> |',
                                      examples: ['horizontal_lines'],
                                    }),
                                  ),
                                },
                                { additionalProperties: false },
                              ),
                            ],
                            {
                              default: { color: 'black', shape: 'default' },
                              description:
                                '`module` property allows you to select shape and color of the modules of the generated QR Code.',
                            },
                          ),
                        ),
                        outer_eye: Type.Optional(
                          Type.Intersect([OuterEyeStyleSchema], {
                            default: { shape: 'default' },
                            description:
                              '`outer_eye` property allows you to select shape and color of the outer eyes of the generated QR Code.',
                          }),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: {
                      background: {},
                      inner_eye: { shape: 'default' },
                      module: { color: 'black', shape: 'default' },
                      outer_eye: { shape: 'default' },
                    },
                    description:
                      '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/qrcode/geo',
    describeRoute({
      description:
        'This endpoint allows you to create a QR Code that allows to share location with the user. The code contains appropriately encoded geographic coordinates. After scanning the code, device maps application is invoked, pointing to the selected location (address).',
      operationId: 'dispatcher_qrcode_geo_post',
      responses: {
        '200': {
          content: {
            'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/postscript': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/jpeg': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/svg+xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/webp': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Return a QR Code image',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Invalid request',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Request Content-Type not supported or not specified',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Embedded image download error',
        },
        '500': {
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Literal('Internal Server Error'))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Byvalue: [] }, { RapidAPI: [] }],
      summary: 'Geolocation QR Code',
      tags: ['Single QR Code'],
    }),
    validator('json', toStandardSchemaV1(GeolocationQRCodeSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          image: Type.String(),
          metadata: Type.Object(
            {
              data: Type.Object(
                {
                  format: Type.Optional(
                    Type.Intersect([GeolocationUriFormatSchema], {
                      default: 'rfc5870',
                      description:
                        'URI format.\n - `rfc5870` data encoded according to <a href="https://datatracker.ietf.org/doc/html/rfc5870" rel="noopener noreferrer" target="_blank" >RFC5870 standard</a>\n - `google` data encoded according to <a href="https://developers.google.com/maps/documentation/urls/android-intents" rel="noopener noreferrer" target="_blank" >Google Maps standard</a>',
                    }),
                  ),
                  latitude: Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= -90,
                        () => 'must be >= -90',
                      ),
                      (value) => Number(value) <= 90,
                      () => 'must be <= 90',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  longitude: Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= -180,
                        () => 'must be >= -180',
                      ),
                      (value) => Number(value) <= 180,
                      () => 'must be <= 180',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                },
                { additionalProperties: false },
              ),
              image: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
                      {
                        modules: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              default: 'true',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: { modules: true },
                    description:
                      '`image` property allows you to set parameters of a custom image (e.g. your company logo, icon etc.) placed in the center of the generated QR Code.',
                  },
                ),
              ),
              output: Type.Optional(
                Type.Intersect([OutputFileSchema], {
                  default: { filename: 'qrcode', format: 'svg' },
                  description:
                    '`output` property allows you to specify the name and extension (type) of the file returned by the API',
                }),
              ),
              size: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
                      {
                        quiet_zone: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        width: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                                (value) => Number(value) >= 100,
                                () => 'must be >= 100',
                              ),
                              (value) => Number(value) <= 2500,
                              () => 'must be <= 2500',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: { quiet_zone: 4, width: 200 },
                    description:
                      '`size` property allows you to set the values that define the sizes of the generated QR Code.',
                  },
                ),
              ),
              style: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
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
                          Type.Intersect(
                            [
                              Type.Object(
                                {
                                  color: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.String(),
                                        Type.Union([
                                          Type.Object(
                                            {
                                              angle: Type.Optional(
                                                Codec(
                                                  Type.Refine(
                                                    Type.Refine(
                                                      Type.Refine(
                                                        Type.String({
                                                          pattern: '^-?(?:0|[1-9]\\d*)$',
                                                          default: '0',
                                                        }),
                                                        (value) =>
                                                          Number.isSafeInteger(Number(value)),
                                                        () => 'must be a safe integer',
                                                      ),
                                                      (value) => Number(value) >= 0,
                                                      () => 'must be >= 0',
                                                    ),
                                                    (value) => Number(value) <= 360,
                                                    () => 'must be <= 360',
                                                  ),
                                                )
                                                  .Decode((value) => Number(value))
                                                  .Encode((value) => String(value)),
                                              ),
                                              stops: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      color: Type.String({
                                                        description: "Stop's color.",
                                                      }),
                                                      offset: Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.Refine(
                                                              Type.String({
                                                                pattern: '^-?(?:0|[1-9]\\d*)$',
                                                              }),
                                                              (value) =>
                                                                Number.isSafeInteger(Number(value)),
                                                              () => 'must be a safe integer',
                                                            ),
                                                            (value) => Number(value) >= 0,
                                                            () => 'must be >= 0',
                                                          ),
                                                          (value) => Number(value) <= 100,
                                                          () => 'must be <= 100',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                    },
                                                    { additionalProperties: false },
                                                  ),
                                                  {
                                                    minItems: 2,
                                                    description:
                                                      'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
                                                    default: [
                                                      { color: 'black', offset: 0 },
                                                      { color: 'black', offset: 100 },
                                                    ],
                                                  },
                                                ),
                                              ),
                                              type: Type.Optional(
                                                Type.Literal('linear', { default: 'linear' }),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          Type.Object(
                                            {
                                              stops: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      color: Type.String({
                                                        description: "Stop's color.",
                                                      }),
                                                      offset: Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.Refine(
                                                              Type.String({
                                                                pattern: '^-?(?:0|[1-9]\\d*)$',
                                                              }),
                                                              (value) =>
                                                                Number.isSafeInteger(Number(value)),
                                                              () => 'must be a safe integer',
                                                            ),
                                                            (value) => Number(value) >= 0,
                                                            () => 'must be >= 0',
                                                          ),
                                                          (value) => Number(value) <= 100,
                                                          () => 'must be <= 100',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                    },
                                                    { additionalProperties: false },
                                                  ),
                                                  {
                                                    minItems: 2,
                                                    description:
                                                      'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
                                                    default: [
                                                      { color: 'black', offset: 0 },
                                                      { color: 'black', offset: 100 },
                                                    ],
                                                  },
                                                ),
                                              ),
                                              type: Type.Optional(
                                                Type.Literal('radial', { default: 'radial' }),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                        ]),
                                      ],
                                      {
                                        description: 'Base color for QR Code modules.',
                                        examples: ['#000'],
                                        default: 'black',
                                      },
                                    ),
                                  ),
                                  shape: Type.Optional(
                                    Type.Intersect([ModuleShapesSchema], {
                                      default: 'default',
                                      description:
                                        'You can choose from following module shapes:\n\n|Value | Preview|\n|---:|:---|\n|`arrow`| <img src="data:image/png;base64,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" alt="arrow modules shape" title="arrow modules shape preview"> |\n|`circle`| <img src="data:image/png;base64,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" alt="circle modules shape" title="circle modules shape preview"> |\n|`classic`| <img src="data:image/png;base64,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" alt="classic modules shape" title="classic modules shape preview"> |\n|`default`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAB9klEQVR4nO3doW4UURhA4QPZmtUUUQMC3gCNLwIeAoPqE4DiDep5A3zRaASqFcVAAgYEWAyIFej5S+ew5HzJyD93dk9yxc3MLqzrFPjV9ee6ebXvM1dVAFkBZAWQFUBWAFkBZAWQFUBWAFkBZAWQbYDjwdxX4N1g7hx4M5ib2AIPB3MfgYvB3APg1mBudIp3NlloZfeZfbbT4Xpnk/XagmQFkBVAVgBZAWQFkBVAVgBZAWQFkBVAVgDZDeBkMLcFjgZzr4G3g7nnwO2FMz+BT4O13jO7x8fA3cHcyDGzk8ZJbIDLwVqXw7VW1RYkK4CsALICyAogK4CsALICyAogK4CsALICyDbMDq22f/tGrsEd9uBAbgPcs2/imhywB5+tLUhWAFkBZAWQFUBWAFkBZAWQFUBWAFkBZBvgw2Bu+mjiIbv3d5f6PJg5YHcgt9QPdi+i/9OmjyZOr0m0tV/UHmkLkhVAVgBZAWQFkBVAVgBZAWQFkBVAVgBZAWRrv6g99ZLlJ5SHwIvBWt+Bb4O5sf/1ZyunTljxpLctSFYAWQFkBZAVQFYAWQFkBZAVQFYAWQFkBZBtgEeDuemzk8+AJ4O5p8CXhTNHwKvBWpPnSffG9C/N13w2dNWrLUhWAFkBZAWQFUBWAFkBZAWQFUBWAFkBZAWQ/QZaWC0Ut4SHpwAAAABJRU5ErkJggg==" alt="default modules shape" title="default modules shape preview"> |\n|`heart`| <img src="data:image/png;base64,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" alt="heart modules shape" title="heart modules shape preview"> |\n|`heavyround`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAFWklEQVR4nO2dS2gdVRjHf3dMNFZjU5uaVKjvIDFUDKJWMaBSHxWx7gRduVBciSAqxZ0rwYW404UgIogriS+KosQHvqiPVoNYFWt91NZX0zYxTZrExZeLl3trZs43c79zZu75wWyS+e7/m/M/987MN+ecAXtqwL3Ax8BhYKnDN3OezpFs5bZazsZ0ZSOwy1gzaBJjvRuM9YLH2oD1xnrBY21At7Fe8FgbEGkiGuCZaIBnrA34x1gveKwN+M5YL3isb8TOAH4AVhnrBssJxnrTiAG3AF3G2kFSAzZn2O8Y8C3wS0G65wN3AiPA6QV9ZjOrgKsUcT8B3yjiRoG1ijin4tG7wIUaEQ8MoSuQPanUe12j53oSHgPeBE5TJhlpQnMVtAH5+YgUgPYydFOhWXQwWgNUJ5tIK1oDYgmjIGJDeiYa4BmtAV6e5juizdEyzvk+oM5BZZwlU8ZxhxQxB7UGfKaMs+R34GdFnPbYPtdqud4+/4VUNcvAQ7gd2270z60HkV8GF71bcQzYA1ytTNAHCfAEMEf6sX1B/jrXGPBjBq0jwP0g1dB7MnzwAlIN/RCYb/h7AlwPXAmsAXoa/jeP9IhPgdeQRsjLuUgpewOwuul/U0gl8xWkozQyiHSc41Ve54BJYAfFXFx0I+0xxPHL/b8C71PAeXSA/5JO274HhnPqbUPK4mlax4CHc2qVgnHcfr52on8Ct9lRaxG4RqlVCvqRg3Q9gV+m1HteofWcUssU7WXoMLrePKLUu8hQyxStAaco43qVcacaapmiNUD7W249CiN4YjHOM9EAz0QDPBMN8Ew0wDPRAM9EAzxTHyDbi0yevhGZSNfzvxFCGUY3n4MUAUNiFtgHbAeeQsrSrEHKsa61Fs12nzLx3Ub5WW5fAX0J8Ai6WkskHyPAtoTlx2IRL2xNgLN8Z9HBnJ0AJ/nOooPpiZehnokGeCYa4JkEOOo7iQyUIUcNswkykCh0ypCjhj0J8LLvLDJQhhw1jAP0AV8SdimiG3jDKEerbRewugsZIrcJKcbdBJxJtmLcYNbWa2AtcF6G/Q6wXKhaZh64GbgL2IrcPKaNzOhGhjC6MgX8qYjLwiwy2X07snjhtPaDttDe3rGIDHvcok0Q+4naKkK9DK0BlwKvIt/KyhKqAXUS4FHfSbST0A0A+SZoRsaVgjIYkADrfCfRLspgAFR4baGyGFBZogGeKctEbY2edY4qtAao7+CUHEnfpQVtjoeVcSq0BnyNXQ/7A9iviPsNXUlhUhHjhZewKVo9liPHxx219lOie44B5DUk7Wz8cdILgytxMjJvOGvjj+XQUpF1ovYSMjrtA1onal+HTEzuJ19j1ZlBGuNt4JMCPg/gCuBapNM0DqtcQJZemESMaj7XbETuxE8sKA+QY3tvWRdw65F78dBLPDAIvEP7vtnTwAN1Mdfgv5GeVGUmsDm/3YYy8MF2HXkAXIxN4y8Bb2kvQ0eVcWXgEkOtUa0BzSuVVAnLY+uznqhdBiyPrRaLcZ6JBnhGa8BioVl0MFoD2jVupuPQGvBRoVl0MBoD9iIrWEUKwNWACWT9NtOHFlWmC1l2Mo05ZNnKfQXpDiFv4RimdSnJo8jY0AngRfLPDegBbkcW8VtH+pw4zXjSUnEH0qhZaiU7yfeyiH5kFLJVbUezmTKA1PtdEnwmh96zjlqVN+BuRYKH0L1wrgs5V/lu4BU36zvhCxQxveieP6ynBM93rQ3QPrLULJNZxOPRthNrQZ6JBngmGuCZKhswn76Lf6pswAHkXQJBU2UDZpABUEFTZQNAXuIz4zuJlai6ATuAy4EXkAnSC37TaeVfbhXk0jAueGoAAAAASUVORK5CYII=" alt="heavyround modules shape" title="heavyround modules shape preview"> |\n|`horizontal_lines`| <img src="data:image/png;base64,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" alt="horizontal_lines modules shape" title="horizontal_lines modules shape preview"> |\n|`lightround`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAADfklEQVR4nO2dPWgUYRCGn5wXEwIiEhFNUDSgQqxUjD9gExURRBsLC638AQttrGwUaytbxUYtLGxsUmlsRWwsLAwaokYMwSAJCokaz2JXiyuS/ebuvnd3bx7Ybudm9h7Yn+GbXYhLH/AC+AXUfKNWbez/DOYcsDdyzlxTiZxvbeR8uSe2AKcOFyDGBYhxAWJcgBgXIMYFiHEBYmIL+BM5X+6JLWAscr7cUwUOB8aMp5uFe8A6YAhYafyNrPQABwxxn4C3hridQK8hLriDtwictiSKzFZsHcrbxnwjlnyWU1AFOGUs0qnDeg3oaWoVbYzfhopxAWJcgBgXIMYFiHEBYlyAGBcgxipgoalVtAZrjTHjFqwCRo1xMflMePe1Bjw35rPEjXYAFwODxoGnJJ3GE8CaDDHfgWckDSsLq4ELwACwYpl9F9Ma76b7Hge6M+SoAa+Bl8YaIeksD2Tcdw54Yk3UB8wT3v0bMuZ7aMj1wJgrKtZT0A6gyxC325hvV8RcUbEKsC7q7YyYL/bCYxN+GyrGBYhxAWJcgBgXIMYFiHEBYlyAGBcgxgWIqQJHgevA+oC4IizM2gy8VxexBFPATYAPxJsMv2IsdixijTG3iQqw0finOI2zqQJ0qKtoYzr8IizGBYhxAWJcgBgXIMYFiHEBYiokT2R5pwg1WqhVSOZi886kuoAW8bEKnAduABsCAnsIa979o5fsS/cgWdI4DVwFbgFbyP7k3omtzTILzBjiQvlC2oyzcIx4Dav7xhpjD2qbKMJF+CzJ6w1KSREEQLI6upQURUBpcQFiXIAYFyDGBYhxAWJcgBgXIMYq4HdTq2hNPmuNUY/NKuANyZhqDKawdUMn09hQXhlizDQyqL0fOEm2QW0r0yQzwpbXSAJsB86QrZc0T/J9m0fAILCP5YfCG+H/oLalY3i5hYWpGQR+EqfTO2I9BQ0b44rAQezzzKEMWwVYpuSLQsxj6/LbUDEuQIwLEOMCxLgAMS5AjAsQ4wLEWAX8aGoVbYxFwCLwuNmFtCtV4EhgzDtgwpivC7gG7CHbR3xmgDvY31N6iOR1lyEf1yn12O4lwjuGc2R772c93Wmsehh7yS32RXibIWYV0G+I609jc01sAdZ81q895Z5CFFlmXIAYFyDGBYhxAWJcgBgXIMYFiCmzgK8kj/u5pswCvpEMQs+qC1mKv1AQtDZPcHmAAAAAAElFTkSuQmCC" alt="lightround modules shape" title="lightround modules shape preview"> |\n|`sharp`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAE7klEQVR4nO2dTYgcRRSAv92MibuKJuQHNQj+EEESiZqD4sm/REQPRghKLvE3QQ+5efXiRbzllqigBw+exIMsYpC9eUkOgQTFiHhYYhSjUTDigpvxUNva29uz0/Wm6tWbqfqgLztb8972V92vq7qrF3Q5BPTL9v82Ndr+9GYGuABsUo5rlnXK8f4BtgMPKMc1i/YRAHA38HWCuCaZThDzG+CrBHFNon0KqlgCnkkU2xQpTkFQivF/pDoCSjFeJtURAKUYA2mKcEUpxqQ7BVVkX4xTnoKgFOPkR0D2xbgHPD7kd84AlyLmcBxXkEMzCzwkaLcAfCtodx+wWdBu6IzdO5IvNcAOZDOUx4Tx5iTxulwFvQhsECZVGEIXAVvI/EolJl3HAYejZpExXQU8AtwVM5Fc6SpgCnglZiK54jMVUYpxBHwEbAH2x0rEEH3tWD7XrV8qJjcqvuOA07iLjeuE8XzGAb8BJ4CdeCZ5lfEpxl0E/I7bEbsDxOsioJI8U2/oO3obl5HxWgJG7e1tDBJwGSd516CGvgJ+YTyKcVNAyN7eRlNAa29vQzJf8lzw9MNTCYjR29uYo0Nvb9IDjgiC/Sxoswd31XVK0NaXjbjB4z3AOYV4AG8CZ4FFpXidmAEOACdxvfFo5Hh7cD3wT+B85Fim2Qm8jbvcqp+6Ygi4EXeKOdOIlZ2AZm9v20IKqPf2tljZCBjU22MIGNTbsxMwi9sRp/G7epIKeBD4EPjLI9ZEC3gS2eWrVMB5QayxEJDywawCRUByioDEFAGJKQISUwQkpghITA/4HDd168NshFxCcxvwfeokanwBvNb2wRvIBlXWB2LWtkVgW/MPmwY+wNgc9oSyHveqhhVM4x49/1Q9nTw5QmNRTFWE39XPJUvuBB6u/6ASMA98p51Npqy4BVwJ6APv6eeSJfupFeP6OKAUYx1WFOO6gFKM9XiV5WLcHAmXYqzDDpaLcVPAPGNyJ2kCOAyrBfSB9/VzyZJngW1tk3GlGOuwHjjUa/ngEk7CvjUazwI3CYJuBu5Y4/MrtD/2uID/qv5rgFs92wD8AfwqaCfhMWlD6VMRw7YfcTsuBNoLtUVYux9wM/BU6iQ0sSYAMluTbFHAE7ibKVlgUcA08HLqJLSwKADgJdzt0onHqoBbgKdTJ6GBVQGQWTH2JdY4oL4tMVox9h0HXADeQjZ4U0dDQB+3Q6R0EbCEW9FzgHADQBW0BFxEvmPWEnARt6rnduF3J0dLQB/527qaAsa2t7ehKWBOmGMlwHRv7zH8auMk8EPjZwvo3T27ClwL/O3Z7jLuBvhnuPeTdmUXstddihnWA09oJmOAo+gd3Z1eW3kQuCHIn1ZYRRcB1wPPx04kV7qOhF+PmkXGdBWwG/dqgEJgfOaCytxMBHwElGIcAR8BpRhHwHc6unWNU0GOr4B7KcU4KJIbMqUYB0QioBTjgEgElGIckB6wV9Dup9CJDGAr8ALwEW5a2YcNwCe4h2B9GItbkrGpXshXvaLMdyV/xccozmwKNzNsxBX4s6xOUirg0ZbvsrYlp9nb2zapgCnc/wRLvZPNCdiE6+3nOiQ4igDQfReGeQH3487Li55JjiJgqyDexAo4JkxyFAFguBhbfjQxJGaX3+YiYB6jy29zEdDH6PLbXASA0eW3OQkw+S6MnASAwWKcmwBzxfhf9zARle6Ajc0AAAAASUVORK5CYII=" alt="sharp modules shape" title="sharp modules shape preview"> |\n|`sieve`| <img src="data:image/png;base64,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" alt="sieve modules shape" title="sieve modules shape preview"> |\n|`vertical_lines`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAKKElEQVR4nO2de4wdVR3HPzvdbulu2doWt9B2EepCKaKUWotQwJhAKQKhra/4wgcSBUVjYvqP8RVAjUoMMTGKVA2pVPgDBerbII+1AsJKeGzdtoLI0qftbmtpt9vuXv/4zfXOnZ07c35n5p659+79Juefzfnu78z85s78zu91WsgXs4A1wHlAJ/AK8AfgMaAQwzsDWA0s8ucNAL8CtsdwWoBLgJXAAuAg0OfzhgLzuoDdyus4AHwe+JmS9wvl/EzxGWAYuYHhsRm5yWG0A+uBsQjOGHCHPyeMM4HHK8gaAm4IzO2qMC9uDAMfteBtNLhPVcE3DBa3D1gc4ExHFJPE+wtwQoB3NrDfgHeLP7/hFXC5YoHPAVN83vcUvNt8TivwvIJ3GZNAAb3KRb4XOAk4quCMAHOA9ytlPYpjBbSmvJlazAEuUHKuAqYCbQrONORpvlIpawViGDiD51IYcKqFzNOB0yxkLbTgeZayrOFaAUctOCOWvCPIh1uLUeT1oMF+CzmAewW8BBxWcp73hxY2HBAFbHMky7kCjgC/VMwvWgoPAzsVvB3AI4r5Ydxd5fm5YiGyczSxEjYEeB8x5BSAD/mcpxSc4liB7MpfNpy/GXmQ68YMBVgFHEpY3CNAR4h3awKnQGlDBfYKADgX2JUwtx+Y58+vKwUAvAn4LRPdCvuAL1HZ7FwLbCH6ZlwTmptGASA+ow2UPszF8RqyMewMzLVSgOt9QBAvAFcApwBLkad9EPgbcCyGd58/zgF6/L9t8/9f1hgEPgzcBCwHZgJ7Eb/SkSwEhBUwC7gR2fychmj+WcRrtxEYz0JoCDuBX1vwbK0jGwwBv6+2kEuB/1D55/IEML/ai8gYaV9BGli9gopm6IXAJsRVUAnLgT8Br7NcYBMR8BBv452I/yQJZwFfr+qKJhk85EO4OGliANcz0TxswhIe8A4lZzryOmoiA3iI/1uLuVkvpEqwsdrGLGXZ8MY9ygPSpthnwckDexxxQPYHWuz2kBiqBseQzVI9YLNy/g7EY2uDJ4jfQEahF+SdPoi57XqX5QLzwALE/W16bV9NKW+DQtYrBOIV1xCd6hEeOyk5n+oFX8DshjxHeutuPnKPkmSNAVeHyR8nPvD9L+AtKReYF76GfJArXVsf8mvJAucS78oeQXbNkTgTSXzaEyD0A18GTsxogXlhOXAvpVjEGOKquAldwN8EncjrLOi13Y1seHuCE1ti/kkH8lEZVQh+A5JCcgB4keo474qYiQT5QZ64gwruiYg383jWi4pAG5LV8Vq1BExF8iJfpPyntgNxW2S9a16GeE+DPvpRxJe1NGNZNY9OJF6b9HHrzkje9civspKsUeCTGcmqC2zCzMJ4BjNnXxyuwMxSG0PSHxseV6LzfX8uhawpwFaFrAFKOaUNi3vRKeDpFLIuUcoqABelkOcMafKClinnL2FiCNQUb3XEcY40CtAmsXoWHFtZEB/dqxmkUUDcHiJLjmtZTuE6NbGJEJoKyBlNBeSMpgJyRlMBOSPKLj8Jqa96IxJN6gf+jF2VSq2hG8kAnA/8F4kDbCY+oN6COPkuQJLS9iL3Y2uCrGnAO5Ey2XakiPyPxMTTpyMZv1FBmR1Ifn4QlYqs44ZNBgbAzRaybg7w5yDhwihf0gCVfUfLgCcr/P/fULme7GNER8aOAt+lvI4ZEA2ZFEHfGuDUiwJOQbKnkxx4YS/q5STHk/ciWdpBfNNgbb2EKvrXKy5src+pFwU8bDh/lFI8YZ7i+rZR8vS+W7G+O4oXdwZmbt7i2OLz6kEBq5ScB315tyt5N/q8AQXnONDjId1KNNbQWUh1Sz1gbfKUMqxEwpVa3lrgzUhM3RRTgNWeklSEDScPLFLOb0OsFm2GxCIs76OH/By0sOGkwSELzkHs4tE22R/F14qa55Fsz0bBhpMGLtd4BMla08qyXmMP8kEw/Xj0+2SXH+EZmNcWF/y1dWBfoqRpjVMAPu2v8x8KznFkswvAjxXEYimoSwUArFPI+aLPsVXAyUjWuMn8rZTM0DUKOT8MXlw7kiWdRAoWQbtWgIdUaybJ2EjJqktTpHcZyRuxPUy0CE2KyR8jopHICUinqZEIwqtIvWwQrhUAcmPXEf06Gkae/GAkLG2V5FIk7Txq3iYkEzAK1yLumzBnBPg2gRSdqLDdHMqdcS8gu8lwiuIwkh6owVzsCyCC6EDWWDT9tiKOrnD631Pog/MXMbFm4jykknQWsv6HiO/QCGLSRjnjrFvbhJHFL+BsxHfyO8QXdQ9wHXZ9fqLgsk7YOdIooBWxNCpZX/8GLs5gjU0FMFEBLcDPDeYeJb0Sal4BeUTEPuiPJLQhisrqdVSTyEMB6xRzu4EPVGshtQDXCjgZfZnTymospFaQRgEFC45NgV+a2i2bNdpwrJFGAVp7dgy9kwt0pUdh2NjcNgXX1kijAG26+TPIhklbmZ8mrV3L3Y99obZzvAudefdZn/d9BecY+qBKEIvReXpvTyErFzyA2YX1USoF7UJ8Sya872SwxtsMZQ0Cr89AnlN0IklKcRf2LBM/pEtIVsJd2Bd0BNFKcguBQX9NdYmpSLHzdsov6lWkWLlSWLALeR2FD1foQ9rOZ4kWZD/x95CsfchrJ7cnP66IYQbyDtakJHYjN3YI+ZiZmHStiOe1HXHhas9v0WIuYg4fBv6JebG2h/zih5XypiEPqVFcexHwU8q7Jw4gT3JnDK9R4SG+/V5K9ckjiPd2VQxvJtKfIljZuRf4CTHZE58gvlnHy0gjismCmciJTnHfjvXI0x3EEmS/U4kzguSOlmEN8d1EimMX2XUVqWV4JN/84vhBgNdNcr/pArIp/X+b5XbMzcIC5R3NGxXXYn4/xoHzfd7dCt4gvqdXe9DNKI7PWckBJgkK4VfRbOL7WESN93joD9WZCrzN+tJqHx76tpwXIvdEu29ZYVs8PduCUy+Yjf5GzsVuL9HlYZelsMuCUy+wcVAWW0CreR7iStDgMFK200QG8JC++P1JEwP4EfqTkJqoAA+xSa/DzOWwBdnhNZERiu+7xxH/flw06K9IiWeaCFUTIQS/9g8h9WI3IE1FT0d+FcUjTO6hul0QJyXC5tYB4Fv+cIV5lB/i8yT6HsymaEPs9QWId7IP3QFxDYVzEAMg7IMaQhrFZtlMdRri0Q1n840jR2kFU8wb/jxhkA6ISQe5PYrEJNJiBqUz6iuNQ5Tcyw2vgB7kQ+5qgSZFHQV/TQuZBArQeAwLpDsu5e1KWRtwrADXqYnTmXjcYBLS5IZquauJaKRRTbhWwEJCTSoMEG6GUU1uB7JGZ3CtAJtD4NLEHmwsqbQtllVo9I5ZLynnjyMHVThDoyvgweQpZejF7lQpazS6Au5D2ueboEAOxzQ2ugLGgPdhlqZ+C+IPc4pGVwBI/4bzqXym2BDwKeArzlYUQJ4narvEdqT68WKk5OlUxPH4NHA/+nTDzPA/0/poG1UVF/IAAAAASUVORK5CYII=" alt="vertical_lines modules shape" title="vertical_lines modules shape preview"> |',
                                      examples: ['horizontal_lines'],
                                    }),
                                  ),
                                },
                                { additionalProperties: false },
                              ),
                            ],
                            {
                              default: { color: 'black', shape: 'default' },
                              description:
                                '`module` property allows you to select shape and color of the modules of the generated QR Code.',
                            },
                          ),
                        ),
                        outer_eye: Type.Optional(
                          Type.Intersect([OuterEyeStyleSchema], {
                            default: { shape: 'default' },
                            description:
                              '`outer_eye` property allows you to select shape and color of the outer eyes of the generated QR Code.',
                          }),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: {
                      background: {},
                      inner_eye: { shape: 'default' },
                      module: { color: 'black', shape: 'default' },
                      outer_eye: { shape: 'default' },
                    },
                    description:
                      '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/qrcode/phone',
    describeRoute({
      description:
        'This endpoint allows you to create a QR Code that allows user to make quick telephone call. The code contains appropriately encoded telephone number. After scanning the code, device dialer is invoked with prefilled phone number. To make a call, the user only needs to press the green phone key.',
      operationId: 'dispatcher_qrcode_phone_post',
      responses: {
        '200': {
          content: {
            'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/postscript': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/jpeg': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/svg+xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/webp': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Return a QR Code image',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Invalid request',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Request Content-Type not supported or not specified',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Embedded image download error',
        },
        '500': {
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Literal('Internal Server Error'))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Byvalue: [] }, { RapidAPI: [] }],
      summary: 'Telephone QR Code',
      tags: ['Single QR Code'],
    }),
    validator('json', toStandardSchemaV1(PhoneQRCodeSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          image: Type.String(),
          metadata: Type.Object(
            {
              data: PhoneDataSchema,
              image: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
                      {
                        modules: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              default: 'true',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: { modules: true },
                    description:
                      '`image` property allows you to set parameters of a custom image (e.g. your company logo, icon etc.) placed in the center of the generated QR Code.',
                  },
                ),
              ),
              output: Type.Optional(
                Type.Intersect([OutputFileSchema], {
                  default: { filename: 'qrcode', format: 'svg' },
                  description:
                    '`output` property allows you to specify the name and extension (type) of the file returned by the API',
                }),
              ),
              size: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
                      {
                        quiet_zone: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        width: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                                (value) => Number(value) >= 100,
                                () => 'must be >= 100',
                              ),
                              (value) => Number(value) <= 2500,
                              () => 'must be <= 2500',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: { quiet_zone: 4, width: 200 },
                    description:
                      '`size` property allows you to set the values that define the sizes of the generated QR Code.',
                  },
                ),
              ),
              style: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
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
                          Type.Intersect(
                            [
                              Type.Object(
                                {
                                  color: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.String(),
                                        Type.Union([
                                          Type.Object(
                                            {
                                              angle: Type.Optional(
                                                Codec(
                                                  Type.Refine(
                                                    Type.Refine(
                                                      Type.Refine(
                                                        Type.String({
                                                          pattern: '^-?(?:0|[1-9]\\d*)$',
                                                          default: '0',
                                                        }),
                                                        (value) =>
                                                          Number.isSafeInteger(Number(value)),
                                                        () => 'must be a safe integer',
                                                      ),
                                                      (value) => Number(value) >= 0,
                                                      () => 'must be >= 0',
                                                    ),
                                                    (value) => Number(value) <= 360,
                                                    () => 'must be <= 360',
                                                  ),
                                                )
                                                  .Decode((value) => Number(value))
                                                  .Encode((value) => String(value)),
                                              ),
                                              stops: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      color: Type.String({
                                                        description: "Stop's color.",
                                                      }),
                                                      offset: Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.Refine(
                                                              Type.String({
                                                                pattern: '^-?(?:0|[1-9]\\d*)$',
                                                              }),
                                                              (value) =>
                                                                Number.isSafeInteger(Number(value)),
                                                              () => 'must be a safe integer',
                                                            ),
                                                            (value) => Number(value) >= 0,
                                                            () => 'must be >= 0',
                                                          ),
                                                          (value) => Number(value) <= 100,
                                                          () => 'must be <= 100',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                    },
                                                    { additionalProperties: false },
                                                  ),
                                                  {
                                                    minItems: 2,
                                                    description:
                                                      'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
                                                    default: [
                                                      { color: 'black', offset: 0 },
                                                      { color: 'black', offset: 100 },
                                                    ],
                                                  },
                                                ),
                                              ),
                                              type: Type.Optional(
                                                Type.Literal('linear', { default: 'linear' }),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          Type.Object(
                                            {
                                              stops: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      color: Type.String({
                                                        description: "Stop's color.",
                                                      }),
                                                      offset: Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.Refine(
                                                              Type.String({
                                                                pattern: '^-?(?:0|[1-9]\\d*)$',
                                                              }),
                                                              (value) =>
                                                                Number.isSafeInteger(Number(value)),
                                                              () => 'must be a safe integer',
                                                            ),
                                                            (value) => Number(value) >= 0,
                                                            () => 'must be >= 0',
                                                          ),
                                                          (value) => Number(value) <= 100,
                                                          () => 'must be <= 100',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                    },
                                                    { additionalProperties: false },
                                                  ),
                                                  {
                                                    minItems: 2,
                                                    description:
                                                      'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
                                                    default: [
                                                      { color: 'black', offset: 0 },
                                                      { color: 'black', offset: 100 },
                                                    ],
                                                  },
                                                ),
                                              ),
                                              type: Type.Optional(
                                                Type.Literal('radial', { default: 'radial' }),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                        ]),
                                      ],
                                      {
                                        description: 'Base color for QR Code modules.',
                                        examples: ['#000'],
                                        default: 'black',
                                      },
                                    ),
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
                                { additionalProperties: false },
                              ),
                            ],
                            {
                              default: { color: 'black', shape: 'default' },
                              description:
                                '`module` property allows you to select shape and color of the modules of the generated QR Code.',
                            },
                          ),
                        ),
                        outer_eye: Type.Optional(
                          Type.Intersect([OuterEyeStyleSchema], {
                            default: { shape: 'default' },
                            description:
                              '`outer_eye` property allows you to select shape and color of the outer eyes of the generated QR Code.',
                          }),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: {
                      background: {},
                      inner_eye: { shape: 'default' },
                      module: { color: 'black', shape: 'default' },
                      outer_eye: { shape: 'default' },
                    },
                    description:
                      '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/qrcode/sms',
    describeRoute({
      description:
        'This endpoint allows you to create a QR Code that allows user to quickly send SMS. The code contains appropriately encoded recipient number and message template. After scanning the code, device message application is invoked with prefilled phone number and text, ready to be sent. To send a SMS, the user only needs to press *Send* button.',
      operationId: 'dispatcher_qrcode_sms_post',
      responses: {
        '200': {
          content: {
            'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/postscript': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/jpeg': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/svg+xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/webp': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Return a QR Code image',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Invalid request',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Request Content-Type not supported or not specified',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Embedded image download error',
        },
        '500': {
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Literal('Internal Server Error'))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Byvalue: [] }, { RapidAPI: [] }],
      summary: 'SMS QR Code',
      tags: ['Single QR Code'],
    }),
    validator('json', toStandardSchemaV1(SMSQRCodeSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          image: Type.String(),
          metadata: Type.Object(
            {
              data: SMSDataSchema,
              image: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
                      {
                        modules: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              default: 'true',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: { modules: true },
                    description:
                      '`image` property allows you to set parameters of a custom image (e.g. your company logo, icon etc.) placed in the center of the generated QR Code.',
                  },
                ),
              ),
              output: Type.Optional(
                Type.Intersect([OutputFileSchema], {
                  default: { filename: 'qrcode', format: 'svg' },
                  description:
                    '`output` property allows you to specify the name and extension (type) of the file returned by the API',
                }),
              ),
              size: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
                      {
                        quiet_zone: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        width: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                                (value) => Number(value) >= 100,
                                () => 'must be >= 100',
                              ),
                              (value) => Number(value) <= 2500,
                              () => 'must be <= 2500',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: { quiet_zone: 4, width: 200 },
                    description:
                      '`size` property allows you to set the values that define the sizes of the generated QR Code.',
                  },
                ),
              ),
              style: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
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
                          Type.Intersect(
                            [
                              Type.Object(
                                {
                                  color: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.String(),
                                        Type.Union([
                                          Type.Object(
                                            {
                                              angle: Type.Optional(
                                                Codec(
                                                  Type.Refine(
                                                    Type.Refine(
                                                      Type.Refine(
                                                        Type.String({
                                                          pattern: '^-?(?:0|[1-9]\\d*)$',
                                                          default: '0',
                                                        }),
                                                        (value) =>
                                                          Number.isSafeInteger(Number(value)),
                                                        () => 'must be a safe integer',
                                                      ),
                                                      (value) => Number(value) >= 0,
                                                      () => 'must be >= 0',
                                                    ),
                                                    (value) => Number(value) <= 360,
                                                    () => 'must be <= 360',
                                                  ),
                                                )
                                                  .Decode((value) => Number(value))
                                                  .Encode((value) => String(value)),
                                              ),
                                              stops: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      color: Type.String({
                                                        description: "Stop's color.",
                                                      }),
                                                      offset: Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.Refine(
                                                              Type.String({
                                                                pattern: '^-?(?:0|[1-9]\\d*)$',
                                                              }),
                                                              (value) =>
                                                                Number.isSafeInteger(Number(value)),
                                                              () => 'must be a safe integer',
                                                            ),
                                                            (value) => Number(value) >= 0,
                                                            () => 'must be >= 0',
                                                          ),
                                                          (value) => Number(value) <= 100,
                                                          () => 'must be <= 100',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                    },
                                                    { additionalProperties: false },
                                                  ),
                                                  {
                                                    minItems: 2,
                                                    description:
                                                      'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
                                                    default: [
                                                      { color: 'black', offset: 0 },
                                                      { color: 'black', offset: 100 },
                                                    ],
                                                  },
                                                ),
                                              ),
                                              type: Type.Optional(
                                                Type.Literal('linear', { default: 'linear' }),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          Type.Object(
                                            {
                                              stops: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      color: Type.String({
                                                        description: "Stop's color.",
                                                      }),
                                                      offset: Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.Refine(
                                                              Type.String({
                                                                pattern: '^-?(?:0|[1-9]\\d*)$',
                                                              }),
                                                              (value) =>
                                                                Number.isSafeInteger(Number(value)),
                                                              () => 'must be a safe integer',
                                                            ),
                                                            (value) => Number(value) >= 0,
                                                            () => 'must be >= 0',
                                                          ),
                                                          (value) => Number(value) <= 100,
                                                          () => 'must be <= 100',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                    },
                                                    { additionalProperties: false },
                                                  ),
                                                  {
                                                    minItems: 2,
                                                    description:
                                                      'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
                                                    default: [
                                                      { color: 'black', offset: 0 },
                                                      { color: 'black', offset: 100 },
                                                    ],
                                                  },
                                                ),
                                              ),
                                              type: Type.Optional(
                                                Type.Literal('radial', { default: 'radial' }),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                        ]),
                                      ],
                                      {
                                        description: 'Base color for QR Code modules.',
                                        examples: ['#000'],
                                        default: 'black',
                                      },
                                    ),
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
                                { additionalProperties: false },
                              ),
                            ],
                            {
                              default: { color: 'black', shape: 'default' },
                              description:
                                '`module` property allows you to select shape and color of the modules of the generated QR Code.',
                            },
                          ),
                        ),
                        outer_eye: Type.Optional(
                          Type.Intersect([OuterEyeStyleSchema], {
                            default: { shape: 'default' },
                            description:
                              '`outer_eye` property allows you to select shape and color of the outer eyes of the generated QR Code.',
                          }),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: {
                      background: {},
                      inner_eye: { shape: 'default' },
                      module: { color: 'black', shape: 'default' },
                      outer_eye: { shape: 'default' },
                    },
                    description:
                      '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/qrcode/text',
    describeRoute({
      description:
        'This endpoint allows you to create a QR Code containing any text, in particular, an URL that may redirect the user to the website. After QR code is scanned, website will be displayed to the user.',
      operationId: 'dispatcher_qrcode_text_post',
      responses: {
        '200': {
          content: {
            'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/postscript': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/jpeg': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/svg+xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/webp': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Return a QR Code image',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Invalid request',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Request Content-Type not supported or not specified',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Embedded image download error',
        },
        '500': {
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Literal('Internal Server Error'))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Byvalue: [] }, { RapidAPI: [] }],
      summary: 'Text QR Code',
      tags: ['Single QR Code'],
    }),
    validator('json', toStandardSchemaV1(TextQRCodeSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          image: Type.String(),
          metadata: Type.Object(
            {
              data: TextDataSchema,
              image: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
                      {
                        modules: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              default: 'true',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: { modules: true },
                    description:
                      '`image` property allows you to set parameters of a custom image (e.g. your company logo, icon etc.) placed in the center of the generated QR Code.',
                  },
                ),
              ),
              output: Type.Optional(
                Type.Intersect([OutputFileSchema], {
                  default: { filename: 'qrcode', format: 'svg' },
                  description:
                    '`output` property allows you to specify the name and extension (type) of the file returned by the API',
                }),
              ),
              size: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
                      {
                        quiet_zone: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        width: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                                (value) => Number(value) >= 100,
                                () => 'must be >= 100',
                              ),
                              (value) => Number(value) <= 2500,
                              () => 'must be <= 2500',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: { quiet_zone: 4, width: 200 },
                    description:
                      '`size` property allows you to set the values that define the sizes of the generated QR Code.',
                  },
                ),
              ),
              style: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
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
                          Type.Intersect(
                            [
                              Type.Object(
                                {
                                  color: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.String(),
                                        Type.Union([
                                          Type.Object(
                                            {
                                              angle: Type.Optional(
                                                Codec(
                                                  Type.Refine(
                                                    Type.Refine(
                                                      Type.Refine(
                                                        Type.String({
                                                          pattern: '^-?(?:0|[1-9]\\d*)$',
                                                          default: '0',
                                                        }),
                                                        (value) =>
                                                          Number.isSafeInteger(Number(value)),
                                                        () => 'must be a safe integer',
                                                      ),
                                                      (value) => Number(value) >= 0,
                                                      () => 'must be >= 0',
                                                    ),
                                                    (value) => Number(value) <= 360,
                                                    () => 'must be <= 360',
                                                  ),
                                                )
                                                  .Decode((value) => Number(value))
                                                  .Encode((value) => String(value)),
                                              ),
                                              stops: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      color: Type.String({
                                                        description: "Stop's color.",
                                                      }),
                                                      offset: Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.Refine(
                                                              Type.String({
                                                                pattern: '^-?(?:0|[1-9]\\d*)$',
                                                              }),
                                                              (value) =>
                                                                Number.isSafeInteger(Number(value)),
                                                              () => 'must be a safe integer',
                                                            ),
                                                            (value) => Number(value) >= 0,
                                                            () => 'must be >= 0',
                                                          ),
                                                          (value) => Number(value) <= 100,
                                                          () => 'must be <= 100',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                    },
                                                    { additionalProperties: false },
                                                  ),
                                                  {
                                                    minItems: 2,
                                                    description:
                                                      'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
                                                    default: [
                                                      { color: 'black', offset: 0 },
                                                      { color: 'black', offset: 100 },
                                                    ],
                                                  },
                                                ),
                                              ),
                                              type: Type.Optional(
                                                Type.Literal('linear', { default: 'linear' }),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          Type.Object(
                                            {
                                              stops: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      color: Type.String({
                                                        description: "Stop's color.",
                                                      }),
                                                      offset: Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.Refine(
                                                              Type.String({
                                                                pattern: '^-?(?:0|[1-9]\\d*)$',
                                                              }),
                                                              (value) =>
                                                                Number.isSafeInteger(Number(value)),
                                                              () => 'must be a safe integer',
                                                            ),
                                                            (value) => Number(value) >= 0,
                                                            () => 'must be >= 0',
                                                          ),
                                                          (value) => Number(value) <= 100,
                                                          () => 'must be <= 100',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                    },
                                                    { additionalProperties: false },
                                                  ),
                                                  {
                                                    minItems: 2,
                                                    description:
                                                      'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
                                                    default: [
                                                      { color: 'black', offset: 0 },
                                                      { color: 'black', offset: 100 },
                                                    ],
                                                  },
                                                ),
                                              ),
                                              type: Type.Optional(
                                                Type.Literal('radial', { default: 'radial' }),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                        ]),
                                      ],
                                      {
                                        description: 'Base color for QR Code modules.',
                                        examples: ['#000'],
                                        default: 'black',
                                      },
                                    ),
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
                                { additionalProperties: false },
                              ),
                            ],
                            {
                              default: { color: 'black', shape: 'default' },
                              description:
                                '`module` property allows you to select shape and color of the modules of the generated QR Code.',
                            },
                          ),
                        ),
                        outer_eye: Type.Optional(
                          Type.Intersect([OuterEyeStyleSchema], {
                            default: { shape: 'default' },
                            description:
                              '`outer_eye` property allows you to select shape and color of the outer eyes of the generated QR Code.',
                          }),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: {
                      background: {},
                      inner_eye: { shape: 'default' },
                      module: { color: 'black', shape: 'default' },
                      outer_eye: { shape: 'default' },
                    },
                    description:
                      '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/qrcode/wifi',
    describeRoute({
      description:
        'This endpoint allows you to create a QR Code that allows user to quickly connect to a WiFi network. The code contains properly encoded network credentials. After scanning, the device can automatically connect to the network without having to enter the password manually.',
      operationId: 'dispatcher_qrcode_wifi_post',
      responses: {
        '200': {
          content: {
            'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/postscript': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/jpeg': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/svg+xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/webp': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Return a QR Code image',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Invalid request',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Request Content-Type not supported or not specified',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Embedded image download error',
        },
        '500': {
          content: {
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Literal('Internal Server Error'))),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ Byvalue: [] }, { RapidAPI: [] }],
      summary: 'WiFi QR Code',
      tags: ['Single QR Code'],
    }),
    validator('json', toStandardSchemaV1(WiFiQRCodeSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          image: Type.String(),
          metadata: Type.Object(
            {
              data: Type.Object(
                {
                  hidden: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  password: Type.Optional(
                    Type.String({
                      description:
                        'Network password. The value is not required for the public network.',
                      examples: ['Pass!&#^@#*@'],
                    }),
                  ),
                  security: Type.Optional(WiFiSecuritySchema),
                  ssid: Type.String({
                    description: 'Network SSID (name).',
                    examples: ['My WiFi network name'],
                  }),
                },
                { additionalProperties: false },
              ),
              image: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
                      {
                        modules: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              default: 'true',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: { modules: true },
                    description:
                      '`image` property allows you to set parameters of a custom image (e.g. your company logo, icon etc.) placed in the center of the generated QR Code.',
                  },
                ),
              ),
              output: Type.Optional(
                Type.Intersect([OutputFileSchema], {
                  default: { filename: 'qrcode', format: 'svg' },
                  description:
                    '`output` property allows you to specify the name and extension (type) of the file returned by the API',
                }),
              ),
              size: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
                      {
                        quiet_zone: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        width: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                                (value) => Number(value) >= 100,
                                () => 'must be >= 100',
                              ),
                              (value) => Number(value) <= 2500,
                              () => 'must be <= 2500',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: { quiet_zone: 4, width: 200 },
                    description:
                      '`size` property allows you to set the values that define the sizes of the generated QR Code.',
                  },
                ),
              ),
              style: Type.Optional(
                Type.Intersect(
                  [
                    Type.Object(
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
                          Type.Intersect(
                            [
                              Type.Object(
                                {
                                  color: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.String(),
                                        Type.Union([
                                          Type.Object(
                                            {
                                              angle: Type.Optional(
                                                Codec(
                                                  Type.Refine(
                                                    Type.Refine(
                                                      Type.Refine(
                                                        Type.String({
                                                          pattern: '^-?(?:0|[1-9]\\d*)$',
                                                          default: '0',
                                                        }),
                                                        (value) =>
                                                          Number.isSafeInteger(Number(value)),
                                                        () => 'must be a safe integer',
                                                      ),
                                                      (value) => Number(value) >= 0,
                                                      () => 'must be >= 0',
                                                    ),
                                                    (value) => Number(value) <= 360,
                                                    () => 'must be <= 360',
                                                  ),
                                                )
                                                  .Decode((value) => Number(value))
                                                  .Encode((value) => String(value)),
                                              ),
                                              stops: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      color: Type.String({
                                                        description: "Stop's color.",
                                                      }),
                                                      offset: Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.Refine(
                                                              Type.String({
                                                                pattern: '^-?(?:0|[1-9]\\d*)$',
                                                              }),
                                                              (value) =>
                                                                Number.isSafeInteger(Number(value)),
                                                              () => 'must be a safe integer',
                                                            ),
                                                            (value) => Number(value) >= 0,
                                                            () => 'must be >= 0',
                                                          ),
                                                          (value) => Number(value) <= 100,
                                                          () => 'must be <= 100',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                    },
                                                    { additionalProperties: false },
                                                  ),
                                                  {
                                                    minItems: 2,
                                                    description:
                                                      'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
                                                    default: [
                                                      { color: 'black', offset: 0 },
                                                      { color: 'black', offset: 100 },
                                                    ],
                                                  },
                                                ),
                                              ),
                                              type: Type.Optional(
                                                Type.Literal('linear', { default: 'linear' }),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          Type.Object(
                                            {
                                              stops: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      color: Type.String({
                                                        description: "Stop's color.",
                                                      }),
                                                      offset: Codec(
                                                        Type.Refine(
                                                          Type.Refine(
                                                            Type.Refine(
                                                              Type.String({
                                                                pattern: '^-?(?:0|[1-9]\\d*)$',
                                                              }),
                                                              (value) =>
                                                                Number.isSafeInteger(Number(value)),
                                                              () => 'must be a safe integer',
                                                            ),
                                                            (value) => Number(value) >= 0,
                                                            () => 'must be >= 0',
                                                          ),
                                                          (value) => Number(value) <= 100,
                                                          () => 'must be <= 100',
                                                        ),
                                                      )
                                                        .Decode((value) => Number(value))
                                                        .Encode((value) => String(value)),
                                                    },
                                                    { additionalProperties: false },
                                                  ),
                                                  {
                                                    minItems: 2,
                                                    description:
                                                      'Gradient is created by specifying a list of (at least two) points called a `stop`. Each of them specifies a `offset` (in percent) along gradient fill and the `color` that the fill get at the given point.',
                                                    default: [
                                                      { color: 'black', offset: 0 },
                                                      { color: 'black', offset: 100 },
                                                    ],
                                                  },
                                                ),
                                              ),
                                              type: Type.Optional(
                                                Type.Literal('radial', { default: 'radial' }),
                                              ),
                                            },
                                            { additionalProperties: false },
                                          ),
                                        ]),
                                      ],
                                      {
                                        description: 'Base color for QR Code modules.',
                                        examples: ['#000'],
                                        default: 'black',
                                      },
                                    ),
                                  ),
                                  shape: Type.Optional(
                                    Type.Intersect([ModuleShapesSchema], {
                                      default: 'default',
                                      description:
                                        'You can choose from following module shapes:\n\n|Value | Preview|\n|---:|:---|\n|`arrow`| <img src="data:image/png;base64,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" alt="arrow modules shape" title="arrow modules shape preview"> |\n|`circle`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAANYElEQVR4nOWdd5RcVR3HPzPZlE1cSMKGEtOwEEIgcqKBKIJiDkqTKk0QEI2dYkHPURGR5kGQA0jRg6AIgiR00AAJLcEQYLHAkghLDBDShEB2Sd3y/OP7JvP2zSv33jf7JhO+59w/ds985/e797255dcu1A4NwFeA2cAqYCOwGPgdsEcCrxk4D3gOeNdvLcDPge0SeJP8717sy1rly/6yr0sUCsCRwD3Acp/3OvBnYL8EWYOB7wF/B94G1gEvAr8GxiTwcsPOwL8AL6Z1A+cDxRDvUNShON5q4OAQpwhc6H9nHO8fwLgQbzjwcALHA24EBoV4HwNeS+CsB76WODp9jB1IVjDYLgnwDgA6DThdwEEB3mWGsl71dQNoBBYY8u6k/KJMAN4x5H3dbtiqhxmGCpbaJ4H3oSnAlLMMGALsaynrNl/Hiy15p6DpqsWCsx4Ym2UgXfABoMdCSQ/Nv9+y5HjAN4D7LDk96C3usOS1Ap910PGyftnG0xrHo3ncBmOAAcCHLXlFYBrxC2wUCsBOwEcsZY1Av7gJlrxtLT+fGb/E/i3xgDdz4uTNWxveZfQ1Njry3smJkzdvQ94PYKEDZyXaT9tiHtrr2+IuB04XcK8Dz2U8MmEo9gvcb4DPW3I84BDgGktOu6/jYkveLGA37DcYZ2UbTjecY6FgO/B+tDg+acGb63NGY/fAf+LreIIFpwuY4vNusuD9F503ckc/4H4DBTcBhwV4o5EZII33GjAqwDvc/6403r2+biVcacDpAU4PcJqQiSSNtwaYbDpgfYEGdMrdSLSCLxFtaxkJ/C2G4wEPADtG8D4FvBzD2YgOXlHb1bPQrzCKtxw4JoLTBPyReNPH0wS2q4WILwDZakajo/9/kI2lLzAG+ALad28DLAXmoIHsTODthd7sD/l/twF3A88kcPqjM8g3ff5y4FZkz3k9gdcMHAVMBYahhf0JX97aBN4EYLqv57bA42hNegQ9iAoUkWVwIZVz3EO+AvWKgcDZVNqgNgC3A+OrLO/jyJDXFZK3EDiViBd/ENp+pS02Z1ZZ0TzQDMwnuW9rkdm5GjiLyoEPtzvQS7EZpqt3D3BclRTNAw1oR2TStw1k/5WfgPlW9MYS6dOGhFJbgayT9YCvYte3FuLXxTQ0oUOjjbx9QQuRDckDTnRUMm88i33f9nKUdbKDrJuLyN5uiyR33JaCwbjttV375jSORWB7B+IO6R+pOZpxm05c++YyjtsXcdvjv+XAyRtvO/Jczzwu8lYX0cnMFk85cPJGB27WxvmO8hY4cJ4C7X9tFo416OddDzgbu761YedBC2IE8WaLuHYYaJ580IJUT4exRhSPY9KvHmTCzoLvGsrykE1rM4ajqSiNdEVGBWuBDwKvkNyvbqr3YplYURcgu1IvNAIXEP0zaqO+TsBhbAdci0674b61APtXWd7xRD/0duAXBIK5orZpg9CedgyySLaiyDEvQWARHWD2Q51tRwvMEyRbNV2xI5oudvb/Xgz8FZ3Sk7AN6ttIFC74HLCoD/QDje1k5CnrjwyB89BLUFV8gvIDCrfF9HaqZMUQ4GqiHSybgKv8z7xncDTxTpXg4lYN3+dQzLxNLdQg3qYW2BX9jE1W/G4UJJUFdxvK8lC85lYP2xjP5zLI2s9SloebbaZu0ET0jiKt2YbulXCdg6xrHGXlCtfArAmEPDqG2NNRngvPNr6zJnB9AK47jaYc5bnKyhWuD2CZI2+pI++NnDi5w/UBvERyKEcUNqKDiAvmOHBmO8qqG/wAu0Xx6gyymjFP/fGQbT4pYW+rwEDM4zXbkMEvC04xlOUBX8ooq27QjCK+kgbjBZSaVA18m+REvU0o8u09hX7AacjEGoyJeQH4PpVpnFmxG3Azvaekd4A/4X7OqBnC3p8h6Kd+IMqbXY+shTMpRzSH0Q08ijL+eoDdUSDsIyg8r9rWv5dRPP5AYB//f/P8/7Ul8Eag0MtpKOR9DfBvlHQ9N4E3CYWc7E05NnQuCqxaEsMpoDjUY1DYYyMKR5+FguAiY0o/R3Iq6JMoYDcs6BziDXLdaPEdkNBBG+yJgoXjdFyEBiyMU9GAx/HupNKANwD5EOKinDcAP6bSpD+a5FDIZSjnuRcOJT2e0UNbz5EB3hUGHA+lmmZNh9oTs2SLdno/hNMNdWyhfODrh3mK6+UBWSPRWSeN00kgo7+Z5PT/cCv5Mm3ThrK4/PqT/OaH20I0ve6OWXZ9qV3ly7Px7XqUB/MhC85q/J3heZbCPOT9MvEhB9tK3CMOTnLQ8YtofrfhbELrwypL3lMosNdWx3Mh3puV1G7APiHNw91EfLuDrBkkz/tx7fcOnB5/TGx5LWAfy+IhO4stx0OLoQtMPGHV0jFPXnsRt/hJz4GThZenrDx5XpHkvXMcSoFctnCR5cqbj37dtnjQgeOhBdgWbaBKU7Y/nSmY19MptRX0TgO1wYkOOp4A3GLJ2Yi2kraL8Hx0ULPV8Wcgq+FqC9ID/qAcYiksmE9ri/5UJg8mtVa045qI3Ta0FPl3pmXfDvR5syw4bxGIjjvYUNHX6J2He7mhsLvIfhCbhNmGYQ3a/5dgWmvoGZTUga/rPYa8SwOydsKsGlgn5Ye2GQegY3IcaS7aIwdRQMfxOAd9N4qV7F8xnG6YRPIvoZXogn8nk+xPmIGi5oIYgOpUxJki1gM/onITMwrZpuJkLQU+U/pwmDwEHXoOQibkdX6HZ6LQPy9mYMaiLeaBlI1xs5Hh6YUYThDDUOJfqXpiEhqAY1HEXamI08vojZ2BTCpRaPZ1PBj4KNo2PorWiaRqLHsg/0I4UfsPqM5cFAq+nGNQ/NRgFCs6C1lt1yV10BYNKBvxGXofzl5E8flxBSmGoxIBrwY4XWhQjqimgj6O9L87aPNaAlxEdmdRzdBMeh7uiyhEPIipaFeUxLuN6vgSGoG/pMhahnt2ZM0wkPQM9FJ7hbKPdjzmxr9bM+pYIH3wS201sEtGebnih5h1rNSu9XmzLXlZoquPspT1aAZZuaKAWe2eYNuAPFg2HA951lzxmIO8iRnk5Ybx2HfMw85eXmqduHnUBmJ3CCu1MxxkOcP1cDQy/SORcFnoGnBLnt4eN//DqPSPVA+uD+BdR55ruKCLUc1VRxdZznB9AItwqwF6kwNnCTIv2OJt4g9KSfinA6cmsPVStaA9ua2l8YIMOl5kKWsF1Y9j6jOMR/EtJh3rppwKOt2Q46Epa2gGHYeRbN8Kt9MyyKoJjiQ9U6aHyp3FVSkcDx2MppAde2Fmbq/HJHRAZoW4uvltxKf/Tye+wtRD2FdLT8IuxN+GsQJdpVITRPmDG1EprVFoH72IcuWppO+ZgpLpRiDT7wJkNYyzTpZkTUMJzYPRdDEHmZX7AhMphyauRc7+Oci0nIRxyOO1LaqSblKXuoCuM9kVmeOXIrtZrKzBaNGKij5bjFx87zVMRuaJqDVtJuVM/TBORLGgYV4Hus+mwkI8HJmT0+bJK6vSrfrA0ehtTRqPN+ldabGAnDhp4/g0ARN4gfTbgoKtJhW/c8Zk0ge/1FYiVyQoHN90HDdHX9gWbGqnfgo2uSJq2klq16G1z7Y0/+GgquE2JI8aXsGUA8ZhPx4d2Af0eviXRaR5pqLaDX3U+S0Bx2I/Hh5uMbbLikRUbjJA3fpQDeAyHlDpdjXB8CJu96ysdODUC/7nyHvegbOyiA5LtnjcgVMvmIf2+TZYhS4KtcXjYF8KZjlbf1WqmdiNyYUorsl2Pd2cL3GjIaEH3XixtWMc5hezLaJcGOQ4zBNXrg8KHIQuFUgidAHfqXpXt1xMJb0c/SIqk9DPID3hcQYR5X4KKEe4lcqBn0V1TMP1hp3QISuc6rQKOYriSuLsjU664QfRisIcNxtB47JjxvqtE8WGul7vl4axKH5yEurMGygM5X6UMFdNDEDpuNNQUEEHStS+HUU0x2EESvg7FW01n0cL7h0k+50nIjP3ESjw9zHgt5TjomqK/uii5bj7vdrQ1VPVwv7EV8/diK7UCkdQFJBtJ868sILoYrZNqJRC3FrwLCq3UDM0oCSPtEUqfJGbK47A7CK3++idwWNi1Qx7+5owOxGvQRHaNcG5BgqWWgfZ4nTGoGnCVN5PfZ5NSlQXmvNBb74pbwk1uMpwKHYD4pGt0NO1lrI6cLvM80E052/xl3naXJJZaitwS6UtYB8C4wG/cuB0Yp6uFWyuJdyc8QsHJT3cyo+NcJRl+/Zn4a3O+0Jn17I1LsFSrrJcy1268Abm/QBcQgXX42Z9XYVbsShXQ6MLb4mjLGfsjP1CdU8GeaY1f0qtB4WR2LoWW1GWqe0UFExxzQ23WSq5T/TXGGEqdg/8Fp93gaWOJ6FF3+bmvvVom5w7mkm/06XULq6CvEsMZS2hfBnbIFQDyIR3B+Vd2q6Y1zedXoW+OWMcySfGLlRIyvVizSAKwPkkWyhbkF0qiGGk3y51PZVWzcnoYcZx1lHDUMggGpCB62G0yG5ANqDr6Js8rd2RMazNl7USxaCeQnIRkcNR9MIyZDd6FZ14k4pPNaJD1jwUGLwOrROXEip8+H+QgYY4wAPvBQAAAABJRU5ErkJggg==" alt="circle modules shape" title="circle modules shape preview"> |\n|`classic`| <img src="data:image/png;base64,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" alt="classic modules shape" title="classic modules shape preview"> |\n|`default`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAB9klEQVR4nO3doW4UURhA4QPZmtUUUQMC3gCNLwIeAoPqE4DiDep5A3zRaASqFcVAAgYEWAyIFej5S+ew5HzJyD93dk9yxc3MLqzrFPjV9ee6ebXvM1dVAFkBZAWQFUBWAFkBZAWQFUBWAFkBZAWQbYDjwdxX4N1g7hx4M5ib2AIPB3MfgYvB3APg1mBudIp3NlloZfeZfbbT4Xpnk/XagmQFkBVAVgBZAWQFkBVAVgBZAWQFkBVAVgDZDeBkMLcFjgZzr4G3g7nnwO2FMz+BT4O13jO7x8fA3cHcyDGzk8ZJbIDLwVqXw7VW1RYkK4CsALICyAogK4CsALICyAogK4CsALICyDbMDq22f/tGrsEd9uBAbgPcs2/imhywB5+tLUhWAFkBZAWQFUBWAFkBZAWQFUBWAFkBZBvgw2Bu+mjiIbv3d5f6PJg5YHcgt9QPdi+i/9OmjyZOr0m0tV/UHmkLkhVAVgBZAWQFkBVAVgBZAWQFkBVAVgBZAWRrv6g99ZLlJ5SHwIvBWt+Bb4O5sf/1ZyunTljxpLctSFYAWQFkBZAVQFYAWQFkBZAVQFYAWQFkBZBtgEeDuemzk8+AJ4O5p8CXhTNHwKvBWpPnSffG9C/N13w2dNWrLUhWAFkBZAWQFUBWAFkBZAWQFUBWAFkBZAWQ/QZaWC0Ut4SHpwAAAABJRU5ErkJggg==" alt="default modules shape" title="default modules shape preview"> |\n|`heart`| <img src="data:image/png;base64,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" alt="heart modules shape" title="heart modules shape preview"> |\n|`heavyround`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAFWklEQVR4nO2dS2gdVRjHf3dMNFZjU5uaVKjvIDFUDKJWMaBSHxWx7gRduVBciSAqxZ0rwYW404UgIogriS+KosQHvqiPVoNYFWt91NZX0zYxTZrExZeLl3trZs43c79zZu75wWyS+e7/m/M/987MN+ecAXtqwL3Ax8BhYKnDN3OezpFs5bZazsZ0ZSOwy1gzaBJjvRuM9YLH2oD1xnrBY21At7Fe8FgbEGkiGuCZaIBnrA34x1gveKwN+M5YL3isb8TOAH4AVhnrBssJxnrTiAG3AF3G2kFSAzZn2O8Y8C3wS0G65wN3AiPA6QV9ZjOrgKsUcT8B3yjiRoG1ijin4tG7wIUaEQ8MoSuQPanUe12j53oSHgPeBE5TJhlpQnMVtAH5+YgUgPYydFOhWXQwWgNUJ5tIK1oDYgmjIGJDeiYa4BmtAV6e5juizdEyzvk+oM5BZZwlU8ZxhxQxB7UGfKaMs+R34GdFnPbYPtdqud4+/4VUNcvAQ7gd2270z60HkV8GF71bcQzYA1ytTNAHCfAEMEf6sX1B/jrXGPBjBq0jwP0g1dB7MnzwAlIN/RCYb/h7AlwPXAmsAXoa/jeP9IhPgdeQRsjLuUgpewOwuul/U0gl8xWkozQyiHSc41Ve54BJYAfFXFx0I+0xxPHL/b8C71PAeXSA/5JO274HhnPqbUPK4mlax4CHc2qVgnHcfr52on8Ct9lRaxG4RqlVCvqRg3Q9gV+m1HteofWcUssU7WXoMLrePKLUu8hQyxStAaco43qVcacaapmiNUD7W249CiN4YjHOM9EAz0QDPBMN8Ew0wDPRAM9EAzxTHyDbi0yevhGZSNfzvxFCGUY3n4MUAUNiFtgHbAeeQsrSrEHKsa61Fs12nzLx3Ub5WW5fAX0J8Ai6WkskHyPAtoTlx2IRL2xNgLN8Z9HBnJ0AJ/nOooPpiZehnokGeCYa4JkEOOo7iQyUIUcNswkykCh0ypCjhj0J8LLvLDJQhhw1jAP0AV8SdimiG3jDKEerbRewugsZIrcJKcbdBJxJtmLcYNbWa2AtcF6G/Q6wXKhaZh64GbgL2IrcPKaNzOhGhjC6MgX8qYjLwiwy2X07snjhtPaDttDe3rGIDHvcok0Q+4naKkK9DK0BlwKvIt/KyhKqAXUS4FHfSbST0A0A+SZoRsaVgjIYkADrfCfRLspgAFR4baGyGFBZogGeKctEbY2edY4qtAao7+CUHEnfpQVtjoeVcSq0BnyNXQ/7A9iviPsNXUlhUhHjhZewKVo9liPHxx219lOie44B5DUk7Wz8cdILgytxMjJvOGvjj+XQUpF1ovYSMjrtA1onal+HTEzuJ19j1ZlBGuNt4JMCPg/gCuBapNM0DqtcQJZemESMaj7XbETuxE8sKA+QY3tvWRdw65F78dBLPDAIvEP7vtnTwAN1Mdfgv5GeVGUmsDm/3YYy8MF2HXkAXIxN4y8Bb2kvQ0eVcWXgEkOtUa0BzSuVVAnLY+uznqhdBiyPrRaLcZ6JBnhGa8BioVl0MFoD2jVupuPQGvBRoVl0MBoD9iIrWEUKwNWACWT9NtOHFlWmC1l2Mo05ZNnKfQXpDiFv4RimdSnJo8jY0AngRfLPDegBbkcW8VtH+pw4zXjSUnEH0qhZaiU7yfeyiH5kFLJVbUezmTKA1PtdEnwmh96zjlqVN+BuRYKH0L1wrgs5V/lu4BU36zvhCxQxveieP6ynBM93rQ3QPrLULJNZxOPRthNrQZ6JBngmGuCZKhswn76Lf6pswAHkXQJBU2UDZpABUEFTZQNAXuIz4zuJlai6ATuAy4EXkAnSC37TaeVfbhXk0jAueGoAAAAASUVORK5CYII=" alt="heavyround modules shape" title="heavyround modules shape preview"> |\n|`horizontal_lines`| <img src="data:image/png;base64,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" alt="horizontal_lines modules shape" title="horizontal_lines modules shape preview"> |\n|`lightround`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAADfklEQVR4nO2dPWgUYRCGn5wXEwIiEhFNUDSgQqxUjD9gExURRBsLC638AQttrGwUaytbxUYtLGxsUmlsRWwsLAwaokYMwSAJCokaz2JXiyuS/ebuvnd3bx7Ybudm9h7Yn+GbXYhLH/AC+AXUfKNWbez/DOYcsDdyzlxTiZxvbeR8uSe2AKcOFyDGBYhxAWJcgBgXIMYFiHEBYmIL+BM5X+6JLWAscr7cUwUOB8aMp5uFe8A6YAhYafyNrPQABwxxn4C3hridQK8hLriDtwictiSKzFZsHcrbxnwjlnyWU1AFOGUs0qnDeg3oaWoVbYzfhopxAWJcgBgXIMYFiHEBYlyAGBcgxipgoalVtAZrjTHjFqwCRo1xMflMePe1Bjw35rPEjXYAFwODxoGnJJ3GE8CaDDHfgWckDSsLq4ELwACwYpl9F9Ma76b7Hge6M+SoAa+Bl8YaIeksD2Tcdw54Yk3UB8wT3v0bMuZ7aMj1wJgrKtZT0A6gyxC325hvV8RcUbEKsC7q7YyYL/bCYxN+GyrGBYhxAWJcgBgXIMYFiHEBYlyAGBcgxgWIqQJHgevA+oC4IizM2gy8VxexBFPATYAPxJsMv2IsdixijTG3iQqw0finOI2zqQJ0qKtoYzr8IizGBYhxAWJcgBgXIMYFiHEBYiokT2R5pwg1WqhVSOZi886kuoAW8bEKnAduABsCAnsIa979o5fsS/cgWdI4DVwFbgFbyP7k3omtzTILzBjiQvlC2oyzcIx4Dav7xhpjD2qbKMJF+CzJ6w1KSREEQLI6upQURUBpcQFiXIAYFyDGBYhxAWJcgBgXIMYq4HdTq2hNPmuNUY/NKuANyZhqDKawdUMn09hQXhlizDQyqL0fOEm2QW0r0yQzwpbXSAJsB86QrZc0T/J9m0fAILCP5YfCG+H/oLalY3i5hYWpGQR+EqfTO2I9BQ0b44rAQezzzKEMWwVYpuSLQsxj6/LbUDEuQIwLEOMCxLgAMS5AjAsQ4wLEWAX8aGoVbYxFwCLwuNmFtCtV4EhgzDtgwpivC7gG7CHbR3xmgDvY31N6iOR1lyEf1yn12O4lwjuGc2R772c93Wmsehh7yS32RXibIWYV0G+I609jc01sAdZ81q895Z5CFFlmXIAYFyDGBYhxAWJcgBgXIMYFiCmzgK8kj/u5pswCvpEMQs+qC1mKv1AQtDZPcHmAAAAAAElFTkSuQmCC" alt="lightround modules shape" title="lightround modules shape preview"> |\n|`sharp`| <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAE7klEQVR4nO2dTYgcRRSAv92MibuKJuQHNQj+EEESiZqD4sm/REQPRghKLvE3QQ+5efXiRbzllqigBw+exIMsYpC9eUkOgQTFiHhYYhSjUTDigpvxUNva29uz0/Wm6tWbqfqgLztb8972V92vq7qrF3Q5BPTL9v82Ndr+9GYGuABsUo5rlnXK8f4BtgMPKMc1i/YRAHA38HWCuCaZThDzG+CrBHFNon0KqlgCnkkU2xQpTkFQivF/pDoCSjFeJtURAKUYA2mKcEUpxqQ7BVVkX4xTnoKgFOPkR0D2xbgHPD7kd84AlyLmcBxXkEMzCzwkaLcAfCtodx+wWdBu6IzdO5IvNcAOZDOUx4Tx5iTxulwFvQhsECZVGEIXAVvI/EolJl3HAYejZpExXQU8AtwVM5Fc6SpgCnglZiK54jMVUYpxBHwEbAH2x0rEEH3tWD7XrV8qJjcqvuOA07iLjeuE8XzGAb8BJ4CdeCZ5lfEpxl0E/I7bEbsDxOsioJI8U2/oO3obl5HxWgJG7e1tDBJwGSd516CGvgJ+YTyKcVNAyN7eRlNAa29vQzJf8lzw9MNTCYjR29uYo0Nvb9IDjgiC/Sxoswd31XVK0NaXjbjB4z3AOYV4AG8CZ4FFpXidmAEOACdxvfFo5Hh7cD3wT+B85Fim2Qm8jbvcqp+6Ygi4EXeKOdOIlZ2AZm9v20IKqPf2tljZCBjU22MIGNTbsxMwi9sRp/G7epIKeBD4EPjLI9ZEC3gS2eWrVMB5QayxEJDywawCRUByioDEFAGJKQISUwQkpghITA/4HDd168NshFxCcxvwfeokanwBvNb2wRvIBlXWB2LWtkVgW/MPmwY+wNgc9oSyHveqhhVM4x49/1Q9nTw5QmNRTFWE39XPJUvuBB6u/6ASMA98p51Npqy4BVwJ6APv6eeSJfupFeP6OKAUYx1WFOO6gFKM9XiV5WLcHAmXYqzDDpaLcVPAPGNyJ2kCOAyrBfSB9/VzyZJngW1tk3GlGOuwHjjUa/ngEk7CvjUazwI3CYJuBu5Y4/MrtD/2uID/qv5rgFs92wD8AfwqaCfhMWlD6VMRw7YfcTsuBNoLtUVYux9wM/BU6iQ0sSYAMluTbFHAE7ibKVlgUcA08HLqJLSwKADgJdzt0onHqoBbgKdTJ6GBVQGQWTH2JdY4oL4tMVox9h0HXADeQjZ4U0dDQB+3Q6R0EbCEW9FzgHADQBW0BFxEvmPWEnARt6rnduF3J0dLQB/527qaAsa2t7ehKWBOmGMlwHRv7zH8auMk8EPjZwvo3T27ClwL/O3Z7jLuBvhnuPeTdmUXstddihnWA09oJmOAo+gd3Z1eW3kQuCHIn1ZYRRcB1wPPx04kV7qOhF+PmkXGdBWwG/dqgEJgfOaCytxMBHwElGIcAR8BpRhHwHc6unWNU0GOr4B7KcU4KJIbMqUYB0QioBTjgEgElGIckB6wV9Dup9CJDGAr8ALwEW5a2YcNwCe4h2B9GItbkrGpXshXvaLMdyV/xccozmwKNzNsxBX4s6xOUirg0ZbvsrYlp9nb2zapgCnc/wRLvZPNCdiE6+3nOiQ4igDQfReGeQH3487Li55JjiJgqyDexAo4JkxyFAFguBhbfjQxJGaX3+YiYB6jy29zEdDH6PLbXASA0eW3OQkw+S6MnASAwWKcmwBzxfhf9zARle6Ajc0AAAAASUVORK5CYII=" alt="sharp modules shape" title="sharp modules shape preview"> |\n|`sieve`| <img src="data:image/png;base64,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" alt="sieve modules shape" title="sieve modules shape preview"> |\n|`vertical_lines`| <img src="data:image/png;base64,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" alt="vertical_lines modules shape" title="vertical_lines modules shape preview"> |',
                                      examples: ['horizontal_lines'],
                                    }),
                                  ),
                                },
                                { additionalProperties: false },
                              ),
                            ],
                            {
                              default: { color: 'black', shape: 'default' },
                              description:
                                '`module` property allows you to select shape and color of the modules of the generated QR Code.',
                            },
                          ),
                        ),
                        outer_eye: Type.Optional(
                          Type.Intersect([OuterEyeStyleSchema], {
                            default: { shape: 'default' },
                            description:
                              '`outer_eye` property allows you to select shape and color of the outer eyes of the generated QR Code.',
                          }),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ],
                  {
                    default: {
                      background: {},
                      inner_eye: { shape: 'default' },
                      module: { color: 'black', shape: 'default' },
                      outer_eye: { shape: 'default' },
                    },
                    description:
                      '`style` property allows you to select the appearance parameters of the modules and eyes of the generated QR Code.\n\nAll color specifications can be defined via:\n* CSS3 name: `Black`, `azure`, ...\n* hex value: `0x000`, `#FFFFFF`, `7fffd4`, ...\n* RGB/RGBA strings: `rgb(255, 255, 255)`, `rgba(255, 255, 255, 0.5)`, ...\n* HSL strings: `hsl(270, 60%, 70%)`, `hsl(270, 60%, 70%, .5)`, ...\n\nColor values can be obtained from any online color picker like <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Colors/Color_picker_tool" rel="noopener noreferrer" target="_blank" >developer.mozilla.org</a>.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
