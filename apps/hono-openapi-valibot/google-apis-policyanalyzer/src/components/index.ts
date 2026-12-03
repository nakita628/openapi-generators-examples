import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endTime: v.pipe(v.string(), v.description('The observation end time.')),
        startTime: v.pipe(v.string(), v.description('The observation start time.')),
      }),
    ),
    v.description('Represents data observation period.'),
  ),
  v.metadata({ ref: 'GoogleCloudPolicyanalyzerV1beta1ObservationPeriod' }),
)

export type GoogleCloudPolicyanalyzerV1beta1ObservationPeriod = v.InferOutput<
  typeof GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema
>

export const GoogleCloudPolicyanalyzerV1beta1ActivitySchema = v.pipe(
  v.partial(
    v.object({
      activity: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('A struct of custom fields to explain the activity.'),
      ),
      activityType: v.pipe(v.string(), v.description('The type of the activity.')),
      fullResourceName: v.pipe(
        v.string(),
        v.description(
          'The full resource name that identifies the resource. For examples of full resource names for Google Cloud services, see https://cloud.google.com/iam/help/troubleshooter/full-resource-names.',
        ),
      ),
      observationPeriod: v.pipe(
        GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema,
        v.description('The data observation period to build the activity.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GoogleCloudPolicyanalyzerV1beta1Activity' }),
)

export type GoogleCloudPolicyanalyzerV1beta1Activity = v.InferOutput<
  typeof GoogleCloudPolicyanalyzerV1beta1ActivitySchema
>

export const GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        activities: v.pipe(
          v.array(GoogleCloudPolicyanalyzerV1beta1ActivitySchema),
          v.description('The set of activities that match the filter included in the request.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'If there might be more results than those appearing in this response, then `nextPageToken` is included. To get the next set of results, call this method again using the value of `nextPageToken` as `pageToken`.',
          ),
        ),
      }),
    ),
    v.description('Response to the `QueryActivity` method.'),
  ),
  v.metadata({ ref: 'GoogleCloudPolicyanalyzerV1beta1QueryActivityResponse' }),
)

export type GoogleCloudPolicyanalyzerV1beta1QueryActivityResponse = v.InferOutput<
  typeof GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema
>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
