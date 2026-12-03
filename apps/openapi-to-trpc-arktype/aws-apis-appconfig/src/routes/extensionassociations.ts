import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ExtensionAssociationSchema,
  ExtensionAssociationsSchema,
  StringWithLengthBetween1And2048Schema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const extensionassociationsRouter = t.router({
  getExtensionassociations: t.procedure
    .input(
      type({
        'resource_identifier?': type('string')
          .and(
            /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'extension_identifier?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'extension_version_number?': 'number.integer',
        'max_results?': 'number.integer >= 1 & number.integer <= 50',
        'next_token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ExtensionAssociationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtensionassociations: t.procedure
    .input(
      type({
        ExtensionIdentifier: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The name, the ID, or the Amazon Resource Name (ARN) of the extension.'),
        'ExtensionVersionNumber?': type('number.integer').describe(
          'The version number of the extension. If not specified, AppConfig uses the maximum version of the extension.',
        ),
        ResourceIdentifier: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The ARN of an application, configuration profile, or environment.'),
        'Parameters?': type({ '[string]': StringWithLengthBetween1And2048Schema }).describe(
          'The parameter names and values defined in the extensions. Extension parameters marked <code>Required</code> must be entered for this field.',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Adds one or more tags for the specified extension association. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
        ),
      }),
    )
    .output(ExtensionAssociationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionassociationsExtensionAssociationId: t.procedure
    .input(type({ ExtensionAssociationId: type('string').and(/[a-z0-9]{4,7}/) }))
    .output(ExtensionAssociationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtensionassociationsExtensionAssociationId: t.procedure
    .input(type({ ExtensionAssociationId: type('string').and(/[a-z0-9]{4,7}/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtensionassociationsExtensionAssociationId: t.procedure
    .input(
      type({
        ExtensionAssociationId: type('string').and(/[a-z0-9]{4,7}/),
        'Parameters?': type({ '[string]': StringWithLengthBetween1And2048Schema }).describe(
          'The parameter names and values defined in the extension.',
        ),
      }),
    )
    .output(ExtensionAssociationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
