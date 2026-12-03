import { t } from 'elysia'

export const GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema = t.Object(
  {
    endTime: t.Optional(t.String({ description: 'The observation end time.' })),
    startTime: t.Optional(t.String({ description: 'The observation start time.' })),
  },
  { description: 'Represents data observation period.' },
)

export const GoogleCloudPolicyanalyzerV1beta1ActivitySchema = t.Object({
  activity: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description: 'A struct of custom fields to explain the activity.',
    }),
  ),
  activityType: t.Optional(t.String({ description: 'The type of the activity.' })),
  fullResourceName: t.Optional(
    t.String({
      description:
        'The full resource name that identifies the resource. For examples of full resource names for Google Cloud services, see https://cloud.google.com/iam/help/troubleshooter/full-resource-names.',
    }),
  ),
  observationPeriod: t.Optional(GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema),
})

export const GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema = t.Object(
  {
    activities: t.Optional(
      t.Array(GoogleCloudPolicyanalyzerV1beta1ActivitySchema, {
        description: 'The set of activities that match the filter included in the request.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `nextPageToken` is included. To get the next set of results, call this method again using the value of `nextPageToken` as `pageToken`.',
      }),
    ),
  },
  { description: 'Response to the `QueryActivity` method.' },
)
