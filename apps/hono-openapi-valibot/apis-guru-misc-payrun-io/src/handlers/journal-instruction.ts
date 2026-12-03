import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorModelSchema, JournalInstructionSchema } from '../components'

export const journalInstructionHandler = new Hono()
  .get(
    '/JournalInstruction/:JournalInstructionId',
    describeRoute({
      description: 'Retrurns the specified journal instruction from the application',
      operationId: 'GetJournalInstructionTemplate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JournalInstructionSchema) } },
          description: 'The journal instruction object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the Journal instructions template for the application',
      tags: ['Journals'],
    }),
    validator('param', v.object({ JournalInstructionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/JournalInstruction/:JournalInstructionId',
    describeRoute({
      description: 'Updates the existing specified Journal instruction template object',
      operationId: 'PutJournalInstructionTemplate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JournalInstructionSchema) } },
          description: 'The journal instruction object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Update a Journal Instruction template',
      tags: ['Journals'],
    }),
    validator('param', v.object({ JournalInstructionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/JournalInstruction/:JournalInstructionId',
    describeRoute({
      description: 'Delete the specified Journal instruction template object',
      operationId: 'DeleteJournalInstructionTemplate',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Deletes a Journal instruction template',
      tags: ['Journals'],
    }),
    validator('param', v.object({ JournalInstructionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
