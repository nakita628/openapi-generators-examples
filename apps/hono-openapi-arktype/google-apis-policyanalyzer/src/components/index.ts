import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema = type({
  'endTime?': type('string').describe('The observation end time.'),
  'startTime?': type('string').describe('The observation start time.'),
})
  .describe('Represents data observation period.')
  .configure({ ref: 'GoogleCloudPolicyanalyzerV1beta1ObservationPeriod' })

export type GoogleCloudPolicyanalyzerV1beta1ObservationPeriod =
  typeof GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema.infer

export const GoogleCloudPolicyanalyzerV1beta1ActivitySchema = type({
  'activity?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'A struct of custom fields to explain the activity.',
  ),
  'activityType?': type('string').describe('The type of the activity.'),
  'fullResourceName?': type('string').describe(
    'The full resource name that identifies the resource. For examples of full resource names for Google Cloud services, see https://cloud.google.com/iam/help/troubleshooter/full-resource-names.',
  ),
  'observationPeriod?': GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema.describe(
    'The data observation period to build the activity.',
  ),
}).configure({ ref: 'GoogleCloudPolicyanalyzerV1beta1Activity' })

export type GoogleCloudPolicyanalyzerV1beta1Activity =
  typeof GoogleCloudPolicyanalyzerV1beta1ActivitySchema.infer

export const GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema = type({
  'activities?': type(GoogleCloudPolicyanalyzerV1beta1ActivitySchema)
    .array()
    .describe('The set of activities that match the filter included in the request.'),
  'nextPageToken?': type('string').describe(
    'If there might be more results than those appearing in this response, then `nextPageToken` is included. To get the next set of results, call this method again using the value of `nextPageToken` as `pageToken`.',
  ),
})
  .describe('Response to the `QueryActivity` method.')
  .configure({ ref: 'GoogleCloudPolicyanalyzerV1beta1QueryActivityResponse' })

export type GoogleCloudPolicyanalyzerV1beta1QueryActivityResponse =
  typeof GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))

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
