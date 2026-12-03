import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AssignmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        assignee: v.pipe(
          v.string(),
          v.description(
            'The resource which will use the reservation. E.g. `projects/myproject`, `folders/123`, or `organizations/456`.',
          ),
        ),
        jobType: v.pipe(
          v.picklist(['JOB_TYPE_UNSPECIFIED', 'PIPELINE', 'QUERY', 'ML_EXTERNAL']),
          v.description('Which type of jobs will use the reservation.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. Name of the resource. E.g.: `projects/myproject/locations/US/reservations/team1-prod/assignments/123`. The assignment_id must only contain lower case alphanumeric characters or dashes and the max length is 64 characters.',
          ),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'ACTIVE']),
          v.description('Output only. State of the assignment.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'An assignment allows a project to submit jobs of a certain type using slots from the specified reservation.',
    ),
  ),
  v.metadata({ ref: 'Assignment' }),
)

export type Assignment = v.InferOutput<typeof AssignmentSchema>

export const TableReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        datasetId: v.pipe(v.string(), v.description('The ID of the dataset in the above project.')),
        projectId: v.pipe(v.string(), v.description('The assigned project ID of the project.')),
        tableId: v.pipe(v.string(), v.description('The ID of the table in the above dataset.')),
      }),
    ),
    v.description(
      'Fully qualified reference to BigQuery table. Internally stored as google.cloud.bi.v1.BqTableReference.',
    ),
  ),
  v.metadata({ ref: 'TableReference' }),
)

export type TableReference = v.InferOutput<typeof TableReferenceSchema>

export const BiReservationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the singleton BI reservation. Reservation names have the form `projects/{project_id}/locations/{location_id}/biReservation`.',
          ),
        ),
        preferredTables: v.pipe(
          v.array(TableReferenceSchema),
          v.description('Preferred tables to use BI capacity for.'),
        ),
        size: v.pipe(v.string(), v.description('Size of a reservation, in bytes.')),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The last update timestamp of a reservation.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Represents a BI Reservation.'),
  ),
  v.metadata({ ref: 'BiReservation' }),
)

export type BiReservation = v.InferOutput<typeof BiReservationSchema>

export const StatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The status code, which should be an enum value of google.rpc.Code.'),
        ),
        details: v.pipe(
          v.array(
            v.record(
              v.string(),
              v.pipe(
                v.any(),
                v.description('Properties of the object. Contains field @type with type URL.'),
              ),
            ),
          ),
          v.description(
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
          ),
        ),
      }),
    ),
    v.description(
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
    ),
  ),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const CapacityCommitmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commitmentEndTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The end of the current commitment period. It is applicable only for ACTIVE capacity commitments.',
          ),
          v.metadata({ readOnly: true }),
        ),
        commitmentStartTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The start of the current commitment period. It is applicable only for ACTIVE capacity commitments.',
          ),
          v.metadata({ readOnly: true }),
        ),
        failureStatus: v.pipe(
          StatusSchema,
          v.description('Output only. For FAILED commitment plan, provides the reason of failure.'),
          v.metadata({ readOnly: true }),
        ),
        multiRegionAuxiliary: v.pipe(
          v.boolean(),
          v.description(
            "Applicable only for commitments located within one of the BigQuery multi-regions (US or EU). If set to true, this commitment is placed in the organization's secondary region which is designated for disaster recovery purposes. If false, this commitment is placed in the organization's default region.",
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the capacity commitment, e.g., `projects/myproject/locations/US/capacityCommitments/123` The commitment_id must only contain lower case alphanumeric characters or dashes. It must start with a letter and must not end with a dash. Its maximum length is 64 characters.',
          ),
          v.metadata({ readOnly: true }),
        ),
        plan: v.pipe(
          v.picklist(['COMMITMENT_PLAN_UNSPECIFIED', 'FLEX', 'TRIAL', 'MONTHLY', 'ANNUAL']),
          v.description('Capacity commitment commitment plan.'),
        ),
        renewalPlan: v.pipe(
          v.picklist(['COMMITMENT_PLAN_UNSPECIFIED', 'FLEX', 'TRIAL', 'MONTHLY', 'ANNUAL']),
          v.description(
            'The plan this capacity commitment is converted to after commitment_end_time passes. Once the plan is changed, committed period is extended according to commitment plan. Only applicable for ANNUAL commitments.',
          ),
        ),
        slotCount: v.pipe(v.string(), v.description('Number of slots in this commitment.')),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'ACTIVE', 'FAILED']),
          v.description('Output only. State of the commitment.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'Capacity commitment is a way to purchase compute capacity for BigQuery jobs (in the form of slots) with some committed period of usage. Annual commitments renew by default. Commitments can be removed after their commitment end time passes. In order to remove annual commitment, its plan needs to be changed to monthly or flex first. A capacity commitment resource exists as a child resource of the admin project.',
    ),
  ),
  v.metadata({ ref: 'CapacityCommitment' }),
)

