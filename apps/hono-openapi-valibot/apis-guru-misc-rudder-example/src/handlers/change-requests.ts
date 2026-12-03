import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  action: v.pipe(
                    v.literal('changeRequestDetails'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ rules: v.array(ChangeRequestSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        changeRequestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Change request id'),
          v.metadata({ examples: [37] }),
        ),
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
                v.object({
                  action: v.pipe(
                    v.literal('updateChangeRequest'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ rules: v.array(ChangeRequestSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        changeRequestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Change request id'),
          v.metadata({ examples: [37] }),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(v.string(), v.description('Change request description')),
          name: v.pipe(v.string(), v.description('Change request name')),
        }),
      ),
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
                v.object({
                  action: v.pipe(
                    v.literal('declineChangeRequest'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ rules: v.array(ChangeRequestSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        changeRequestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Change request id'),
          v.metadata({ examples: [37] }),
        ),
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
                v.object({
                  action: v.pipe(
                    v.literal('acceptChangeRequest'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ rules: v.array(ChangeRequestSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        changeRequestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Change request id'),
          v.metadata({ examples: [37] }),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          status: v.pipe(
            v.picklist(['pending deployment', 'deployed']),
            v.description('New status of the change request'),
            v.metadata({ examples: ['deployed'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
