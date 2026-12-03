import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AddDomainRequestSchema,
  CheckDomainVerifySchema,
  DomainResponseSchema,
  ErrorResponseSchema,
  GetAllDomainsResponseSchema,
} from '../components'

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
              schema: resolver(GetAllDomainsResponseSchema),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Internal error',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad credentials',
        },
        '405': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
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
              schema: resolver(DomainResponseSchema),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Internal error',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad credentials',
        },
        '405': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Invalid input',
        },
      },
      summary: 'Claim a new Domain',
      tags: ['domains'],
    }),
    validator('json', AddDomainRequestSchema),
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
              schema: resolver(DomainResponseSchema),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Internal error',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad credentials',
        },
        '405': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Invalid input',
        },
      },
      summary: 'Get domain verification',
      tags: ['domains'],
    }),
    validator('param', v.object({ domain: v.string() })),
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
              schema: resolver(CheckDomainVerifySchema),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Internal error',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Authorization failed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad credentials',
        },
        '405': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Invalid input',
        },
      },
      summary: 'Check a new Domain',
      tags: ['domains'],
    }),
    validator('param', v.object({ domain: v.string() })),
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
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Internal error',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad credentials',
        },
        '405': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Invalid input',
        },
      },
      summary: 'Remove a domain',
      tags: ['domains'],
    }),
    validator('param', v.object({ domain: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
