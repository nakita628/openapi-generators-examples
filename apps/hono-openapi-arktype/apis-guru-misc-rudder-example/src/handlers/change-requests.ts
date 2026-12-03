import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ChangeRequestSchema } from '../components'

export const changeRequestsHandler = new Hono()
  .get(
    '/changeRequests/:changeRequestId',
    describeRoute({
      description: 'Get a change request details',
      operationId: 'changeRequestDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'changeRequestDetails'").describe('The id of the action'),
                  data: type({ rules: type(ChangeRequestSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Change requests information',
        },
      },
      summary: 'Get a change request details',
      tags: ['🧩 Change requests'],
    }),
    validator(
      'param',
      type({
        changeRequestId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Change request id'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/changeRequests/:changeRequestId',
    describeRoute({
      description: 'Update a change request',
      operationId: 'updateChangeRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'updateChangeRequest'").describe('The id of the action'),
                  data: type({ rules: type(ChangeRequestSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Change requests information',
        },
      },
      summary: 'Update a request details',
      tags: ['🧩 Change requests'],
    }),
    validator(
      'param',
      type({
        changeRequestId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Change request id'),
      }),
    ),
    validator(
      'json',
      type({
        'description?': type('string').describe('Change request description'),
        'name?': type('string').describe('Change request name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/changeRequests/:changeRequestId',
    describeRoute({
      description: 'Refuse a change request',
      operationId: 'declineChangeRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'declineChangeRequest'").describe('The id of the action'),
                  data: type({ rules: type(ChangeRequestSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Change requests information',
        },
      },
      summary: 'Decline a request details',
      tags: ['🧩 Change requests'],
    }),
    validator(
      'param',
      type({
        changeRequestId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Change request id'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/changeRequests/:changeRequestId/accept',
    describeRoute({
      description: 'Accept a change request',
      operationId: 'acceptChangeRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'acceptChangeRequest'").describe('The id of the action'),
                  data: type({ rules: type(ChangeRequestSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Change requests information',
        },
      },
      summary: 'Accept a request details',
      tags: ['🧩 Change requests'],
    }),
    validator(
      'param',
      type({
        changeRequestId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Change request id'),
      }),
    ),
    validator(
      'json',
      type({
        'status?': type("'pending deployment' | 'deployed'").describe(
          'New status of the change request',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
