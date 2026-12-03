import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttributesSchema,
  CreateInputResponseSchema,
  DeleteInputResponseSchema,
  DescribeInputResponseSchema,
  ListInputsResponseSchema,
  TagSchema,
  UpdateInputResponseSchema,
} from '../components'

const t = initTRPC.create()

export const inputsRouter = t.router({
  getInputs: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ListInputsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInputs: t.procedure
    .input(
      type({
        inputName: type('string')
          .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name you want to give to the input.'),
        'inputDescription?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('A brief description of the input.'),
        inputDefinition: type({
          'attributes?': type(AttributesSchema).and(
            type('unknown').describe(
              'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
            ),
          ),
        }).describe('The definition of the input.'),
        'tags?': type(TagSchema).array().describe('Metadata that can be used to manage the input.'),
      }),
    )
    .output(CreateInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInputsInputName: t.procedure
    .input(
      type({
        inputName: type('string')
          .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeInputResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInputsInputName: t.procedure
    .input(
      type({
        inputName: type('string')
          .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'inputDescription?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('A brief description of the input.'),
        inputDefinition: type({
          'attributes?': type(AttributesSchema).and(
            type('unknown').describe(
              'The attributes from the JSON payload that are made available by the input. Inputs are derived from messages sent to the AWS IoT Events system using <code>BatchPutMessage</code>. Each such message contains a JSON payload, and those attributes (and their paired values) specified here are available for use in the <code>condition</code> expressions used by detectors that monitor this input. ',
            ),
          ),
        }).describe('The definition of the input.'),
      }),
    )
    .output(UpdateInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInputsInputName: t.procedure
    .input(
      type({
        inputName: type('string')
          .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DeleteInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
