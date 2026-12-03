import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  action: z
                    .literal('changeRequestDetails')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({ rules: z.array(ChangeRequestSchema) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
      z.object({
        changeRequestId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Change request id', examples: [37] }),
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
                z.object({
                  action: z
                    .literal('updateChangeRequest')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({ rules: z.array(ChangeRequestSchema) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
      z.object({
        changeRequestId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Change request id', examples: [37] }),
      }),
    ),
    validator(
      'json',
      z.object({
        description: z.string().meta({ description: 'Change request description' }).exactOptional(),
        name: z.string().meta({ description: 'Change request name' }).exactOptional(),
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
                z.object({
                  action: z
                    .literal('declineChangeRequest')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({ rules: z.array(ChangeRequestSchema) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
      z.object({
        changeRequestId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Change request id', examples: [37] }),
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
                z.object({
                  action: z
                    .literal('acceptChangeRequest')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({ rules: z.array(ChangeRequestSchema) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
      z.object({
        changeRequestId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Change request id', examples: [37] }),
      }),
    ),
    validator(
      'json',
      z.object({
        status: z
          .enum(['pending deployment', 'deployed'])
          .meta({ description: 'New status of the change request', examples: ['deployed'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
