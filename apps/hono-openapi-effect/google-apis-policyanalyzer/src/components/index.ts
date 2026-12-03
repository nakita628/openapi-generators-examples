import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema = Schema.Struct({
  endTime: Schema.optionalKey(Schema.String.annotate({ description: 'The observation end time.' })),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The observation start time.' }),
  ),
})
  .annotate({ description: 'Represents data observation period.' })
  .annotate({ identifier: 'GoogleCloudPolicyanalyzerV1beta1ObservationPeriod' })

export type GoogleCloudPolicyanalyzerV1beta1ObservationPeriod = Schema.Schema.Type<
  typeof GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema
>

export const GoogleCloudPolicyanalyzerV1beta1ActivitySchema = Schema.Struct({
  activity: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'A struct of custom fields to explain the activity.' }),
  ),
  activityType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the activity.' }),
  ),
  fullResourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full resource name that identifies the resource. For examples of full resource names for Google Cloud services, see https://cloud.google.com/iam/help/troubleshooter/full-resource-names.',
    }),
  ),
  observationPeriod: Schema.optionalKey(
    GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema.annotate({
      description: 'The data observation period to build the activity.',
    }),
  ),
}).annotate({ identifier: 'GoogleCloudPolicyanalyzerV1beta1Activity' })

export type GoogleCloudPolicyanalyzerV1beta1Activity = Schema.Schema.Type<
  typeof GoogleCloudPolicyanalyzerV1beta1ActivitySchema
>

export const GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema = Schema.Struct({
  activities: Schema.optionalKey(
    Schema.Array(GoogleCloudPolicyanalyzerV1beta1ActivitySchema).annotate({
      description: 'The set of activities that match the filter included in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than those appearing in this response, then `nextPageToken` is included. To get the next set of results, call this method again using the value of `nextPageToken` as `pageToken`.',
    }),
  ),
})
  .annotate({ description: 'Response to the `QueryActivity` method.' })
  .annotate({ identifier: 'GoogleCloudPolicyanalyzerV1beta1QueryActivityResponse' })

export type GoogleCloudPolicyanalyzerV1beta1QueryActivityResponse = Schema.Schema.Type<
  typeof GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema
>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
