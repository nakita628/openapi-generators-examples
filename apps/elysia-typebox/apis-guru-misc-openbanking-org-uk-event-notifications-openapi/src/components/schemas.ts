import { t } from 'elysia'

export const OBEventLink1Schema = t.Object(
  {
    link: t.String({ description: 'Resource link.' }),
    version: t.String({ minLength: 1, maxLength: 10, description: 'Resource version.' }),
  },
  {
    minProperties: 1,
    additionalProperties: false,
    description: 'Resource links to other available versions of the resource.',
  },
)

export const OBEventSubject1Schema = t.Object(
  {
    'http://openbanking.org.uk/rid': t.String({
      minLength: 1,
      maxLength: 128,
      description: 'Resource Id for the updated resource.',
    }),
    'http://openbanking.org.uk/rlk': t.Array(OBEventLink1Schema, {
      minItems: 1,
      description: 'Resource links to other available versions of the resource.',
    }),
    'http://openbanking.org.uk/rty': t.String({
      minLength: 1,
      maxLength: 128,
      description: 'Resource Type for the updated resource.',
    }),
    subject_type: t.String({
      minLength: 1,
      maxLength: 128,
      description: 'Subject type for the updated resource. ',
    }),
  },
  { additionalProperties: false, description: 'The resource-update event.' },
)

export const OBEventResourceUpdate1Schema = t.Object(
  { subject: OBEventSubject1Schema },
  { additionalProperties: false, description: 'Resource-Update Event.' },
)

export const OBEvent1Schema = t.Object(
  { 'urn:uk:org:openbanking:events:resource-update': OBEventResourceUpdate1Schema },
  { additionalProperties: false, description: 'Events.' },
)

export const OBEventNotification1Schema = t.Object(
  {
    aud: t.String({ minLength: 1, maxLength: 128, description: 'Audience.' }),
    events: OBEvent1Schema,
    iat: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      description: 'Issued At. ',
    }),
    iss: t.String({ description: 'Issuer.' }),
    jti: t.String({ minLength: 1, maxLength: 128, description: 'JWT ID.' }),
    sub: t.String({ format: 'uri', description: 'Subject' }),
    toe: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      description: 'Time of Event.',
    }),
    txn: t.String({ minLength: 1, maxLength: 128, description: 'Transaction Identifier.' }),
  },
  { additionalProperties: false, description: 'The resource-update event.' },
)
