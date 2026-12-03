import { Elysia } from 'elysia'
import {
  AssignmentSchema,
  CapacityCommitmentSchema,
  EmptySchema,
  ListAssignmentsResponseSchema,
  ListCapacityCommitmentsResponseSchema,
  ListReservationsResponseSchema,
  MergeCapacityCommitmentsRequestSchema,
  ReservationSchema,
  StatusSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    Assignment: AssignmentSchema,
    CapacityCommitment: CapacityCommitmentSchema,
    Empty: EmptySchema,
    ListAssignmentsResponse: ListAssignmentsResponseSchema,
    ListCapacityCommitmentsResponse: ListCapacityCommitmentsResponseSchema,
    ListReservationsResponse: ListReservationsResponseSchema,
    MergeCapacityCommitmentsRequest: MergeCapacityCommitmentsRequestSchema,
    Reservation: ReservationSchema,
    Status: StatusSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.bigqueryreservationProjectsLocationsReservationsGetParams,
    query: V1beta1Model.bigqueryreservationProjectsLocationsReservationsGetQuery,
    response: { 200: 'Reservation' },
    detail: {
      tags: ['projects'],
      description: 'Returns information about the reservation.',
      operationId: 'bigqueryreservation.projects.locations.reservations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.bigqueryreservationProjectsLocationsReservationsAssignmentsDeleteParams,
    query: V1beta1Model.bigqueryreservationProjectsLocationsReservationsAssignmentsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a assignment. No expansion will happen. Example: * Organization `organizationA` contains two projects, `project1` and `project2`. * Reservation `res1` exists and was created previously. * CreateAssignment was used previously to define the following associations between entities and reservations: `` and `` In this example, deletion of the `` assignment won't affect the other assignment ``. After said deletion, queries from `project1` will still use `res1` while queries from `project2` will switch to use on-demand mode.",
      operationId: 'bigqueryreservation.projects.locations.reservations.assignments.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.bigqueryreservationProjectsLocationsReservationsAssignmentsPatchParams,
    query: V1beta1Model.bigqueryreservationProjectsLocationsReservationsAssignmentsPatchQuery,
    body: 'Assignment',
    response: { 200: 'Assignment' },
    detail: {
      tags: ['projects'],
      description: 'Updates an existing assignment. Only the `priority` field can be updated.',
      operationId: 'bigqueryreservation.projects.locations.reservations.assignments.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/assignments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.bigqueryreservationProjectsLocationsReservationsAssignmentsListParams,
    query: V1beta1Model.bigqueryreservationProjectsLocationsReservationsAssignmentsListQuery,
    response: { 200: 'ListAssignmentsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists assignments. Only explicitly created assignments will be returned. Example: * Organization `organizationA` contains two projects, `project1` and `project2`. * Reservation `res1` exists and was created previously. * CreateAssignment was used previously to define the following associations between entities and reservations: `` and `` In this example, ListAssignments will just return the above two assignments for reservation `res1`, and no expansion/merge will happen. The wildcard "-" can be used for reservations in the request. In that case all assignments belongs to the specified project and location will be listed. **Note** "-" cannot be used for projects nor locations.',
      operationId: 'bigqueryreservation.projects.locations.reservations.assignments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/assignments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.bigqueryreservationProjectsLocationsReservationsAssignmentsCreateParams,
    query: V1beta1Model.bigqueryreservationProjectsLocationsReservationsAssignmentsCreateQuery,
    body: 'Assignment',
    response: { 200: 'Assignment' },
    detail: {
      tags: ['projects'],
      description:
        'Creates an assignment object which allows the given project to submit jobs of a certain type using slots from the specified reservation. Currently a resource (project, folder, organization) can only have one assignment per each (job_type, location) combination, and that reservation will be used for all jobs of the matching type. Different assignments can be created on different levels of the projects, folders or organization hierarchy. During query execution, the assignment is looked up at the project, folder and organization levels in that order. The first assignment found is applied to the query. When creating assignments, it does not matter if other assignments exist at higher levels. Example: * The organization `organizationA` contains two projects, `project1` and `project2`. * Assignments for all three entities (`organizationA`, `project1`, and `project2`) could all be created and mapped to the same or different reservations. "None" assignments represent an absence of the assignment. Projects assigned to None use on-demand pricing. To create a "None" assignment, use "none" as a reservation_id in the parent. Example parent: `projects/myproject/locations/US/reservations/none`. Returns `google.rpc.Code.PERMISSION_DENIED` if user does not have \'bigquery.admin\' permissions on the project using the reservation and the project that owns this reservation. Returns `google.rpc.Code.INVALID_ARGUMENT` when location of the assignment does not match location of the reservation.',
      operationId: 'bigqueryreservation.projects.locations.reservations.assignments.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/capacityCommitments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.bigqueryreservationProjectsLocationsCapacityCommitmentsListParams,
    query: V1beta1Model.bigqueryreservationProjectsLocationsCapacityCommitmentsListQuery,
    response: { 200: 'ListCapacityCommitmentsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all the capacity commitments for the admin project.',
      operationId: 'bigqueryreservation.projects.locations.capacityCommitments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/capacityCommitments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.bigqueryreservationProjectsLocationsCapacityCommitmentsCreateParams,
    query: V1beta1Model.bigqueryreservationProjectsLocationsCapacityCommitmentsCreateQuery,
    body: 'CapacityCommitment',
    response: { 200: 'CapacityCommitment' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new capacity commitment resource.',
      operationId: 'bigqueryreservation.projects.locations.capacityCommitments.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/capacityCommitments:merge', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.bigqueryreservationProjectsLocationsCapacityCommitmentsMergeParams,
    query: V1beta1Model.bigqueryreservationProjectsLocationsCapacityCommitmentsMergeQuery,
    body: 'MergeCapacityCommitmentsRequest',
    response: { 200: 'CapacityCommitment' },
    detail: {
      tags: ['projects'],
      description:
        'Merges capacity commitments of the same plan into a single commitment. The resulting capacity commitment has the greater commitment_end_time out of the to-be-merged capacity commitments. Attempting to merge capacity commitments of different plan will fail with the error code `google.rpc.Code.FAILED_PRECONDITION`.',
      operationId: 'bigqueryreservation.projects.locations.capacityCommitments.merge',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/reservations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.bigqueryreservationProjectsLocationsReservationsListParams,
    query: V1beta1Model.bigqueryreservationProjectsLocationsReservationsListQuery,
    response: { 200: 'ListReservationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all the reservations for the project in the specified location.',
      operationId: 'bigqueryreservation.projects.locations.reservations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/reservations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.bigqueryreservationProjectsLocationsReservationsCreateParams,
    query: V1beta1Model.bigqueryreservationProjectsLocationsReservationsCreateQuery,
    body: 'Reservation',
    response: { 200: 'Reservation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new reservation resource.',
      operationId: 'bigqueryreservation.projects.locations.reservations.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
