import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const OBEventLink1Schema = Type.Object(
  {
    link: Type.String({ description: 'Resource link.' }),
    version: Type.String({ minLength: 1, maxLength: 10, description: 'Resource version.' }),
  },
  {
    ref: 'OBEventLink1',
    additionalProperties: false,
    minProperties: 1,
    description: 'Resource links to other available versions of the resource.',
  },
)

export type OBEventLink1 = Static<typeof OBEventLink1Schema>

export const OBEventSubject1Schema = Type.Object(
  {
    'http://openbanking.org.uk/rid': Type.String({
      minLength: 1,
      maxLength: 128,
      description: 'Resource Id for the updated resource.',
    }),
    'http://openbanking.org.uk/rlk': Type.Array(OBEventLink1Schema, {
      minItems: 1,
      description: 'Resource links to other available versions of the resource.',
    }),
    'http://openbanking.org.uk/rty': Type.String({
      minLength: 1,
      maxLength: 128,
      description: 'Resource Type for the updated resource.',
    }),
    subject_type: Type.String({
      minLength: 1,
      maxLength: 128,
      description: 'Subject type for the updated resource. ',
    }),
  },
  {
    ref: 'OBEventSubject1',
    additionalProperties: false,
    description: 'The resource-update event.',
  },
)

export type OBEventSubject1 = Static<typeof OBEventSubject1Schema>

export const OBEventResourceUpdate1Schema = Type.Object(
  { subject: OBEventSubject1Schema },
  {
    ref: 'OBEventResourceUpdate1',
    additionalProperties: false,
    description: 'Resource-Update Event.',
  },
)

export type OBEventResourceUpdate1 = Static<typeof OBEventResourceUpdate1Schema>

export const OBEvent1Schema = Type.Object(
  { 'urn:uk:org:openbanking:events:resource-update': OBEventResourceUpdate1Schema },
  { ref: 'OBEvent1', additionalProperties: false, description: 'Events.' },
)

export type OBEvent1 = Static<typeof OBEvent1Schema>

export const OBEventNotification1Schema = Type.Object(
  {
    aud: Type.String({ minLength: 1, maxLength: 128, description: 'Audience.' }),
    events: OBEvent1Schema,
    iat: Type.Integer({ minimum: 0, description: 'Issued At. ' }),
    iss: Type.String({ description: 'Issuer.' }),
    jti: Type.String({ minLength: 1, maxLength: 128, description: 'JWT ID.' }),
    sub: Type.String({ format: 'uri', description: 'Subject' }),
    toe: Type.Integer({ minimum: 0, description: 'Time of Event.' }),
    txn: Type.String({ minLength: 1, maxLength: 128, description: 'Transaction Identifier.' }),
  },
  {
    ref: 'OBEventNotification1',
    additionalProperties: false,
    description: 'The resource-update event.',
  },
)

export type OBEventNotification1 = Static<typeof OBEventNotification1Schema>

export const XFapiFinancialIdParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XFapiInteractionIdParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const TPPOAuth2SecuritySecurityScheme = {
  description: 'TPP client credential authorisation flow with the ASPSP',
  flows: {
    clientCredentials: {
      scopes: {
        accounts: 'Ability to read Accounts information',
        fundsconfirmations: 'Ability to confirm funds',
        payments: 'Generic payment scope',
      },
      tokenUrl: 'https://authserver.example/token',
    },
  },
  type: 'oauth2',
}
