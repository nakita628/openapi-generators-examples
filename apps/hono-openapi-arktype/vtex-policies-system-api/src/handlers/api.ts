import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EvaluatePolicyRequestSchema,
  PolicyActionGetResponseSchema,
  PolicyGetResponseSchema,
  PolicySaveRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/policy-engine/evaluate',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint consults all policies and checks the ones that satisfy the request body’s conditions.',
      operationId: 'Policy_Evaluate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PolicyActionGetResponseSchema).array()) },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Evaluate Policies',
      tags: ['Policy'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', EvaluatePolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/policy-engine/policies',
    describeRoute({
      description:
        'Retrieves a list of all policies in the account and general information of each policy.',
      operationId: 'Policy_List',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PolicyGetResponseSchema).array()) },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get Policy List',
      tags: ['Policy'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/policy-engine/policies/:id',
    describeRoute({
      description: 'Retrieves general information of a policy by its ID.',
      operationId: 'Policy_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PolicyGetResponseSchema).array()) },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get Policy by ID',
      tags: ['Policy'],
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/policy-engine/policies/:id',
    describeRoute({
      deprecated: false,
      description: 'Updates an existing policy at your account.',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(type(PolicyGetResponseSchema).array()) },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Update Policy',
      tags: ['Policy'],
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', PolicySaveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/policy-engine/policies/:id',
    describeRoute({
      description: 'Creates a new policy from scratch.',
      operationId: 'Policy_CreateOrUpdate',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(type(PolicyGetResponseSchema).array()) },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Create Policy',
      tags: ['Policy'],
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', PolicySaveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/policy-engine/policies/:id',
    describeRoute({
      deprecated: false,
      description: 'Deletes a specific policy of the account by its ID.',
      operationId: 'Policy_Delete',
      responses: { '200': { description: '200 OK' } },
      summary: 'Delete Policy by ID',
      tags: ['Policy'],
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
