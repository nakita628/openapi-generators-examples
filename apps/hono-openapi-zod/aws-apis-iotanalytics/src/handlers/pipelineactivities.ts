import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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

export const pipelineactivitiesHandler = new Hono().post(
  '/pipelineactivities/run',
  describeRoute({
    operationId: 'RunPipelineActivity',
    description: 'Simulates the results of running a pipeline activity on a message payload.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RunPipelineActivityResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalFailureException',
        content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
      },
      '482': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      pipelineActivity: z
        .object({
          channel: z
            .intersection(
              ChannelActivitySchema,
              z
                .any()
                .meta({ description: 'Determines the source of the messages to be processed.' }),
            )
            .exactOptional(),
          lambda: z
            .intersection(
              LambdaActivitySchema,
              z.any().meta({ description: 'Runs a Lambda function to modify the message.' }),
            )
            .exactOptional(),
          datastore: z
            .intersection(
              DatastoreActivitySchema,
              z.any().meta({ description: 'Specifies where to store the processed message data.' }),
            )
            .exactOptional(),
          addAttributes: z
            .intersection(
              AddAttributesActivitySchema,
              z
                .any()
                .meta({
                  description: 'Adds other attributes based on existing attributes in the message.',
                }),
            )
            .exactOptional(),
          removeAttributes: z
            .intersection(
              RemoveAttributesActivitySchema,
              z.any().meta({ description: 'Removes attributes from a message.' }),
            )
            .exactOptional(),
          selectAttributes: z
            .intersection(
              SelectAttributesActivitySchema,
              z
                .any()
                .meta({
                  description:
                    'Used to create a new message using only the specified attributes from the original message. ',
                }),
            )
            .exactOptional(),
          filter: z
            .intersection(
              FilterActivitySchema,
              z.any().meta({ description: 'Filters a message based on its attributes.' }),
            )
            .exactOptional(),
          math: z
            .intersection(
              MathActivitySchema,
              z
                .any()
                .meta({
                  description:
                    "Computes an arithmetic expression using the message's attributes and adds it to the message.",
                }),
            )
            .exactOptional(),
          deviceRegistryEnrich: z
            .intersection(
              DeviceRegistryEnrichActivitySchema,
              z
                .any()
                .meta({ description: 'Adds data from the IoT device registry to your message.' }),
            )
            .exactOptional(),
          deviceShadowEnrich: z
            .intersection(
              DeviceShadowEnrichActivitySchema,
              z
                .any()
                .meta({
                  description: 'Adds information from the IoT Device Shadow service to a message.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'An activity that performs a transformation on a message.' }),
      payloads: z
        .array(MessagePayloadSchema)
        .min(1)
        .max(10)
        .meta({
          description: 'The sample message payloads on which the pipeline activity is run.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
