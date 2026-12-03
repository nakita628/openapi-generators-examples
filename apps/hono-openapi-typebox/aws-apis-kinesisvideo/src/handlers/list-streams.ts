import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidArgumentExceptionSchema,
  ClientLimitExceededExceptionSchema,
  ComparisonOperatorSchema,
  ListStreamsOutputSchema,
  StreamNameSchema,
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

export const listStreamsHandler = new Hono().post(
  '/listStreams',
  describeRoute({
    operationId: 'ListStreams',
    description:
      'Returns an array of <code>StreamInfo</code> objects. Each object describes a stream. To retrieve only streams that satisfy a specific condition, you can specify a <code>StreamNameCondition</code>. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ListStreamsOutputSchema)) },
        },
      },
      '480': {
        description: 'ClientLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ClientLimitExceededExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidArgumentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
          },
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
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 10000,
            description:
              'The maximum number of streams to return in the response. The default is 10,000.',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9+/=]*',
            minLength: 0,
            maxLength: 512,
            description:
              'If you specify this parameter, when the result of a <code>ListStreams</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of streams, provide this token in your next request.',
          }),
        ),
        StreamNameCondition: Type.Optional(
          Type.Object(
            {
              ComparisonOperator: Type.Optional(
                Type.Intersect([
                  ComparisonOperatorSchema,
                  Type.Any({
                    description:
                      'A comparison operator. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix.',
                  }),
                ]),
              ),
              ComparisonValue: Type.Optional(
                Type.Intersect([
                  StreamNameSchema,
                  Type.Any({ description: 'A value to compare.' }),
                ]),
              ),
            },
            {
              description:
                'Specifies the condition that streams must satisfy to be returned when you list streams (see the <code>ListStreams</code> API). A condition has a comparison operation and a value. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix. ',
            },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
