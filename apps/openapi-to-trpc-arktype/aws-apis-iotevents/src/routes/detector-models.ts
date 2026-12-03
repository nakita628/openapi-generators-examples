import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateDetectorModelResponseSchema,
  DeleteDetectorModelResponseSchema,
  DescribeDetectorModelResponseSchema,
  ListDetectorModelVersionsResponseSchema,
  ListDetectorModelsResponseSchema,
  StateNameSchema,
  StatesSchema,
  TagSchema,
  UpdateDetectorModelResponseSchema,
} from '../components'

const t = initTRPC.create()

export const detectorModelsRouter = t.router({
  getDetectorModels: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ListDetectorModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorModels: t.procedure
    .input(
      type({
        detectorModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the detector model.'),
        detectorModelDefinition: type({
          'states?': type(StatesSchema).and(
            type('unknown').describe('Information about the states of the detector.'),
          ),
          'initialStateName?': type(StateNameSchema).and(
            type('unknown').describe(
              'The state that is entered at the creation of each detector (instance).',
            ),
          ),
        }).describe('Information that defines how a detector operates.'),
        'detectorModelDescription?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('A brief description of the detector model.'),
        'key?': type('string')
          .and(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'The input attribute key used to identify a device or system to create a detector (an instance of the detector model) and then to route each input received to the appropriate detector (instance). This parameter uses a JSON-path expression in the message payload of each input to specify the attribute-value pair that is used to identify the device associated with the input.',
          ),
        roleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
          ),
        'tags?': type(TagSchema)
          .array()
          .describe('Metadata that can be used to manage the detector model.'),
        'evaluationMethod?': type("'BATCH' | 'SERIAL'").describe(
          'Information about the order in which events are evaluated and how actions are executed. ',
        ),
      }),
    )
    .output(CreateDetectorModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorModelsDetectorModelName: t.procedure
    .input(
      type({
        detectorModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeDetectorModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorModelsDetectorModelName: t.procedure
    .input(
      type({
        detectorModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        detectorModelDefinition: type({
          'states?': type(StatesSchema).and(
            type('unknown').describe('Information about the states of the detector.'),
          ),
          'initialStateName?': type(StateNameSchema).and(
            type('unknown').describe(
              'The state that is entered at the creation of each detector (instance).',
            ),
          ),
        }).describe('Information that defines how a detector operates.'),
        'detectorModelDescription?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('A brief description of the detector model.'),
        roleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
          ),
        'evaluationMethod?': type("'BATCH' | 'SERIAL'").describe(
          'Information about the order in which events are evaluated and how actions are executed. ',
        ),
      }),
    )
    .output(UpdateDetectorModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDetectorModelsDetectorModelName: t.procedure
    .input(
      type({
        detectorModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DeleteDetectorModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorModelsDetectorModelNameVersions: t.procedure
    .input(
      type({
        detectorModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ListDetectorModelVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
