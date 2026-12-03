import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OBEventLink1Schema = v.pipe(
  v.pipe(
    v.strictObject({
      link: v.pipe(v.string(), v.description('Resource link.')),
      version: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
        v.description('Resource version.'),
      ),
    }),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.description('Resource links to other available versions of the resource.'),
)

export type OBEventLink1 = v.InferOutput<typeof OBEventLink1Schema>

export const OBEventSubject1Schema = v.pipe(
  v.strictObject({
    'http://openbanking.org.uk/rid': v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('Resource Id for the updated resource.'),
    ),
    'http://openbanking.org.uk/rlk': v.pipe(
      v.pipe(v.array(OBEventLink1Schema), v.minLength(1)),
      v.description('Resource links to other available versions of the resource.'),
    ),
    'http://openbanking.org.uk/rty': v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('Resource Type for the updated resource.'),
    ),
    subject_type: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('Subject type for the updated resource. '),
    ),
  }),
  v.description('The resource-update event.'),
)

export type OBEventSubject1 = v.InferOutput<typeof OBEventSubject1Schema>

export const OBEventResourceUpdate1Schema = v.pipe(
  v.strictObject({ subject: OBEventSubject1Schema }),
  v.description('Resource-Update Event.'),
)

export type OBEventResourceUpdate1 = v.InferOutput<typeof OBEventResourceUpdate1Schema>

export const OBEvent1Schema = v.pipe(
  v.strictObject({ 'urn:uk:org:openbanking:events:resource-update': OBEventResourceUpdate1Schema }),
  v.description('Events.'),
)

export type OBEvent1 = v.InferOutput<typeof OBEvent1Schema>

export const OBEventNotification1Schema = v.pipe(
  v.strictObject({
    aud: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('Audience.'),
    ),
    events: OBEvent1Schema,
    iat: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description('Issued At. '),
    ),
    iss: v.pipe(v.string(), v.description('Issuer.')),
    jti: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('JWT ID.'),
    ),
    sub: v.pipe(v.pipe(v.string(), v.url()), v.description('Subject')),
    toe: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description('Time of Event.'),
    ),
    txn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('Transaction Identifier.'),
    ),
  }),
  v.description('The resource-update event.'),
)

export type OBEventNotification1 = v.InferOutput<typeof OBEventNotification1Schema>

export const XFapiFinancialIdParamParamsSchema = v.string()
export const XFapiInteractionIdParamParamsSchema = v.string()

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

export const postEventNotificationsHandler = defineHandler({
  header: v.object({
    'x-fapi-financial-id': v.string(),
    'x-fapi-interaction-id': v.optional(v.string()),
  }),
})
