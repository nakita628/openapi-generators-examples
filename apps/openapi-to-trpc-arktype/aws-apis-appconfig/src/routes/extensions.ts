import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActionListSchema,
  ExtensionSchema,
  ExtensionsSchema,
  ParameterSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const extensionsRouter = t.router({
  getExtensions: t.procedure
    .input(
      type({
        'max_results?': 'number.integer >= 1 & number.integer <= 50',
        'next_token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ExtensionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtensions: t.procedure
    .input(
      type({
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'A name for the extension. Each extension name in your account must be unique. Extension versions use the same name.',
          ),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Information about the extension.'),
        Actions: type({ '[string]': ActionListSchema }).describe(
          'The actions defined in the extension.',
        ),
        'Parameters?': type({ '[string]': ParameterSchema }).describe(
          'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Adds one or more tags for the specified extension. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
        ),
      }),
    )
    .output(ExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionsExtensionIdentifier: t.procedure
    .input(
      type({
        ExtensionIdentifier: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'version_number?': 'number.integer',
      }),
    )
    .output(ExtensionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtensionsExtensionIdentifier: t.procedure
    .input(
      type({
        ExtensionIdentifier: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'version?': 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtensionsExtensionIdentifier: t.procedure
    .input(
      type({
        ExtensionIdentifier: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Information about the extension.'),
        'Actions?': type({ '[string]': ActionListSchema }).describe(
          'The actions defined in the extension.',
        ),
        'Parameters?': type({ '[string]': ParameterSchema }).describe(
          'One or more parameters for the actions called by the extension.',
        ),
        'VersionNumber?': type('number.integer').describe('The extension version number.'),
      }),
    )
    .output(ExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
