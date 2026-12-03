import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AssignmentSchema = z
  .object({
    assignee: z
      .string()
      .meta({
        description:
          'The resource which will use the reservation. E.g. `projects/myproject`, `folders/123`, or `organizations/456`.',
      })
      .exactOptional(),
    jobType: z
      .enum(['JOB_TYPE_UNSPECIFIED', 'PIPELINE', 'QUERY', 'ML_EXTERNAL'])
      .meta({ description: 'Which type of jobs will use the reservation.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Name of the resource. E.g.: `projects/myproject/locations/US/reservations/team1-prod/assignments/123`. The assignment_id must only contain lower case alphanumeric characters or dashes and the max length is 64 characters.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PENDING', 'ACTIVE'])
      .meta({ description: 'Output only. State of the assignment.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'An assignment allows a project to submit jobs of a certain type using slots from the specified reservation.',
  })

export type Assignment = z.infer<typeof AssignmentSchema>

export const TableReferenceSchema = z
  .object({
    datasetId: z
      .string()
      .meta({ description: 'The ID of the dataset in the above project.' })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'The assigned project ID of the project.' })
      .exactOptional(),
    tableId: z
      .string()
      .meta({ description: 'The ID of the table in the above dataset.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Fully qualified reference to BigQuery table. Internally stored as google.cloud.bi.v1.BqTableReference.',
  })

export type TableReference = z.infer<typeof TableReferenceSchema>

export const BiReservationSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The resource name of the singleton BI reservation. Reservation names have the form `projects/{project_id}/locations/{location_id}/biReservation`.',
      })
      .exactOptional(),
    preferredTables: z
      .array(TableReferenceSchema)
      .meta({ description: 'Preferred tables to use BI capacity for.' })
      .exactOptional(),
    size: z.string().meta({ description: 'Size of a reservation, in bytes.' }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The last update timestamp of a reservation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a BI Reservation.' })

export type BiReservation = z.infer<typeof BiReservationSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const CapacityCommitmentSchema = z
  .object({
    commitmentEndTime: z
      .string()
      .meta({
        description:
          'Output only. The end of the current commitment period. It is applicable only for ACTIVE capacity commitments.',
        readOnly: true,
      })
      .exactOptional(),
    commitmentStartTime: z
      .string()
      .meta({
        description:
          'Output only. The start of the current commitment period. It is applicable only for ACTIVE capacity commitments.',
        readOnly: true,
      })
      .exactOptional(),
    failureStatus: StatusSchema.meta({
      description: 'Output only. For FAILED commitment plan, provides the reason of failure.',
      readOnly: true,
    }).exactOptional(),
    multiRegionAuxiliary: z
      .boolean()
      .meta({
        description:
          "Applicable only for commitments located within one of the BigQuery multi-regions (US or EU). If set to true, this commitment is placed in the organization's secondary region which is designated for disaster recovery purposes. If false, this commitment is placed in the organization's default region.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the capacity commitment, e.g., `projects/myproject/locations/US/capacityCommitments/123` The commitment_id must only contain lower case alphanumeric characters or dashes. It must start with a letter and must not end with a dash. Its maximum length is 64 characters.',
        readOnly: true,
      })
      .exactOptional(),
    plan: z
      .enum(['COMMITMENT_PLAN_UNSPECIFIED', 'FLEX', 'TRIAL', 'MONTHLY', 'ANNUAL'])
      .meta({ description: 'Capacity commitment commitment plan.' })
      .exactOptional(),
    renewalPlan: z
      .enum(['COMMITMENT_PLAN_UNSPECIFIED', 'FLEX', 'TRIAL', 'MONTHLY', 'ANNUAL'])
      .meta({
        description:
          'The plan this capacity commitment is converted to after commitment_end_time passes. Once the plan is changed, committed period is extended according to commitment plan. Only applicable for ANNUAL commitments.',
      })
      .exactOptional(),
    slotCount: z
      .string()
      .meta({ description: 'Number of slots in this commitment.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PENDING', 'ACTIVE', 'FAILED'])
      .meta({ description: 'Output only. State of the commitment.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Capacity commitment is a way to purchase compute capacity for BigQuery jobs (in the form of slots) with some committed period of usage. Annual commitments renew by default. Commitments can be removed after their commitment end time passes. In order to remove annual commitment, its plan needs to be changed to monthly or flex first. A capacity commitment resource exists as a child resource of the admin project.',
  })

export type CapacityCommitment = z.infer<typeof CapacityCommitmentSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const ListAssignmentsResponseSchema = z
  .object({
    assignments: z
      .array(AssignmentSchema)
      .meta({ description: 'List of assignments visible to the user.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for ReservationService.ListAssignments.' })

export type ListAssignmentsResponse = z.infer<typeof ListAssignmentsResponseSchema>

export const ListCapacityCommitmentsResponseSchema = z
  .object({
    capacityCommitments: z
      .array(CapacityCommitmentSchema)
      .meta({ description: 'List of capacity commitments visible to the user.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for ReservationService.ListCapacityCommitments.' })

export type ListCapacityCommitmentsResponse = z.infer<typeof ListCapacityCommitmentsResponseSchema>

export const ReservationSchema = z
  .object({
    concurrency: z
      .string()
      .meta({
        description:
          'Job concurrency target which sets a soft upper bound on the number of jobs that can run concurrently in this reservation. This is a soft target due to asynchronous nature of the system and various optimizations for small queries. Default value is 0 which means that concurrency target will be automatically computed by the system. NOTE: this field is exposed as `target_job_concurrency` in the Information Schema, DDL and BQ CLI.',
      })
      .exactOptional(),
    creationTime: z
      .string()
      .meta({ description: 'Output only. Creation time of the reservation.', readOnly: true })
      .exactOptional(),
    ignoreIdleSlots: z
      .boolean()
      .meta({
        description:
          'If false, any query or pipeline job using this reservation will use idle slots from other reservations within the same admin project. If true, a query or pipeline job using this reservation will execute with the slot capacity specified in the slot_capacity field at most.',
      })
      .exactOptional(),
    multiRegionAuxiliary: z
      .boolean()
      .meta({
        description:
          "Applicable only for reservations located within one of the BigQuery multi-regions (US or EU). If set to true, this reservation is placed in the organization's secondary region which is designated for disaster recovery purposes. If false, this reservation is placed in the organization's default region.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the reservation, e.g., `projects/*/locations/*/reservations/team1-prod`. The reservation_id must only contain lower case alphanumeric characters or dashes. It must start with a letter and must not end with a dash. Its maximum length is 64 characters.',
      })
      .exactOptional(),
    slotCapacity: z
      .string()
      .meta({
        description:
          "Minimum slots available to this reservation. A slot is a unit of computational power in BigQuery, and serves as the unit of parallelism. Queries using this reservation might use more slots during runtime if ignore_idle_slots is set to false. If the new reservation's slot capacity exceeds the project's slot capacity or if total slot capacity of the new reservation and its siblings exceeds the project's slot capacity, the request will fail with `google.rpc.Code.RESOURCE_EXHAUSTED`. NOTE: for reservations in US or EU multi-regions, slot capacity constraints are checked separately for default and auxiliary regions. See multi_region_auxiliary flag for more details.",
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. Last update time of the reservation.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A reservation is a mechanism used to guarantee slots to users.' })

export type Reservation = z.infer<typeof ReservationSchema>

export const ListReservationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    reservations: z
      .array(ReservationSchema)
      .meta({ description: 'List of reservations visible to the user.' })
      .exactOptional(),
  })
  .meta({ description: 'The response for ReservationService.ListReservations.' })

export type ListReservationsResponse = z.infer<typeof ListReservationsResponseSchema>

export const MergeCapacityCommitmentsRequestSchema = z
  .object({
    capacityCommitmentIds: z
      .array(z.string())
      .meta({
        description:
          "Ids of capacity commitments to merge. These capacity commitments must exist under admin project and location specified in the parent. ID is the last portion of capacity commitment name e.g., 'abc' for projects/myproject/locations/US/capacityCommitments/abc",
      })
      .exactOptional(),
  })
  .meta({ description: 'The request for ReservationService.MergeCapacityCommitments.' })

export type MergeCapacityCommitmentsRequest = z.infer<typeof MergeCapacityCommitmentsRequestSchema>

export const MoveAssignmentRequestSchema = z
  .object({
    destinationId: z
      .string()
      .meta({
        description:
          'The new reservation ID, e.g.: `projects/myotherproject/locations/US/reservations/team2-prod`',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The request for ReservationService.MoveAssignment. **Note**: "bigquery.reservationAssignments.create" permission is required on the destination_id. **Note**: "bigquery.reservationAssignments.create" and "bigquery.reservationAssignments.delete" permission are required on the related assignee.',
  })

export type MoveAssignmentRequest = z.infer<typeof MoveAssignmentRequestSchema>

export const SearchAssignmentsResponseSchema = z
  .object({
    assignments: z
      .array(AssignmentSchema)
      .meta({ description: 'List of assignments visible to the user.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for ReservationService.SearchAssignments.' })

export type SearchAssignmentsResponse = z.infer<typeof SearchAssignmentsResponseSchema>

export const SplitCapacityCommitmentRequestSchema = z
  .object({
    slotCount: z
      .string()
      .meta({ description: 'Number of slots in the capacity commitment after the split.' })
      .exactOptional(),
  })
  .meta({ description: 'The request for ReservationService.SplitCapacityCommitment.' })

export type SplitCapacityCommitmentRequest = z.infer<typeof SplitCapacityCommitmentRequestSchema>

export const SplitCapacityCommitmentResponseSchema = z
  .object({
    first: CapacityCommitmentSchema.meta({
      description: 'First capacity commitment, result of a split.',
    }).exactOptional(),
    second: CapacityCommitmentSchema.meta({
      description: 'Second capacity commitment, result of a split.',
    }).exactOptional(),
  })
  .meta({ description: 'The response for ReservationService.SplitCapacityCommitment.' })

export type SplitCapacityCommitmentResponse = z.infer<typeof SplitCapacityCommitmentResponseSchema>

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
  param: z.object({ name: z.string() }),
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
  }),
  response: ReservationSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    force: z.stringbool().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    updateMask: z.string().exactOptional(),
  }),
  json: AssignmentSchema,
  response: AssignmentSchema,
})

export const postV1beta1NameMoveHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  }),
  json: MoveAssignmentRequestSchema,
  response: AssignmentSchema,
})

export const postV1beta1NameSplitHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  }),
  json: SplitCapacityCommitmentRequestSchema,
  response: SplitCapacityCommitmentResponseSchema,
})

