import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  DeleteCrawlerResponseSchema,
  DeleteCrawlerRequestSchema,
  CrawlerRunningExceptionSchema,
  SchedulerTransitioningExceptionSchema,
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

export const xAmzTargetAwsGlueDeleteCrawlerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteCrawler',
  describeRoute({
    operationId: 'DeleteCrawler',
    description:
      'Removes a specified crawler from the Glue Data Catalog, unless the crawler state is <code>RUNNING</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DeleteCrawlerResponseSchema)) },
        },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EntityNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'CrawlerRunningException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CrawlerRunningExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'SchedulerTransitioningException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SchedulerTransitioningExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'OperationTimeoutException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationTimeoutExceptionSchema)),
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
        'x-amz-target': Type.Literal('AWSGlue.DeleteCrawler'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DeleteCrawlerRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
