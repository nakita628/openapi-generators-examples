import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DBRPSchema, DBRPUpdateSchema, DBRPsSchema, ErrorSchema } from '../components'

export const dbrpsHandler = new Hono()
  .get(
    '/dbrps',
    describeRoute({
      operationId: 'GetDBRPs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DBRPsSchema) } },
          description: 'A list of all database retention policy mappings',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'if any of the parameter passed is invalid',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all database retention policy mappings',
      tags: ['DBRPs'],
    }),
    validator(
      'query',
      z.object({
        orgID: z.string(),
        id: z.string().exactOptional(),
        bucketID: z.string().exactOptional(),
        default: z.stringbool().exactOptional(),
        db: z.string().exactOptional(),
        rp: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbrps',
    describeRoute({
      operationId: 'PostDBRP',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DBRPSchema) } },
          description: 'Database retention policy mapping created',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'if any of the IDs in the mapping is invalid',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a database retention policy mapping',
      tags: ['DBRPs'],
    }),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', DBRPSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbrps/:dbrpID',
    describeRoute({
      operationId: 'GetDBRPsID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DBRPSchema) } },
          description: 'The database retention policy requested',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'if any of the IDs passed is invalid',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a database retention policy mapping',
      tags: ['DBRPs'],
    }),
    validator('param', z.object({ dbrpID: z.string() })),
    validator('query', z.object({ orgID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbrps/:dbrpID',
    describeRoute({
      operationId: 'DeleteDBRPID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'if any of the IDs passed is invalid',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a database retention policy',
      tags: ['DBRPs'],
    }),
    validator('param', z.object({ dbrpID: z.string() })),
    validator('query', z.object({ orgID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dbrps/:dbrpID',
    describeRoute({
      operationId: 'PatchDBRPID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DBRPSchema) } },
          description: 'An updated mapping',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'if any of the IDs passed is invalid',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The mapping was not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update a database retention policy mapping',
      tags: ['DBRPs'],
    }),
    validator('param', z.object({ dbrpID: z.string() })),
    validator('query', z.object({ orgID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', DBRPUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
