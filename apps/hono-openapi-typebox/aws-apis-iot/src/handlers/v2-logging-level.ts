import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidRequestExceptionSchema,
  ServiceUnavailableExceptionSchema,
  LimitExceededExceptionSchema,
  InternalExceptionSchema,
  NotConfiguredExceptionSchema,
  ListV2LoggingLevelsResponseSchema,
  LogTargetTypeSchema,
  LogTargetNameSchema,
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

export const v2LoggingLevelHandler = new Hono()
  .get(
    '/v2LoggingLevel',
    describeRoute({
      operationId: 'ListV2LoggingLevels',
      description:
        '<p>Lists logging levels.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListV2LoggingLevels</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListV2LoggingLevelsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '481': {
          description: 'NotConfiguredException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotConfiguredExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          targetType: Type.Optional(
            Type.Union([
              Type.Literal('DEFAULT'),
              Type.Literal('THING_GROUP'),
              Type.Literal('CLIENT_ID'),
              Type.Literal('SOURCE_IP'),
              Type.Literal('PRINCIPAL_ID'),
            ]),
          ),
          nextToken: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
  .post(
    '/v2LoggingLevel',
    describeRoute({
      operationId: 'SetV2LoggingLevel',
      description:
        '<p>Sets the logging level.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SetV2LoggingLevel</a> action.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '481': {
          description: 'NotConfiguredException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotConfiguredExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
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
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          logTarget: Type.Object(
            {
              targetType: Type.Optional(
                Type.Intersect([
                  LogTargetTypeSchema,
                  Type.Any({ description: 'The target type.' }),
                ]),
              ),
              targetName: Type.Optional(
                Type.Intersect([
                  LogTargetNameSchema,
                  Type.Any({ description: 'The target name.' }),
                ]),
              ),
            },
            { description: 'A log target.' },
          ),
          logLevel: Type.Union(
            [
              Type.Literal('DEBUG'),
              Type.Literal('INFO'),
              Type.Literal('ERROR'),
              Type.Literal('WARN'),
              Type.Literal('DISABLED'),
            ],
            { description: 'The log level.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
