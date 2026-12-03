import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const OBEventLink1Schema = z
  .strictObject({
    link: z.string().meta({ description: 'Resource link.' }),
    version: z.string().min(1).max(10).meta({ description: 'Resource version.' }),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({ description: 'Resource links to other available versions of the resource.' })
  .meta({ ref: 'OBEventLink1' })

export type OBEventLink1 = z.infer<typeof OBEventLink1Schema>

export const OBEventSubject1Schema = z
  .strictObject({
    'http://openbanking.org.uk/rid': z
      .string()
      .min(1)
      .max(128)
      .meta({ description: 'Resource Id for the updated resource.' }),
    'http://openbanking.org.uk/rlk': z
      .array(OBEventLink1Schema)
      .min(1)
      .meta({ description: 'Resource links to other available versions of the resource.' }),
    'http://openbanking.org.uk/rty': z
      .string()
      .min(1)
      .max(128)
      .meta({ description: 'Resource Type for the updated resource.' }),
    subject_type: z
      .string()
      .min(1)
      .max(128)
      .meta({ description: 'Subject type for the updated resource. ' }),
  })
  .meta({ description: 'The resource-update event.' })
  .meta({ ref: 'OBEventSubject1' })

export type OBEventSubject1 = z.infer<typeof OBEventSubject1Schema>

export const OBEventResourceUpdate1Schema = z
  .strictObject({ subject: OBEventSubject1Schema })
  .meta({ description: 'Resource-Update Event.' })
  .meta({ ref: 'OBEventResourceUpdate1' })

export type OBEventResourceUpdate1 = z.infer<typeof OBEventResourceUpdate1Schema>

export const OBEvent1Schema = z
  .strictObject({ 'urn:uk:org:openbanking:events:resource-update': OBEventResourceUpdate1Schema })
  .meta({ description: 'Events.' })
  .meta({ ref: 'OBEvent1' })

export type OBEvent1 = z.infer<typeof OBEvent1Schema>

export const OBEventNotification1Schema = z
  .strictObject({
    aud: z.string().min(1).max(128).meta({ description: 'Audience.' }),
    events: OBEvent1Schema,
    iat: z.int32().min(0).meta({ description: 'Issued At. ' }),
    iss: z.string().meta({ description: 'Issuer.' }),
    jti: z.string().min(1).max(128).meta({ description: 'JWT ID.' }),
    sub: z.url().meta({ description: 'Subject' }),
    toe: z.int32().min(0).meta({ description: 'Time of Event.' }),
    txn: z.string().min(1).max(128).meta({ description: 'Transaction Identifier.' }),
  })
  .meta({ description: 'The resource-update event.' })
  .meta({ ref: 'OBEventNotification1' })

export type OBEventNotification1 = z.infer<typeof OBEventNotification1Schema>

export const XFapiFinancialIdParamParamsSchema = resolver(z.string())
export const XFapiInteractionIdParamParamsSchema = resolver(z.string())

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
