import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema = type({
  'endTime?': type('string').describe('The observation end time.'),
  'startTime?': type('string').describe('The observation start time.'),
}).describe('Represents data observation period.')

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
})

export type GoogleCloudPolicyanalyzerV1beta1Activity =
  typeof GoogleCloudPolicyanalyzerV1beta1ActivitySchema.infer

export const GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema = type({
  'activities?': type(GoogleCloudPolicyanalyzerV1beta1ActivitySchema)
    .array()
    .describe('The set of activities that match the filter included in the request.'),
  'nextPageToken?': type('string').describe(
    'If there might be more results than those appearing in this response, then `nextPageToken` is included. To get the next set of results, call this method again using the value of `nextPageToken` as `pageToken`.',
  ),
}).describe('Response to the `QueryActivity` method.')

export type GoogleCloudPolicyanalyzerV1beta1QueryActivityResponse =
  typeof GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema['~standard'],
  },
})
