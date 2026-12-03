import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddDomainRequestSchema,
  CheckDomainVerifySchema,
  DomainResponseSchema,
  ErrorResponseSchema,
  GetAllDomainsResponseSchema,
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

export const domainsHandler = new Hono()
  .get(
    '/domains',
    describeRoute({
      description: '',
      operationId: 'getAllDomains',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { list: { value: '{\n"list": ["hielle.com"]\n}' } },
              schema: resolver(toStandardSchemaV1(GetAllDomainsResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad credentials',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Invalid input',
        },
      },
      summary: 'Get all domains you have access to',
      tags: ['domains'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains',
    describeRoute({
      description: '',
      operationId: 'addDomain',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Add: {
                  value:
                    '{\n  "id": "hielle.com",\n  "records": [\n    {\n      "type:" "TXT",\n      "name": "@",\n      "value": "ms_verify=eecbb911-d940-41ea-8fc2-2c83295f418b"\n    }\n  ]\n}',
                },
              },
              schema: resolver(toStandardSchemaV1(DomainResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad credentials',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Invalid input',
        },
      },
      summary: 'Claim a new Domain',
      tags: ['domains'],
    }),
    validator('json', toStandardSchemaV1(AddDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/verify/:domain',
    describeRoute({
      description: '',
      operationId: 'getDomainVerify',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Domain verification record': {
                  value:
                    '{\n  "id": "hielle.com",\n  "records": [\n    {\n      "type:" "TXT",\n      "name": "@",\n      "value": "ms_verify=eecbb911-d940-41ea-8fc2-2c83295f418b"\n    }\n  ]\n}',
                },
              },
              schema: resolver(toStandardSchemaV1(DomainResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad credentials',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Invalid input',
        },
      },
      summary: 'Get domain verification',
      tags: ['domains'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/verify/:domain',
    describeRoute({
      description: '',
      operationId: 'CheckDomainVerify',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                checkDomainVerify: { value: '{\n"id":"hielle.com",\n"success": true\n}' },
              },
              schema: resolver(toStandardSchemaV1(CheckDomainVerifySchema)),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Authorization failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad credentials',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Invalid input',
        },
      },
      summary: 'Check a new Domain',
      tags: ['domains'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:domain',
    describeRoute({
      description: '',
      operationId: 'removeDomainVerify',
      responses: {
        '200': { description: 'successful operation' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad credentials',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Invalid input',
        },
      },
      summary: 'Remove a domain',
      tags: ['domains'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domain: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
