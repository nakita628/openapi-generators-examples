import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const OBEventLink1Schema = Schema.StructWithRest(
  Schema.Struct({
    link: Schema.String.annotate({ description: 'Resource link.' }),
    version: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: 'Resource version.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['link', 'version'].includes(key)),
    ),
  )
  .annotate({ description: 'Resource links to other available versions of the resource.' })
  .annotate({ identifier: 'OBEventLink1' })

export type OBEventLink1 = Schema.Schema.Type<typeof OBEventLink1Schema>

export const OBEventSubject1Schema = Schema.StructWithRest(
  Schema.Struct({
    'http://openbanking.org.uk/rid': Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'Resource Id for the updated resource.' }),
    'http://openbanking.org.uk/rlk': Schema.Array(OBEventLink1Schema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'Resource links to other available versions of the resource.' }),
    'http://openbanking.org.uk/rty': Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'Resource Type for the updated resource.' }),
    subject_type: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'Subject type for the updated resource. ' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'http://openbanking.org.uk/rid',
          'http://openbanking.org.uk/rlk',
          'http://openbanking.org.uk/rty',
          'subject_type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The resource-update event.' })
  .annotate({ identifier: 'OBEventSubject1' })

export type OBEventSubject1 = Schema.Schema.Type<typeof OBEventSubject1Schema>

export const OBEventResourceUpdate1Schema = Schema.StructWithRest(
  Schema.Struct({ subject: OBEventSubject1Schema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['subject'].includes(key))))
  .annotate({ description: 'Resource-Update Event.' })
  .annotate({ identifier: 'OBEventResourceUpdate1' })

export type OBEventResourceUpdate1 = Schema.Schema.Type<typeof OBEventResourceUpdate1Schema>

export const OBEvent1Schema = Schema.StructWithRest(
  Schema.Struct({ 'urn:uk:org:openbanking:events:resource-update': OBEventResourceUpdate1Schema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['urn:uk:org:openbanking:events:resource-update'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Events.' })
  .annotate({ identifier: 'OBEvent1' })

export type OBEvent1 = Schema.Schema.Type<typeof OBEvent1Schema>

export const OBEventNotification1Schema = Schema.StructWithRest(
  Schema.Struct({
    aud: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'Audience.' }),
    events: OBEvent1Schema,
    iat: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Issued At. ',
    }),
    iss: Schema.String.annotate({ description: 'Issuer.' }),
    jti: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'JWT ID.' }),
    sub: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Subject',
    }),
    toe: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Time of Event.',
    }),
    txn: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'Transaction Identifier.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['aud', 'events', 'iat', 'iss', 'jti', 'sub', 'toe', 'txn'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The resource-update event.' })
  .annotate({ identifier: 'OBEventNotification1' })

export type OBEventNotification1 = Schema.Schema.Type<typeof OBEventNotification1Schema>

export const XFapiFinancialIdParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XFapiInteractionIdParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)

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
