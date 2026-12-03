import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AssignmentSchema = type({
  'assignee?': type('string').describe(
    'The resource which will use the reservation. E.g. `projects/myproject`, `folders/123`, or `organizations/456`.',
  ),
  'jobType?': type("'JOB_TYPE_UNSPECIFIED' | 'PIPELINE' | 'QUERY' | 'ML_EXTERNAL'").describe(
    'Which type of jobs will use the reservation.',
  ),
  'name?': type('string').describe(
    'Output only. Name of the resource. E.g.: `projects/myproject/locations/US/reservations/team1-prod/assignments/123`. The assignment_id must only contain lower case alphanumeric characters or dashes and the max length is 64 characters.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'PENDING' | 'ACTIVE'").describe(
    'Output only. State of the assignment.',
  ),
}).describe(
  'An assignment allows a project to submit jobs of a certain type using slots from the specified reservation.',
)

export type Assignment = typeof AssignmentSchema.infer

export const TableReferenceSchema = type({
  'datasetId?': type('string').describe('The ID of the dataset in the above project.'),
  'projectId?': type('string').describe('The assigned project ID of the project.'),
  'tableId?': type('string').describe('The ID of the table in the above dataset.'),
}).describe(
  'Fully qualified reference to BigQuery table. Internally stored as google.cloud.bi.v1.BqTableReference.',
)

export type TableReference = typeof TableReferenceSchema.infer

export const BiReservationSchema = type({
  'name?': type('string').describe(
    'The resource name of the singleton BI reservation. Reservation names have the form `projects/{project_id}/locations/{location_id}/biReservation`.',
  ),
  'preferredTables?': type(TableReferenceSchema)
    .array()
    .describe('Preferred tables to use BI capacity for.'),
  'size?': type('string').describe('Size of a reservation, in bytes.'),
  'updateTime?': type('string').describe(
    'Output only. The last update timestamp of a reservation.',
  ),
}).describe('Represents a BI Reservation.')

export type BiReservation = typeof BiReservationSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const CapacityCommitmentSchema = type({
  'commitmentEndTime?': type('string').describe(
    'Output only. The end of the current commitment period. It is applicable only for ACTIVE capacity commitments.',
  ),
  'commitmentStartTime?': type('string').describe(
    'Output only. The start of the current commitment period. It is applicable only for ACTIVE capacity commitments.',
  ),
  'failureStatus?': StatusSchema.describe(
    'Output only. For FAILED commitment plan, provides the reason of failure.',
  ),
  'multiRegionAuxiliary?': type('boolean').describe(
    "Applicable only for commitments located within one of the BigQuery multi-regions (US or EU). If set to true, this commitment is placed in the organization's secondary region which is designated for disaster recovery purposes. If false, this commitment is placed in the organization's default region.",
  ),
  'name?': type('string').describe(
    'Output only. The resource name of the capacity commitment, e.g., `projects/myproject/locations/US/capacityCommitments/123` The commitment_id must only contain lower case alphanumeric characters or dashes. It must start with a letter and must not end with a dash. Its maximum length is 64 characters.',
  ),
  'plan?': type("'COMMITMENT_PLAN_UNSPECIFIED' | 'FLEX' | 'TRIAL' | 'MONTHLY' | 'ANNUAL'").describe(
    'Capacity commitment commitment plan.',
  ),
  'renewalPlan?': type(
    "'COMMITMENT_PLAN_UNSPECIFIED' | 'FLEX' | 'TRIAL' | 'MONTHLY' | 'ANNUAL'",
  ).describe(
    'The plan this capacity commitment is converted to after commitment_end_time passes. Once the plan is changed, committed period is extended according to commitment plan. Only applicable for ANNUAL commitments.',
  ),
  'slotCount?': type('string').describe('Number of slots in this commitment.'),
  'state?': type("'STATE_UNSPECIFIED' | 'PENDING' | 'ACTIVE' | 'FAILED'").describe(
    'Output only. State of the commitment.',
  ),
}).describe(
  'Capacity commitment is a way to purchase compute capacity for BigQuery jobs (in the form of slots) with some committed period of usage. Annual commitments renew by default. Commitments can be removed after their commitment end time passes. In order to remove annual commitment, its plan needs to be changed to monthly or flex first. A capacity commitment resource exists as a child resource of the admin project.',
)

