import { Elysia } from 'elysia'
import {
  AbstractExchangeSchema,
  CounterSchema,
  EventMessageSchema,
  HeaderSchema,
  HeaderDTOSchema,
  OperationHeadersSchema,
  RequestSchema,
  RequestResponsePairSchema,
  ResponseSchema,
  SecretRefSchema,
  TestCaseResultSchema,
  TestCaseReturnDTOSchema,
  TestRequestSchema,
  TestResultSchema,
  TestRunnerTypeSchema,
  TestStepResultSchema,
  UnidirectionalEventSchema,
} from '../../components/schemas'
import { TestsModel } from './model'

export const tests = new Elysia()
  .model({
    AbstractExchange: AbstractExchangeSchema,
    Counter: CounterSchema,
    EventMessage: EventMessageSchema,
    Header: HeaderSchema,
    HeaderDTO: HeaderDTOSchema,
    OperationHeaders: OperationHeadersSchema,
    Request: RequestSchema,
    RequestResponsePair: RequestResponsePairSchema,
    Response: ResponseSchema,
    SecretRef: SecretRefSchema,
    TestCaseResult: TestCaseResultSchema,
    TestCaseReturnDTO: TestCaseReturnDTOSchema,
    TestRequest: TestRequestSchema,
    TestResult: TestResultSchema,
    TestRunnerType: TestRunnerTypeSchema,
    TestStepResult: TestStepResultSchema,
    UnidirectionalEvent: UnidirectionalEventSchema,
  })
  .post('/tests', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TestRequest',
    response: { 201: 'TestResult' },
    detail: {
      tags: ['test'],
      summary: 'Create a new Test',
      operationId: 'CreateTest',
      security: [{ 'jwt-bearer': ['user'] }],
    },
  })
  .get('/tests/service/:serviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TestsModel.GetTestResultsByServiceParams,
    response: { 200: TestsModel.GetTestResultsByServiceResponse200 },
    detail: {
      tags: ['test'],
      summary: 'Get TestResults by Service',
      operationId: 'GetTestResultsByService',
      security: [{ 'jwt-bearer': ['user'] }],
    },
  })
  .get('/tests/service/:serviceId/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: TestsModel.GetTestResultsByServiceCounterParams,
    response: { 200: 'Counter' },
    detail: {
      tags: ['test'],
      summary: 'Get the TestResults for Service counter',
      operationId: 'GetTestResultsByServiceCounter',
      security: [{ 'jwt-bearer': ['user'] }],
    },
  })
  .get('/tests/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TestsModel.GetTestResultParams,
    response: { 200: 'TestResult' },
    detail: {
      tags: ['test'],
      summary: 'Get TestResult',
      operationId: 'GetTestResult',
      security: [{ 'jwt-bearer': ['user'] }],
    },
  })
  .get('/tests/:id/events/:testCaseId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TestsModel.GetEventsByTestCaseParams,
    response: { 200: TestsModel.GetEventsByTestCaseResponse200 },
    detail: {
      tags: ['test'],
      summary: 'Get events for TestCase',
      operationId: 'GetEventsByTestCase',
    },
  })
  .get('/tests/:id/messages/:testCaseId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TestsModel.GetMessagesByTestCaseParams,
    response: { 200: TestsModel.GetMessagesByTestCaseResponse200 },
    detail: {
      tags: ['test'],
      summary: 'Get messages for TestCase',
      operationId: 'GetMessagesByTestCase',
      security: [{ 'jwt-bearer': ['user'] }],
    },
  })
  .post('/tests/:id/testCaseResult', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TestsModel.ReportTestCaseResultParams,
    body: 'TestCaseReturnDTO',
    response: { 200: 'TestCaseResult' },
    detail: {
      tags: ['test'],
      summary: 'Report and create a new TestCaseResult',
      description: 'Report a TestCaseResult (typically used by a Test runner)',
      operationId: 'ReportTestCaseResult',
    },
  })
