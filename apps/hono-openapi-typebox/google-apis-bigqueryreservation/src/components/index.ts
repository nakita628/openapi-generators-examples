import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AssignmentSchema = Type.Object(
  {
    assignee: Type.Optional(
      Type.String({
        description:
          'The resource which will use the reservation. E.g. `projects/myproject`, `folders/123`, or `organizations/456`.',
      }),
    ),
    jobType: Type.Optional(
      Type.Union(
        [
          Type.Literal('JOB_TYPE_UNSPECIFIED'),
          Type.Literal('PIPELINE'),
          Type.Literal('QUERY'),
          Type.Literal('ML_EXTERNAL'),
        ],
        { description: 'Which type of jobs will use the reservation.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the resource. E.g.: `projects/myproject/locations/US/reservations/team1-prod/assignments/123`. The assignment_id must only contain lower case alphanumeric characters or dashes and the max length is 64 characters.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('PENDING'), Type.Literal('ACTIVE')],
        { description: 'Output only. State of the assignment.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'Assignment',
    description:
      'An assignment allows a project to submit jobs of a certain type using slots from the specified reservation.',
  },
)

export type Assignment = Static<typeof AssignmentSchema>

export const TableReferenceSchema = Type.Object(
  {
    datasetId: Type.Optional(
      Type.String({ description: 'The ID of the dataset in the above project.' }),
    ),
    projectId: Type.Optional(
      Type.String({ description: 'The assigned project ID of the project.' }),
    ),
    tableId: Type.Optional(
      Type.String({ description: 'The ID of the table in the above dataset.' }),
    ),
  },
  {
    ref: 'TableReference',
    description:
      'Fully qualified reference to BigQuery table. Internally stored as google.cloud.bi.v1.BqTableReference.',
  },
)

export type TableReference = Static<typeof TableReferenceSchema>

export const BiReservationSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the singleton BI reservation. Reservation names have the form `projects/{project_id}/locations/{location_id}/biReservation`.',
      }),
    ),
    preferredTables: Type.Optional(
      Type.Array(TableReferenceSchema, { description: 'Preferred tables to use BI capacity for.' }),
    ),
    size: Type.Optional(Type.String({ description: 'Size of a reservation, in bytes.' })),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The last update timestamp of a reservation.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'BiReservation', description: 'Represents a BI Reservation.' },
)

