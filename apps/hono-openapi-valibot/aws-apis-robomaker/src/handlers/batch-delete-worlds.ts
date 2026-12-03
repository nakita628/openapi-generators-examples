import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BatchDeleteWorldsResponseSchema,
  ArnSchema,
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
} from '../components'

export const batchDeleteWorldsHandler = new Hono().post(
  '/batchDeleteWorlds',
  describeRoute({
    operationId: 'BatchDeleteWorlds',
    description: 'Deletes one or more worlds in a batch operation.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchDeleteWorldsResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      worlds: v.pipe(
        v.pipe(v.array(ArnSchema), v.minLength(1), v.maxLength(100)),
        v.description(
          'A list of Amazon Resource Names (arns) that correspond to worlds to delete.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
