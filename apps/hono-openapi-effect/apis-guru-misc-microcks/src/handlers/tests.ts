import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CounterSchema,
  RequestResponsePairSchema,
  TestCaseResultSchema,
  TestCaseReturnDTOSchema,
  TestRequestSchema,
  TestResultSchema,
  UnidirectionalEventSchema,
} from '../components'

export const testsHandler = new Hono()
  .post(
    '/tests',
    describeRoute({
      operationId: 'CreateTest',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TestResultSchema)) },
          },
          description: 'Created TestResult (empty shell cause tests are executed asynchronously)',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Create a new Test',
      tags: ['test'],
    }),
    validator('json', Schema.toStandardSchemaV1(TestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/service/:serviceId',
    describeRoute({
      operationId: 'GetTestResultsByService',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TestResultSchema))),
            },
          },
          description: 'List of TestResults for the Service having the requested id',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get TestResults by Service',
      tags: ['test'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/service/:serviceId/count',
    describeRoute({
      operationId: 'GetTestResultsByServiceCounter',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CounterSchema)) },
          },
          description: 'Number of TestResults for this Service in datastore',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get the TestResults for Service counter',
      tags: ['test'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/:id',
    describeRoute({
      description: '',
      operationId: 'GetTestResult',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TestResultSchema)) },
          },
          description: 'Requested TestResult',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get TestResult',
      tags: ['test'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/:id/events/:testCaseId',
    describeRoute({
      operationId: 'GetEventsByTestCase',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UnidirectionalEventSchema))),
            },
          },
          description: 'List of event messages for this TestCase',
        },
      },
      summary: 'Get events for TestCase',
      tags: ['test'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, testCaseId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/:id/messages/:testCaseId',
    describeRoute({
      operationId: 'GetMessagesByTestCase',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(RequestResponsePairSchema))),
            },
          },
          description: 'List of request and response messages for this TestCase',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get messages for TestCase',
      tags: ['test'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, testCaseId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tests/:id/testCaseResult',
    describeRoute({
      description: 'Report a TestCaseResult (typically used by a Test runner)',
      operationId: 'ReportTestCaseResult',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TestCaseResultSchema)),
            },
          },
          description: 'TestCaseResult is reported',
        },
      },
      summary: 'Report and create a new TestCaseResult',
      tags: ['test'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TestCaseReturnDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
