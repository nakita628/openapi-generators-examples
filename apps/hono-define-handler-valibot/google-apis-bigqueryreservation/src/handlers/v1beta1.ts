import { Hono } from 'hono'
import {
  getV1beta1NameHandler,
  deleteV1beta1NameHandler,
  patchV1beta1NameHandler,
  postV1beta1NameMoveHandler,
  postV1beta1NameSplitHandler,
  getV1beta1ParentAssignmentsHandler,
  postV1beta1ParentAssignmentsHandler,
  getV1beta1ParentCapacityCommitmentsHandler,
  postV1beta1ParentCapacityCommitmentsHandler,
  postV1beta1ParentCapacityCommitmentsMergeHandler,
  getV1beta1ParentReservationsHandler,
  postV1beta1ParentReservationsHandler,
  getV1beta1ParentSearchAssignmentsHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:name',
    deleteV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta1/:name',
    patchV1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:move',
    postV1beta1NameMoveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:split',
    postV1beta1NameSplitHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/assignments',
    getV1beta1ParentAssignmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/assignments',
    postV1beta1ParentAssignmentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/capacityCommitments',
    getV1beta1ParentCapacityCommitmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/capacityCommitments',
    postV1beta1ParentCapacityCommitmentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/capacityCommitments:merge',
    postV1beta1ParentCapacityCommitmentsMergeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/reservations',
    getV1beta1ParentReservationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/reservations',
    postV1beta1ParentReservationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent:searchAssignments',
    getV1beta1ParentSearchAssignmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
