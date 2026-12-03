import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema = z
  .object({
    endTime: z.string().meta({ description: 'The observation end time.' }).exactOptional(),
    startTime: z.string().meta({ description: 'The observation start time.' }).exactOptional(),
  })
  .meta({ description: 'Represents data observation period.' })

export type GoogleCloudPolicyanalyzerV1beta1ObservationPeriod = z.infer<
  typeof GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema
>

export const GoogleCloudPolicyanalyzerV1beta1ActivitySchema = z.object({
  activity: z
    .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
    .meta({ description: 'A struct of custom fields to explain the activity.' })
    .exactOptional(),
  activityType: z.string().meta({ description: 'The type of the activity.' }).exactOptional(),
  fullResourceName: z
    .string()
    .meta({
      description:
        'The full resource name that identifies the resource. For examples of full resource names for Google Cloud services, see https://cloud.google.com/iam/help/troubleshooter/full-resource-names.',
    })
    .exactOptional(),
  observationPeriod: GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema.meta({
    description: 'The data observation period to build the activity.',
  }).exactOptional(),
})

export type GoogleCloudPolicyanalyzerV1beta1Activity = z.infer<
  typeof GoogleCloudPolicyanalyzerV1beta1ActivitySchema
>

export const GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema = z
  .object({
    activities: z
      .array(GoogleCloudPolicyanalyzerV1beta1ActivitySchema)
      .meta({ description: 'The set of activities that match the filter included in the request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If there might be more results than those appearing in this response, then `nextPageToken` is included. To get the next set of results, call this method again using the value of `nextPageToken` as `pageToken`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response to the `QueryActivity` method.' })

export type GoogleCloudPolicyanalyzerV1beta1QueryActivityResponse = z.infer<
  typeof GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema
>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1beta1ParentActivitiesQueryHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema,
})
