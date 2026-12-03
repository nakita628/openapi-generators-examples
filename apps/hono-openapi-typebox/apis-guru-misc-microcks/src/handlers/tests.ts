import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CounterSchema,
  RequestResponsePairSchema,
  TestCaseResultSchema,
  TestCaseReturnDTOSchema,
  TestRequestSchema,
  TestResultSchema,
  UnidirectionalEventSchema,
} from '../components'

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

export const testsHandler = new Hono()
  .post(
    '/tests',
    describeRoute({
      operationId: 'CreateTest',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TestResultSchema)) },
          },
          description: 'Created TestResult (empty shell cause tests are executed asynchronously)',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Create a new Test',
      tags: ['test'],
    }),
    validator('json', toStandardSchemaV1(TestRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(TestResultSchema))),
            },
          },
          description: 'List of TestResults for the Service having the requested id',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get TestResults by Service',
      tags: ['test'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/service/:serviceId/count',
    describeRoute({
      operationId: 'GetTestResultsByServiceCounter',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CounterSchema)) } },
          description: 'Number of TestResults for this Service in datastore',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get the TestResults for Service counter',
      tags: ['test'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(TestResultSchema)) },
          },
          description: 'Requested TestResult',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get TestResult',
      tags: ['test'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(UnidirectionalEventSchema))),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), testCaseId: Type.String() })),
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
              schema: resolver(toStandardSchemaV1(Type.Array(RequestResponsePairSchema))),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), testCaseId: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(TestCaseResultSchema)) },
          },
          description: 'TestCaseResult is reported',
        },
      },
      summary: 'Report and create a new TestCaseResult',
      tags: ['test'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(TestCaseReturnDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