export type CapacityCommitment = v.InferOutput<typeof CapacityCommitmentSchema>

export const EmptySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
    ),
  ),
  v.metadata({ ref: 'Empty' }),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const ListAssignmentsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        assignments: v.pipe(
          v.array(AssignmentSchema),
          v.description('List of assignments visible to the user.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
      }),
    ),
    v.description('The response for ReservationService.ListAssignments.'),
  ),
  v.metadata({ ref: 'ListAssignmentsResponse' }),
)

export type ListAssignmentsResponse = v.InferOutput<typeof ListAssignmentsResponseSchema>

export const ListCapacityCommitmentsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        capacityCommitments: v.pipe(
          v.array(CapacityCommitmentSchema),
          v.description('List of capacity commitments visible to the user.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
      }),
    ),
    v.description('The response for ReservationService.ListCapacityCommitments.'),
  ),
  v.metadata({ ref: 'ListCapacityCommitmentsResponse' }),
)

export type ListCapacityCommitmentsResponse = v.InferOutput<
  typeof ListCapacityCommitmentsResponseSchema
>

export const ReservationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        concurrency: v.pipe(
          v.string(),
          v.description(
            'Job concurrency target which sets a soft upper bound on the number of jobs that can run concurrently in this reservation. This is a soft target due to asynchronous nature of the system and various optimizations for small queries. Default value is 0 which means that concurrency target will be automatically computed by the system. NOTE: this field is exposed as `target_job_concurrency` in the Information Schema, DDL and BQ CLI.',
          ),
        ),
        creationTime: v.pipe(
          v.string(),
          v.description('Output only. Creation time of the reservation.'),
          v.metadata({ readOnly: true }),
        ),
        ignoreIdleSlots: v.pipe(
          v.boolean(),
          v.description(
            'If false, any query or pipeline job using this reservation will use idle slots from other reservations within the same admin project. If true, a query or pipeline job using this reservation will execute with the slot capacity specified in the slot_capacity field at most.',
          ),
        ),
        multiRegionAuxiliary: v.pipe(
          v.boolean(),
          v.description(
            "Applicable only for reservations located within one of the BigQuery multi-regions (US or EU). If set to true, this reservation is placed in the organization's secondary region which is designated for disaster recovery purposes. If false, this reservation is placed in the organization's default region.",
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the reservation, e.g., `projects/*/locations/*/reservations/team1-prod`. The reservation_id must only contain lower case alphanumeric characters or dashes. It must start with a letter and must not end with a dash. Its maximum length is 64 characters.',
          ),
        ),
        slotCapacity: v.pipe(
          v.string(),
          v.description(
            "Minimum slots available to this reservation. A slot is a unit of computational power in BigQuery, and serves as the unit of parallelism. Queries using this reservation might use more slots during runtime if ignore_idle_slots is set to false. If the new reservation's slot capacity exceeds the project's slot capacity or if total slot capacity of the new reservation and its siblings exceeds the project's slot capacity, the request will fail with `google.rpc.Code.RESOURCE_EXHAUSTED`. NOTE: for reservations in US or EU multi-regions, slot capacity constraints are checked separately for default and auxiliary regions. See multi_region_auxiliary flag for more details.",
          ),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. Last update time of the reservation.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A reservation is a mechanism used to guarantee slots to users.'),
  ),
  v.metadata({ ref: 'Reservation' }),
)

