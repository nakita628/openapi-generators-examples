import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  ListWorkerBlocksResponseSchema,
  ListWorkerBlocksRequestSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const xAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks',
  describeRoute({
    operationId: 'ListWorkerBlocks',
    description:
      'The <code>ListWorkersBlocks</code> operation retrieves a list of Workers who are blocked from working on your HITs.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ListWorkerBlocksResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ServiceFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceFaultSchema)) },
        },
      },
      '481': {
        description: 'RequestError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(RequestErrorSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('MTurkRequesterServiceV20170117.ListWorkerBlocks'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ListWorkerBlocksRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