export type BiReservation = Static<typeof BiReservationSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const CapacityCommitmentSchema = Type.Object(
  {
    commitmentEndTime: Type.Optional(
      Type.String({
        description:
          'Output only. The end of the current commitment period. It is applicable only for ACTIVE capacity commitments.',
        readOnly: true,
      }),
    ),
    commitmentStartTime: Type.Optional(
      Type.String({
        description:
          'Output only. The start of the current commitment period. It is applicable only for ACTIVE capacity commitments.',
        readOnly: true,
      }),
    ),
    failureStatus: Type.Optional(StatusSchema),
    multiRegionAuxiliary: Type.Optional(
      Type.Boolean({
        description:
          "Applicable only for commitments located within one of the BigQuery multi-regions (US or EU). If set to true, this commitment is placed in the organization's secondary region which is designated for disaster recovery purposes. If false, this commitment is placed in the organization's default region.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the capacity commitment, e.g., `projects/myproject/locations/US/capacityCommitments/123` The commitment_id must only contain lower case alphanumeric characters or dashes. It must start with a letter and must not end with a dash. Its maximum length is 64 characters.',
        readOnly: true,
      }),
    ),
    plan: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMMITMENT_PLAN_UNSPECIFIED'),
          Type.Literal('FLEX'),
          Type.Literal('TRIAL'),
          Type.Literal('MONTHLY'),
          Type.Literal('ANNUAL'),
        ],
        { description: 'Capacity commitment commitment plan.' },
      ),
    ),
    renewalPlan: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMMITMENT_PLAN_UNSPECIFIED'),
          Type.Literal('FLEX'),
          Type.Literal('TRIAL'),
          Type.Literal('MONTHLY'),
          Type.Literal('ANNUAL'),
        ],
        {
          description:
            'The plan this capacity commitment is converted to after commitment_end_time passes. Once the plan is changed, committed period is extended according to commitment plan. Only applicable for ANNUAL commitments.',
        },
      ),
    ),
    slotCount: Type.Optional(Type.String({ description: 'Number of slots in this commitment.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('ACTIVE'),
          Type.Literal('FAILED'),
        ],
        { description: 'Output only. State of the commitment.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'CapacityCommitment',
    description:
      'Capacity commitment is a way to purchase compute capacity for BigQuery jobs (in the form of slots) with some committed period of usage. Annual commitments renew by default. Commitments can be removed after their commitment end time passes. In order to remove annual commitment, its plan needs to be changed to monthly or flex first. A capacity commitment resource exists as a child resource of the admin project.',
  },
)

export type CapacityCommitment = Static<typeof CapacityCommitmentSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const ListAssignmentsResponseSchema = Type.Object(
  {
    assignments: Type.Optional(
      Type.Array(AssignmentSchema, { description: 'List of assignments visible to the user.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  {
    ref: 'ListAssignmentsResponse',
    description: 'The response for ReservationService.ListAssignments.',
  },
)

export type ListAssignmentsResponse = Static<typeof ListAssignmentsResponseSchema>

export const ListCapacityCommitmentsResponseSchema = Type.Object(
  {
    capacityCommitments: Type.Optional(
      Type.Array(CapacityCommitmentSchema, {
        description: 'List of capacity commitments visible to the user.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  {
    ref: 'ListCapacityCommitmentsResponse',
    description: 'The response for ReservationService.ListCapacityCommitments.',
  },
)

export type ListCapacityCommitmentsResponse = Static<typeof ListCapacityCommitmentsResponseSchema>

export const ReservationSchema = Type.Object(
  {
    concurrency: Type.Optional(
      Type.String({
        description:
          'Job concurrency target which sets a soft upper bound on the number of jobs that can run concurrently in this reservation. This is a soft target due to asynchronous nature of the system and various optimizations for small queries. Default value is 0 which means that concurrency target will be automatically computed by the system. NOTE: this field is exposed as `target_job_concurrency` in the Information Schema, DDL and BQ CLI.',
      }),
    ),
    creationTime: Type.Optional(
      Type.String({
        description: 'Output only. Creation time of the reservation.',
        readOnly: true,
      }),
    ),
    ignoreIdleSlots: Type.Optional(
      Type.Boolean({
        description:
          'If false, any query or pipeline job using this reservation will use idle slots from other reservations within the same admin project. If true, a query or pipeline job using this reservation will execute with the slot capacity specified in the slot_capacity field at most.',
      }),
    ),
    multiRegionAuxiliary: Type.Optional(
      Type.Boolean({
        description:
          "Applicable only for reservations located within one of the BigQuery multi-regions (US or EU). If set to true, this reservation is placed in the organization's secondary region which is designated for disaster recovery purposes. If false, this reservation is placed in the organization's default region.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the reservation, e.g., `projects/*/locations/*/reservations/team1-prod`. The reservation_id must only contain lower case alphanumeric characters or dashes. It must start with a letter and must not end with a dash. Its maximum length is 64 characters.',
      }),
    ),
    slotCapacity: Type.Optional(
      Type.String({
        description:
          "Minimum slots available to this reservation. A slot is a unit of computational power in BigQuery, and serves as the unit of parallelism. Queries using this reservation might use more slots during runtime if ignore_idle_slots is set to false. If the new reservation's slot capacity exceeds the project's slot capacity or if total slot capacity of the new reservation and its siblings exceeds the project's slot capacity, the request will fail with `google.rpc.Code.RESOURCE_EXHAUSTED`. NOTE: for reservations in US or EU multi-regions, slot capacity constraints are checked separately for default and auxiliary regions. See multi_region_auxiliary flag for more details.",
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Last update time of the reservation.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Reservation',
    description: 'A reservation is a mechanism used to guarantee slots to users.',
  },
)

export type Reservation = Static<typeof ReservationSchema>

export const ListReservationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    reservations: Type.Optional(
      Type.Array(ReservationSchema, { description: 'List of reservations visible to the user.' }),
    ),
  },
  {
    ref: 'ListReservationsResponse',
    description: 'The response for ReservationService.ListReservations.',
  },
)

export type ListReservationsResponse = Static<typeof ListReservationsResponseSchema>

export const MergeCapacityCommitmentsRequestSchema = Type.Object(
  {
    capacityCommitmentIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Ids of capacity commitments to merge. These capacity commitments must exist under admin project and location specified in the parent. ID is the last portion of capacity commitment name e.g., 'abc' for projects/myproject/locations/US/capacityCommitments/abc",
      }),
    ),
  },
  {
    ref: 'MergeCapacityCommitmentsRequest',
    description: 'The request for ReservationService.MergeCapacityCommitments.',
  },
)

export type MergeCapacityCommitmentsRequest = Static<typeof MergeCapacityCommitmentsRequestSchema>

export const MoveAssignmentRequestSchema = Type.Object(
  {
    destinationId: Type.Optional(
      Type.String({
        description:
          'The new reservation ID, e.g.: `projects/myotherproject/locations/US/reservations/team2-prod`',
      }),
    ),
  },
  {
    ref: 'MoveAssignmentRequest',
    description:
      'The request for ReservationService.MoveAssignment. **Note**: "bigquery.reservationAssignments.create" permission is required on the destination_id. **Note**: "bigquery.reservationAssignments.create" and "bigquery.reservationAssignments.delete" permission are required on the related assignee.',
  },
)

export type MoveAssignmentRequest = Static<typeof MoveAssignmentRequestSchema>

export const SearchAssignmentsResponseSchema = Type.Object(
  {
    assignments: Type.Optional(
      Type.Array(AssignmentSchema, { description: 'List of assignments visible to the user.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  {
    ref: 'SearchAssignmentsResponse',
    description: 'The response for ReservationService.SearchAssignments.',
  },
)

export type SearchAssignmentsResponse = Static<typeof SearchAssignmentsResponseSchema>

export const SplitCapacityCommitmentRequestSchema = Type.Object(
  {
    slotCount: Type.Optional(
      Type.String({ description: 'Number of slots in the capacity commitment after the split.' }),
    ),
  },
  {
    ref: 'SplitCapacityCommitmentRequest',
    description: 'The request for ReservationService.SplitCapacityCommitment.',
  },
)

export type SplitCapacityCommitmentRequest = Static<typeof SplitCapacityCommitmentRequestSchema>

export const SplitCapacityCommitmentResponseSchema = Type.Object(
  {
    first: Type.Optional(CapacityCommitmentSchema),
    second: Type.Optional(CapacityCommitmentSchema),
  },
  {
    ref: 'SplitCapacityCommitmentResponse',
    description: 'The response for ReservationService.SplitCapacityCommitment.',
  },
)

export type SplitCapacityCommitmentResponse = Static<typeof SplitCapacityCommitmentResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
