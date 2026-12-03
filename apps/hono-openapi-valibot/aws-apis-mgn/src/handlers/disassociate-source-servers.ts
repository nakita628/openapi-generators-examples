import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConflictExceptionSchema,
  SourceServerIDSchema,
  DisassociateSourceServersResponseSchema,
} from '../components'

export const disassociateSourceServersHandler = new Hono().post(
  '/DisassociateSourceServers',
  describeRoute({
    operationId: 'DisassociateSourceServers',
    description: 'Disassociate source servers from application.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DisassociateSourceServersResponseSchema) },
        },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      applicationID: v.pipe(
        v.pipe(v.string(), v.regex(/^app-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
        v.description('Application ID.'),
      ),
      sourceServerIDs: v.pipe(
        v.pipe(v.array(SourceServerIDSchema), v.minLength(1), v.maxLength(50)),
        v.description('Source server IDs list.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
