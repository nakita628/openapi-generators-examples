import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TestCaseResultSchema,
  TestCaseReturnDTOSchema,
  RequestResponsePairSchema,
  UnidirectionalEventSchema,
  TestRequestSchema,
  CounterSchema,
  TestResultSchema,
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
      tags: ['test'],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TestResultSchema)) },
          },
          description: 'Created TestResult (empty shell cause tests are executed asynchronously)',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'CreateTest',
      summary: 'Create a new Test',
    }),
    validator('json', toStandardSchemaV1(TestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/service/:serviceId',
    describeRoute({
      tags: ['test'],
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
      operationId: 'GetTestResultsByService',
      summary: 'Get TestResults by Service',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/service/:serviceId/count',
    describeRoute({
      tags: ['test'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CounterSchema)) } },
          description: 'Number of TestResults for this Service in datastore',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'GetTestResultsByServiceCounter',
      summary: 'Get the TestResults for Service counter',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/:id',
    describeRoute({
      tags: ['test'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TestResultSchema)) },
          },
          description: 'Requested TestResult',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'GetTestResult',
      summary: 'Get TestResult',
      description: '',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/:id/messages/:testCaseId',
    describeRoute({
      tags: ['test'],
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
      operationId: 'GetMessagesByTestCase',
      summary: 'Get messages for TestCase',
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
      tags: ['test'],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TestCaseResultSchema)) },
          },
          description: 'TestCaseResult is reported',
        },
      },
      operationId: 'ReportTestCaseResult',
      summary: 'Report and create a new TestCaseResult',
      description: 'Report a TestCaseResult (typically used by a Test runner)',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(TestCaseReturnDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tests/:id/events/:testCaseId',
    describeRoute({
      tags: ['test'],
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
      operationId: 'GetEventsByTestCase',
      summary: 'Get events for TestCase',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), testCaseId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
