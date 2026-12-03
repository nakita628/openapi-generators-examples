import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ChangeMessageVisibilityBatchResultSchema,
  TooManyEntriesInBatchRequestSchema,
  EmptyBatchRequestSchema,
  BatchEntryIdsNotDistinctSchema,
  InvalidBatchEntryIdSchema,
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

export const actionChangeMessageVisibilityBatchHandler = new Hono().post(
  '/#Action=ChangeMessageVisibilityBatch',
  describeRoute({
    operationId: 'POST_ChangeMessageVisibilityBatch',
    description:
      '<p>Changes the visibility timeout of multiple messages. This is a batch version of <code> <a>ChangeMessageVisibility</a>.</code> The result of the action on each message is reported individually in the response. You can send up to 10 <code> <a>ChangeMessageVisibility</a> </code> requests with each <code>ChangeMessageVisibilityBatch</code> action.</p> <important> <p>Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of <code>200</code>.</p> </important>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'text/xml': {
            schema: resolver(toStandardSchemaV1(ChangeMessageVisibilityBatchResultSchema)),
          },
        },
      },
      '480': {
        description: 'TooManyEntriesInBatchRequest',
        content: {
          'text/xml': { schema: resolver(toStandardSchemaV1(TooManyEntriesInBatchRequestSchema)) },
        },
      },
      '481': {
        description: 'EmptyBatchRequest',
        content: { 'text/xml': { schema: resolver(toStandardSchemaV1(EmptyBatchRequestSchema)) } },
      },
      '482': {
        description: 'BatchEntryIdsNotDistinct',
        content: {
          'text/xml': { schema: resolver(toStandardSchemaV1(BatchEntryIdsNotDistinctSchema)) },
        },
      },
      '483': {
        description: 'InvalidBatchEntryId',
        content: {
          'text/xml': { schema: resolver(toStandardSchemaV1(InvalidBatchEntryIdSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        Action: Type.Literal('ChangeMessageVisibilityBatch'),
        Version: Type.Literal('2012-11-05'),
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
