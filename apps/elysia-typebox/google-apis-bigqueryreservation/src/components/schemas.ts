import { t } from 'elysia'

export const AssignmentSchema = t.Object(
  {
    assignee: t.Optional(
      t.String({
        description:
          'The resource which will use the reservation. E.g. `projects/myproject`, `folders/123`, or `organizations/456`.',
      }),
    ),
    jobType: t.Optional(
      t.UnionEnum(['JOB_TYPE_UNSPECIFIED', 'PIPELINE', 'QUERY', 'ML_EXTERNAL'], {
        description: 'Which type of jobs will use the reservation.',
        default: undefined,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Name of the resource. E.g.: `projects/myproject/locations/US/reservations/team1-prod/assignments/123`. The assignment_id must only contain lower case alphanumeric characters or dashes and the max length is 64 characters.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PENDING', 'ACTIVE'], {
        description: 'Output only. State of the assignment.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'An assignment allows a project to submit jobs of a certain type using slots from the specified reservation.',
  },
)

export const TableReferenceSchema = t.Object(
  {
    datasetId: t.Optional(t.String({ description: 'The ID of the dataset in the above project.' })),
    projectId: t.Optional(t.String({ description: 'The assigned project ID of the project.' })),
    tableId: t.Optional(t.String({ description: 'The ID of the table in the above dataset.' })),
  },
  {
    description:
      'Fully qualified reference to BigQuery table. Internally stored as google.cloud.bi.v1.BqTableReference.',
  },
)

export const BiReservationSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The resource name of the singleton BI reservation. Reservation names have the form `projects/{project_id}/locations/{location_id}/biReservation`.',
      }),
    ),
    preferredTables: t.Optional(
      t.Array(TableReferenceSchema, { description: 'Preferred tables to use BI capacity for.' }),
    ),
    size: t.Optional(t.String({ description: 'Size of a reservation, in bytes.' })),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The last update timestamp of a reservation.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents a BI Reservation.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const CapacityCommitmentSchema = t.Object(
  {
    commitmentEndTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The end of the current commitment period. It is applicable only for ACTIVE capacity commitments.',
        readOnly: true,
      }),
    ),
    commitmentStartTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The start of the current commitment period. It is applicable only for ACTIVE capacity commitments.',
        readOnly: true,
      }),
    ),
    failureStatus: t.ReadonlyOptional(StatusSchema),
    multiRegionAuxiliary: t.Optional(
      t.Boolean({
        description:
          "Applicable only for commitments located within one of the BigQuery multi-regions (US or EU). If set to true, this commitment is placed in the organization's secondary region which is designated for disaster recovery purposes. If false, this commitment is placed in the organization's default region.",
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the capacity commitment, e.g., `projects/myproject/locations/US/capacityCommitments/123` The commitment_id must only contain lower case alphanumeric characters or dashes. It must start with a letter and must not end with a dash. Its maximum length is 64 characters.',
        readOnly: true,
      }),
    ),
    plan: t.Optional(
      t.UnionEnum(['COMMITMENT_PLAN_UNSPECIFIED', 'FLEX', 'TRIAL', 'MONTHLY', 'ANNUAL'], {
        description: 'Capacity commitment commitment plan.',
        default: undefined,
      }),
    ),
    renewalPlan: t.Optional(
      t.UnionEnum(['COMMITMENT_PLAN_UNSPECIFIED', 'FLEX', 'TRIAL', 'MONTHLY', 'ANNUAL'], {
        description:
          'The plan this capacity commitment is converted to after commitment_end_time passes. Once the plan is changed, committed period is extended according to commitment plan. Only applicable for ANNUAL commitments.',
        default: undefined,
      }),
    ),
    slotCount: t.Optional(t.String({ description: 'Number of slots in this commitment.' })),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PENDING', 'ACTIVE', 'FAILED'], {
        description: 'Output only. State of the commitment.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Capacity commitment is a way to purchase compute capacity for BigQuery jobs (in the form of slots) with some committed period of usage. Annual commitments renew by default. Commitments can be removed after their commitment end time passes. In order to remove annual commitment, its plan needs to be changed to monthly or flex first. A capacity commitment resource exists as a child resource of the admin project.',
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const ListAssignmentsResponseSchema = t.Object(
  {
    assignments: t.Optional(
      t.Array(AssignmentSchema, { description: 'List of assignments visible to the user.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'The response for ReservationService.ListAssignments.' },
)

export const ListCapacityCommitmentsResponseSchema = t.Object(
  {
    capacityCommitments: t.Optional(
      t.Array(CapacityCommitmentSchema, {
        description: 'List of capacity commitments visible to the user.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'The response for ReservationService.ListCapacityCommitments.' },
)

export const ReservationSchema = t.Object(
  {
    concurrency: t.Optional(
      t.String({
        description:
          'Job concurrency target which sets a soft upper bound on the number of jobs that can run concurrently in this reservation. This is a soft target due to asynchronous nature of the system and various optimizations for small queries. Default value is 0 which means that concurrency target will be automatically computed by the system. NOTE: this field is exposed as `target_job_concurrency` in the Information Schema, DDL and BQ CLI.',
      }),
    ),
    creationTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Creation time of the reservation.', readOnly: true }),
    ),
    ignoreIdleSlots: t.Optional(
      t.Boolean({
        description:
          'If false, any query or pipeline job using this reservation will use idle slots from other reservations within the same admin project. If true, a query or pipeline job using this reservation will execute with the slot capacity specified in the slot_capacity field at most.',
      }),
    ),
    multiRegionAuxiliary: t.Optional(
      t.Boolean({
        description:
          "Applicable only for reservations located within one of the BigQuery multi-regions (US or EU). If set to true, this reservation is placed in the organization's secondary region which is designated for disaster recovery purposes. If false, this reservation is placed in the organization's default region.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the reservation, e.g., `projects/*/locations/*/reservations/team1-prod`. The reservation_id must only contain lower case alphanumeric characters or dashes. It must start with a letter and must not end with a dash. Its maximum length is 64 characters.',
      }),
    ),
    slotCapacity: t.Optional(
      t.String({
        description:
          "Minimum slots available to this reservation. A slot is a unit of computational power in BigQuery, and serves as the unit of parallelism. Queries using this reservation might use more slots during runtime if ignore_idle_slots is set to false. If the new reservation's slot capacity exceeds the project's slot capacity or if total slot capacity of the new reservation and its siblings exceeds the project's slot capacity, the request will fail with `google.rpc.Code.RESOURCE_EXHAUSTED`. NOTE: for reservations in US or EU multi-regions, slot capacity constraints are checked separately for default and auxiliary regions. See multi_region_auxiliary flag for more details.",
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Last update time of the reservation.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A reservation is a mechanism used to guarantee slots to users.' },
)

export const ListReservationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    reservations: t.Optional(
      t.Array(ReservationSchema, { description: 'List of reservations visible to the user.' }),
    ),
  },
  { description: 'The response for ReservationService.ListReservations.' },
)

export const MergeCapacityCommitmentsRequestSchema = t.Object(
  {
    capacityCommitmentIds: t.Optional(
      t.Array(t.String(), {
        description:
          "Ids of capacity commitments to merge. These capacity commitments must exist under admin project and location specified in the parent. ID is the last portion of capacity commitment name e.g., 'abc' for projects/myproject/locations/US/capacityCommitments/abc",
      }),
    ),
  },
  { description: 'The request for ReservationService.MergeCapacityCommitments.' },
)

export const MoveAssignmentRequestSchema = t.Object(
  {
    destinationId: t.Optional(
      t.String({
        description:
          'The new reservation ID, e.g.: `projects/myotherproject/locations/US/reservations/team2-prod`',
      }),
    ),
  },
  {
    description:
      'The request for ReservationService.MoveAssignment. **Note**: "bigquery.reservationAssignments.create" permission is required on the destination_id. **Note**: "bigquery.reservationAssignments.create" and "bigquery.reservationAssignments.delete" permission are required on the related assignee.',
  },
)

export const SearchAssignmentsResponseSchema = t.Object(
  {
    assignments: t.Optional(
      t.Array(AssignmentSchema, { description: 'List of assignments visible to the user.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'The response for ReservationService.SearchAssignments.' },
)

export const SplitCapacityCommitmentRequestSchema = t.Object(
  {
    slotCount: t.Optional(
      t.String({ description: 'Number of slots in the capacity commitment after the split.' }),
    ),
  },
  { description: 'The request for ReservationService.SplitCapacityCommitment.' },
)

export const SplitCapacityCommitmentResponseSchema = t.Object(
  { first: t.Optional(CapacityCommitmentSchema), second: t.Optional(CapacityCommitmentSchema) },
  { description: 'The response for ReservationService.SplitCapacityCommitment.' },
)