export type CapacityCommitment = typeof CapacityCommitmentSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const ListAssignmentsResponseSchema = type({
  'assignments?': type(AssignmentSchema)
    .array()
    .describe('List of assignments visible to the user.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('The response for ReservationService.ListAssignments.')

export type ListAssignmentsResponse = typeof ListAssignmentsResponseSchema.infer

export const ListCapacityCommitmentsResponseSchema = type({
  'capacityCommitments?': type(CapacityCommitmentSchema)
    .array()
    .describe('List of capacity commitments visible to the user.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('The response for ReservationService.ListCapacityCommitments.')

export type ListCapacityCommitmentsResponse = typeof ListCapacityCommitmentsResponseSchema.infer

export const ReservationSchema = type({
  'concurrency?': type('string').describe(
    'Job concurrency target which sets a soft upper bound on the number of jobs that can run concurrently in this reservation. This is a soft target due to asynchronous nature of the system and various optimizations for small queries. Default value is 0 which means that concurrency target will be automatically computed by the system. NOTE: this field is exposed as `target_job_concurrency` in the Information Schema, DDL and BQ CLI.',
  ),
  'creationTime?': type('string').describe('Output only. Creation time of the reservation.'),
  'ignoreIdleSlots?': type('boolean').describe(
    'If false, any query or pipeline job using this reservation will use idle slots from other reservations within the same admin project. If true, a query or pipeline job using this reservation will execute with the slot capacity specified in the slot_capacity field at most.',
  ),
  'multiRegionAuxiliary?': type('boolean').describe(
    "Applicable only for reservations located within one of the BigQuery multi-regions (US or EU). If set to true, this reservation is placed in the organization's secondary region which is designated for disaster recovery purposes. If false, this reservation is placed in the organization's default region.",
  ),
  'name?': type('string').describe(
    'The resource name of the reservation, e.g., `projects/*/locations/*/reservations/team1-prod`. The reservation_id must only contain lower case alphanumeric characters or dashes. It must start with a letter and must not end with a dash. Its maximum length is 64 characters.',
  ),
  'slotCapacity?': type('string').describe(
    "Minimum slots available to this reservation. A slot is a unit of computational power in BigQuery, and serves as the unit of parallelism. Queries using this reservation might use more slots during runtime if ignore_idle_slots is set to false. If the new reservation's slot capacity exceeds the project's slot capacity or if total slot capacity of the new reservation and its siblings exceeds the project's slot capacity, the request will fail with `google.rpc.Code.RESOURCE_EXHAUSTED`. NOTE: for reservations in US or EU multi-regions, slot capacity constraints are checked separately for default and auxiliary regions. See multi_region_auxiliary flag for more details.",
  ),
  'updateTime?': type('string').describe('Output only. Last update time of the reservation.'),
}).describe('A reservation is a mechanism used to guarantee slots to users.')

export type Reservation = typeof ReservationSchema.infer

export const ListReservationsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'reservations?': type(ReservationSchema)
    .array()
    .describe('List of reservations visible to the user.'),
}).describe('The response for ReservationService.ListReservations.')

export type ListReservationsResponse = typeof ListReservationsResponseSchema.infer

export const MergeCapacityCommitmentsRequestSchema = type({
  'capacityCommitmentIds?': type('string[]').describe(
    "Ids of capacity commitments to merge. These capacity commitments must exist under admin project and location specified in the parent. ID is the last portion of capacity commitment name e.g., 'abc' for projects/myproject/locations/US/capacityCommitments/abc",
  ),
}).describe('The request for ReservationService.MergeCapacityCommitments.')

export type MergeCapacityCommitmentsRequest = typeof MergeCapacityCommitmentsRequestSchema.infer

export const MoveAssignmentRequestSchema = type({
  'destinationId?': type('string').describe(
    'The new reservation ID, e.g.: `projects/myotherproject/locations/US/reservations/team2-prod`',
  ),
}).describe(
  'The request for ReservationService.MoveAssignment. **Note**: "bigquery.reservationAssignments.create" permission is required on the destination_id. **Note**: "bigquery.reservationAssignments.create" and "bigquery.reservationAssignments.delete" permission are required on the related assignee.',
)

export type MoveAssignmentRequest = typeof MoveAssignmentRequestSchema.infer

export const SearchAssignmentsResponseSchema = type({
  'assignments?': type(AssignmentSchema)
    .array()
    .describe('List of assignments visible to the user.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('The response for ReservationService.SearchAssignments.')

export type SearchAssignmentsResponse = typeof SearchAssignmentsResponseSchema.infer

export const SplitCapacityCommitmentRequestSchema = type({
  'slotCount?': type('string').describe(
    'Number of slots in the capacity commitment after the split.',
  ),
}).describe('The request for ReservationService.SplitCapacityCommitment.')

export type SplitCapacityCommitmentRequest = typeof SplitCapacityCommitmentRequestSchema.infer

export const SplitCapacityCommitmentResponseSchema = type({
  'first?': CapacityCommitmentSchema.describe('First capacity commitment, result of a split.'),
  'second?': CapacityCommitmentSchema.describe('Second capacity commitment, result of a split.'),
}).describe('The response for ReservationService.SplitCapacityCommitment.')

export type SplitCapacityCommitmentResponse = typeof SplitCapacityCommitmentResponseSchema.infer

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
        'https://www.googleapis.com/auth/bigquery':
          'View and manage your data in Google BigQuery and see the email address for your Google Account',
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
        'https://www.googleapis.com/auth/bigquery':
          'View and manage your data in Google BigQuery and see the email address for your Google Account',
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
    })['~standard'],
  },
  response: { '~standard': ReservationSchema['~standard'] },
})

export const deleteV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1beta1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': AssignmentSchema['~standard'] },
  response: { '~standard': AssignmentSchema['~standard'] },
})

