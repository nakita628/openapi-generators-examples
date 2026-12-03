import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(TestResultSchema) } },
          description: 'Created TestResult (empty shell cause tests are executed asynchronously)',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Create a new Test',
      tags: ['test'],
    }),
    validator('json', TestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/service/:serviceId',
    describeRoute({
      operationId: 'GetTestResultsByService',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TestResultSchema).array()) } },
          description: 'List of TestResults for the Service having the requested id',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get TestResults by Service',
      tags: ['test'],
    }),
    validator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/service/:serviceId/count',
    describeRoute({
      operationId: 'GetTestResultsByServiceCounter',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CounterSchema) } },
          description: 'Number of TestResults for this Service in datastore',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get the TestResults for Service counter',
      tags: ['test'],
    }),
    validator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/:id',
    describeRoute({
      description: '',
      operationId: 'GetTestResult',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TestResultSchema) } },
          description: 'Requested TestResult',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get TestResult',
      tags: ['test'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/:id/events/:testCaseId',
    describeRoute({
      operationId: 'GetEventsByTestCase',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(UnidirectionalEventSchema).array()) },
          },
          description: 'List of event messages for this TestCase',
        },
      },
      summary: 'Get events for TestCase',
      tags: ['test'],
    }),
    validator('param', type({ id: 'string', testCaseId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/:id/messages/:testCaseId',
    describeRoute({
      operationId: 'GetMessagesByTestCase',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(RequestResponsePairSchema).array()) },
          },
          description: 'List of request and response messages for this TestCase',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get messages for TestCase',
      tags: ['test'],
    }),
    validator('param', type({ id: 'string', testCaseId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tests/:id/testCaseResult',
    describeRoute({
      description: 'Report a TestCaseResult (typically used by a Test runner)',
      operationId: 'ReportTestCaseResult',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TestCaseResultSchema) } },
          description: 'TestCaseResult is reported',
        },
      },
      summary: 'Report and create a new TestCaseResult',
      tags: ['test'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', TestCaseReturnDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
