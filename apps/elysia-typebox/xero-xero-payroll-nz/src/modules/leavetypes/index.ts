import { Elysia } from 'elysia'
import {
  InvalidFieldSchema,
  LeaveTypeSchema,
  LeaveTypeObjectSchema,
  LeaveTypesSchema,
  PaginationSchema,
  ProblemSchema,
} from '../../components/schemas'
import { LeavetypesModel } from './model'

export const leavetypes = new Elysia()
  .model({
    InvalidField: InvalidFieldSchema,
    LeaveType: LeaveTypeSchema,
    LeaveTypeObject: LeaveTypeObjectSchema,
    LeaveTypes: LeaveTypesSchema,
    Pagination: PaginationSchema,
    Problem: ProblemSchema,
  })
  .get('/LeaveTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: LeavetypesModel.getLeaveTypesQuery,
    headers: LeavetypesModel.getLeaveTypesHeaders,
    response: { 200: 'LeaveTypes' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves leave types',
      operationId: 'getLeaveTypes',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
  .post('/LeaveTypes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LeavetypesModel.createLeaveTypeHeaders,
    body: 'LeaveType',
    response: { 200: 'LeaveTypeObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Creates a new leave type',
      operationId: 'createLeaveType',
      security: [{ OAuth2: ['payroll.settings'] }],
    },
  })
  .get('/LeaveTypes/:LeaveTypeID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LeavetypesModel.getLeaveTypeParams,
    headers: LeavetypesModel.getLeaveTypeHeaders,
    response: { 200: 'LeaveTypeObject' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves a specific leave type by using a unique leave type ID',
      operationId: 'getLeaveType',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
