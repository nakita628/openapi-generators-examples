import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CodeSchema, LookupTypeSchema, PatientManagementSchema } from '../components'

export const patientmanagementHandler = new Hono()
  .get(
    '/patientmanagement/diagnoses',
    describeRoute({
      deprecated: false,
      description: 'getPatientManagementDiagnoses',
      operationId: 'getPatientManagementDiagnoses',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(CodeSchema)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'getPatientManagementDiagnoses',
      tags: ['patient-management-controller'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patientmanagement/lookuptypes',
    describeRoute({
      deprecated: false,
      description: 'getPatientManagementLookupTypes',
      operationId: 'getPatientManagementLookupTypes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(LookupTypeSchema)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'getPatientManagementLookupTypes',
      tags: ['patient-management-controller'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/patientmanagement/validate',
    describeRoute({
      deprecated: false,
      description: 'validatePatientManagement',
      operationId: 'validatePatientManagement',
      responses: {
        '200': { description: 'Description was not specified' },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'validatePatientManagement',
      tags: ['patient-management-controller'],
    }),
    validator('json', PatientManagementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patientmanagement/:userId/group/:groupId/identifier/:identifierId',
    describeRoute({
      deprecated: false,
      description: 'getPatientManagement',
      operationId: 'getPatientManagement',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PatientManagementSchema) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'getPatientManagement',
      tags: ['patient-management-controller'],
    }),
    validator(
      'param',
      z.object({
        userId: z.coerce.bigint().pipe(z.int64()),
        groupId: z.coerce.bigint().pipe(z.int64()),
        identifierId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/patientmanagement/:userId/group/:groupId/identifier/:identifierId',
    describeRoute({
      deprecated: false,
      description: 'savePatientManagement',
      operationId: 'savePatientManagement',
      responses: {
        '200': { description: 'Description was not specified' },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'savePatientManagement',
      tags: ['patient-management-controller'],
    }),
    validator(
      'param',
      z.object({
        userId: z.coerce.bigint().pipe(z.int64()),
        groupId: z.coerce.bigint().pipe(z.int64()),
        identifierId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', PatientManagementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/patientmanagement/:userId/group/:groupId/identifier/:identifierId/surgeries',
    describeRoute({
      deprecated: false,
      description: 'savePatientManagementSurgeries',
      operationId: 'savePatientManagementSurgeries',
      responses: {
        '200': { description: 'Description was not specified' },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'savePatientManagementSurgeries',
      tags: ['patient-management-controller'],
    }),
    validator(
      'param',
      z.object({
        userId: z.coerce.bigint().pipe(z.int64()),
        groupId: z.coerce.bigint().pipe(z.int64()),
        identifierId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', PatientManagementSchema),
    (c) => { throw new Error('Not implemented') },
  )
