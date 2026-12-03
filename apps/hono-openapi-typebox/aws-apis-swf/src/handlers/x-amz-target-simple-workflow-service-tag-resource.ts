import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UnknownResourceFaultSchema,
  OperationNotPermittedFaultSchema,
  LimitExceededFaultSchema,
  TooManyTagsFaultSchema,
  TagResourceInputSchema,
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

export const xAmzTargetSimpleWorkflowServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.TagResource',
  describeRoute({
    operationId: 'TagResource',
    description:
      '<p>Add a tag to a Amazon SWF domain.</p> <note> <p>Amazon SWF supports a maximum of 50 tags per resource.</p> </note>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'UnknownResourceFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UnknownResourceFaultSchema)) },
        },
      },
      '481': {
        description: 'TooManyTagsFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TooManyTagsFaultSchema)) },
        },
      },
      '482': {
        description: 'LimitExceededFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(LimitExceededFaultSchema)) },
        },
      },
      '483': {
        description: 'OperationNotPermittedFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationNotPermittedFaultSchema)),
          },
        },
      },
    },
  }),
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
        'x-amz-target': Type.Literal('SimpleWorkflowService.TagResource'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(TagResourceInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
