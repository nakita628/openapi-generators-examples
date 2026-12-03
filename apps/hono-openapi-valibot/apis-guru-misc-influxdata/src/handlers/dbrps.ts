import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        orgID: v.string(),
        id: v.optional(v.string()),
        bucketID: v.optional(v.string()),
        default: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        db: v.optional(v.string()),
        rp: v.optional(v.string()),
      }),
    ),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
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
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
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
    validator('param', v.object({ dbrpID: v.string() })),
    validator('query', v.object({ orgID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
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
    validator('param', v.object({ dbrpID: v.string() })),
    validator('query', v.object({ orgID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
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
    validator('param', v.object({ dbrpID: v.string() })),
    validator('query', v.object({ orgID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', DBRPUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
