import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidArgumentExceptionSchema,
  ClientLimitExceededExceptionSchema,
  AccessDeniedExceptionSchema,
  ListSignalingChannelsOutputSchema,
  ComparisonOperatorSchema,
  ChannelNameSchema,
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

export const listSignalingChannelsHandler = new Hono().post(
  '/listSignalingChannels',
  describeRoute({
    operationId: 'ListSignalingChannels',
    description:
      'Returns an array of <code>ChannelInfo</code> objects. Each object describes a signaling channel. To retrieve only those channels that satisfy a specific condition, you can specify a <code>ChannelNameCondition</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ListSignalingChannelsOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidArgumentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ClientLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ClientLimitExceededExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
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
              'The maximum number of channels to return in the response. The default is 500.',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9+/=]*',
            minLength: 0,
            maxLength: 512,
            description:
              'If you specify this parameter, when the result of a <code>ListSignalingChannels</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of channels, provide this token in your next request.',
          }),
        ),
        ChannelNameCondition: Type.Optional(
          Type.Object(
            {
              ComparisonOperator: Type.Optional(
                Type.Intersect([
                  ComparisonOperatorSchema,
                  Type.Any({
                    description:
                      'A comparison operator. Currently, you can only specify the <code>BEGINS_WITH</code> operator, which finds signaling channels whose names begin with a given prefix.',
                  }),
                ]),
              ),
              ComparisonValue: Type.Optional(
                Type.Intersect([
                  ChannelNameSchema,
                  Type.Any({ description: 'A value to compare.' }),
                ]),
              ),
            },
            {
              description:
                'An optional input parameter for the <code>ListSignalingChannels</code> API. When this parameter is specified while invoking <code>ListSignalingChannels</code>, the API returns only the channels that satisfy a condition specified in <code>ChannelNameCondition</code>.',
            },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
