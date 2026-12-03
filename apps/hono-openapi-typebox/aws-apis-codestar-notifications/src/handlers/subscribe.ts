import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ValidationExceptionSchema,
  ConfigurationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SubscribeResultSchema,
  TargetTypeSchema,
  TargetAddressSchema,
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

export const subscribeHandler = new Hono().post(
  '/subscribe',
  describeRoute({
    operationId: 'Subscribe',
    description:
      'Creates an association between a notification rule and an Chatbot topic or Chatbot client so that the associated target can receive notifications when the events described in the rule are triggered.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(SubscribeResultSchema)) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ConfigurationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConfigurationExceptionSchema)),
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
        Arn: Type.String({
          pattern:
            '^arn:aws[^:\\s]*:codestar-notifications:[^:\\s]+:\\d{12}:notificationrule\\/(.*\\S)?$',
          description:
            'The Amazon Resource Name (ARN) of the notification rule for which you want to create the association.',
        }),
        Target: Type.Object(
          {
            TargetType: Type.Optional(
              Type.Intersect([
                TargetTypeSchema,
                Type.Any({
                  description:
                    '<p>The target type. Can be an Chatbot topic or Chatbot client.</p> <ul> <li> <p>Chatbot topics are specified as <code>SNS</code>.</p> </li> <li> <p>Chatbot clients are specified as <code>AWSChatbotSlack</code>.</p> </li> </ul>',
                }),
              ]),
            ),
            TargetAddress: Type.Optional(
              Type.Intersect([
                TargetAddressSchema,
                Type.Any({
                  description:
                    'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client.',
                }),
              ]),
            ),
          },
          {
            description:
              'Information about the Chatbot topics or Chatbot clients associated with a notification rule.',
          },
        ),
        ClientRequestToken: Type.Optional(
          Type.String({
            pattern: '^[\\w:/-]+$',
            minLength: 1,
            maxLength: 256,
            description:
              'An enumeration token that, when provided in a request, returns the next batch of the results.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