export type Reservation = v.InferOutput<typeof ReservationSchema>

export const ListReservationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
        reservations: v.pipe(
          v.array(ReservationSchema),
          v.description('List of reservations visible to the user.'),
        ),
      }),
    ),
    v.description('The response for ReservationService.ListReservations.'),
  ),
  v.metadata({ ref: 'ListReservationsResponse' }),
)

export type ListReservationsResponse = v.InferOutput<typeof ListReservationsResponseSchema>

export const MergeCapacityCommitmentsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        capacityCommitmentIds: v.pipe(
          v.array(v.string()),
          v.description(
            "Ids of capacity commitments to merge. These capacity commitments must exist under admin project and location specified in the parent. ID is the last portion of capacity commitment name e.g., 'abc' for projects/myproject/locations/US/capacityCommitments/abc",
          ),
        ),
      }),
    ),
    v.description('The request for ReservationService.MergeCapacityCommitments.'),
  ),
  v.metadata({ ref: 'MergeCapacityCommitmentsRequest' }),
)

export type MergeCapacityCommitmentsRequest = v.InferOutput<
  typeof MergeCapacityCommitmentsRequestSchema
>

export const MoveAssignmentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        destinationId: v.pipe(
          v.string(),
          v.description(
            'The new reservation ID, e.g.: `projects/myotherproject/locations/US/reservations/team2-prod`',
          ),
        ),
      }),
    ),
    v.description(
      'The request for ReservationService.MoveAssignment. **Note**: "bigquery.reservationAssignments.create" permission is required on the destination_id. **Note**: "bigquery.reservationAssignments.create" and "bigquery.reservationAssignments.delete" permission are required on the related assignee.',
    ),
  ),
  v.metadata({ ref: 'MoveAssignmentRequest' }),
)

export type MoveAssignmentRequest = v.InferOutput<typeof MoveAssignmentRequestSchema>

export const SearchAssignmentsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        assignments: v.pipe(
          v.array(AssignmentSchema),
          v.description('List of assignments visible to the user.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'Token to retrieve the next page of results, or empty if there are no more results in the list.',
          ),
        ),
      }),
    ),
    v.description('The response for ReservationService.SearchAssignments.'),
  ),
  v.metadata({ ref: 'SearchAssignmentsResponse' }),
)

export type SearchAssignmentsResponse = v.InferOutput<typeof SearchAssignmentsResponseSchema>

export const SplitCapacityCommitmentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        slotCount: v.pipe(
          v.string(),
          v.description('Number of slots in the capacity commitment after the split.'),
        ),
      }),
    ),
    v.description('The request for ReservationService.SplitCapacityCommitment.'),
  ),
  v.metadata({ ref: 'SplitCapacityCommitmentRequest' }),
)

export type SplitCapacityCommitmentRequest = v.InferOutput<
  typeof SplitCapacityCommitmentRequestSchema
>

export const SplitCapacityCommitmentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        first: v.pipe(
          CapacityCommitmentSchema,
          v.description('First capacity commitment, result of a split.'),
        ),
        second: v.pipe(
          CapacityCommitmentSchema,
          v.description('Second capacity commitment, result of a split.'),
        ),
      }),
    ),
    v.description('The response for ReservationService.SplitCapacityCommitment.'),
  ),
  v.metadata({ ref: 'SplitCapacityCommitmentResponse' }),
)

export type SplitCapacityCommitmentResponse = v.InferOutput<
  typeof SplitCapacityCommitmentResponseSchema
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
