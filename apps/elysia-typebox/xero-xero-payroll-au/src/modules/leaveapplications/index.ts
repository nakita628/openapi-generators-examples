import { Elysia, t } from 'elysia'
import {
  APIExceptionSchema,
  LeaveApplicationSchema,
  LeaveApplicationsSchema,
  LeavePeriodSchema,
  LeavePeriodStatusSchema,
  PayOutTypeSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { LeaveapplicationsModel } from './model'

export const leaveapplications = new Elysia()
  .model({
    APIException: APIExceptionSchema,
    LeaveApplication: LeaveApplicationSchema,
    LeaveApplications: LeaveApplicationsSchema,
    LeavePeriod: LeavePeriodSchema,
    LeavePeriodStatus: LeavePeriodStatusSchema,
    PayOutType: PayOutTypeSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/LeaveApplications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: LeaveapplicationsModel.getLeaveApplicationsQuery,
    headers: LeaveapplicationsModel.getLeaveApplicationsHeaders,
    response: { 200: 'LeaveApplications', 400: 'APIException' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Retrieves leave applications',
      operationId: 'getLeaveApplications',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .post('/LeaveApplications', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LeaveapplicationsModel.createLeaveApplicationHeaders,
    body: LeaveapplicationsModel.createLeaveApplicationBody,
    response: { 200: 'LeaveApplications', 400: t.Void() },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Creates a leave application',
      operationId: 'createLeaveApplication',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get('/LeaveApplications/v2', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: LeaveapplicationsModel.getLeaveApplicationsV2Query,
    headers: LeaveapplicationsModel.getLeaveApplicationsV2Headers,
    response: { 200: 'LeaveApplications', 400: 'APIException' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Retrieves leave applications including leave requests',
      operationId: 'getLeaveApplicationsV2',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .get('/LeaveApplications/:LeaveApplicationID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LeaveapplicationsModel.getLeaveApplicationParams,
    headers: LeaveapplicationsModel.getLeaveApplicationHeaders,
    response: { 200: 'LeaveApplications' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Retrieves a leave application by a unique leave application id',
      operationId: 'getLeaveApplication',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .post('/LeaveApplications/:LeaveApplicationID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: LeaveapplicationsModel.updateLeaveApplicationParams,
    headers: LeaveapplicationsModel.updateLeaveApplicationHeaders,
    body: LeaveapplicationsModel.updateLeaveApplicationBody,
    response: { 200: 'LeaveApplications', 400: t.Void() },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Updates a specific leave application',
      operationId: 'updateLeaveApplication',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .post('/LeaveApplications/:LeaveApplicationID/approve', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LeaveapplicationsModel.approveLeaveApplicationParams,
    headers: LeaveapplicationsModel.approveLeaveApplicationHeaders,
    response: { 200: 'LeaveApplications', 400: 'APIException' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Approve a requested leave application by a unique leave application id',
      operationId: 'approveLeaveApplication',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .post('/LeaveApplications/:LeaveApplicationID/reject', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LeaveapplicationsModel.rejectLeaveApplicationParams,
    headers: LeaveapplicationsModel.rejectLeaveApplicationHeaders,
    response: { 200: 'LeaveApplications', 400: 'APIException' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Reject a leave application by a unique leave application id',
      operationId: 'rejectLeaveApplication',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
