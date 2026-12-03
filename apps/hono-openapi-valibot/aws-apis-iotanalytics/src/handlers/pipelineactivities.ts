import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      pipelineActivity: v.pipe(
        v.partial(
          v.object({
            channel: v.intersect([
              ChannelActivitySchema,
              v.pipe(
                v.any(),
                v.description('Determines the source of the messages to be processed.'),
              ),
            ]),
            lambda: v.intersect([
              LambdaActivitySchema,
              v.pipe(v.any(), v.description('Runs a Lambda function to modify the message.')),
            ]),
            datastore: v.intersect([
              DatastoreActivitySchema,
              v.pipe(
                v.any(),
                v.description('Specifies where to store the processed message data.'),
              ),
            ]),
            addAttributes: v.intersect([
              AddAttributesActivitySchema,
              v.pipe(
                v.any(),
                v.description('Adds other attributes based on existing attributes in the message.'),
              ),
            ]),
            removeAttributes: v.intersect([
              RemoveAttributesActivitySchema,
              v.pipe(v.any(), v.description('Removes attributes from a message.')),
            ]),
            selectAttributes: v.intersect([
              SelectAttributesActivitySchema,
              v.pipe(
                v.any(),
                v.description(
                  'Used to create a new message using only the specified attributes from the original message. ',
                ),
              ),
            ]),
            filter: v.intersect([
              FilterActivitySchema,
              v.pipe(v.any(), v.description('Filters a message based on its attributes.')),
            ]),
            math: v.intersect([
              MathActivitySchema,
              v.pipe(
                v.any(),
                v.description(
                  "Computes an arithmetic expression using the message's attributes and adds it to the message.",
                ),
              ),
            ]),
            deviceRegistryEnrich: v.intersect([
              DeviceRegistryEnrichActivitySchema,
              v.pipe(
                v.any(),
                v.description('Adds data from the IoT device registry to your message.'),
              ),
            ]),
            deviceShadowEnrich: v.intersect([
              DeviceShadowEnrichActivitySchema,
              v.pipe(
                v.any(),
                v.description('Adds information from the IoT Device Shadow service to a message.'),
              ),
            ]),
          }),
        ),
        v.description('An activity that performs a transformation on a message.'),
      ),
      payloads: v.pipe(
        v.pipe(v.array(MessagePayloadSchema), v.minLength(1), v.maxLength(10)),
        v.description('The sample message payloads on which the pipeline activity is run.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