export const getV1beta1ParentAssignmentsHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListAssignmentsResponseSchema,
})

export const postV1beta1ParentAssignmentsHandler = defineHandler({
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
    assignmentId: z.string().exactOptional(),
  }),
  json: AssignmentSchema,
  response: AssignmentSchema,
})

export const getV1beta1ParentCapacityCommitmentsHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCapacityCommitmentsResponseSchema,
})

export const postV1beta1ParentCapacityCommitmentsHandler = defineHandler({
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
    capacityCommitmentId: z.string().exactOptional(),
    enforceSingleAdminProjectPerOrg: z.stringbool().exactOptional(),
  }),
  json: CapacityCommitmentSchema,
  response: CapacityCommitmentSchema,
})

export const postV1beta1ParentCapacityCommitmentsMergeHandler = defineHandler({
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
  }),
  json: MergeCapacityCommitmentsRequestSchema,
  response: CapacityCommitmentSchema,
})

export const getV1beta1ParentReservationsHandler = defineHandler({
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
  response: ListReservationsResponseSchema,
})

export const postV1beta1ParentReservationsHandler = defineHandler({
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
    reservationId: z.string().exactOptional(),
  }),
  json: ReservationSchema,
  response: ReservationSchema,
})

export const getV1beta1ParentSearchAssignmentsHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: SearchAssignmentsResponseSchema,
})