export const postV1beta1NameMoveHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
    })['~standard'],
  },
  json: { '~standard': MoveAssignmentRequestSchema['~standard'] },
  response: { '~standard': AssignmentSchema['~standard'] },
})

export const postV1beta1NameSplitHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
    })['~standard'],
  },
  json: { '~standard': SplitCapacityCommitmentRequestSchema['~standard'] },
  response: { '~standard': SplitCapacityCommitmentResponseSchema['~standard'] },
})

export const getV1beta1ParentAssignmentsHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAssignmentsResponseSchema['~standard'] },
})

export const postV1beta1ParentAssignmentsHandler = defineHandler({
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
      'assignmentId?': 'string',
    })['~standard'],
  },
  json: { '~standard': AssignmentSchema['~standard'] },
  response: { '~standard': AssignmentSchema['~standard'] },
})

export const getV1beta1ParentCapacityCommitmentsHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCapacityCommitmentsResponseSchema['~standard'] },
})

export const postV1beta1ParentCapacityCommitmentsHandler = defineHandler({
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
      'capacityCommitmentId?': 'string',
      'enforceSingleAdminProjectPerOrg?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': CapacityCommitmentSchema['~standard'] },
  response: { '~standard': CapacityCommitmentSchema['~standard'] },
})

export const postV1beta1ParentCapacityCommitmentsMergeHandler = defineHandler({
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
    })['~standard'],
  },
  json: { '~standard': MergeCapacityCommitmentsRequestSchema['~standard'] },
  response: { '~standard': CapacityCommitmentSchema['~standard'] },
})

export const getV1beta1ParentReservationsHandler = defineHandler({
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
  response: { '~standard': ListReservationsResponseSchema['~standard'] },
})

export const postV1beta1ParentReservationsHandler = defineHandler({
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
      'reservationId?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReservationSchema['~standard'] },
  response: { '~standard': ReservationSchema['~standard'] },
})

export const getV1beta1ParentSearchAssignmentsHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': SearchAssignmentsResponseSchema['~standard'] },
})
