import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ContentClassifiersSchema,
  DeleteHumanLoopResponseSchema,
  DescribeHumanLoopResponseSchema,
  InputContentSchema,
  StartHumanLoopResponseSchema,
  StopHumanLoopResponseSchema,
} from '../components'

const t = initTRPC.create()

export const humanLoopsRouter = t.router({
  getHumanLoopsHumanLoopName: t.procedure
    .input(
      type({
        HumanLoopName: type('string')
          .and(/^[a-z0-9](-*[a-z0-9])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      }),
    )
    .output(DescribeHumanLoopResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHumanLoopsHumanLoopName: t.procedure
    .input(
      type({
        HumanLoopName: type('string')
          .and(/^[a-z0-9](-*[a-z0-9])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      }),
    )
    .output(DeleteHumanLoopResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHumanLoops: t.procedure
    .input(
      type({
        HumanLoopName: type('string')
          .and(/^[a-z0-9](-*[a-z0-9])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The name of the human loop.'),
        FlowDefinitionArn: type('string')
          .and(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the flow definition associated with this human loop.',
          ),
        HumanLoopInput: type({
          'InputContent?': type(InputContentSchema).and(
            type('unknown').describe(
              'Serialized input from the human loop. The input must be a string representation of a file in JSON format.',
            ),
          ),
        }).describe('An object containing the human loop input in JSON format.'),
        'DataAttributes?': type({
          'ContentClassifiers?': type(ContentClassifiersSchema).and(
            type('unknown').describe(
              '<p>Declares that your content is free of personally identifiable information or adult content.</p> <p>Amazon SageMaker can restrict the Amazon Mechanical Turk workers who can view your task based on this information.</p>',
            ),
          ),
        }).describe(
          'Attributes of the data specified by the customer. Use these to describe the data to be labeled.',
        ),
      }),
    )
    .output(StartHumanLoopResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHumanLoopsStop: t.procedure
    .input(
      type({
        HumanLoopName: type('string')
          .and(/^[a-z0-9](-*[a-z0-9])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The name of the human loop that you want to stop.'),
      }),
    )
    .output(StopHumanLoopResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
