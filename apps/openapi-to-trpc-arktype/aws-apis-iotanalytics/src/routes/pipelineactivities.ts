import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddAttributesActivitySchema,
  ChannelActivitySchema,
  DatastoreActivitySchema,
  DeviceRegistryEnrichActivitySchema,
  DeviceShadowEnrichActivitySchema,
  FilterActivitySchema,
  LambdaActivitySchema,
  MathActivitySchema,
  MessagePayloadSchema,
  RemoveAttributesActivitySchema,
  RunPipelineActivityResponseSchema,
  SelectAttributesActivitySchema,
} from '../components'

const t = initTRPC.create()

export const pipelineactivitiesRouter = t.router({
  postPipelineactivitiesRun: t.procedure
    .input(
      type({
        pipelineActivity: type({
          'channel?': type(ChannelActivitySchema).and(
            type('unknown').describe('Determines the source of the messages to be processed.'),
          ),
          'lambda?': type(LambdaActivitySchema).and(
            type('unknown').describe('Runs a Lambda function to modify the message.'),
          ),
          'datastore?': type(DatastoreActivitySchema).and(
            type('unknown').describe('Specifies where to store the processed message data.'),
          ),
          'addAttributes?': type(AddAttributesActivitySchema).and(
            type('unknown').describe(
              'Adds other attributes based on existing attributes in the message.',
            ),
          ),
          'removeAttributes?': type(RemoveAttributesActivitySchema).and(
            type('unknown').describe('Removes attributes from a message.'),
          ),
          'selectAttributes?': type(SelectAttributesActivitySchema).and(
            type('unknown').describe(
              'Used to create a new message using only the specified attributes from the original message. ',
            ),
          ),
          'filter?': type(FilterActivitySchema).and(
            type('unknown').describe('Filters a message based on its attributes.'),
          ),
          'math?': type(MathActivitySchema).and(
            type('unknown').describe(
              "Computes an arithmetic expression using the message's attributes and adds it to the message.",
            ),
          ),
          'deviceRegistryEnrich?': type(DeviceRegistryEnrichActivitySchema).and(
            type('unknown').describe('Adds data from the IoT device registry to your message.'),
          ),
          'deviceShadowEnrich?': type(DeviceShadowEnrichActivitySchema).and(
            type('unknown').describe(
              'Adds information from the IoT Device Shadow service to a message.',
            ),
          ),
        }).describe('An activity that performs a transformation on a message.'),
        payloads: type(type(MessagePayloadSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe('The sample message payloads on which the pipeline activity is run.'),
      }),
    )
    .output(RunPipelineActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
