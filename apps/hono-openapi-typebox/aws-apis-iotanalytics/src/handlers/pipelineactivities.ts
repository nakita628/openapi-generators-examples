import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidRequestExceptionSchema,
  InternalFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  RunPipelineActivityResponseSchema,
  ChannelActivitySchema,
  LambdaActivitySchema,
  DatastoreActivitySchema,
  AddAttributesActivitySchema,
  RemoveAttributesActivitySchema,
  SelectAttributesActivitySchema,
  FilterActivitySchema,
  MathActivitySchema,
  DeviceRegistryEnrichActivitySchema,
  DeviceShadowEnrichActivitySchema,
  MessagePayloadSchema,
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

export const pipelineactivitiesHandler = new Hono().post(
  '/pipelineactivities/run',
  describeRoute({
    operationId: 'RunPipelineActivity',
    description: 'Simulates the results of running a pipeline activity on a message payload.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RunPipelineActivityResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalFailureException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ServiceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ThrottlingException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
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
        pipelineActivity: Type.Object(
          {
            channel: Type.Optional(
              Type.Intersect([
                ChannelActivitySchema,
                Type.Any({ description: 'Determines the source of the messages to be processed.' }),
              ]),
            ),
            lambda: Type.Optional(
              Type.Intersect([
                LambdaActivitySchema,
                Type.Any({ description: 'Runs a Lambda function to modify the message.' }),
              ]),
            ),
            datastore: Type.Optional(
              Type.Intersect([
                DatastoreActivitySchema,
                Type.Any({ description: 'Specifies where to store the processed message data.' }),
              ]),
            ),
            addAttributes: Type.Optional(
              Type.Intersect([
                AddAttributesActivitySchema,
                Type.Any({
                  description: 'Adds other attributes based on existing attributes in the message.',
                }),
              ]),
            ),
            removeAttributes: Type.Optional(
              Type.Intersect([
                RemoveAttributesActivitySchema,
                Type.Any({ description: 'Removes attributes from a message.' }),
              ]),
            ),
            selectAttributes: Type.Optional(
              Type.Intersect([
                SelectAttributesActivitySchema,
                Type.Any({
                  description:
                    'Used to create a new message using only the specified attributes from the original message. ',
                }),
              ]),
            ),
            filter: Type.Optional(
              Type.Intersect([
                FilterActivitySchema,
                Type.Any({ description: 'Filters a message based on its attributes.' }),
              ]),
            ),
            math: Type.Optional(
              Type.Intersect([
                MathActivitySchema,
                Type.Any({
                  description:
                    "Computes an arithmetic expression using the message's attributes and adds it to the message.",
                }),
              ]),
            ),
            deviceRegistryEnrich: Type.Optional(
              Type.Intersect([
                DeviceRegistryEnrichActivitySchema,
                Type.Any({
                  description: 'Adds data from the IoT device registry to your message.',
                }),
              ]),
            ),
            deviceShadowEnrich: Type.Optional(
              Type.Intersect([
                DeviceShadowEnrichActivitySchema,
                Type.Any({
                  description: 'Adds information from the IoT Device Shadow service to a message.',
                }),
              ]),
            ),
          },
          { description: 'An activity that performs a transformation on a message.' },
        ),
        payloads: Type.Array(MessagePayloadSchema, {
          minItems: 1,
          maxItems: 10,
          description: 'The sample message payloads on which the pipeline activity is run.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
