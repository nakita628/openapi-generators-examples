import { Type, type Static } from 'typebox'

export const ErrorFieldSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    message: Type.Optional(
      Type.String({
        description:
          'Human-readable, English description of the problem with the contents of the field',
      }),
    ),
    path: Type.String({
      description:
        "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
    }),
    pathRelated: Type.Optional(
      Type.String({
        description:
          'JSONPath referring to a field containing an error, which is referenced by `path`',
      }),
    ),
  },
  { ref: 'ErrorField' },
)

export type ErrorField = Static<typeof ErrorFieldSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    fields: Type.Optional(
      Type.Array(ErrorFieldSchema, {
        description: 'List of the specific fields, and the errors found with their contents',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Human-readable, English description of the error' }),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorLimitSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    fields: Type.Optional(
      Type.Array(ErrorFieldSchema, {
        description: 'List of the specific fields, and the errors found with their contents',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Human-readable, English description of the error' }),
    ),
    retryAfterSec: Type.Integer({
      description: 'Number of seconds to wait before attempting a similar request',
    }),
  },
  { ref: 'ErrorLimit' },
)

export type ErrorLimit = Static<typeof ErrorLimitSchema>

export const PasswordErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('PW_BLACK_LIST'),
          Type.Literal('PW_TOO_SHORT'),
          Type.Literal('PW_TOO_LONG'),
          Type.Literal('PW_MISSING_UC'),
          Type.Literal('PW_MISSING_NUM'),
          Type.Literal('PW_RECENTLY_USED'),
          Type.Literal('PW_NOT_UNIQUE'),
        ],
        {
          description:
            'Short identifier for the error, suitable for indicating the specific error within client code',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({ description: 'Human-readable, English description of the error' }),
    ),
    type: Type.Optional(Type.String({ description: "Response type, always 'error'" })),
  },
  { ref: 'PasswordError' },
)

export type PasswordError = Static<typeof PasswordErrorSchema>

export const SecretSchema = Type.Object(
  {
    secret: Type.Optional(
      Type.String({
        description: "The secret value used to set a subaccount's password",
        examples: ['P@55w0rd+'],
      }),
    ),
  },
  { ref: 'Secret' },
)

export type Secret = Static<typeof SecretSchema>

export const ShopperSchema = Type.Object(
  {
    customerId: Type.Optional(
      Type.String({
        description:
          'Identifier for the Customer record associated with this Shopper record. This is an alternate identifier that some systems use to identify an individual shopper record',
      }),
    ),
    email: Type.String({ format: 'email' }),
    externalId: Type.Optional(Type.Integer()),
    marketId: Type.Optional(Type.String({ default: 'en-US' })),
    nameFirst: Type.String(),
    nameLast: Type.String(),
    shopperId: Type.String(),
  },
  { ref: 'Shopper' },
)

export type Shopper = Static<typeof ShopperSchema>

export const ShopperIdSchema = Type.Object(
  {
    customerId: Type.Optional(
      Type.String({
        description:
          'Identifier for the Customer record associated with this Shopper record. This is an alternate identifier that some systems use to identify an individual shopper record',
      }),
    ),
    shopperId: Type.String(),
  },
  { ref: 'ShopperId' },
)

export type ShopperId = Static<typeof ShopperIdSchema>

export const ShopperStatusSchema = Type.Object(
  {
    billingState: Type.Optional(
      Type.Union([Type.Literal('ABANDONED'), Type.Literal('INACTIVE'), Type.Literal('ACTIVE')], {
        description:
          'Indicates the billing state of the Shopper.<br />ABANDONED: The shopper has not been billed in at least 10 years and has no active subscriptions.<br />INACTIVE: The shopper has been billed within the last 10 years but has no active subscriptions.<br />ACTIVE: The shopper has at least one active subscription.',
      }),
    ),
  },
  { ref: 'ShopperStatus' },
)

export type ShopperStatus = Static<typeof ShopperStatusSchema>

export const ShopperUpdateSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ format: 'email' })),
    externalId: Type.Optional(Type.Integer()),
    marketId: Type.Optional(
      Type.Union([
        Type.Literal('da-DK'),
        Type.Literal('de-AT'),
        Type.Literal('de-CH'),
        Type.Literal('de-DE'),
        Type.Literal('el-GR'),
        Type.Literal('en-AE'),
        Type.Literal('en-AU'),
        Type.Literal('en-CA'),
        Type.Literal('en-GB'),
        Type.Literal('en-HK'),
        Type.Literal('en-IE'),
        Type.Literal('en-IL'),
        Type.Literal('en-IN'),
        Type.Literal('en-MY'),
        Type.Literal('en-NZ'),
        Type.Literal('en-PH'),
        Type.Literal('en-PK'),
        Type.Literal('en-SG'),
        Type.Literal('en-US'),
        Type.Literal('en-ZA'),
        Type.Literal('es-AR'),
        Type.Literal('es-CL'),
        Type.Literal('es-CO'),
        Type.Literal('es-ES'),
        Type.Literal('es-MX'),
        Type.Literal('es-PE'),
        Type.Literal('es-US'),
        Type.Literal('es-VE'),
        Type.Literal('fi-FI'),
        Type.Literal('fr-BE'),
        Type.Literal('fr-CA'),
        Type.Literal('fr-CH'),
        Type.Literal('fr-FR'),
        Type.Literal('hi-IN'),
        Type.Literal('id-ID'),
        Type.Literal('it-CH'),
        Type.Literal('it-IT'),
        Type.Literal('ja-JP'),
        Type.Literal('ko-KR'),
        Type.Literal('mr-IN'),
        Type.Literal('nb-NO'),
        Type.Literal('nl-BE'),
        Type.Literal('nl-NL'),
        Type.Literal('pl-PL'),
        Type.Literal('pt-BR'),
        Type.Literal('pt-PT'),
        Type.Literal('ru-RU'),
        Type.Literal('sv-SE'),
        Type.Literal('ta-IN'),
        Type.Literal('th-TH'),
        Type.Literal('tr-TR'),
        Type.Literal('uk-UA'),
        Type.Literal('vi-VN'),
        Type.Literal('zh-HK'),
        Type.Literal('zh-SG'),
        Type.Literal('zh-TW'),
      ]),
    ),
    nameFirst: Type.Optional(Type.String()),
    nameLast: Type.Optional(Type.String()),
  },
  { ref: 'ShopperUpdate' },
)

export type ShopperUpdate = Static<typeof ShopperUpdateSchema>

export const SubaccountCreateSchema = Type.Object(
  {
    email: Type.String({ format: 'email' }),
    externalId: Type.Optional(Type.Integer()),
    marketId: Type.Optional(
      Type.Union(
        [
          Type.Literal('da-DK'),
          Type.Literal('de-AT'),
          Type.Literal('de-CH'),
          Type.Literal('de-DE'),
          Type.Literal('el-GR'),
          Type.Literal('en-AE'),
          Type.Literal('en-AU'),
          Type.Literal('en-CA'),
          Type.Literal('en-GB'),
          Type.Literal('en-HK'),
          Type.Literal('en-IE'),
          Type.Literal('en-IL'),
          Type.Literal('en-IN'),
          Type.Literal('en-MY'),
          Type.Literal('en-NZ'),
          Type.Literal('en-PH'),
          Type.Literal('en-PK'),
          Type.Literal('en-SG'),
          Type.Literal('en-US'),
          Type.Literal('en-ZA'),
          Type.Literal('es-AR'),
          Type.Literal('es-CL'),
          Type.Literal('es-CO'),
          Type.Literal('es-ES'),
          Type.Literal('es-MX'),
          Type.Literal('es-PE'),
          Type.Literal('es-US'),
          Type.Literal('es-VE'),
          Type.Literal('fi-FI'),
          Type.Literal('fr-BE'),
          Type.Literal('fr-CA'),
          Type.Literal('fr-CH'),
          Type.Literal('fr-FR'),
          Type.Literal('hi-IN'),
          Type.Literal('id-ID'),
          Type.Literal('it-CH'),
          Type.Literal('it-IT'),
          Type.Literal('ja-JP'),
          Type.Literal('ko-KR'),
          Type.Literal('mr-IN'),
          Type.Literal('nb-NO'),
          Type.Literal('nl-BE'),
          Type.Literal('nl-NL'),
          Type.Literal('pl-PL'),
          Type.Literal('pt-BR'),
          Type.Literal('pt-PT'),
          Type.Literal('ru-RU'),
          Type.Literal('sv-SE'),
          Type.Literal('ta-IN'),
          Type.Literal('th-TH'),
          Type.Literal('tr-TR'),
          Type.Literal('uk-UA'),
          Type.Literal('vi-VN'),
          Type.Literal('zh-HK'),
          Type.Literal('zh-SG'),
          Type.Literal('zh-TW'),
        ],
        { default: 'en-US' },
      ),
    ),
    nameFirst: Type.String(),
    nameLast: Type.String(),
    password: Type.String(),
  },
  { ref: 'SubaccountCreate' },
)

export type SubaccountCreate = Static<typeof SubaccountCreateSchema>
